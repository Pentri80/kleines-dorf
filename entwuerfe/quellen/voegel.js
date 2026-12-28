// Vögel für Varmby – Entwurf (wird später ins Spiel übernommen)
// Einheiten: 1 = ein Feld. Kopf zeigt nach +z, Flügel nach ±x.
const VB=(()=>{
const M={};const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));
const shp=(pts)=>{const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);const g=new THREE.ShapeGeometry(s);g.rotateX(Math.PI/2);return g};// Fläche in x/z
const ell=(r,c,sx,sy,sz,x,y,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,7),mat(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);return m};
const cone=(r,h,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,6),mat(c));m.rotation.x=Math.PI/2;m.position.set(x,y,z);return m};
const KINDS={
 kraehe:{s:.65,body:'#26262b',belly:'#34343a',beak:'#3d3a36',wing:'#222227',tip:'#1a1a1e',
  inner:[[0,.05],[.12,.045],[.12,-.06],[0,-.05]],outer:[[0,.045],[.07,.03],[.12,-.005],[.13,-.03],[.11,-.045],[.08,-.055],[0,-.06]],
  tail:[[-.025,0],[.025,0],[.04,-.075],[0,-.085],[-.04,-.075]],bl:.12,hz:2.6,glide:.35},
 schwalbe:{s:.5,body:'#22304f',belly:'#f1ece0',throat:'#a8462e',beak:'#1b1b1b',wing:'#1f2b48',tip:'#18213a',
  inner:[[0,.03],[.1,.03],[.1,-.03],[0,-.04]],outer:[[0,.03],[.08,.01],[.17,-.05],[.07,-.035],[0,-.03]],
  tail:[[-.02,0],[.02,0],[.035,-.13],[.024,-.13],[0,-.06],[-.024,-.13],[-.035,-.13]],bl:.1,hz:5,glide:.45},
 storch:{s:1.15,body:'#f2f0ea',belly:'#ffffff',beak:'#d2452c',wing:'#f2f0ea',tip:'#1b1b1d',neck:1,legs:1,
  inner:[[0,.05],[.13,.05],[.13,-.06],[0,-.05]],outer:[[0,.05],[.05,.05],[.15,.03],[.16,-.02],[.13,-.06],[.04,-.065],[0,-.06]],
  tail:[[-.03,0],[.03,0],[.035,-.06],[-.035,-.06]],bl:.13,hz:1.6,glide:.7}};
function mkBird(kind){const K=KINDS[kind],g=new THREE.Group(),b=new THREE.Group();g.add(b);
 b.add(ell(.04,K.body,1,.85,2.6,0,0,0));b.add(ell(.034,K.belly,.9,.7,2.2,0,-.012,0));
 const hz=K.neck?.16:.11;if(K.neck){const n=new THREE.Mesh(new THREE.CylinderGeometry(.013,.018,.08,6),mat(K.body));n.rotation.x=Math.PI/2.3;n.position.set(0,.01,.12);b.add(n)}
 b.add(ell(.028,K.body,1,.95,1.15,0,.012,hz));if(K.throat)b.add(ell(.02,K.throat,1,.8,1,0,-.004,hz+.008));
 b.add(cone(K.neck?.009:.01,K.bl*(K.neck?.9:.35),K.beak,0,.008,hz+.02+K.bl*(K.neck?.45:.17)));
 for(const sx of[-1,1]){const e=ell(.006,'#111',1,1,1,.02*sx,.02,hz+.012);b.add(e)}
 const tl=new THREE.Mesh(shp(K.tail),mat(K.wing));tl.position.set(0,.004,-.085);b.add(tl);
 if(K.legs){for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.16,4),mat('#c9452e'));l.rotation.x=Math.PI/2;l.position.set(.012*sx,-.01,-.15);b.add(l)}}
 const W=[];for(const sx of[-1,1]){const sh=new THREE.Group();sh.position.set(.03*sx,.012,.02);const inn=new THREE.Mesh(shp(K.inner),mat(K.wing));inn.scale.x=sx;sh.add(inn);
  const el=new THREE.Group();el.position.x=K.inner[1][0]*sx;sh.add(el);const out=new THREE.Mesh(shp(K.outer),mat(K.tip));out.scale.x=sx;el.add(out);
  if(kind==='storch'){const w2=new THREE.Mesh(shp([[0,.05],[.05,.05],[.1,.035],[.1,0],[0,0]]),mat(K.wing));w2.scale.x=sx;w2.position.y=.002;el.add(w2)}
  b.add(sh);W.push({sh,el,sx})}
 g.scale.setScalar(K.s);
 // Flügelschlag: ph = Phase (rad), amt 0 = gleiten, 1 = voller Schlag
 const flap=(ph,amt)=>{const a=Math.sin(ph)*.75*amt+.08,o=Math.sin(ph-.6)*.45*amt;for(const w of W){w.sh.rotation.z=a*w.sx;w.el.rotation.z=o*w.sx}b.position.y=-Math.sin(ph)*.012*amt};
 flap(0,0);return{g,flap,K}}
return{mkBird,KINDS}})();
