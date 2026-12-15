const {open}=require('./lib');(async()=>{const o=await open({vp:{width:500,height:700}});const pg=o.pg;
const r=await pg.evaluate(()=>{const D=window.__dorf,wl=D.wlA(),W=96;let s=null;
 // find land tile whose west neighbor is water and 4 tiles east are land
 for(let y=20;y<76&&!s;y++)for(let x=10;x<80&&!s;x++){const i=y*W+x;if(D.occ[i])continue;const wat=window.__dorf.V&&0;}
 const wa=D.waterA(),water=i=>!!wa[i];
 for(let y=20;y<76&&!s;y++)for(let x=10;x<80&&!s;x++){const i=y*W+x;if(water(i-1)&&!water(i)&&!water(i+1)&&!water(i+2)&&!water(i+3))s=[x,y]}
 if(!s)return 'none';for(let y=s[1]-6;y<s[1]+7;y++)for(let x=s[0]-6;x<s[0]+8;x++)D.tree[y*W+x]=0;for(let k=0;k<4;k++){wl[s[1]*W+s[0]+k]=2;D.tree[s[1]*W+s[0]+k]=0}
 window.__reveal&&window.__reveal(s[0],s[1],8);const C=D.V.cam;C.tx=s[0]+1;C.tz=s[1]+.5;C.d=8;C.pitch=1.0;C.yaw=0;return s});
console.log(r);await pg.evaluate(()=>{});await pg.evaluate(()=>{window.__dorf.V.terrDirty=true});
await pg.evaluate(()=>{});await pg.waitForTimeout(300);
// trigger wallUpd: WLD flag not exported; toggle via shoreClear which sets WLD
await pg.evaluate(()=>window.__dorf.wlDirty());await pg.waitForTimeout(1500);await pg.screenshot({path:'/home/claude/t/wstub.png'});console.log(o.errs.filter(e=>!/404/.test(e)));await o.close()})();
