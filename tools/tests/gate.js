const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:500,height:800}});const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
// build palisade across a trampled path directly
const r1=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=Math.max(G.tier,5);const wear=window.__wear,pv=window.__pave;
 // pick a horizontal line y=30 x=40..50, make trampled path at x=45 column
 for(let y=25;y<36;y++)wear[y*W+45]=180;for(let x=38;x<52;x++)D.tree[30*W+x]=0;return 1});
await pg.click('#bbtn');await pg.waitForTimeout(300);
const has=await pg.evaluate(()=>[...document.querySelectorAll('#bsc [data-rd]')].map(e=>e.dataset.rd+':'+e.innerText.replace(/\n/g,' ')));console.log(has);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('#bsc [data-rd]')].find(e=>/Mauer/.test(e.innerText));b.click()});await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96,V=D.V;
 // simulate drawing via internal strokes: use exported? fallback - set RD via startRoad not exported; use pointer events on canvas
 return !!document.getElementById('place')&&document.getElementById('place').innerText.slice(0,200)});
console.log(r);
// center camera on line, top view, then drag
await pg.evaluate(()=>{const C=window.__dorf.V.cam;C.tx=45;C.tz=30;C.d=30;C.pitch=1.4;C.yaw=0});await pg.waitForTimeout(400);
const pt=await pg.evaluate(()=>{const V=window.__dorf.V,cam=V.camera,v=new THREE.Vector3();const f=(x,z)=>{v.set(x,0,z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};return[f(40.5,30.5),f(50.5,30.5)]});
console.log('pt',JSON.stringify(pt));await pg.mouse.move(...pt[0]);await pg.mouse.down();for(let k=1;k<=20;k++)await pg.mouse.move(pt[0][0]+(pt[1][0]-pt[0][0])*k/20,pt[0][1]+(pt[1][1]-pt[0][1])*k/20);await pg.mouse.up();await pg.waitForTimeout(300);
console.log('panel',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ').slice(0,300)));
await pg.screenshot({path:'/home/claude/t/gate1.png'});
await pg.click('#rOk');await pg.waitForTimeout(200);
console.log(await pg.evaluate(()=>{const W=96,pv=window.__pave;return {gate45:pv[30*W+45],w44:pv[30*W+44]}}));
// gate tool on x=41
await pg.evaluate(()=>{[...document.querySelectorAll('#place [data-wl]')].find(b=>b.dataset.wl==='g').click()});await pg.waitForTimeout(200);
const p2=await pg.evaluate(()=>{const V=window.__dorf.V,cam=V.camera,v=new THREE.Vector3();const f=(x,z)=>{v.set(x,0,z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};return[f(41.5,30.5),f(42.4,30.5)]});
await pg.mouse.move(...p2[0]);await pg.mouse.down();for(let k=1;k<=6;k++)await pg.mouse.move(p2[0][0]+(p2[1][0]-p2[0][0])*k/6,p2[0][1]);await pg.mouse.up();await pg.waitForTimeout(300);
console.log('gatepanel',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ').slice(0,300)));
await pg.screenshot({path:'/home/claude/t/gate2.png'});
await pg.click('#rOk');await pg.waitForTimeout(200);
console.log(await pg.evaluate(()=>{const W=96,pv=window.__pave;return {g41:pv[30*W+41],g42:pv[30*W+42]}}));
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
