const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:1200,height:760}});const pg=o.pg;await town(pg);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=7;let pk=null;for(let y=8;y<80&&!pk;y++)for(let x=8;x<76&&!pk;x++){let ok=true;for(let k=0;k<14&&ok;k++)for(let j=0;j<12&&ok;j++)if(!window.__road.ok((y+j)*W+x+k))ok=false;if(ok)pk=[x,y]}
 const[x0,y0]=pk,P=window.__wall;const R={};for(let j=-2;j<14;j++)for(let k=-2;k<16;k++){const i=(y0+j)*W+x0+k;if(D.tree[i]>0)D.tree[i]=0}window.FOGD=true;
 for(const[t,dx,dy]of[['wachstube',1,1],['spital',5,1],['badhaus',10,1]]){G.place=t;let ok=false;for(let r=0;r<4&&!ok;r++)if(D.canPlace(x0+dx,y0+dy,r)){D.mkB(t,x0+dx,y0+dy,true,1,r);ok=true}R[t]=ok||canWhy(x0+dx,y0+dy,0)}G.place=null;
 // Mauer mit Tor quer durch
 for(let k=0;k<14;k++)P.wl[(y0+8)*W+x0+k]=3;for(let j=0;j<12;j++)window.__pave[(y0+j)*W+x0+12]=1;D.V.terrDirty=true;
 // jemand krank
 const sk=G.s.slice(0,4);for(const x of sk)x.sick=360;const s0=sk.map(x=>x.sick);
 const acts=new Set();let gcSeen=false;for(let i=0;i<14000;i++){D.update(.05);if(window.GC)gcSeen=true;if(i%200===0)for(const s of G.s){if(/Wache|Nachtwächter|Mauer ab|Stunde|pflegt|versorgt|Badeofen|Zuber|badet|Gassen/.test(s.act||''))acts.add(s.act)}}
 const bh=G.b.find(b=>b.type==='badhaus');
 const gi=(y0+8)*W+x0+12;return {gate:[P.wl[gi],window.__pave[gi],window.__road.proad[gi]],R,acts:[...acts].slice(0,14),gcSeen,warm:bh&&(bh.warm||0)>G.time,clean:G.s.filter(x=>x.clean).length,needs:window.__lv.NEEDS.filter(n=>n.t===7).map(n=>n.n+':'+n.f().toFixed(2)),tierNeed:window.__lv.TIERS[7].need.map(([n,f])=>n+':'+f()),pk}});
console.log(r);
await pg.evaluate(([x0,y0])=>{const c=window.__dorf.V.cam;c.tx=x0+6.5;c.tz=y0+3;c.d=11;c.yaw=-.3;c.yawT=-.3;c.pitch=.55;document.querySelectorAll('#hud,#dock,#tut,.tip,#toast').forEach(e=>e.style.display='none')},r.pk);await pg.waitForTimeout(1200);await pg.screenshot({path:'/home/claude/t/s7.png'});
await pg.evaluate(()=>levelUp(7));await pg.waitForTimeout(300);console.log((await pg.evaluate(()=>document.getElementById('dlgb').innerText)).slice(0,600));
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
