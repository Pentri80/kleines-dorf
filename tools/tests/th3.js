const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:1200,height:760}});const pg=o.pg;await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;let pk=null;for(let y=8;y<85&&!pk;y++)for(let x=8;x<80&&!pk;x++){let ok=true;for(let k=0;k<13;k++)for(let j=0;j<4;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const [x0,y0]=pk;for(let k=0;k<13;k++){window.__pave[(y0+2)*W+x0+k]=1}D.V.terrDirty=true;
 const plan=[['stadthaus',1],['stadthaus',2],['buergerhaus',1],['stadthaus',2],['stadthaus',3],['buergerhaus',2],['stadthaus',1],['buergerhaus',3],['stadthaus',2]];let x=x0;
 for(const[t,l]of plan){G.place=t;if(D.canPlace(x,y0,0))D.mkB(t,x,y0,true,l,0);x+=t==='stadthaus'?1:2}G.place=null;
 for(const s of G.s){if(Math.abs(s.x/32-x0-6)<9&&Math.abs(s.y/32-y0)<6){s.x=-999;}}
 document.querySelectorAll('#hud,#dock,#tutc,#tut,#toast,.tut').forEach(e=>e.style.display='none');
 return {keys:Object.keys(D.V.cam),pk,x0,y0}});
console.log(r);
const shots=[[.0,.62,13,'th_a'],[-.55,.5,11,'th_b']];
for(const[yaw,pitch,d,n]of shots){await pg.evaluate(([yaw,pitch,d,x0,y0])=>{const c=window.__dorf.V.cam;c.tx=x0+6.5;c.tz=y0+1.6;c.d=d;if('yaw'in c)c.yaw=yaw;if('pitch'in c)c.pitch=pitch;document.querySelectorAll('#hud,#dock,.tip,#tip,#tut,#tutc,#toast').forEach(e=>e.style.display='none')},[yaw,pitch,d,r.x0,r.y0]);await pg.waitForTimeout(900);await pg.screenshot({path:`/home/claude/t/${n}.png`})}
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
