const {open}=require('./lib');(async()=>{const o=await open();
const r=await o.pg.evaluate(()=>new Promise(res=>{const G=window.__dorf.G;G.baseOK=true;for(const g of ['Fisch','Brot','Wurst','Wild','Beeren','Honig','Holz'])G.stock[g]=0;G.time+=7200*2+3*1800;// Winter Jahr 3
 G.lastT=G.time;G.s[0].death=G.s[0].age+.01;const pop=G.s.length,t0=G.time;window.__away.run(4*3600);const w=()=>{if(window.__away.on)return setTimeout(w,200);res({pop,pop2:G.s.length,dT:G.time-t0,hungry:G.hungry,cold:G.cold,awH:G.awH,awC:G.awC,txt:document.getElementById('dlgb').innerText})};setTimeout(w,300)}));
console.log(r);await o.pg.screenshot({path:'/home/claude/t/letter2.png'});
// Schalter aus
const r2=await o.pg.evaluate(()=>{document.getElementById('awb').click();window.__away.run(3600);return {on:window.__away.on,lbl:document.getElementById('awb').textContent,ls:localStorage.getItem('kd_away')}});console.log(r2);
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
