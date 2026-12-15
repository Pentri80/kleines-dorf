const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:1300,height:800}});const pg=o.pg;await town(pg);
const s=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;let pk=null;for(let y=8;y<80&&!pk;y++)for(let x=8;x<70&&!pk;x++){let ok=true;for(let k=0;k<22&&ok;k++)for(let j=0;j<14&&ok;j++){const i=(y+j)*W+x+k;if(!window.__road.ok(i))ok=false}if(ok)pk=[x,y]}
 const[x0,y0]=pk,P=window.__wall;for(let j=-6;j<20;j++)for(let k=-6;k<28;k++){const i=(y0+j)*W+x0+k;if(i>=0&&i<W*96&&D.tree[i]>0){D.tree[i]=0;}}window.FOGD=true;D.V.terrDirty=true;
 for(let L=1;L<=4;L++){const y=y0+1+(L-1)*3;for(let k=0;k<12;k++)P.wl[y*W+x0+k]=L;for(let j=1;j<3;j++)P.wl[(y+j)*W+x0+11]=L;window.__pave[y*W+x0+5]=1}
 for(let j=0;j<14;j++)window.__pave[(y0+j)*W+x0+5]=1;D.V.terrDirty=true;
 for(const s of G.s)if(Math.abs(s.x/32-x0-8)<14&&Math.abs(s.y/32-y0-7)<10)s.x=-999;document.querySelectorAll('#hud,#dock,#tut,.tip,#toast').forEach(e=>e.style.display='none');return pk});
const shots=[[-.35,.62,15,'w_all'],[0.0,.42,6,'w_gates']];
for(const[yaw,pitch,d,n]of shots){await pg.evaluate(([yaw,pitch,d,x0,y0,n])=>{const c=window.__dorf.V.cam;c.tx=n==='w_gates'?x0+5.5:x0+6;c.tz=n==='w_gates'?y0+8:y0+6;c.d=d;c.yaw=yaw;c.yawT=yaw;c.pitch=pitch;document.querySelectorAll('#hud,#dock,#tut,.tip,#toast').forEach(e=>e.style.display='none')},[yaw,pitch,d,s[0],s[1],n]);await pg.waitForTimeout(1200);await pg.screenshot({path:`/home/claude/t/${n}.png`})}
console.log(s,'errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
