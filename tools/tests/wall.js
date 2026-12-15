const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:1200,height:760}});const pg=o.pg;await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=6;for(const b of G.b)if(b.type==='rathaus')b.lvl=3;G.stock.Stein=600;G.stock.Bretter=400;G.stock.Holz=300;G.stock.Eisen=50;
 // Bereich mit etwas Wald suchen: 16x10, Bäume erlaubt
 const okW=i=>{const x=i%W,y=i/W|0;return window.__road.ok(i)||D.tree[i]>0};let pk=null,bestT=-1;
 for(let y=10;y<80;y++)for(let x=10;x<76;x++){let ok=true,t=0;for(let k=0;k<16&&ok;k++)for(let j=0;j<8&&ok;j++){const i=(y+j)*W+x+k;if(!(D.canPlace&&true))ok=false;if(D.occ[i]||D.yard[i]||D.field[i]>=0||D.rock[i]||!window.__seenCount)ok=ok}if(!ok)continue}
 return 1});
// einfacher: Gelände direkt präparieren
const s=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;let pk=null;for(let y=10;y<80&&!pk;y++)for(let x=10;x<74&&!pk;x++){let ok=true;for(let k=0;k<18&&ok;k++)for(let j=0;j<9&&ok;j++){const i=(y+j)*W+x+k;if(D.occ[i]||D.yard[i]||D.field[i]>=0||D.rock[i]||window.__dorf.V&&false)ok=false;if(!window.__road.ok(i)&&!(D.tree[i]>0))ok=false}if(ok)pk=[x,y]}
 const[x0,y0]=pk;for(let j=0;j<9;j++){const i=(y0+j)*W+x0+8;window.__pave[i]=1;window.__road.proad[i]=1}D.V.terrDirty=true;
 // einige Bäume auf die Mauerlinie setzen
 for(let k=2;k<6;k++)D.tree[(y0+4)*W+x0+k]=1.2;
 startRoad('wall');RD.lv=2;RD.strokes=[[[x0+.5,y0+4.5],[x0+15.5,y0+4.5]]];rdPrev();const txt=document.getElementById('place').innerText;document.getElementById('rOk').click();endRoad();
 const line=[];for(let k=0;k<16;k++)line.push((y0+4)*W+x0+k);const q=window.__road;
 const st=[];for(let n=0;n<30;n++){for(let i=0;i<500;i++)D.update(.05);st.push(line.filter(i=>window.__wl&&0).length)}
 return {x0,y0,txt:txt.replace(/\n/g,' | ').slice(0,400)}});
console.log(s);
const r2=await pg.evaluate(([x0,y0])=>{const D=window.__dorf,G=D.G,W=96;const line=[];for(let k=0;k<16;k++)line.push((y0+4)*W+x0+k);const P=window.__wall;
 return {built:line.map(i=>P.wl[i]).join(''),queued:line.map(i=>P.wq[i]).join(''),trees:line.map(i=>D.tree[i]>0?1:0).join(''),gate:P.wl[(y0+4)*W+x0+8],
  pathThroughGate:!!D.fp((y0+1)*W+x0+8,(y0+7)*W+x0+8),pathBlocked:D.fp((y0+1)*W+x0+3,(y0+7)*W+x0+3)?D.fp((y0+1)*W+x0+3,(y0+7)*W+x0+3).length:0}},[s.x0,s.y0]);
console.log(r2,'errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
