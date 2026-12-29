// Entwurf 10.0: Wege bündeln (p0/p1) und Ortskern zeichnen (k1 Platz + Bauplätze, k2 Häuserzeilen)
const {open}=require('./lib');
const V=process.argv[2]||'k1';
(async()=>{const o=await open({vp:{width:820,height:820}});const p=o.pg;
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}';document.head.appendChild(s)});
await p.evaluate((V)=>{const D=window.__dorf,G=D.G,W=D.mapInfo().W,P=window.__pave,T=D.tree,R=D.rock,WE=window.__wear,WA=window.__waterA();G.tier=6;G.baseOK=true;window.__PVA=true;
 const L=G.b[0];let C=null;for(let rr=6;rr<30&&!C;rr++)for(let a=0;a<24&&!C;a++){const cx=Math.round(L.x+Math.cos(a/24*6.28)*rr),cy=Math.round(L.y+Math.sin(a/24*6.28)*rr);let ok=true;for(let dy=-19;dy<=19&&ok;dy++)for(let dx=-19;dx<=19&&ok;dx++){const x=cx+dx,y=cy+dy;if(x<2||y<2||x>=W-2||y>=W-2||WA[y*W+x]||D.mapInfo().mtn[y*W+x])ok=false}if(ok)C=[cx,cy]}
 const[cx,cy]=C;for(let dy=-20;dy<=20;dy++)for(let dx=-20;dx<=20;dx++){const i=(cy+dy)*W+cx+dx;T[i]=0;R[i]=0;WE[i]=0}window.__reveal(cx,cy,26);
 const mk=(t,x,y,r,lv)=>{const b=D.mkB(t,cx+x,cy+y,true,lv||1,r||0);b.built=true;return b};
 const pv=(x,y,v)=>{const i=(cy+y)*W+cx+x;if(!D.occ[i])P[i]=v||1};const we=(x,y,v)=>{const i=(cy+y)*W+cx+x;if(i>=0&&!D.occ[i])WE[i]=Math.max(WE[i],v)};
 if(V==='p0'||V==='p1'){
  const F=[[-13,-12,0],[-2,-14,0],[10,-12,0],[-15,0,1],[13,-1,3],[-12,10,2],[0,12,2],[12,11,2]];
  for(const[x,y,r]of F)mk(x%2?'wohnhaus':'bauer',x,y,r,3);mk('lager',-1,-1,0,2);mk('brunnen',4,4,0,2);
  const pts=F.map(([x,y])=>[x+1,y+1]);
  if(V==='p0'){// heute: breite, ausgelaufene Flächen
   let s=3;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
   for(const[x,y]of pts){for(let k=0;k<=30;k++){const t=k/30,px=x+(0-x)*t,py=y+(0-y)*t;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const d=Math.hypot(dx,dy);if(d<2.4+rnd()*1.2)we(Math.round(px+dx),Math.round(py+dy),260-d*25)}}}
   for(let dy=-7;dy<=7;dy++)for(let dx=-8;dx<=8;dx++)if(Math.hypot(dx,dy*1.2)<7+rnd()*2)we(dx,dy,280);
  }else{// neu: schmale, gebündelte Pfade (Hauptpfad + Abzweige)
   const lineTo=(a,b,w,ben)=>{for(let k=0;k<=60;k++){const t=k/60,px=a[0]+(b[0]-a[0])*t+Math.sin(t*Math.PI)*ben,py=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*ben*.6;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(Math.hypot(dx,dy)<=w)we(Math.round(px+dx),Math.round(py+dy),w>.9?250:200)}}};
   const hub=[0,0];lineTo([-16,-4],[17,-3],1,1.5);lineTo([-1,-16],[1,15],1,-1.2);
   for(const q of pts){const tgt=Math.abs(q[0])>Math.abs(q[1])?[q[0]>0?9:-9,-3.5]:[0.5,q[1]>0?7:-8];lineTo(q,tgt,.5,.8)}
  }
 }else{
  // freier Straßenmarkt (Linsenform) – vom Spieler gezogen
  const hw=x=>Math.abs(x)<=4?3:2;
  for(let x=-11;x<=10;x++)for(let y=-hw(x);y<=hw(x);y++)pv(x,y);
  for(let x=-18;x<=-11;x++){pv(x,0);pv(x,1)}for(let x=11;x<=12;x++)for(let y=-2;y<=2;y++)pv(x,y);for(let x=16;x<=19;x++){pv(x,0);pv(x,1)}for(let y=-16;y<=-3;y++){pv(1,y);pv(2,y)}for(let y=3;y<=16;y++){pv(-3,y);pv(-2,y)}
  const slots=[];for(let x=-11;x<=9;x+=2){if(x===1)continue;const t=-Math.max(hw(x),hw(x+1))-2,b=Math.max(hw(x),hw(x+1))+1;slots.push([x,t,0]);if(x!==-3)slots.push([x,b,2])}
  if(V==='k1'){const sc=window.__scene,THREE=window.THREE,g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:0xf2c14e,transparent:true,opacity:.45,depthWrite:false}),e=new THREE.MeshBasicMaterial({color:0xf2c14e,transparent:true,opacity:.95,depthWrite:false});
   for(const[x,y]of slots){const px=cx+x+1,pz=cy+y+1,h=D.V.hAt?D.V.hAt(px,pz):0;const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.8),m);pl.rotation.x=-Math.PI/2;pl.position.set(px,h+.06,pz);g.add(pl);const rg=new THREE.Mesh(new THREE.RingGeometry(.88,.98,4,1),e);rg.rotation.x=-Math.PI/2;rg.rotation.z=Math.PI/4;rg.scale.set(1.28,1.28,1);rg.position.set(px,h+.07,pz);g.add(rg)}
   sc.add(g);mk('rathaus',13,-1,3,3);mk('kirche',-15,-7,1,3);
   // alte Höfe drumherum
   mk('wohnhaus',-12,8,0,3);mk('bauer',8,9,2,3);mk('wohnhaus',8,-12,2,3);mk('bauer',-10,-15,0,3);
  }else{for(const[x,y,r]of slots)mk('stadthaus',x,y,r,2+((x+20)%3===0?1:0));mk('rathaus',13,-1,3,3);mk('kirche',-15,-7,1,3);mk('zierbrunnen',-1,-1,0,1);
   mk('wohnhaus',-12,8,0,3);mk('bauer',8,9,2,3);mk('wohnhaus',8,-12,2,3);mk('bauer',-10,-15,0,3)}
 }
 window.__C=C},V);
await p.waitForTimeout(400);await p.evaluate(()=>{const D=window.__dorf;for(let i=0;i<120;i++)D.update(.25);D.V.terrDirty=true});
await p.evaluate(()=>{const V=window.__dorf.V,C=window.__C;V.cam.tx=C[0]+.5;V.cam.tz=C[1]+3;V.cam.d=44;V.cam.pitch=1.05});
if(V==='k2')await p.evaluate(()=>{const bm=window.__bm,G=window.__dorf.G;for(const b of G.b){if(b.type!=='stadthaus')continue;const m=bm.get?bm.get(b.ix)||bm.get(b):bm[b.ix];const g=m&&(m.g||m);if(g&&g.scale){const r=(b.r|0)%2;if(r===0)g.scale.x*=1.3;else g.scale.z*=1.3}}});await p.waitForTimeout(4000);await p.screenshot({path:`/tmp/town2_${V}.png`});console.log(V,o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
