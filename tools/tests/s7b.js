const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:1200,height:760}});const pg=o.pg;await town(pg,{adults:50});
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=7;let pk=null;for(let y=8;y<80&&!pk;y++)for(let x=8;x<76&&!pk;x++){let ok=true;for(let k=0;k<12&&ok;k++)for(let j=0;j<8&&ok;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const[x0,y0]=pk;for(let j=-2;j<10;j++)for(let k=-2;k<14;k++){const i=(y0+j)*W+x0+k;if(D.tree[i]>0)D.tree[i]=0}window.FOGD=true;
 for(let k=0;k<12;k++){window.__pave[(y0+3)*W+x0+k]=1;window.__road.proad[(y0+3)*W+x0+k]=1}D.V.terrDirty=true;const R={};
 for(const[t,dx,dy]of[['patrizier',1,1],['patrizier',3,1],['zunfthaus',6,5]]){G.place=t;let ok=false;for(let rr=0;rr<4&&!ok;rr++)if(D.canPlace(x0+dx,y0+dy,rr)){D.mkB(t,x0+dx,y0+dy,true,1,rr);ok=true}R[t+dx]=ok||canWhy(x0+dx,y0+dy,0)}G.place=null;
 const p0=G.pride;for(let i=0;i<9000;i++)D.update(.05);
 const P=G.b.filter(b=>b.type==='patrizier'),res=P.map(b=>G.s.filter(x=>x.home===b.ix).length);
 const zm=G.s.filter(x=>/Zunftbuch|Werkstatt|Meistern|Gesellen|prüft/.test(x.act||'')).map(x=>x.act);
 // Mangel testen
 G.stock.Kleidung=0;for(const b of G.b)if(b.out)b.out.Kleidung=0;patSeason();const res2=P.map(b=>G.s.filter(x=>x.home===b.ix).length);
 return {R,res,res2,patBad:G.patBad,dPride:G.pride-p0,zm,pk}});
console.log(r);
await pg.evaluate(([x0,y0])=>{const c=window.__dorf.V.cam;c.tx=x0+5;c.tz=y0+3;c.d=11;c.yaw=-.35;c.yawT=-.35;c.pitch=.5;document.querySelectorAll('#hud,#dock,#tut,.tip,#toast,#dlg').forEach(e=>e.style.display='none')},r.pk);await pg.waitForTimeout(1200);await pg.screenshot({path:'/home/claude/t/s7b.png'});
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
