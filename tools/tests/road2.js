const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
console.log(await town(pg));
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G;G.tut=-1;for(let i=0;i<1000;i++)D.update(.05);
 // gerade Straße im freien Gelände suchen: Reihe y, x von a bis a+14
 const W=96;let pick=null;for(let y=30;y<70&&!pick;y++)for(let x=20;x<70&&!pick;x++){let ok=true;for(let k=0;k<14;k++){const i=y*W+x+k;if(!window.__road.ok(i))ok=false}if(ok)pick=[x,y]}
 const T=[];for(let k=0;k<14;k++)T.push(pick[1]*W+pick[0]+k);
 // über das Werkzeug-API planen
 startRoad();RD.strokes=[[[pick[0]+.5,pick[1]+.5],[pick[0]+13.5,pick[1]+.5]]];rdPrev();const pv=RD.prev.map(([i,ok])=>ok);document.getElementById('rOk').click();endRoad();
 const st=[];for(let k=0;k<40;k++){for(let i=0;i<500;i++)D.update(.05);st.push(T.filter(i=>window.__pave[i]).length+'/'+T.filter(i=>window.__road.rplan[i]).length)}
 return {pick,pv:pv.join(''),st:st.join(' '),rr:T.filter(i=>window.__road.proad[i]).length,stein:G.stock.Stein}});
console.log(r,'errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
