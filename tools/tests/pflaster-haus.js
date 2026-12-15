const {open}=require('./lib');(async()=>{const o=await open({vp:{width:900,height:700}});const pg=o.pg;
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,pv=window.__pave;G.tier=6;G.baseOK=true;document.querySelectorAll('#dlg').forEach(e=>e.remove());
 const out=[];let x0=null;for(const t of['buergerhaus','stadthaus','wohnhaus']){G.place='bauer';let sp=null;for(let rr=4;rr<30&&!sp;rr++)for(let y=48-rr;y<=48+rr&&!sp;y++)for(let x=47-rr;x<=47+rr&&!sp;x++)if(D.canPlace(x,y,0)&&(!x0||Math.abs(y-x0[1])<1&&x>x0[0]+3))sp=[x,y];G.place=null;if(!sp){out.push(t+':none');continue}
  if(!x0)x0=sp;const b=D.mkB(t,sp[0],sp[1],true,2,0);out.push([t,sp,D.FP[t]]);}
 // pave row in front of all three (door row y+F1 and next)
 for(const b of G.b.filter(b=>['buergerhaus','stadthaus','wohnhaus'].includes(b.type))){const F=D.FP[b.type]||[2,2];for(let ly=F[1];ly<=F[1]+2;ly++)for(let lx=-1;lx<=F[0];lx++){const i=(b.y+ly)*96+b.x+lx;if(!D.occ[i])pv[i]=1}}
 D.V.terrDirty=true;const b=G.b.find(b=>b.type==='buergerhaus')||G.b.find(b=>b.type==='stadthaus');if(!b)return out;D.V.cam.tx=b.x+3;D.V.cam.tz=b.y+2;D.V.cam.d=9;D.V.cam.pitch=.6;D.V.cam.yaw=0;[...document.querySelectorAll('div')].filter(e=>/Willkommen, Siedler/.test(e.innerText||'')&&e.offsetHeight<400).forEach(e=>e.style.visibility='hidden');return out});
console.log(JSON.stringify(r));await pg.waitForTimeout(2500);await pg.screenshot({path:'/home/claude/t/th.png'});console.log(o.errs);await o.close()})();
