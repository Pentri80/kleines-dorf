const {open}=require('./lib');(async()=>{const o=await open({vp:{width:520,height:560}});const p=o.pg;
await p.addStyleTag({content:'#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1,#info{display:none!important}'});
const T=['toepfer','schuster','boettcher','faerber','gasthaus'];
await p.evaluate(()=>{const D=window.__dorf,G=D.G;G.tier=6;G.baseOK=true;const L=G.b[0],W=D.mapInfo().W;window.__reveal(L.x,L.y,16);for(let dy=-8;dy<=12;dy++)for(let dx=-12;dx<=12;dx++){const i=(L.y+dy)*W+L.x+dx;D.tree[i]=0;D.rock[i]=0}});
for(const lv of [2,3])for(const t of T){const ok=await p.evaluate(async([t,lv])=>{const D=window.__dorf,G=D.G,L=G.b[0];for(const b of G.b)if(b.__tw){b.dead=true;D.V.rebuild&&D.V.rebuild(b)}
 let q=null;for(let y=L.y+4;y<L.y+16&&!q;y++)for(let x=L.x-10;x<L.x+10&&!q;x++){G.place='holz';if(D.canPlace(x,y,0))q=[x,y];G.place=null}if(!q)return 'noplace';
 const b=D.mkB(t,q[0],q[1],true,lv,0,[2,2]);b.built=true;b.tw=2;b.__tw=1;D.V.rebuild(b);G.paused=true;const V=D.V;V.cam.tx=b.x+1;V.cam.tz=b.y+.6;V.cam.d=3.6;V.cam.pitch=.42;V.cam.yaw=V.cam.yawT=.35;await new Promise(r=>setTimeout(r,2200));return q},[t,lv]);
 await p.screenshot({path:`/tmp/tw_${t}_${lv}.png`});console.log(t,lv,JSON.stringify(ok))}
console.log(o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
