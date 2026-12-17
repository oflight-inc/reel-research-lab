#!/usr/bin/env python3
"""Parse ../data/city.json and check counts, ranges, heights and schema."""
import json
from pathlib import Path

p = Path(__file__).resolve().parent.parent / "data" / "city.json"
d = json.loads(p.read_text(encoding="utf-8"))
assert set(d) == {"meta", "buildings", "roads", "rails", "water", "stations"}, set(d)
for k in ("source","license","attribution","area","centerLat","centerLon","bbox",
          "fetchedAt","counts","heightStats","notes"):
    assert k in d["meta"], k

def rng(items):
    xs = [q[0] for it in items for q in it["p"]]
    zs = [q[1] for it in items for q in it["p"]]
    return f"x {min(xs):.1f}..{max(xs):.1f}  z {min(zs):.1f}..{max(zs):.1f}"

for k in ("buildings","roads","rails","water"):
    print(f"{k:10} {len(d[k]):6}  {rng(d[k])}  "
          f"points={sum(len(i['p']) for i in d[k])}")
print(f"{'stations':10} {len(d['stations']):6}  "
      + ", ".join(f"{s['name']}({s['x']:.0f},{s['z']:.0f})" for s in d["stations"]))
hs = [b["h"] for b in d["buildings"]]
print(f"heights m: min {min(hs)} max {max(hs)} mean {sum(hs)/len(hs):.1f} "
      f">=100m: {sum(h>=100 for h in hs)}  >=50m: {sum(h>=50 for h in hs)}")
print("height sources:", {k: sum(b['hs']==k for b in d['buildings'])
                          for k in ("measured","levels","estimated")})
print("road classes:", {c: sum(r['c']==c for r in d['roads']) for c in ("major","minor","path")})
assert all(len(b["p"]) >= 3 and b["h"] > 0 and b["hs"] in ("measured","levels","estimated")
           for b in d["buildings"])
assert all(len(r["p"]) >= 2 and r["c"] in ("major","minor","path") for r in d["roads"])
assert all(len(r["p"]) >= 2 for r in d["rails"])
assert all(len(w["p"]) >= 3 for w in d["water"])
assert d["meta"]["counts"]["buildings"] == len(d["buildings"])
print(f"file size: {p.stat().st_size:,} bytes")
print("OK")
