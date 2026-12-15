const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
await pg.evaluate(()=>{const G=window.__dorf.G;const b=G.b.find(b=>!b.dead&&b.built&&b.type==='schule')||G.b.find(b=>!b.dead&&b.built&&b.type==='wohnhaus');b.noRoad=G.time+600;window.__nb=b.type});
await pg.click('#nw');await pg.waitForTimeout(300);await pg.evaluate(()=>{const t=document.querySelector('#ovseg [data-t="g"]');t&&t.click()});await pg.waitForTimeout(400);
console.log(await pg.evaluate(()=>{const t=document.getElementById('ov').innerText;const i=t.indexOf('Zu beachten');return window.__nb+' | '+t.slice(i,i+600).replace(/\n/g,' | ')}));
console.log(o.errs.filter(e=>!/404/.test(e)));await o.close()})();
