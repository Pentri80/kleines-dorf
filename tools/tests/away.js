const {open}=require('./lib'),town=require('./town');(async()=>{
let o=await open();console.log(await town(o.pg));
await o.pg.evaluate(()=>{const D=window.__dorf;for(let i=0;i<3000;i++)D.update(.05)});
// alt machen: Leute kurz vor dem Tod, Essen leer
const pre=await o.pg.evaluate(()=>{const G=window.__dorf.G;G.s[0].death=G.s[0].age+.01;G.s[1].death=G.s[1].age+.01;for(const g of ['Fisch','Brot','Wurst','Wild','Beeren','Honig'])G.stock[g]=0;for(const b of G.b){b.out={}};G.stock.Holz=0;window.save();const d=JSON.parse(localStorage.getItem('kleinesdorf1'));d.ts=Date.now()-3*3600e3;const s=JSON.stringify(d);return {s,pop:G.s.length,time:G.time}});
await o.close();
o=await open({save:pre.s,vp:{width:844,height:390}});
await o.pg.waitForTimeout(800);
await o.pg.screenshot({path:'/home/claude/t/overlay.png'});const mid=await o.pg.evaluate(()=>({away:window.__away.on,ov:getComputedStyle(document.getElementById('awy')).display}));console.log('mid',mid);
await o.pg.waitForFunction(()=>!window.__away.on,null,{timeout:120000});
await o.pg.waitForTimeout(500);
const r=await o.pg.evaluate(()=>{const G=window.__dorf.G;return {pop:G.s.length,dt:G.time,hungry:G.hungry,cold:G.cold,awH:G.awH,awC:G.awC,dlg:document.getElementById('dlg').style.display,txt:document.getElementById('dlgb').innerText.slice(0,900)}});
console.log({prePop:pre.pop,preTime:pre.time},r);
await o.pg.screenshot({path:'/home/claude/t/letter.png'});
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
