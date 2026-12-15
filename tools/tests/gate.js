const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:500,height:800}});const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
const info=await pg.evaluate(()=>{const D=window.__dorf,G=D.G,W=96;G.tier=Math.max(G.tier,5);const wl=window.__wl||null;return {wl:!!wl,keys:Object.keys(D).filter(k=>/^w/.test(k))}});console.log(JSON.stringify(info));
await pg.evaluate(()=>{const D=window.__dorf,W=96;for(let y=26;y<38;y++)for(let x=38;x<52;x++){D.tree[y*W+x]=0}});
await pg.click('#bbtn');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('#bsc [data-rd]')].find(e=>/Mauer/.test(e.innerText));b.click()});await pg.waitForTimeout(300);
await pg.evaluate(()=>{const C=window.__dorf.V.cam;C.tx=45;C.tz=31;C.d=26;C.pitch=1.3;C.yaw=0});await pg.waitForTimeout(400);
const P=async(x,z)=>pg.evaluate(([x,z])=>{const V=window.__dorf.V,cam=V.camera,v=new THREE.Vector3();v.set(x,0,z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,z]);
// draw L shaped palisade
const a=await P(40.5,30.5),b=await P(47.5,30.5),c=await P(47.5,34.5);
await pg.mouse.move(...a);await pg.mouse.down();for(let k=1;k<=14;k++)await pg.mouse.move(a[0]+(b[0]-a[0])*k/14,a[1]+(b[1]-a[1])*k/14);for(let k=1;k<=8;k++)await pg.mouse.move(b[0]+(c[0]-b[0])*k/8,b[1]+(c[1]-b[1])*k/8);await pg.mouse.up();await pg.waitForTimeout(200);
console.log('draw',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ').slice(-160)));await pg.click('#rOk');await pg.waitForTimeout(200);
// instantly build: copy wq to wl via update? simulate builders long
await pg.evaluate(()=>{const D=window.__dorf;for(let i=0;i<6000;i++)D.update(.1)});
await pg.evaluate(()=>{document.querySelectorAll('#dlgb,#dlg').forEach(e=>e.style.display='none')});await pg.evaluate(()=>{[...document.querySelectorAll('#place [data-wl]')].find(b=>b.dataset.wl==='g').click()});await pg.waitForTimeout(300);
await pg.mouse.click(...await P(47.5,30.5));await pg.waitForTimeout(300);
console.log('corner toast',await pg.evaluate(()=>document.getElementById('toast').textContent));
const g=await pg.evaluate(()=>{for(let y=27;y<37;y++)for(let x=38;x<52;x++)if(window.__dorf.gateOk(y*96+x))return[x,y];return null});console.log('ok',g);const pp=await P(g[0]+.5,g[1]+.5);console.log('pp',pp);await pg.mouse.click(...pp);await pg.waitForTimeout(600);console.log('rd',await pg.evaluate(()=>{const r=window.__dorf.rd();return r&&{gate:r.gate,gp:r.gp,m:r.m}}),await pg.evaluate(()=>document.getElementById('toast').textContent),await pg.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.id||e.tagName)},pp));
console.log('panel',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.evaluate(()=>{const C=window.__dorf.V.cam;C.d=10;C.pitch=.7;C.tx=45;C.tz=31.5});await pg.waitForTimeout(800);
await pg.screenshot({path:'/home/claude/t/gate3.png'});
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
