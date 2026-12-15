const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;await town(pg);
const pick=await pg.evaluate(()=>{const D=window.__dorf,G=D.G;G.tut=-1;document.getElementById('tut')&&(document.getElementById('tut').style.display='none');for(let i=0;i<600;i++)D.update(.05);
 let pick=null;for(let y=10;y<85&&!pick;y++)for(let x=10;x<85&&!pick;x++){let ok=true;for(let k=0;k<12;k++)for(let j=0;j<4;j++)if(!window.__road.ok((y+j)*96+x+k))ok=false;if(ok)pick=[x,y]}
 const [x,y]=pick;startRoad();RD.strokes=[[[x+.5,y+.5],[x+4,y+1.5],[x+7,y+4],[x+11.5,y+5]]];rdPrev();D.V.cam.tx=x+6;D.V.cam.tz=y+3;D.V.cam.d=16;return pick});
await pg.waitForTimeout(800);await pg.screenshot({path:'/home/claude/t/r3_prev.png'});
await pg.evaluate(()=>{document.getElementById('rOk').click();endRoad();const D=window.__dorf;for(let i=0;i<300;i++)D.update(.05)});
await pg.waitForTimeout(800);await pg.screenshot({path:'/home/claude/t/r3_plan.png'});
console.log(await pg.evaluate(()=>{const D=window.__dorf;const T=[];for(let i=0;i<9216;i++)if(window.__road.rplan[i])T.push(i);const r=[];for(let k=0;k<6;k++){for(let i=0;i<500;i++)D.update(.05);r.push(T.filter(i=>window.__pave[i]).length+'/'+T.filter(i=>window.__road.rplan[i]).length)}return {n:T.length,r:r.join(' '),acts:D.G.s.filter(s=>/Straße/.test(s.act)).map(s=>s.act+' @'+Math.round(s.x/32)+','+Math.round(s.y/32))}}));await pg.waitForTimeout(900);await pg.screenshot({path:'/home/claude/t/r3_done.png'});
console.log(pick,'errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
