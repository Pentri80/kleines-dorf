// Rendert alle Gebäudemodelle (je Stufe, vorne/hinten) nach modelle/*.webp und schreibt modelle/liste.json
// Aufruf: node tools/render-modelle.js  (braucht playwright + three@0.128 in node_modules)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'modelle'),THREE_JS=process.env.THREE_JS||path.join(ROOT,'three.min.js');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=swiftshader']});
const p=await b.newPage({viewport:{width:600,height:600}});await p.addInitScript(()=>{try{localStorage.setItem('kd_tips','0');localStorage.removeItem('kleinesdorf1')}catch(e){}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/three\.min\.js/,r=>r.fulfill({body:fs.readFileSync(THREE_JS),contentType:'text/javascript'}));
await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForTimeout(2500);if(!await p.evaluate(()=>!!window.__dorf)){console.log('kein __dorf',errs);process.exit(1)}
const list=await p.evaluate(()=>{const D=window.__dorf,TH=THREE,{CATS,B,FP}=D,{model,bigF}=window.__mdl;
 const cv=document.createElement('canvas');const R=new TH.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1200,900,false);R.setClearColor(0x000000,0);R.shadowMap.enabled=true;
 const sc=new TH.Scene();sc.add(new TH.HemisphereLight(0xfff6e6,0x7a6a4a,.72));const dl=new TH.DirectionalLight(0xfff1d6,.85);dl.position.set(-4,9,6);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);Object.assign(dl.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sc.add(dl);
 const gr=new TH.Mesh(new TH.CircleGeometry(3.4,48),new TH.MeshLambertMaterial({color:0x77a04f}));gr.rotation.x=-Math.PI/2;gr.position.y=-.02;gr.receiveShadow=true;sc.add(gr);
 const cam=new TH.PerspectiveCamera(30,1200/900,.1,100);const c2=document.createElement('canvas'),x2=c2.getContext('2d'),c3=document.createElement('canvas');c3.width=720;c3.height=540;const x3=c3.getContext('2d');x3.imageSmoothingQuality='high';
 const crop=()=>{c2.width=cv.width;c2.height=cv.height;x2.clearRect(0,0,c2.width,c2.height);x2.drawImage(cv,0,0);const D=x2.getImageData(0,0,c2.width,c2.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c2.height;y++)for(let x=0;x<c2.width;x++)if(D[(y*c2.width+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  let w=x1-x0+1,h=y1-y0+1;const pad=.06;let W2=w*(1+2*pad),H2=h*(1+2*pad);if(W2/H2<4/3)W2=H2*4/3;else H2=W2*3/4;const cx=(x0+x1)/2,cy=(y0+y1)/2;x3.clearRect(0,0,720,540);x3.drawImage(c2,cx-W2/2,cy-H2/2,W2,H2,0,0,720,540);return c3.toDataURL('image/webp',.86)};const out=[];
 const lvls=t=>t==='lager'?[0,1,2,3]:(B[t].w||t==='wohnhaus'||t==='stadthaus'||t==='buergerhaus'||t==='patrizier'||t==='scheune')?[1,2,3]:[1];
 const types=[['Lager',['lager']],...CATS];
 for(const[cat,ts]of types)for(const t of ts){if(!B[t])continue;const F=FP[t]||[2,2],big=bigF(F);const e={t,n:B[t].n,cat,fp:F,img:[]};
  for(const L of lvls(t)){const m=model(t,L,big);m.g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});if(m.sign)m.sign.visible=false;sc.add(m.g);m.g.updateMatrixWorld(true);
   const bb=new TH.Box3().setFromObject(m.g),bm=bb.clone(),s0=bb.getSize(new TH.Vector3()),gR=Math.max(s0.x,s0.z)*.6+.35,c0=bb.getCenter(new TH.Vector3());bb.expandByPoint(new TH.Vector3(c0.x-gR,0,c0.z-gR));bb.expandByPoint(new TH.Vector3(c0.x+gR,0,c0.z+gR));const c=bb.getCenter(new TH.Vector3()),sz=bb.getSize(new TH.Vector3()),r=Math.max(sz.x,sz.z)*.5,d=Math.max(r/Math.sin(17*Math.PI/180),sz.y/Math.tan(15*Math.PI/180)*.6);
   gr.scale.setScalar(gR/3.4);gr.position.x=c0.x;gr.position.z=c0.z;const views=[];
   for(const[ax,az]of[[.55,1],[-.6,-1]]){const dir=new TH.Vector3(ax,.62,az).normalize();const pts=[];for(const X of[bm.min.x,bm.max.x])for(const Y of[bm.min.y,bm.max.y])for(const Z of[bm.min.z,bm.max.z])pts.push(new TH.Vector3(X,Y,Z));for(let k=0;k<24;k++)pts.push(new TH.Vector3(c0.x+Math.cos(k/24*6.283)*gR,0,c0.z+Math.sin(k/24*6.283)*gR));let lo=.5,hi=60;for(let it=0;it<30;it++){const dm=(lo+hi)/2;cam.position.copy(c).addScaledVector(dir,dm);cam.lookAt(c);cam.updateMatrixWorld();let ok=true;for(const q of pts){const v=q.clone().project(cam);if(Math.abs(v.x)>.9||Math.abs(v.y)>.9){ok=false;break}}if(ok)hi=dm;else lo=dm}cam.position.copy(c).addScaledVector(dir,hi);cam.lookAt(c);R.render(sc,cam);views.push(crop())}
   sc.remove(m.g);e.img.push({L,views})}
  out.push(e)}
 return out});
fs.mkdirSync(OUT,{recursive:true});const meta=[];
for(const e of list){const m={t:e.t,n:e.n,cat:e.cat,fp:e.fp,lv:[]};for(const{L,views}of e.img){views.forEach((u,k)=>fs.writeFileSync(path.join(OUT,`${e.t}-${L}-${k?'hinten':'vorne'}.webp`),Buffer.from(u.split(',')[1],'base64')));m.lv.push(L)}meta.push(m)}
const ver=(fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/Version ([\d.]+)/)||[])[1]||'?';fs.writeFileSync(path.join(OUT,'liste.json'),JSON.stringify({version:ver,stand:new Date().toISOString().slice(0,10),b:meta}));console.log(meta.length,'Gebäude',errs);await b.close()})();
