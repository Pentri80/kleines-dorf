// Straße ziehen: zwei Finger verschieben/drehen/zoomen statt nur kippen
const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open();const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);await pg.waitForTimeout(300);
await pg.click('#bbtn');await pg.waitForTimeout(300);await pg.click('#bsc [data-rd]');await pg.waitForTimeout(300);
const r=await pg.evaluate(async()=>{const C=window.__dorf.V.cam,cv=window.__dorf.V.R.domElement;cv.setPointerCapture=()=>{};
 const ev=(t,id,x,y)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,pointerType:'touch',bubbles:true,isPrimary:id===1}));
 const s0={tx:C.tx,tz:C.tz,yaw:C.yaw,pitch:C.pitch,d:C.d};
 ev('pointerdown',1,150,400);ev('pointerdown',2,250,400);
 for(let k=1;k<=20;k++){ev('pointermove',1,150+k*5,400+k*3);ev('pointermove',2,250+k*5,400+k*3)}
 ev('pointerup',1,250,460);ev('pointerup',2,350,460);
 const s1={tx:C.tx,tz:C.tz,yaw:C.yaw,pitch:C.pitch,d:C.d};
 ev('pointerdown',1,150,400);ev('pointerdown',2,250,400);
 for(let k=1;k<=20;k++){const a=k*.03;ev('pointermove',1,200-50*Math.cos(a),400-50*Math.sin(a));ev('pointermove',2,200+50*Math.cos(a),400+50*Math.sin(a))}
 ev('pointerup',1,0,0);ev('pointerup',2,0,0);
 const s2={yaw:C.yaw,pitch:C.pitch};return{s0,s1,s2,rd:!!window.__dorf.RD||'?'}});
console.log(JSON.stringify(r));console.log('errs',o.errs);await o.close()})();
