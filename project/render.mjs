// Deterministic headless-Chrome renderer. No network access: project files and
// the locally installed three.js build are served from 127.0.0.1 only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const config=JSON.parse(fs.readFileSync(path.join(root,'config.json'),'utf8'));
const threePath=path.resolve(root,'../../../../tools/js-libs/node_modules/three/build/three.module.js');
const require=createRequire('/home/hatch/workspace/tools/claude-animation-base/package.json');
const puppeteer=require('puppeteer-core');
function findChrome(){
  if(process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const base='/dev/shm/hf-cache/chrome/chrome-headless-shell';
  if(fs.existsSync(base)) for(const v of fs.readdirSync(base)){
    const p=path.join(base,v,'chrome-headless-shell-linux64/chrome-headless-shell');
    if(fs.existsSync(p)) return p;
  }
  throw new Error('Headless Chrome not found. Run the HyperFrames browser ensure step in ~/workspace/tools/hyperframes/NOTES.md');
}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.css':'text/css'};
const server=http.createServer((req,res)=>{
  const url=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const file=url==='/three.module.js'?threePath:url==='/three.core.js'?path.join(path.dirname(threePath),'three.core.js'):path.join(root,url==='/'?'index.html':url);
  if(!file.startsWith(root)&&!file.startsWith(path.dirname(threePath))){res.writeHead(403).end();return}
  fs.readFile(file,(e,d)=>{if(e){res.writeHead(404).end();return}res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream','cache-control':'no-store'}).end(d)});
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
const launchStart=Date.now();
const browser=await puppeteer.launch({executablePath:findChrome(),headless:true,args:[
  '--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader',
  '--enable-unsafe-swiftshader','--hide-scrollbars','--force-device-scale-factor=1','--disable-extensions']});
const page=await browser.newPage();
page.on('pageerror',e=>console.error('PAGE ERROR',e));
page.on('console',m=>{if(m.type()==='error')console.error('PAGE',m.text())});
await page.setViewport({width:config.meta.width,height:config.meta.height,deviceScaleFactor:1});
await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:'load',timeout:120000});
await page.waitForFunction(()=>window.__ready===true,{timeout:120000});
const readyMs=Date.now()-launchStart;
console.log(JSON.stringify({readyMs,stats:await page.evaluate(()=>window.__stats)}));

const mode=process.argv[2]||'preview';
if(mode==='preview'){
  const times=(process.argv[3]||'1,7,13,18,24,32,38,43').split(',').map(Number);
  const out=path.join(root,'frames-check'); fs.mkdirSync(out,{recursive:true});
  for(const t of times){
    const s=Date.now(); const info=await page.evaluate(x=>window.renderAt(x),t);
    const renderMs=Date.now()-s; const c=Date.now();
    const file=path.join(out,`preview-${String(t).replace('.','_')}s.jpg`);
    await page.screenshot({path:file,type:'jpeg',quality:94});
    console.log(JSON.stringify({t,renderMs,captureMs:Date.now()-c,file,info}));
  }
} else if(mode==='full'){
  const output=path.resolve(process.argv[3]||path.join(root,'render/silent.mp4'));
  fs.mkdirSync(path.dirname(output),{recursive:true});
  const frames=Math.round(config.meta.duration*config.meta.fps);
  const ff=spawn('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(config.meta.fps),'-i','-',
    '-an','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-r',String(config.meta.fps),
    '-movflags','+faststart',output],{stdio:['pipe','inherit','inherit']});
  const ffDone=new Promise((resolve,reject)=>ff.on('close',c=>c===0?resolve():reject(new Error(`ffmpeg exited ${c}`))));
  const start=Date.now(); let renderMs=0,captureMs=0,bytes=0;
  for(let i=0;i<frames;i++){
    const t=i/config.meta.fps; let s=Date.now();
    await page.evaluate(x=>window.renderAt(x),t); renderMs+=Date.now()-s; s=Date.now();
    const buf=await page.screenshot({type:'jpeg',quality:94}); captureMs+=Date.now()-s; bytes+=buf.length;
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
    if(i%150===0||i===frames-1) console.log(`frame ${i+1}/${frames} elapsed=${((Date.now()-start)/1000).toFixed(1)}s`);
  }
  ff.stdin.end(); await ffDone;
  const result={output,frames,fps:config.meta.fps,duration:config.meta.duration,readyMs,
    wallMs:Date.now()-start,renderEvaluateMs:renderMs,captureMs,jpegBytes:bytes,
    outputBytes:fs.statSync(output).size,finishedAt:new Date().toISOString()};
  fs.writeFileSync(path.join(root,'render/full-render.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result,null,2));
} else throw new Error(`unknown mode ${mode}`);
await browser.close(); server.close();
