const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const o=await open({vp:{width:600,height:600}});const pg=o.pg;
const shots=await pg.evaluate(()=>{const TH=window.THREE,M=window.__mdl;const out={};
 const R=new TH.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1024,1024);R.setClearColor(0,0);R.shadowMap.enabled=true;R.shadowMap.type=TH.PCFSoftShadowMap;R.outputEncoding=TH.sRGBEncoding;
 const mk=(night)=>{const sc=new TH.Scene();sc.add(new TH.HemisphereLight(night?0x8fa4d8:0xfff1d6,night?0x2a2030:0x6a5a3a,night?.45:.75));const dl=new TH.DirectionalLight(night?0xb8c8ff:0xffe0b0,night?.45:.95);dl.position.set(-4,7,5);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);const c=dl.shadow.camera;c.left=c.bottom=-4;c.right=c.top=4;c.near=.5;c.far=30;dl.shadow.bias=-.0005;sc.add(dl);return sc};
 const add=(sc,g,x,z,ry=0,s=1)=>{g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});sc.add(g)};
 const tree=(c1,c2)=>{const g=new TH.Group();const tr=new TH.Mesh(new TH.CylinderGeometry(.05,.08,.6,7),new TH.MeshLambertMaterial({color:0x5a3e28}));tr.position.y=.3;g.add(tr);for(const[x,y,z,r,c]of[[0,.85,0,.36,c1],[.18,1.02,.1,.26,c2],[-.16,1.0,-.08,.25,c1]]){const m=new TH.Mesh(new TH.IcosahedronGeometry(r,1),new TH.MeshLambertMaterial({color:c,flatShading:true}));m.position.set(x,y,z);g.add(m)}return g};
 const fir=()=>{const g=new TH.Group();for(const[y,r,h]of[[.4,.32,.6],[.7,.25,.55],[.98,.17,.45]]){const m=new TH.Mesh(new TH.ConeGeometry(r,h,8),new TH.MeshLambertMaterial({color:0x24502e,flatShading:true}));m.position.y=y;g.add(m)}return g};
 const island=(sc,r)=>{const top=new TH.Mesh(new TH.CylinderGeometry(r,r*.98,.12,48),new TH.MeshLambertMaterial({color:0x6a9a3e}));top.position.y=-.06;top.receiveShadow=true;sc.add(top);const side=new TH.Mesh(new TH.CylinderGeometry(r*.98,r*.8,.5,48),new TH.MeshLambertMaterial({color:0x6b4a30}));side.position.y=-.37;sc.add(side)};
 const cam=(x,y,z,tx,ty,tz,f)=>{const c=new TH.PerspectiveCamera(f,1,.1,100);c.position.set(x,y,z);c.lookAt(tx,ty,tz);return c};
 // 1 Diorama
 {const sc=mk(false);island(sc,2.3);add(sc,M.model('kirche',2,true).g,-.55,-.7,.3,.85);add(sc,M.model('wohnhaus',2).g,.85,.2,-.5);add(sc,M.model('muehle',1).g,-1.2,.6,.6,.8);add(sc,tree(0x3f7a2e,0x4f8a38),1.5,-.9);add(sc,tree(0x4a8030,0x5c9a3c),.4,1.3,0,.8);add(sc,fir(),-1.7,-.3);add(sc,fir(),1.75,.7,0,.8);
  const path=new TH.Mesh(new TH.BoxGeometry(.35,.02,1.8),new TH.MeshLambertMaterial({color:0xb8a27a}));path.position.set(.1,.005,.6);path.rotation.y=.25;path.receiveShadow=true;sc.add(path);
  R.render(sc,cam(4.4,3.6,5.6,0,.6,0,40));out.a=R.domElement.toDataURL()}
 // 2 Haus am Abend
 {const sc=mk(true);const g=new TH.Mesh(new TH.CylinderGeometry(3,3,.1,48),new TH.MeshLambertMaterial({color:0x3d5a2a}));g.position.y=-.05;g.receiveShadow=true;sc.add(g);const h=M.model('wohnhaus',3).g;add(sc,h,0,0,-.35,1.25);add(sc,tree(0x2f5a24,0x3a6a2c),1.45,-.6,0,1.1);add(sc,fir(),-1.5,-.5,0,1.2);
  const lp=new TH.PointLight(0xffb84a,1.4,3.5);lp.position.set(.2,.55,.95);sc.add(lp);
  R.render(sc,cam(2.3,1.6,4.6,0,.95,0,40));out.b=R.domElement.toDataURL()}
 return out});
for(const k in shots)fs.writeFileSync('/home/claude/icons/r_'+k+'.png',Buffer.from(shots[k].split(',')[1],'base64'));
console.log(o.errs.filter(e=>!e.includes('404')));await o.close()})();
