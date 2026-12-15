const {open}=require('./lib');(async()=>{const o=await open({vp:{width:900,height:700}});const pg=o.pg;
const s=await pg.evaluate(()=>{const D=window.__dorf,wl=D.wlA(),wa=D.waterA(),pv=window.__pave,W=96;let s=null;
 for(let y=30;y<70&&!s;y++)for(let x=30;x<70&&!s;x++){let ok=true;for(let yy=0;yy<10&&ok;yy++)for(let xx=0;xx<7&&ok;xx++){const i=(y+yy)*W+x+xx;if(wa[i]||D.occ[i])ok=false}if(ok)s=[x,y]}
 for(let yy=-2;yy<12;yy++)for(let xx=-2;xx<9;xx++)D.tree[(s[1]+yy)*W+s[0]+xx]=0;
 for(let L=1;L<=4;L++){const y=s[1]+(L-1)*4;for(let k=0;k<7;k++)wl[y*W+s[0]+k]=L;pv[y*W+s[0]+3]=1}
 window.__reveal&&window.__reveal(s[0]+3,s[1]+5,10);D.wlDirty();D.V.terrDirty=true;const C=D.V.cam;C.tx=s[0]+3.5;C.tz=s[1]+4.5;C.d=11;C.pitch=.6;C.yaw=0;return s});
await pg.waitForTimeout(2000);await pg.screenshot({path:'/home/claude/t/gate4.png'});
await pg.evaluate(()=>{[...document.querySelectorAll('div')].filter(e=>/Willkommen, Siedler/.test(e.innerText||'')&&e.offsetHeight<400).forEach(e=>e.style.visibility='hidden')});for(const L of[2]){await pg.evaluate(([x,y,L])=>{const C=window.__dorf.V.cam;C.tx=x+3.5;C.tz=y+(L-1)*4+.5;C.d=4.6;C.pitch=.62;C.yaw=1.05},[s[0],s[1],L]);await pg.waitForTimeout(3000);await pg.screenshot({path:'/home/claude/t/gate_L'+L+'.png'})}
console.log(s,o.errs.filter(e=>!/404/.test(e)));await o.close()})();
