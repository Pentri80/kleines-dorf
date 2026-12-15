const {open}=require('./lib'),town=require('./town');(async()=>{let o=await open();await town(o.pg);
const a=await o.pg.evaluate(()=>{const D=window.__dorf;let pick=null;for(let y=10;y<85&&!pick;y++)for(let x=10;x<85&&!pick;x++){let ok=true;for(let k=0;k<10;k++)if(!window.__road.ok(y*96+x+k))ok=false;if(ok)pick=[x,y]}
 startRoad();RD.strokes=[[[pick[0]+.5,pick[1]+.5],[pick[0]+9.5,pick[1]+.5]]];rdPrev();document.getElementById('rOk').click();endRoad();window.__road.proad[5000]=1;window.save();return {n:window.__road.n,s:localStorage.getItem('kleinesdorf1')}});
await o.close();o=await open({save:a.s,vp:{width:844,height:390}});
const b=await o.pg.evaluate(()=>({n:window.__road.n,pr:window.__road.proad[5000]}));console.log('vorher',a.n,'nachher',b);
await o.pg.evaluate(()=>{startRoad()});await o.pg.waitForTimeout(500);await o.pg.screenshot({path:'/home/claude/t/r4_land.png'});
await o.pg.evaluate(()=>{endRoad();levelUp(4)});await o.pg.waitForTimeout(300);console.log((await o.pg.evaluate(()=>document.getElementById('dlgb').innerText)).match(/Neues Werkzeug[\s\S]{0,80}/i)[0]);
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
