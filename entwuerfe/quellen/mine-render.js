// Entwurf Mine im Gebirge (10.x): drei Varianten A/B/C, Aufruf: node mine-render.js A|B|C|alt
const {open}=require('./lib');const VAR=process.argv[2]||'A';
(async()=>{const o=await open({vp:{width:760,height:620}});const p=o.pg;
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}';document.head.appendChild(s)});
const info=await p.evaluate((VAR)=>{const D=window.__dorf,G=D.G,{W,mtn}=D.mapInfo(),H=W,mt=Array.isArray(G.mt)?{x:G.mt[0],y:G.mt[1]}:G.mt,L=G.b[0];G.tier=6;G.baseOK=true;
 // Fuß des Gebirges in Richtung Dorf: erstes Feld ohne Berg auf der Linie Bergmitte -> Lager
 const dx=L.x-mt.x,dy=L.y-mt.y,dl=Math.hypot(dx,dy);let fx=0,fy=0;for(let t=0;t<dl;t+=.25){const x=Math.round(mt.x+dx/dl*t),y=Math.round(mt.y+dy/dl*t);if(x<2||y<2||x>W-3||y>H-3)continue;if(!(mtn[y*W+x]>.1)){fx=x;fy=y;break}}
 window.__reveal(fx,fy,14);for(let yy=fy-6;yy<=fy+6;yy++)for(let xx=fx-6;xx<=fx+6;xx++){const i=yy*W+xx;if(!(mtn[i]>.1)){D.tree[i]=0;D.rock[i]=0}}
 const ang=Math.atan2(dy,dx);window.__F={fx,fy,ang};
 if(VAR==='alt'){G.place='erzmine';let q=null;for(let r=0;r<6&&!q;r++)for(let yy=fy-r;yy<=fy+r&&!q;yy++)for(let xx=fx-r;xx<=fx+r&&!q;xx++)for(const rr of[0,1,2,3])if(D.canPlace(xx,yy,rr)){q=[xx,yy,rr];break}G.place=null;if(q){const b=D.mkB('erzmine',q[0],q[1],true,3,q[2]);b.lv5=5;D.V.rebuild(b)}return {fx,fy,q}}
 return {fx,fy,ang}},VAR);
await p.evaluate(()=>{window.__mk=(VAR)=>{if(window.__G){window.__scene.remove(window.__G);window.__G=null}const T=window.THREE,sc=window.__scene,V=window.__dorf.V,{fx,fy,ang}=window.__F,g=new T.Group();
 const M=c=>new T.MeshLambertMaterial({color:c,flatShading:true}),add=(geo,c,x,y,z,rx=0,ry=0,rz=0,s=null)=>{const m=new T.Mesh(geo,M(c));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);if(s)m.scale.set(...s);m.castShadow=true;m.receiveShadow=true;g.add(m);return m};
 const box=(w,h,d,c,x,y,z,rx,ry,rz)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz),cyl=(r1,r2,h,c,x,y,z,rx,ry,rz,n=10)=>add(new T.CylinderGeometry(r1,r2,h,n),c,x,y,z,rx,ry,rz);
 const rock=(r,x,y,z,c='#7d7a74',s=[1,.8,1])=>add(new T.DodecahedronGeometry(r,0),c,x,y,z,Math.random(),Math.random()*6,0,s);
 const W1='#5a3a22',W2='#6b4423',ST='#8d8579',ST2='#a49d90',RF='#7d3226',SL='#4a4a52',ORE='#7a4a32';
 // Grundbausteine
 const portal=(x,z,big)=>{const w=big?.9:.7,h=big?.9:.7;// gemauerter Stollenmund mit dunkler Öffnung
  for(let k=0;k<7;k++){const a=Math.PI*k/6;box(.18,.16,.3,k%2?ST:ST2,x+Math.cos(a)*w*.55,h*.55+Math.sin(a)*h*.5,z,0,0,a+Math.PI/2)}
  box(.18,h*.55,.3,ST,x-w*.55,h*.28,z);box(.18,h*.55,.3,ST2,x+w*.55,h*.28,z);
  add(new T.CylinderGeometry(w*.45,w*.45,.05,14,1,false,0,Math.PI),'#151210',x,h*.55,z+.02,Math.PI/2,0,0);box(w*.9,h*.55,.05,'#151210',x,h*.28,z+.02);
  if(big){box(.34,.26,.04,'#d9b35a',x,h*1.13,z+.12);box(.26,.18,.05,'#34506e',x,h*1.13,z+.14);for(const s of[-1,1])box(.06,.06,.4,W1,x+s*w*.3,h*.05,z+.25,0,0,0)}
  // Gleis heraus
  for(let k=0;k<6;k++)box(.5,.03,.06,W2,x,.03,z+.25+k*.22);for(const s of[-1,1])box(.025,.04,1.4,'#3a3a3a',x+s*.16,.06,z+.8)};
 const lore=(x,z,c=ORE)=>{box(.36,.2,.26,'#4a3a2a',x,.24,z);box(.32,.06,.22,c,x,.36,z);for(const s of[-1,1])for(const t of[-1,1])cyl(.06,.06,.03,'#2a2a2a',x+s*.13,.1,z+t*.14,0,0,Math.PI/2)};
 const headframe=(x,z,h,wheel)=>{for(const s of[-1,1])for(const t of[-1,1])box(.06,h,.06,W1,x+s*.32,h/2,z+t*.32,t*.08,0,-s*.08);for(let k=1;k<4;k++){const y=h*k/4;box(.7-.08*k,.04,.04,W2,x,y,z+.32-.02*k);box(.7-.08*k,.04,.04,W2,x,y,z-.32+.02*k);box(.04,.04,.7-.08*k,W2,x+.32-.02*k,y,z);box(.04,.04,.7-.08*k,W2,x-.32+.02*k,y,z)}
  for(const s of[-1,1])box(.05,Math.hypot(.6,h/2),.05,W2,x,h*.25+h*.25,z+s*.3,s*.5,0,0);
  const r=wheel||.36;add(new T.TorusGeometry(r,.04,6,20),'#3a2a1a',x,h+r*.6,z,0,Math.PI/2,0);for(let k=0;k<4;k++)box(.025,r*2,.025,'#3a2a1a',x,h+r*.6,z,k*Math.PI/4,0,0);
  // Strebe zum Haspelhaus
  box(.06,Math.hypot(h,1.1),.06,W1,x+.55,h/2,z,0,0,Math.atan2(1.1,h)*.9);box(.7,.4,.6,'#d8ccb4',x,.2,z);box(.8,.08,.7,RF,x,.44,z)};
 const kaue=(x,z,w=1,d=.7,c='#d8ccb4')=>{box(w+.06,.1,d+.06,ST,x,.05,z);box(w,.55,d,c,x,.38,z);for(const s of[-1,1]){box(w+.12,.05,d*.62,RF,x,.78,z+s*d*.25,s*.55,0,0)}box(.05,.5,.02,W1,x-w*.3,.38,z+d/2+.01);box(.05,.5,.02,W1,x+w*.3,.38,z+d/2+.01);box(w,.05,.02,W1,x,.6,z+d/2+.01);box(.18,.28,.02,'#5a3a22',x,.25,z+d/2+.015);box(.14,.14,.02,'#3d4f5e',x+w*.3,.45,z+d/2+.015);box(.08,.25,.08,'#7a6a5e',x+w*.3,.9,z)};
 const halde=(x,z,r,h)=>{add(new T.ConeGeometry(r,h,9),'#6e5a48',x,h/2,z,0,Math.random(),0);for(let k=0;k<6;k++)rock(.07,x+(Math.random()-.5)*r,h*.2,z+(Math.random()-.5)*r,'#7a4a32')};
 const felswand=(x,z,w)=>{for(let k=0;k<9;k++){const a=(k/8-.5)*w;rock(.45+Math.random()*.25,x+a,.5+Math.random()*.5,z-.35-Math.random()*.3)}for(let k=0;k<5;k++)rock(.5,x+(k/4-.5)*w*.8,1.2+Math.random()*.4,z-.8)};
 const pochwerk=(x,z)=>{kaue(x,z,.8,.6,'#c9b994');const wx=x-.5;add(new T.TorusGeometry(.34,.04,6,18),W1,wx,.4,z,0,Math.PI/2,0);for(let k=0;k<6;k++)box(.03,.03,.68,W2,wx,.4,z,k*Math.PI/6,0,0);box(.1,.06,1.2,'#3d4f5e',wx,.06,z)};
 if(VAR==='A'){felswand(0,-.45,3.4);box(1.5,1.2,.4,'#7d7a74',0,.6,-.45);portal(0,-.2,true);headframe(-1.25,.5,1.4);kaue(1.2,.85);halde(1.55,.05,.45,.5);lore(0,.85);lore(.05,1.25)}
 if(VAR==='B'){// Terrassen am Hang
  box(3.2,.35,1.3,ST,0,.18,-.55);for(let k=0;k<10;k++)box(.3,.33,.02,k%2?ST2:ST,-1.45+k*.32,.18,.11);felswand(0,-.6,3.4);
  g.children.slice(-1);const up=new T.Group();g.add(up);
  const g0=g.children.length;portal(.6,-.85,true);headframe(-.8,-.6,1.2);for(let i=g0;i<g.children.length;i++){g.children[i].position.y+=.35}
  box(.5,.04,1.1,W2,1.6,.2,.3,.32,0,0);// Rampe
  pochwerk(-.6,.85);kaue(.9,.95,.9,.6);halde(1.75,.9,.45,.5);lore(.6,.2)}
 if(VAR==='C'){felswand(-.2,-.9,3.6);portal(1.0,-1.0,false);headframe(-.5,.1,2.2,.5);kaue(-.5,1.1,1.2,.7);halde(1.5,.6,.7,.8);
  for(let k=0;k<7;k++)box(.06,.03,.3,W2,.3+k*.16,.05,.15);lore(.9,.15);pochwerk(-1.6,.6)}
 const y=V.hAt(fx+.5,fy+.5);g.position.set(fx+.5,y,fy+.5);g.rotation.y=-ang+Math.PI/2;sc.add(g);window.__G=g}});
await p.evaluate((YAW)=>{const V=window.__dorf.V,{fx,fy,ang}=window.__F;V.cam.tx=fx+.5+Math.cos(ang)*.3;V.cam.tz=fy+.5+Math.sin(ang)*.3;V.cam.d=6.5;V.cam.pitch=.75;V.cam.yaw=V.cam.yawT=YAW+Math.PI/2-ang},+(process.env.YAW||0));
for(const v of (VAR==='alle'?['A','B','C']:[VAR])){if(v!=='alt')await p.evaluate(v=>window.__mk(v),v);await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/mine_${v}.png`})}console.log(VAR,JSON.stringify(info),await p.evaluate(()=>JSON.stringify(window.__dorf.V.cam)),o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
