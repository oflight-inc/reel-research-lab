#!/usr/bin/env python3
"""Fetch REAL city data for Shinagawa, Tokyo and build ../data/city.json.

Buildings : MLIT Project PLATEAU 3D city model, Tokyo 23 wards, FY2020,
            CityGML (v2). The full ZIP is 5,333,703,547 bytes, so this
            script does NOT download it: it reads the ZIP central
            directory with an HTTP Range request and then Range-fetches
            only the 12 building meshes (3rd-order mesh) covering the bbox.
            Footprint = bldg:lod0FootPrint if present, else lod0RoofEdge
            (in these meshes: lod0RoofEdge + lod1Solid). Height =
            bldg:measuredHeight.
Roads / rails / water / stations : OpenStreetMap via ONE Overpass query.

No procedural / invented geometry. Raw GML is processed in memory and not
kept (uncompressed it would be well over 100 MB); re-run this script to
re-fetch. Coordinates: metres from centre, x = east+, z = south+
(so north is -z in three.js), rounded to 0.1 m.

Licences: see ../data/SOURCES.md
"""
import io, json, math, struct, sys, urllib.error, urllib.parse, urllib.request, zlib
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

CENTER_LAT, CENTER_LON = 35.6285, 139.7388          # Shinagawa Station area
BBOX = (35.6170, 139.7245, 35.6400, 139.7531)        # S, W, N, E  (~2.6 x 2.6 km)
MESHES = ['53393547','53393548','53393549','53393557','53393558','53393559',
          '53393567','53393568','53393569','53393640','53393650','53393660']
PLATEAU_ZIP = ("https://assets.cms.plateau.reearth.io/assets/ec/"
               "d51c64-a47f-4a56-aa64-340d1d3c720b/"
               "13100_tokyo23-ku_2020_citygml_4_2_op.zip")
OVERPASS_ENDPOINTS = ["https://overpass-api.de/api/interpreter",
                      "https://overpass.kumi.systems/api/interpreter"]  # mirror, used only on 5xx
UA = {"User-Agent": "social-video-prototype/0.2 (public open-data research)"}
OUT = Path(__file__).resolve().parent.parent / "data" / "city.json"
R = 6371008.8

def xy(lat, lon):
    x = R * math.cos(math.radians(CENTER_LAT)) * math.radians(lon - CENTER_LON)
    z = -R * math.radians(lat - CENTER_LAT)          # south positive
    return [round(x, 1), round(z, 1)]

def get(url, headers=None, method="GET"):
    req = urllib.request.Request(url, headers={**UA, **(headers or {})}, method=method)
    with urllib.request.urlopen(req, timeout=120) as r:
        if r.status == 429:
            raise SystemExit("429 rate limited - stopping")
        return r.status, r.headers, r.read()

def ranged(a, b):
    _, _, data = get(PLATEAU_ZIP, {"Range": f"bytes={a}-{b}"})
    return data

