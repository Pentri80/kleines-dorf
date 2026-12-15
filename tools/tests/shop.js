const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=6;let pk=null;for(let y=8;y<85&&!pk;y++)for(let x=8;x<80&&!pk;x++){let ok=true;for(let k=0;k<8;k++)for(let j=0;j<4;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const[x0,y0]=pk;for(let k=0;k<8;k++)window.__pave[(y0+2)*W+x0+k]=1;
 // Bäckerei und Metzgerei direkt als Werkstatt-Stadthaus
 const res={};for(const[t,dx]of[['baecker',0],['metzger',2]]){const b=G.b.find(b=>b.type===t&&!b.dead);if(!b)continue;D.mkB&&0;b.tw=1;window.moveB(b,x0+dx,y0,0);res[t]=1;}
 G.stock.Brot=20;G.stock.Wurst=20;G.st.shop=0;const st0={Brot:G.stock.Brot,Wurst:G.stock.Wurst};for(let i=0;i<9000;i++)D.update(.05);
 const sh=G.b.filter(b=>b.tw);return {res,shopTrips:G.st.shop,shops:sh.map(b=>b.type+': Regal '+Math.round(b.out[{baecker:'Brot',metzger:'Wurst'}[b.type]]||0)+' Kunden '+(b.cust||0)+'/'+(b.custL||0)),acts:G.s.filter(s=>/einkaufen|kauft|Korb/.test(s.act||'')).map(s=>s.act).slice(0,4),chron:G.chron.slice(-60).map(e=>e.t).filter(t=>/kauft/.test(t))}});
console.log(r);
await pg.evaluate(()=>{const G=window.__dorf.G;G.sel=G.b.find(b=>b.tw&&b.type==='baecker');showInfo()});await pg.waitForTimeout(300);console.log((await pg.evaluate(()=>document.getElementById('info').innerText)).match(/Laden an der Straße.{0,160}/s)?.[0]);
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
