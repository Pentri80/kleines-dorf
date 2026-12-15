const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;await town(pg);
await pg.evaluate(()=>{const D=window.__dorf,G=D.G;G.tier=5;document.querySelectorAll('#tut,.tip').forEach(e=>e.style.display='none')});
await pg.click('#bbtn');await pg.waitForTimeout(300);await pg.click('#bsc [data-rd="w"]');await pg.waitForTimeout(300);
await pg.mouse.move(40,420);await pg.mouse.down();for(let k=0;k<=20;k++)await pg.mouse.move(40+k*15,420+Math.sin(k/4)*60);await pg.mouse.up();await pg.waitForTimeout(400);
await pg.screenshot({path:'/home/claude/t/w_panel.png'});console.log(await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.click('[data-wl="0"]');await pg.waitForTimeout(200);console.log('abriss:',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ').slice(0,200)));
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
