const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G;const res=[];
 for(const t of['schule','wohnhaus','saege']){const b=G.b.find(b=>!b.dead&&b.built&&b.type===t);if(!b){res.push(t+':-');continue}G.sel=b;D.showInfo();const btn=document.querySelector('#info [data-a="rot"]');const r0=b.r|0;if(btn)btn.click();res.push([t,!!btn,r0,b.r|0,document.querySelector('.toast,#toast')?.innerText||''])}
 return res});
console.log(JSON.stringify(r));console.log(o.errs);await o.close()})();
