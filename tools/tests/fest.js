const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G;let tb=G.b.find(b=>!b.dead&&b.type==='tanzboden');
 if(!tb){G.place='tanzboden';for(let rr=3;rr<30&&!tb;rr++)for(let y=48-rr;y<=48+rr&&!tb;y++)for(let x=47-rr;x<=47+rr&&!tb;x++)if(D.canPlace(x,y,0))tb=D.mkB('tanzboden',x,y,true);G.place=null}
 for(let y=tb.y-6;y<tb.y+8;y++)for(let x=tb.x-6;x<tb.x+8;x++)D.tree[y*96+x]=0;D.V.terrDirty=true;document.querySelectorAll('#tip,.tip,#tut').forEach(e=>e.remove());const day=Math.floor(G.time/600);G.time=day*600+600*15.6/24;G.fest={n:'Kirchweih',until:G.time+300};
 for(let i=0;i<1500;i++)D.update(.05);
 const at=G.s.filter(s=>/Kirchweih/.test(s.act||''));D.V.cam.tx=tb.x+1;D.V.cam.tz=tb.y+1;D.V.cam.d=11;D.V.cam.pitch=.85;
 const xs=at.map(s=>[(s.x/32).toFixed(2),(s.y/32).toFixed(2)]);const cxx=D.G.b.find(b=>!b.dead&&b.built&&b.type==='tanzboden');return{tb:[tb.x,tb.y,tb.built,cxx&&[cxx.x,cxx.y]],dist:at.filter(s=>/feiert|tanzt/.test(s.act)).map(s=>Math.hypot(s.x/32-tb.x-1,s.y/32-tb.y-1).toFixed(1)),n:at.length,acts:[...new Set(at.map(s=>s.act))],sample:xs.slice(0,8)}});
console.log(JSON.stringify(r));await pg.waitForTimeout(1500);await pg.screenshot({path:'/home/claude/t/fest.png'});console.log('errs',o.errs);await o.close()})();
