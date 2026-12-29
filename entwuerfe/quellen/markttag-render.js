const {open}=require('./lib');const V=process.argv[2]||'zu';
(async()=>{const o=await open({vp:{width:700,height:620}});const p=o.pg;
await p.evaluate((V)=>{window.__MKC=V==='zu';window.__MKO=V!=='zu';const s=document.createElement('style');s.textContent='#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}';document.head.appendChild(s)},V);
await p.evaluate((V)=>{const D=window.__dorf,G=D.G,W=D.mapInfo().W,P=window.__pave;G.tier=6;G.baseOK=true;window.__PVA=true;const L=G.b[0];const cx=L.x+1,cy=L.y+9;for(let dy=-6;dy<=6;dy++)for(let dx=-7;dx<=7;dx++){const i=(cy+dy)*W+cx+dx;D.tree[i]=0;D.rock[i]=0;P[i]=1}
 const m=D.mkB('markt',cx-2,cy-2,true,3,0);m.built=true;m.lv5=5;window.__C=[cx,cy];
 // Leute
 const n=V==='zu'?3:14;for(let k=0;k<n;k++){const s=D.mkS(cx,cy,{age:25+k});}
 if(V==='haendler'){window.__HW=1}},V);
await p.evaluate(()=>{const D=window.__dorf,G=D.G;D.V.rebuild&&G.b.filter(b=>b.type==='markt').forEach(b=>D.V.rebuild(b));for(let i=0;i<10;i++)D.update(.25);const C=window.__C;
 for(const s of G.s.slice(-14)){const a=Math.random()*6.28,r=1.2+Math.random()*1.6;s.x=(C[0]+.5+Math.cos(a)*r)*32;s.y=(C[1]+.5+Math.sin(a)*r)*32}
 if(window.__HW){const T=window.THREE,sc=window.__scene,g=new T.Group(),M=c=>new T.MeshLambertMaterial({color:c});const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);g.add(m)};box(1.2,.12,.6,'#7a5a3a',0,.35,0);box(1.2,.25,.04,'#8a6a44',0,.5,.3);box(1.2,.25,.04,'#8a6a44',0,.5,-.3);const cv=new T.Mesh(new T.CylinderGeometry(.42,.42,1.1,12,1,true,0,Math.PI),M('#efe4c8'));cv.material.side=T.DoubleSide;cv.rotation.z=Math.PI/2;cv.rotation.y=0;cv.position.set(0,.62,0);cv.rotation.set(0,0,Math.PI/2);cv.rotation.x=0;g.add(cv);for(const[x,z]of[[-.42,.34],[.42,.34],[-.42,-.34],[.42,-.34]]){const w=new T.Mesh(new T.CylinderGeometry(.18,.18,.05,12),M('#5a3a22'));w.rotation.x=Math.PI/2;w.position.set(x,.18,z);g.add(w)}box(.04,.04,.6,'#6b4423',.85,.3,0);const mk=new T.Mesh(new T.BoxGeometry(.7,.03,.5),M('#c0392b'));mk.position.set(-.3,.72,.62);mk.rotation.x=.3;g.add(mk);box(.5,.08,.3,'#8a6a44',-.3,.32,.75);for(let k=0;k<3;k++){const b=new T.Mesh(new T.SphereGeometry(.06,6,5),M(['#c9a227','#8a3a8a','#c0283a'][k]));b.position.set(-.45+k*.15,.4,.75);g.add(b)}
  const C=window.__C,y=window.__dorf.V.hAt?window.__dorf.V.hAt(C[0]+3.6,C[1]+3.2):0;g.scale.setScalar(.6);g.position.set(C[0]+2.9,y+.02,C[1]+2.6);g.rotation.y=.6;sc.add(g)}});
await p.evaluate(()=>{const V=window.__dorf.V,C=window.__C;V.cam.tx=C[0]+.8;V.cam.tz=C[1]+.6;V.cam.d=7.5;V.cam.pitch=1.0});
await p.waitForTimeout(3500);await p.screenshot({path:`/tmp/markt_${V}.png`});console.log(V,o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
