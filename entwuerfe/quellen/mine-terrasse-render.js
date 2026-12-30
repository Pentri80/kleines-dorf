// Entwurf Mine im Gebirge (10.x): drei Varianten A/B/C, Aufruf: node mine-render.js A|B|C|alt
const {open}=require('./lib');const VAR=process.argv[2]||'A';
(async()=>{const o=await open({vp:{width:760,height:620}});const p=o.pg;
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}';document.head.appendChild(s)});
const info=await p.evaluate((VAR)=>{const D=window.__dorf,G=D.G,{W,mtn}=D.mapInfo(),H=W,mt=Array.isArray(G.mt)?{x:G.mt[0],y:G.mt[1]}:G.mt,L=G.b[0];G.tier=6;G.baseOK=true;
 // Fuß des Gebirges in Richtung Dorf: erstes Feld ohne Berg auf der Linie Bergmitte -> Lager
 const dx=L.x-mt.x,dy=L.y-mt.y,dl=Math.hypot(dx,dy);let fx=0,fy=0;for(let t=0;t<dl;t+=.25){const x=Math.round(mt.x+dx/dl*t),y=Math.round(mt.y+dy/dl*t);if(x<2||y<2||x>W-3||y>H-3)continue;if(!(mtn[y*W+x]>.1)){fx=x;fy=y;break}}
 window.__reveal(fx,fy,14);for(let yy=fy-8;yy<=fy+8;yy++)for(let xx=fx-8;xx<=fx+8;xx++){const i=yy*W+xx;if(!(mtn[i]>.1)&&Math.hypot(xx-fx,yy-fy)<8||Math.hypot(xx-fx,yy-fy)<7.5){D.tree[i]=0;D.rock[i]=0}}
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
 
 // 11.x Entwurf: Terrasse in den Hang geschnitten
 const dir=[Math.cos(ang),Math.sin(ang)],cx=fx+.5-dir[0]*1.3,cz=fy+.5-dir[1]*1.3,TR=window.__terr;if(!window.__H0)window.__H0=TR.hts.slice();const H0=window.__H0,VW=TR.VW,SG=TR.SEG;
 const hO=(x,z)=>{const ix=Math.round(x*SG),iz=Math.round(z*SG);return H0[iz*VW+ix]};const loc=(x,z)=>{const dx=x-cx,dz=z-cz;return[-dx*dir[1]+dz*dir[0],dx*dir[0]+dz*dir[1]]};const wor=(lx,lz)=>[cx+lx*(-dir[1])+lz*dir[0],cz+lx*dir[0]+lz*dir[1]];
 const fw=wor(0,1.9),t=hO(fw[0],fw[1])+.02;let hb=t;for(let lx=-2.2;lx<=2.2;lx+=.5)for(let lz=-1.7;lz>=-2.6;lz-=.3){const w=wor(lx,lz);hb=Math.max(hb,hO(w[0],w[1]))}
 TR.set((x,z,h)=>{const[lx,lz]=loc(x,z);const ho=H0[Math.round(z*SG)*VW+Math.round(x*SG)];if(Math.abs(lx)<=2.25&&lz>=-1.55&&lz<=1.9)return t;const ex=Math.max(0,Math.abs(lx)-2.25),ez=lz>1.9?lz-1.9:0;if(lz>=-1.55&&(ex>0||ez>0)){const d=Math.hypot(ex,ez);if(d<1.2){const q=1-d/1.2,w=q*q*(3-2*q);return ho*(1-w)+t*w}}return null});
 const fh=Math.max(.6,hb-t+.15);
 const face=(rough)=>{if(rough){box(4.6,fh,.7,'#6f6b64',0,fh/2,-1.95);for(let k=0;k<11;k++){const a=-2.2+k*.44;rock(.32+Math.random()*.2,a,fh*(.2+Math.random()*.7),-1.6-Math.random()*.15,k%3?'#7d7a74':'#6c6862',[1,.9,.7])}for(let k=0;k<6;k++)rock(.35,-2+k*.8,fh-.05,-1.85,'#6f8a4a',[1.2,.35,1])}
  else{for(let r=0;r*.24<fh;r++)for(let k=0;k<12;k++){const w=.36+((k*7+r*3)%4)*.03;box(w,.22,.5,(k+r)%3?ST:ST2,-2.2+k*.4+(r%2)*.18,.11+r*.24,-1.75)}box(4.8,.08,.6,'#6f8a4a',0,fh+.02,-1.8);for(let k=0;k<5;k++)rock(.3,-2+k,fh+.1,-2.1,'#6f8a4a',[1.3,.4,1])}};
 const tuer=(x,z)=>{box(.12,.75,.12,W1,x-.36,.375,z);box(.12,.75,.12,W1,x+.36,.375,z);box(.95,.13,.16,W1,x,.78,z);box(.62,.68,.05,'#120c08',x,.34,z-.05);box(.8,.05,.4,W2,x,.86,z+.05,-.2,0,0)};
 const gleis=(x,z0,z1)=>{const n=Math.round((z1-z0)/.22);for(let k=0;k<n;k++)box(.46,.03,.07,W2,x,.03,z0+k*.22);for(const sx of[-1,1])box(.025,.04,z1-z0,'#3a3a3a',x+sx*.14,.06,(z0+z1)/2)};
 const schmiede=(x,z)=>{box(.7,.45,.55,'#a89c88',x,.23,z);box(.8,.07,.65,'#5a5550',x,.48,z,0,0,.08);box(.12,.35,.12,'#6b5a4e',x+.22,.65,z-.1);box(.18,.16,.12,'#3a3a3a',x-.12,.2,z+.32)};
 if(VAR==='A'){face(true);tuer(.3,-1.35);gleis(.3,-1.3,1.85);lore(.3,-.4);lore(.3,.5);kaue(-1.35,.55,1.0,.7);schmiede(1.45,-.6);halde(1.55,1.6,.4,.35);for(let k=0;k<5;k++)rock(.08,.9+Math.random()*.3,.08,1.3+Math.random()*.3,ORE);box(.03,.9,.03,W1,-1.9,.45,1.5);box(.22,.14,.01,'#7a2e24',-1.79,.83,1.5)}
 if(VAR==='B'){face(false);portal(.3,-1.35,true);gleis(.3,-1.05,1.85);lore(.3,.3);kaue(-1.35,.5,1.0,.7);schmiede(1.45,-.6);pochwerk(-1.35,1.45);halde(1.55,1.6,.4,.35);for(const sx of[-1,1]){box(.03,.22,.03,'#2a2622',.3+sx*.75,.7,-1.15);box(.09,.1,.09,'#e8c66a',.3+sx*.75,.84,-1.12)}}
 if(VAR==='C'){face(true);tuer(.6,-1.35);gleis(.6,-1.3,1.85);lore(.6,.2);headframe(-1.2,-.6,1.5);kaue(-1.35,1.0,.9,.6);halde(1.55,1.6,.4,.35);schmiede(1.6,.1)}
 g.position.set(cx,t,cz);g.rotation.y=-ang+Math.PI/2;sc.add(g);window.__G=g}});
await p.evaluate((YAW)=>{const V=window.__dorf.V,{fx,fy,ang}=window.__F;V.cam.tx=fx+.5-Math.cos(ang)*.9;V.cam.tz=fy+.5-Math.sin(ang)*.9;V.cam.d=7.5;V.cam.pitch=.72;V.cam.yaw=V.cam.yawT=YAW+Math.PI/2-ang},+(process.env.YAW||0));
for(const v of (VAR==='alle'?['A','B','C']:[VAR])){if(v!=='alt')await p.evaluate(v=>window.__mk(v),v);await p.waitForTimeout(2500);await p.screenshot({path:`/tmp/mine_${v}.png`})}console.log(VAR,JSON.stringify(info),await p.evaluate(()=>JSON.stringify(window.__dorf.V.cam)),o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
