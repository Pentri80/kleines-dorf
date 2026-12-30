const {open}=require('./lib');const LV=+(process.env.LV||1);
(async()=>{const o=await open({vp:{width:760,height:620}});const p=o.pg;
await p.addStyleTag({content:'#tut,.tcard,#tip,#toast,#dlg,#hud,#dock,#y1{display:none!important}'});
const info=await p.evaluate((LV)=>{const D=window.__dorf,G=D.G,{W,mtn}=D.mapInfo(),H=W,mt=Array.isArray(G.mt)?{x:G.mt[0],y:G.mt[1]}:G.mt,L=G.b[0];G.tier=6;G.baseOK=true;
 const dx=L.x-mt.x,dy=L.y-mt.y,dl=Math.hypot(dx,dy);let fx=0,fy=0;for(let t=0;t<dl;t+=.25){const x=Math.round(mt.x+dx/dl*t),y=Math.round(mt.y+dy/dl*t);if(x<2||y<2||x>W-3||y>H-3)continue;if(!(mtn[y*W+x]>.1)){fx=x;fy=y;break}}
 window.__reveal(fx,fy,14);for(let yy=fy-7;yy<=fy+7;yy++)for(let xx=fx-7;xx<=fx+7;xx++){const i=yy*W+xx;if(!(mtn[i]>.1)){D.tree[i]=0;D.rock[i]=0}}
 G.place='erzmine';G.pfp=LV>=3?[4,3]:[3,2];let best=null,bs=-1,cnt=0;for(let yy=fy-6;yy<=fy+6;yy++)for(let xx=fx-6;xx<=fx+6;xx++)for(const r of[0,1,2,3])if(D.canPlace(xx,yy,r)){cnt++;const F=r%2?[G.pfp[1],G.pfp[0]]:G.pfp;let m=0;for(let a=0;a<F[1];a++)for(let c=0;c<F[0];c++)if(mtn[(yy+a)*W+xx+c]>.1)m++;if(m>bs){bs=m;best=[xx,yy,r]}}
 G.place=null;G.pfp=null;if(!best)return {fx,fy,cnt};const b=D.mkB('erzmine',best[0],best[1],true,LV>=3?3:1,best[2],LV>=3?[4,3]:[3,2]);b.built=true;b.lv5=LV;D.V.rebuild(b);
 const yaw=[0,Math.PI/2,Math.PI,-Math.PI/2][best[2]];const F=b.fp;const V=D.V;V.cam.tx=b.x+(best[2]%2?F[1]:F[0])/2;V.cam.tz=b.y+(best[2]%2?F[0]:F[1])/2;V.cam.d=7;V.cam.pitch=.7;V.cam.yaw=V.cam.yawT=yaw+.35;
 return {fx,fy,cnt,best,mountainTiles:bs,fp:b.fp}},LV);
await p.waitForTimeout(3500);await p.screenshot({path:`/tmp/mine1049_${LV}.png`});console.log(JSON.stringify(info),o.errs.filter(e=>!e.includes('Failed')).slice(0,3));await o.close()})();
