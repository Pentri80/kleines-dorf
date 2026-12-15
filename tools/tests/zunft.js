const {open}=require('./lib'),town=require('./town');(async()=>{let o=await open({vp:{width:1100,height:760}});const pg=o.pg;await town(pg);
const a=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=6;let pk=null;for(let y=8;y<85&&!pk;y++)for(let x=8;x<80&&!pk;x++){let ok=true;for(let k=0;k<12;k++)for(let j=0;j<4;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const [x0,y0]=pk;for(let k=0;k<12;k++)window.__pave[(y0+2)*W+x0+k]=1;D.V.terrDirty=true;G.place='stadthaus';D.mkB('stadthaus',x0,y0,true,1,0);D.mkB('stadthaus',x0+1,y0,true,2,0);G.place=null;
 G.zT=0;let n=0;while(!G.zq&&n<4000){D.update(.05);n++}const b=G.b[G.zq.bi];return {x0,y0,zq:!!G.zq,type:b.type,steps:n,need:needSat()}});
console.log(a);
await pg.click('#nf');await pg.waitForTimeout(400);const card=await pg.evaluate(()=>{const t=document.getElementById('ovc').innerText;const i=t.search(/Zunft-Anfrage/i);return i<0?null:t.slice(i,i+260).replace(/\n/g,' | ')});console.log('card',card);
await pg.click('[data-zm]');await pg.waitForTimeout(400);
const b=await pg.evaluate(([x0,y0])=>{const D=window.__dorf,G=D.G,bb=G.b[G.zq.bi],F=bb.fp||[2,2];const ok0=D.canPlace(x0+2,y0-3,0),ok=D.canPlace(x0+2,y0,0);G.ghost={x:x0+2,y:y0,r:0};doMove();const site=G.b.find(s=>s.reloc===bb);const p0=G.pride;
 for(let i=0;i<20000&&!bb.tw;i++)D.update(.05);return {ptw:G.ptw,mvOkNoRoad:ok0,mvOk:ok,siteTw:site&&site.tw,tw:bb.tw,zq:G.zq,dPride:G.pride-p0,x:bb.x,y:bb.y,fp:bb.fp}},[a.x0,a.y0]);
console.log(b);
await pg.evaluate(([x0,y0])=>{const c=window.__dorf.V.cam;c.tx=x0+3;c.tz=y0+1.5;c.d=9;c.yaw=-.4;c.pitch=.5;document.querySelectorAll('#ov,#hud,#dock,#tut,.tip').forEach(e=>e.style.display='none')},[a.x0,a.y0]);await pg.waitForTimeout(900);await pg.screenshot({path:'/home/claude/t/zunft.png'});
const sv=await pg.evaluate(()=>{window.save();return localStorage.getItem('kleinesdorf1')});await o.close();
o=await open({save:sv});const c=await o.pg.evaluate(()=>{const G=window.__dorf.G;return {tw:G.b.filter(b=>b.tw&&!b.dead).map(b=>b.type),tier:G.tier}});console.log('nach Laden',c);
await o.pg.evaluate(()=>levelUp(6));await o.pg.waitForTimeout(300);console.log((await o.pg.evaluate(()=>document.getElementById('dlgb').innerText)).slice(0,500));
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