# ---------- PLATEAU: remote ZIP (Zip64) central directory ----------
def zip_entries():
    _, headers, _ = get(PLATEAU_ZIP, method="HEAD")
    size = int(headers["Content-Length"])
    print(f"PLATEAU ZIP size: {size:,} bytes", file=sys.stderr)
    tail = ranged(size - 200000, size - 1)
    i = tail.rfind(b'PK\x06\x06')                    # Zip64 EOCD
    f = struct.unpack_from('<IQHHIIQQQQ', tail, i)
    cdsize, cdoff = f[8], f[9]
    cd = ranged(cdoff, cdoff + cdsize - 1)
    entries, pos = [], 0
    while pos < len(cd) - 4 and cd[pos:pos+4] == b'PK\x01\x02':
        f = struct.unpack_from('<IHHHHHHIIIHHHHHII', cd, pos)
        nlen, elen, clen = f[10], f[11], f[12]
        name = cd[pos+46:pos+46+nlen].decode('utf-8', 'replace')
        extra = cd[pos+46+nlen:pos+46+nlen+elen]
        csize, usize, off = f[8], f[9], f[16]
        ep = 0
        while ep + 4 <= len(extra):
            tag, sz = struct.unpack_from('<HH', extra, ep)
            data = extra[ep+4:ep+4+sz]
            if tag == 0x0001:                        # Zip64 extra
                vals = list(struct.unpack('<' + 'Q'*(len(data)//8), data[:len(data)//8*8])); vi = 0
                if usize == 0xFFFFFFFF: usize = vals[vi]; vi += 1
                if csize == 0xFFFFFFFF: csize = vals[vi]; vi += 1
                if off == 0xFFFFFFFF: off = vals[vi]; vi += 1
            ep += 4 + sz
        entries.append((name, f[4], csize, usize, off))
        pos += 46 + nlen + elen + clen
    return size, entries

def fetch_member(entry):
    name, method, csize, usize, off = entry
    hdr = ranged(off, off + 2000)
    f = struct.unpack_from('<IHHHHHIIIHH', hdr, 0)
    start = off + 30 + f[9] + f[10]
    data = ranged(start, start + csize - 1)
    return zlib.decompress(data, -15) if method == 8 else data

NS = {'bldg': 'http://www.opengis.net/citygml/building/2.0',
      'gml': 'http://www.opengis.net/gml'}

def poly_area(p):
    return abs(sum(p[i][0]*p[(i+1) % len(p)][1] - p[(i+1) % len(p)][0]*p[i][1]
                   for i in range(len(p)))) / 2

def clean_ring(p):
    out = []
    for q in p:
        if not out or q != out[-1]:
            out.append(q)
    if len(out) > 1 and out[0] == out[-1]:
        out.pop()
    return out

def parse_buildings(gml, stats):
    s, w, n, e = BBOX
    result = []
    for _, el in ET.iterparse(io.BytesIO(gml), events=('end',)):
        if el.tag != f"{{{NS['bldg']}}}Building":
            continue
        stats['buildingsSeenInMeshes'] += 1
        rings = []
        for lod in ('lod0FootPrint', 'lod0RoofEdge'):
            node = el.find(f"bldg:{lod}", NS)
            if node is None:
                continue
            for ext in node.iter(f"{{{NS['gml']}}}exterior"):
                pl = ext.find(f".//{{{NS['gml']}}}posList")
                if pl is None or not pl.text:
                    continue
                v = [float(t) for t in pl.text.split()]
                pts = [(v[i], v[i+1]) for i in range(0, len(v) - 2, 3)]  # lat, lon, h (EPSG:6697)
                rings.append(pts)
            if rings:
                stats[f'footprintFrom_{lod}'] = stats.get(f'footprintFrom_{lod}', 0) + 1
                break
        if not rings:
            stats['excludedNoFootprint'] += 1; el.clear(); continue
        if len(rings) > 1:
            stats['buildingsWithMultipleExteriorRings_largestKept'] += 1
        ring_ll = max(rings, key=lambda r: poly_area([xy(a, b) for a, b in r]))
        clat = sum(p[0] for p in ring_ll) / len(ring_ll)
        clon = sum(p[1] for p in ring_ll) / len(ring_ll)
        if not (s <= clat <= n and w <= clon <= e):
            stats['outsideBboxCentroid'] += 1; el.clear(); continue
        p = clean_ring([xy(a, b) for a, b in ring_ll])
        if len(p) < 3 or poly_area(p) < 4.0:
            stats['excludedTinyOrDegenerate_lt4m2'] += 1; el.clear(); continue
        mh = el.findtext("bldg:measuredHeight", namespaces=NS)
        storeys = el.findtext("bldg:storeysAboveGround", namespaces=NS)
        if mh and float(mh) > 0:
            h, hs = round(float(mh), 1), "measured"
        elif storeys and float(storeys) > 0:
            h, hs = round(float(storeys) * 3.2, 1), "levels"
        else:
            h, hs = 6.0, "estimated"   # documented fallback; counted in heightStats
        result.append({"p": p, "h": h, "hs": hs})
        el.clear()
    return result

# ---------- OSM ----------
def overpass_query():
    s, w, n, e = BBOX
    bb = f"{s},{w},{n},{e}"
    return f"""[out:json][timeout:90];
(
  way["highway"]({bb});
  way["railway"~"^(rail|subway|light_rail|monorail|tram)$"]({bb});
  way["natural"="water"]({bb});
  way["waterway"~"^(riverbank|dock)$"]({bb});
  way["landuse"~"^(reservoir|basin)$"]({bb});
  relation["natural"="water"]({bb});
  node["railway"~"^(station|halt)$"]({bb});
);
out geom;"""

def clip_segment(a, b):
    """Liang-Barsky against bbox in (lat, lon) space."""
    s, w, n, e = BBOX
    x0, y0 = a[1], a[0]; x1, y1 = b[1], b[0]
    dx, dy = x1 - x0, y1 - y0; t0, t1 = 0.0, 1.0
    for p_, q_ in ((-dx, x0 - w), (dx, e - x0), (-dy, y0 - s), (dy, n - y0)):
        if p_ == 0:
            if q_ < 0: return None
        else:
            t = q_ / p_
            if p_ < 0: t0 = max(t0, t)
            else: t1 = min(t1, t)
            if t0 > t1: return None
    return ((y0 + t0*dy, x0 + t0*dx), (y0 + t1*dy, x0 + t1*dx))

def clip_line(pts):
    lines, cur = [], []
    for a, b in zip(pts, pts[1:]):
        c = clip_segment(a, b)
        if c is None:
            if len(cur) > 1: lines.append(cur)
            cur = []; continue
        if not cur or cur[-1] != c[0]:
            if len(cur) > 1: lines.append(cur)
            cur = [c[0]]
        cur.append(c[1])
    if len(cur) > 1: lines.append(cur)
    return [[xy(a, b) for a, b in ln] for ln in lines]

def clip_polygon(pts):
    s, w, n, e = BBOX
    poly = pts[:]
    def cut(poly, inside, intersect):
        if not poly: return poly
        out = []
        for a, b in zip(poly[-1:] + poly[:-1], poly):
            if inside(b):
                if not inside(a): out.append(intersect(a, b))
                out.append(b)
            elif inside(a):
                out.append(intersect(a, b))
        return out
    def ix(c, i):
        def f(a, b):
            t = (c - a[i]) / (b[i] - a[i]) if b[i] != a[i] else 0
            return (a[0] + t*(b[0]-a[0]), a[1] + t*(b[1]-a[1]))
        return f
    poly = cut(poly, lambda p: p[0] >= s, ix(s, 0))
    poly = cut(poly, lambda p: p[0] <= n, ix(n, 0))
    poly = cut(poly, lambda p: p[1] >= w, ix(w, 1))
    poly = cut(poly, lambda p: p[1] <= e, ix(e, 1))
    return clean_ring([xy(a, b) for a, b in poly])

def stitch(segments):
    segs = [s[:] for s in segments if len(s) > 1]; rings = []
    while segs:
        ring = segs.pop(0)
        changed = True
        while changed and ring[0] != ring[-1]:
            changed = False
            for i, sg in enumerate(segs):
                if sg[0] == ring[-1]: ring += sg[1:]
                elif sg[-1] == ring[-1]: ring += sg[-2::-1]
                elif sg[-1] == ring[0]: ring = sg[:-1] + ring
                elif sg[0] == ring[0]: ring = sg[:0:-1] + ring
                else: continue
                segs.pop(i); changed = True; break
        rings.append(ring)
    return rings

MAJOR = {'motorway','motorway_link','trunk','trunk_link','primary','primary_link',
         'secondary','secondary_link','tertiary','tertiary_link'}
PATH = {'footway','path','cycleway','pedestrian','steps','track','bridleway','corridor'}

def main():
    stats = {'buildingsSeenInMeshes': 0, 'excludedNoFootprint': 0,
             'buildingsWithMultipleExteriorRings_largestKept': 0,
             'outsideBboxCentroid': 0, 'excludedTinyOrDegenerate_lt4m2': 0}
    cache = OUT.parent / "cache_buildings.json"
    if cache.exists() and "--refresh" not in sys.argv:
        d = json.loads(cache.read_text()); buildings, stats, size = d['buildings'], d['stats'], d['zipSize']
        print(f"buildings from cache: {len(buildings)}", file=sys.stderr)
        return finish(buildings, stats, size)
    size, entries = zip_entries()
    members = [e for e in entries if e[0].endswith('.gml') and '/bldg/' in e[0]
               and any(m + '_bldg' in e[0] for m in MESHES)]
    members.sort(key=lambda e: e[0])
    print(f"{len(members)} building meshes, compressed total "
          f"{sum(e[2] for e in members):,} bytes", file=sys.stderr)
    buildings = []
    for e in members:
        gml = fetch_member(e)
        got = parse_buildings(gml, stats)
        print(e[0].split('/')[-1], len(gml), "bytes GML ->", len(got), "buildings in bbox", file=sys.stderr)
        buildings += got

    cache.write_text(json.dumps({'buildings': buildings, 'stats': stats, 'zipSize': size}))
    return finish(buildings, stats, size)

def finish(buildings, stats, size):
    q = overpass_query()
    print("Overpass query (1 request)...", file=sys.stderr)
    osm_cache = OUT.parent / "cache_osm.json"
    if osm_cache.exists() and "--refresh" not in sys.argv:
        raw = osm_cache.read_bytes()
    else:
        raw = None
        for ep in OVERPASS_ENDPOINTS:
            try:
                _, _, raw = get(ep + "?" + urllib.parse.urlencode({"data": q})); break
            except urllib.error.HTTPError as ex:
                print(f"Overpass {ep} -> HTTP {ex.code}", file=sys.stderr)
                if ex.code == 429: raise SystemExit("429 rate limited - stopping, no retry")
        if raw is None: raise SystemExit("Overpass unavailable on both endpoints")
        osm_cache.write_bytes(raw)
    osm = json.loads(raw)
    print(f"Overpass: {len(raw):,} bytes, {len(osm['elements'])} elements, "
          f"data timestamp {osm.get('osm3s',{}).get('timestamp_osm_base')}", file=sys.stderr)

    roads, rails, water, stations = [], [], [], []
    excluded = {'roadsConstructionOrProposed': 0, 'railsUndergroundOrTunnel': 0,
                'waterUnclosedOrTiny': 0, 'stationsDuplicateName': 0}
    for el in osm['elements']:
        t = el.get('tags', {})
        if el['type'] == 'node' and t.get('railway') in ('station', 'halt'):
            name = t.get('name')
            if not name: continue
            x, z = xy(el['lat'], el['lon'])
            if any(st['name'] == name and abs(st['x']-x) < 400 and abs(st['z']-z) < 400
                   for st in stations):
                excluded['stationsDuplicateName'] += 1; continue
            stations.append({"name": name, "x": x, "z": z})
        elif el['type'] == 'relation':
            segs = [[(g['lat'], g['lon']) for g in m.get('geometry', [])]
                    for m in el.get('members', []) if m.get('role') in ('outer', '')]
            for ring in stitch(segs):
                p = clip_polygon(ring) if len(ring) > 2 else []
                if len(p) >= 3 and poly_area(p) >= 50: water.append({"p": p})
                else: excluded['waterUnclosedOrTiny'] += 1
        elif el['type'] == 'way':
            pts = [(g['lat'], g['lon']) for g in el.get('geometry', [])]
            if len(pts) < 2: continue
            if t.get('natural') == 'water' or t.get('waterway') in ('riverbank', 'dock') \
               or t.get('landuse') in ('reservoir', 'basin'):
                p = clip_polygon(pts) if len(pts) > 2 else []
                if len(p) >= 3 and poly_area(p) >= 50: water.append({"p": p})
                else: excluded['waterUnclosedOrTiny'] += 1
            elif t.get('railway'):
                if t.get('tunnel') in ('yes', 'building_passage') or t.get('location') == 'underground':
                    excluded['railsUndergroundOrTunnel'] += 1; continue
                rails += [{"p": ln} for ln in clip_line(pts) if len(ln) > 1]
            elif t.get('highway'):
                if t['highway'] in ('construction', 'proposed', 'raceway', 'bus_guideway'):
                    excluded['roadsConstructionOrProposed'] += 1; continue
                c = 'major' if t['highway'] in MAJOR else 'path' if t['highway'] in PATH else 'minor'
                roads += [{"p": ln, "c": c} for ln in clip_line(pts) if len(ln) > 1]

    hs = {k: sum(1 for b in buildings if b['hs'] == k) for k in ('measured', 'levels', 'estimated')}
    heights = [b['h'] for b in buildings]
    city = {
        "meta": {
            "source": ("Buildings: MLIT Project PLATEAU 3D city model, Tokyo 23 wards FY2020, "
                       "CityGML v2 (13100_tokyo23-ku_2020_citygml_4_2_op.zip), meshes "
                       + ",".join(MESHES) +
                       "; Roads/rails/water/stations: OpenStreetMap (Overpass API)"),
            "license": ("PLATEAU: PLATEAU Site Policy sec.3 (Government Standard Terms 2.0 / "
                        "CC BY 4.0 / ODC BY / ODbL, choose one; commercial use allowed). "
                        "OSM: ODbL 1.0"),
            "attribution": ("建物：国土交通省 Project PLATEAU 3D都市モデル（東京都23区・2020年度）"
                            "を加工して作成 https://www.mlit.go.jp/plateau/ ／ "
                            "道路・鉄道・水面・駅：© OpenStreetMap contributors "
                            "https://www.openstreetmap.org/copyright"),
            "area": "品川駅周辺（東京都港区・品川区、約2.6km四方）",
            "centerLat": CENTER_LAT, "centerLon": CENTER_LON,
            "bbox": {"south": BBOX[0], "west": BBOX[1], "north": BBOX[2], "east": BBOX[3]},
            "fetchedAt": datetime.now(timezone.utc).isoformat(timespec='seconds'),
            "osmDataTimestamp": osm.get('osm3s', {}).get('timestamp_osm_base'),
            "counts": {"buildings": len(buildings), "roads": len(roads), "rails": len(rails),
                       "water": len(water), "stations": len(stations),
                       "roadsByClass": {c: sum(1 for r in roads if r['c'] == c)
                                        for c in ('major', 'minor', 'path')}},
            "heightStats": {**hs, "minM": min(heights), "maxM": max(heights),
                            "meanM": round(sum(heights)/len(heights), 1),
                            "method": ("measured = PLATEAU bldg:measuredHeight; levels = "
                                       "storeysAboveGround x 3.2m; estimated = flat 6.0m fallback")},
            "notes": [
                "Coordinates: metres from centre, x=east+, z=south+ (north is -z), 0.1m rounding, equirectangular.",
                "Building polygons are exterior rings only (lod0RoofEdge unless lod0FootPrint present); centroid must be inside bbox, so edge buildings may extend slightly outside.",
                "Roads/rails clipped to bbox per segment; water polygons clipped to bbox rectangle; water <50m2 dropped.",
                "Underground/tunnel railways excluded (surface scene). Station nodes de-duplicated by name within 400m.",
                f"PLATEAU full ZIP is {size:,} bytes; only central directory + 12 meshes were Range-fetched.",
                f"Building parse stats: {stats}",
                f"OSM exclusions: {excluded}",
                "GSI (国土地理院) data was checked for licence but NOT used.",
                "See SOURCES.md for licences, URLs and the exact Overpass query.",
            ],
        },
        "buildings": buildings, "roads": roads, "rails": rails,
        "water": water, "stations": stations,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(city, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    (OUT.parent / "overpass_query.txt").write_text(q, encoding='utf-8')
    print(json.dumps(city['meta']['counts'], ensure_ascii=False))
    print(json.dumps(city['meta']['heightStats'], ensure_ascii=False))
    print("stats", stats); print("excluded", excluded)
    print("stations", stations)
    print(OUT, OUT.stat().st_size, "bytes")

if __name__ == '__main__':
    main()
