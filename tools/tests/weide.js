const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:900,height:700}});const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});console.log(await town(pg));
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G;let sh=G.b.find(b=>!b.dead&&b.type==='schaefer'),sw=G.b.find(b=>!b.dead&&b.type==='schweine');
 const info=()=>({sh:sh&&{w:!!sh.worker,pl:(sh.pl||[]).length,note:sh.note,lvl:sh.lvl},sw:sw&&{yard:D.yard.reduce((a,v)=>a+(v===sw.ix+1),0),lvl:sw.lvl}});const a=info();
 if(sh)sh.lvl=3;if(!sw){D.G.place='bauer';for(let rr=4;rr<30&&!sw;rr++)for(let y=48-rr;y<=48+rr&&!sw;y++)for(let x=47-rr;x<=47+rr&&!sw;x++)if(D.canPlace(x,y,0))sw=D.mkB('schweine',x,y,true);D.G.place=null}D.V.syncAnimals();for(let i=0;i<9000;i++)D.update(.1);window.__resync=1;const b=info();
 const t=sh&&sh.pl&&sh.pl[(sh.pa||0)%sh.pl.length];if(t!=null){D.V.cam.tx=t%96+2;D.V.cam.tz=(t/96|0)+2;D.V.cam.d=12;D.V.cam.pitch=.8;D.V.cam.yaw=.3}
 return{sheep:window.__sheep(),pl:sh.pl,pa:sh.pa,a,b,acts:G.s.filter(s=>s.job==='schaefer'||s.job==='schweine').map(s=>s.act)}});
console.log(JSON.stringify(r));await pg.evaluate(()=>{[...document.querySelectorAll('div')].filter(e=>/Willkommen|Schau deinen/.test(e.innerText||'')&&e.offsetHeight<400).forEach(e=>e.style.visibility='hidden');document.querySelectorAll('#dlgb,#dlg').forEach(e=>e.style.display='none')});
await pg.waitForTimeout(26000);await pg.screenshot({path:'/home/claude/t/weide.png'});console.log(JSON.stringify(await pg.evaluate(()=>window.__sheep())));
await pg.evaluate(()=>{const D=window.__dorf,sw=D.G.b.find(b=>!b.dead&&b.type==='schweine');const C=D.V.cam;if(sw){C.tx=sw.x+1.5;C.tz=sw.y+1;C.d=10;C.pitch=.8;C.yaw=.3}});await pg.waitForTimeout(3000);await pg.screenshot({path:'/home/claude/t/pferch.png'});
console.log(o.errs.filter(e=>!/404/.test(e)));await o.close()})();
