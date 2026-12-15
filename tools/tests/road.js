const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
// gesperrt bei Stufe 1
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await pg.click('#bbtn');await pg.waitForTimeout(300);
console.log('lock',await pg.evaluate(()=>{const c=document.querySelector('#bsc .card.lock');return c&&c.innerText.replace(/\n/g,' | ').slice(0,90)}));
await pg.click('#bbtn');
console.log(await town(pg));await pg.evaluate(()=>{const D=window.__dorf;for(let i=0;i<1000;i++)D.update(.05);D.V.cam.d=40});
await pg.waitForTimeout(400);await pg.click('#bbtn');await pg.waitForTimeout(300);await pg.click('#bsc [data-rd]');await pg.waitForTimeout(300);
await pg.mouse.move(40,330);await pg.mouse.down();for(let k=0;k<=30;k++){const t=k/30;await pg.mouse.move(40+t*300,330+Math.sin(t*3)*90+t*150)}
await pg.waitForTimeout(100);await pg.screenshot({path:'/home/claude/t/road_draw.png'});await pg.mouse.up();await pg.waitForTimeout(300);
console.log('panel',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.screenshot({path:'/home/claude/t/road_prev.png'});
await pg.click('#rOk');await pg.waitForTimeout(200);
const a=await pg.evaluate(()=>{let n=0;const D=window.__dorf;return {stein:D.G.stock.Stein}});
await pg.click('#rNo');
const r=await pg.evaluate(()=>{const D=window.__dorf;const cnt=()=>{const s=JSON.parse((window.save(),localStorage.getItem('kleinesdorf1')));return {rq:s.rq.length,rr:s.rr.length}};const c0=cnt();for(let i=0;i<8000;i++)D.update(.05);return {c0,c1:cnt(),acts:D.G.s.filter(s=>/Straße/.test(s.act)).map(s=>s.name+': '+s.act).slice(0,3),chron:D.G.chron.slice(-40).map(e=>e.t).filter(t=>/Straße/.test(t))}});
console.log(a,r);await pg.waitForTimeout(500);await pg.screenshot({path:'/home/claude/t/road_done.png'});
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
