const {open}=require('./lib'),town=require('./town');(async()=>{const o=await open({vp:{width:390,height:844}});const pg=o.pg;
await pg.evaluate(()=>{window.__dorf.G.baseOK=true});await town(pg);
await pg.evaluate(()=>{const D=window.__dorf,W=96;for(let y=26;y<38;y++)for(let x=38;x<52;x++)D.tree[y*W+x]=0;document.querySelectorAll('#dlgb,#dlg').forEach(e=>e.style.display='none')});
await pg.click('#bbtn');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('#bsc [data-rd]')].find(e=>/Mauer/.test(e.innerText));b.click()});await pg.waitForTimeout(400);
await pg.evaluate(()=>{const C=window.__dorf.V.cam;C.tx=45;C.tz=31;C.d=24;C.pitch=1.3;C.yaw=0});await pg.waitForTimeout(500);
await pg.screenshot({path:'/home/claude/t/wui1.png'});
const P=async(x,z)=>pg.evaluate(([x,z])=>{const V=window.__dorf.V,cam=V.camera,v=new THREE.Vector3();v.set(x,0,z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,z]);
const a=await P(42.5,30.5),b=await P(47.5,30.5);console.log('pts',a,b);await pg.mouse.move(...a);await pg.mouse.down();for(let k=1;k<=16;k++)await pg.mouse.move(a[0]+(b[0]-a[0])*k/16,a[1]+(b[1]-a[1])*k/16);await pg.mouse.up();await pg.waitForTimeout(300);
await pg.screenshot({path:'/home/claude/t/wui2.png'});console.log('bau:',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.click('#rOk');await pg.waitForTimeout(200);await pg.evaluate(()=>{const D=window.__dorf;for(let i=0;i<5000;i++)D.update(.1);document.querySelectorAll('#dlgb,#dlg').forEach(e=>e.style.display='none')});
await pg.click('[data-wm="tor"]');await pg.waitForTimeout(300);
const g=await pg.evaluate(()=>{for(let y=27;y<37;y++)for(let x=38;x<52;x++)if(window.__dorf.gateOk(y*96+x))return[x,y];return null});
if(g){await pg.mouse.click(...await P(g[0]+.5,g[1]+.5));await pg.waitForTimeout(400)}
await pg.screenshot({path:'/home/claude/t/wui3.png'});console.log('tor:',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.click('[data-wm="weg"]');await pg.waitForTimeout(300);await pg.screenshot({path:'/home/claude/t/wui4.png'});console.log('weg:',await pg.evaluate(()=>document.getElementById('place').innerText.replace(/\n/g,' | ')));
await pg.click('#rNo');await pg.waitForTimeout(200);console.log('closed',await pg.evaluate(()=>getComputedStyle(document.getElementById('place')).display+' rd='+!!window.__dorf.rd()));
console.log(o.errs.filter(e=>!/404/.test(e)));await o.close()})();
