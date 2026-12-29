// Entwürfe Dorf → Städtchen: Vorher, A (geordnetes Pflaster), B (Ringe), C (Marktplatz)
const {open}=require('./lib');
const V=process.argv[2]||'vorher';
(async()=>{const o=await open({vp:{width:820,height:820}});const p=o.pg;
await p.evaluate(()=>{const s=document.createElement('style');s.textContent='#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}';document.head.appendChild(s)});
const r=await p.evaluate((V)=>{const D=window.__dorf,G=D.G,W=D.mapInfo().W,P=window.__pave,T=D.tree,R=D.rock;G.tier=6;G.baseOK=true;window.__PVA=V!=='vorher';
 const L=G.b[0];const sn=window.__seenA?window.__seenA():null;
 // freie Fläche suchen
 let C=null;for(let rr=6;rr<30&&!C;rr++)for(let a=0;a<24&&!C;a++){const cx=Math.round(L.x+Math.cos(a/24*6.28)*rr),cy=Math.round(L.y+Math.sin(a/24*6.28)*rr);let ok=true;for(let dy=-19;dy<=19&&ok;dy++)for(let dx=-19;dx<=19&&ok;dx++){const x=cx+dx,y=cy+dy;if(x<2||y<2||x>=W-2||y>=W-2){ok=false;break}if(window.__waterA()[y*W+x]||D.mapInfo().mtn&&D.mapInfo().mtn[y*W+x])ok=false}if(ok)C=[cx,cy]}
 if(!C)C=[L.x+14,L.y+14];const[cx,cy]=C;
 for(let dy=-20;dy<=20;dy++)for(let dx=-20;dx<=20;dx++){const i=(cy+dy)*W+cx+dx;T[i]=0;R[i]=0;if(sn)sn[i]=1;D.field&&(D.field[i]=-1)}
 window.__reveal(cx,cy,26);
 const mk=(t,x,y,r,lv)=>{const b=D.mkB(t,x,y,true,lv||1,r||0);b.built=true;return b};
 const pv=(x,y,v)=>{const i=(cy+y)*W+cx+x;if(!D.occ[i])P[i]=v||1};
 const H=(x,y,r,lv)=>mk('wohnhaus',cx+x,cy+y,r,lv||3);
 if(V==='vorher'||V==='a'){
  mk('rathaus',cx-1,cy-1,0,3);mk('markt',cx+5,cy-2,0,1);mk('kirche',cx-8,cy-4,0,3);
  // Häuserkreis (Stadthäuser) im Südosten
  for(let k=0;k<4;k++){mk('stadthaus',cx+6+k*2,cy+5,0,2);mk('stadthaus',cx+6+k*2,cy+12,2,2)}for(let k=0;k<2;k++){mk('stadthaus',cx+5,cy+7+k*2,3,2);mk('stadthaus',cx+14,cy+7+k*2,1,2)}
  // Dorfhäuser mit Gärten rundum
  H(-14,-6,1);H(-14,2,1);H(-9,5,0);H(-3,6,0);H(0,12,0);H(-8,12,0);H(-14,10,1);H(4,-11,2);H(-4,-12,2);H(11,-10,2);H(16,-3,3);
  mk('bauer',cx-17,cy-15,0,3);mk('bauer',cx+14,cy+16,2,3);mk('brunnen',cx+2,cy+3,0,2);
  if(V==='vorher'){// Fleck: Abnutzungsform
   let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let y=-9;y<=12;y++)for(let x=-12;x<=15;x++){const d=Math.hypot(x*.9,y*1.1)+rnd()*4.5-2;if(d<10.5&&!(Math.hypot(x-1,y-5)<2.6))pv(x,y)}
  }else{// A: klare Kanten – Platz zwischen Kirche/Rathaus/Markt + gerade Gassen
   for(let y=-6;y<=3;y++)for(let x=-10;x<=10;x++)pv(x,y);for(let y=4;y<=14;y++){pv(3,y);pv(4,y)}for(let x=-16;x<=-11;x++){pv(x,-1);pv(x,0)}for(let x=11;x<=18;x++){pv(x,2);pv(x,3)}for(let y=-14;y<=-7;y++){pv(0,y);pv(1,y)}for(let x=5;x<=14;x++)pv(x,4);
   for(let y=13;y<=14;y++)for(let x=5;x<=16;x++)pv(x,y);
  }
 }else if(V==='b'){// Ringe: innen Stadt, dann Bürger mit Vorgarten, außen Höfe
  mk('rathaus',cx-1,cy-1,0,3);mk('markt',cx+5,cy-2,0,1);mk('kirche',cx-8,cy-4,0,3);
  for(let k=0;k<4;k++){mk('stadthaus',cx-6+k*2,cy+5,0,2);mk('stadthaus',cx+3+k*2,cy+5,0,2)}for(let k=0;k<3;k++){mk('stadthaus',cx-6+k*2,cy-8,2,2);mk('stadthaus',cx+4+k*2,cy-8,2,2)}
  mk('eckhaus',cx+11,cy+5,0,2);mk('buergerhaus',cx+11,cy-1,1,2);mk('buergerhaus',cx-12,cy+1,3,2);
  for(let y=-6;y<=3;y++)for(let x=-10;x<=10;x++)pv(x,y);for(let y=4;y<=8;y++){pv(1,y);pv(2,y)}for(let y=-12;y<=-7;y++){pv(0,y);pv(1,y)}
  // mittlerer Ring: Kiesgassen + Häuser mit kleinen Gärten
  for(let x=-15;x<=16;x++){pv(x,9,2);}for(let y=-12;y<=9;y++){pv(-15,y,2);pv(16,y,2)}
  H(-10,11,0);H(-4,11,0);H(4,11,0);H(10,11,0);H(-19,-4,1);H(-19,4,1);H(19,-4,3);H(19,4,3);H(-8,-14,2);H(6,-14,2);
  // außen Höfe mit großen Gärten
  mk('bauer',cx-18,cy-17,0,3);mk('bauer',cx+15,cy+15,2,3);mk('bauer',cx-17,cy+14,0,3);mk('brunnen',cx-3,cy+1,0,3);
 }else{// C: Marktplatz als Herz
  for(let y=-5;y<=5;y++)for(let x=-7;x<=7;x++)pv(x,y);
  mk('rathaus',cx-1,cy-9,0,3);mk('kirche',cx-13,cy-4,1,3);
  // Stadthäuser säumen den Platz
  for(let k=0;k<4;k++){mk('stadthaus',cx-7+k*2,cy+6,2,2);mk('stadthaus',cx+1+k*2,cy+6,2,2)}for(let k=0;k<3;k++){mk('stadthaus',cx+8,cy-5+k*2,3,2)}mk('eckhaus',cx+8,cy+6,2,2);mk('eckhaus',cx+3,cy-8,0,2);
  mk('zierbrunnen',cx-1,cy-1,0,1);mk('markt',cx-6,cy-3,0,1);
  for(let y=-9;y<=-6;y++)for(let x=-3;x<=3;x++)pv(x,y);for(let y=6;y<=16;y++){pv(0,y);pv(1,y)}for(let x=-19;x<=-8;x++){pv(x,0);pv(x,1)}for(let x=10;x<=19;x++){pv(x,0);pv(x,1)}
  H(-12,10,0);H(-6,12,0);H(5,12,0);H(11,11,0);H(-18,-8,1);H(16,-7,3);H(12,-13,2);H(-7,-15,2);
  mk('bauer',cx-18,cy+15,0,3);mk('bauer',cx+15,cy+15,2,3);
 }
 window.__C=C;return C},V);
await p.waitForTimeout(500);
await p.evaluate(()=>{const D=window.__dorf;for(let i=0;i<40;i++)D.update(.25);window.__dorf.planDirty&&window.__dorf.planDirty()});
await p.evaluate(()=>{const V=window.__dorf.V,C=window.__C;V.cam.tx=C[0]+.5;V.cam.tz=C[1]+3;V.cam.d=46;V.cam.pitch=1.05});
await p.waitForTimeout(3500);
await p.screenshot({path:`/tmp/town_${V}.png`});console.log(V,r,o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
