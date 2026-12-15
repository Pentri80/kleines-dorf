const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
await town(pg,{types:['holz','holz','saege','stein','jaeger','sammler','fischer','fischer','bauhuette','foerster','bauer','muehle','baecker','brunnen'],adults:20});
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;let pk=null;for(let y=8;y<85&&!pk;y++)for(let x=8;x<80&&!pk;x++){let ok=true;for(let k=0;k<12;k++)for(let j=0;j<4;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const [x0,y0]=pk;for(let k=0;k<12;k++)window.__pave[(y0+2)*W+x0+k]=1;let x=x0,n=0;for(const t of['buergerhaus','buergerhaus','stadthaus','stadthaus','buergerhaus','stadthaus']){G.place=t;if(D.canPlace(x,y0,0)){D.mkB(t,x,y0,true,1,0);n++}x+=t==='stadthaus'?1:2}G.place=null;
 for(let i=0;i<6000;i++)D.update(.05);
 return {n,pop:G.s.length,inTown:G.s.filter(s=>G.b[s.home]&&TOWN[G.b[s.home].type]).length,inCamp:G.s.filter(s=>G.b[s.home]&&G.b[s.home].type==='lager').length,homes:G.b.filter(b=>TOWN[b.type]).map(b=>b.type+':'+G.s.filter(s=>s.home===b.ix).length)}});
console.log(r,'errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
