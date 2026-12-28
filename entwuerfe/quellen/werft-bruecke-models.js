// Entwurfsmodelle Werft + Brücke, low-poly im Spielstil (Lambert, dunkle Umrisse)
window.WB=(()=>{const TH=THREE;const M={};const mat=c=>M[c]||(M[c]=new TH.MeshLambertMaterial({color:c}));const OL=new TH.MeshBasicMaterial({color:0x1d1611,side:TH.BackSide});
 function box(g,w,h,d,c,x,y,z,ry=0,rx=0,rz=0,ol=true){const m=new TH.Mesh(new TH.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;g.add(m);if(ol&&w*h*d>.0005){const o=new TH.Mesh(m.geometry,OL);o.scale.set(1+.02/w,1+.02/h,1+.02/d);m.add(o)}return m}
 function prism(g,L,span,ht,c,x,y,z){const sh=new TH.Shape();sh.moveTo(-span/2,0);sh.lineTo(span/2,0);sh.lineTo(0,ht);sh.lineTo(-span/2,0);const ge=new TH.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false});ge.translate(0,0,-L/2);ge.rotateY(Math.PI/2);const m=new TH.Mesh(ge,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);const o=new TH.Mesh(ge,OL);o.scale.set(1.02,1.04,1.03);m.add(o);return m}
 function cyl(g,r1,r2,h,c,x,y,z,rx=0,rz=0,seg=7){const m=new TH.Mesh(new TH.CylinderGeometry(r1,r2,h,seg),mat(c));m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=true;g.add(m);return m}
 const W1='#8a6a45',W2='#6e5236',W3='#a9865a',DK='#4a3828',SH='#5a6170',ST='#8d8a80',TAR='#2c2622',RF='#7b4a32';
 // Rumpf aus Spanten/Planken (im Bau oder fertig), Länge L entlang x
 function hull(g,L,fin,x,y,z,ry){const h=new TH.Group();h.position.set(x,y,z);h.rotation.y=ry;g.add(h);const R=.2;
  if(fin){const sg=new TH.SphereGeometry(R,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),m=new TH.Mesh(sg,mat('#7a5232'));m.scale.set(L/2/R,1.3,.36/R);m.position.y=.2;m.castShadow=true;h.add(m);const o=new TH.Mesh(sg,OL);o.scale.set(1.03,1.03,1.03);m.add(o);
   const ins=new TH.Mesh(new TH.CircleGeometry(R*.96,16),mat('#a07a4a'));ins.rotation.x=-Math.PI/2;ins.scale.set(L/2/R*.96,.34/R,1);ins.position.y=.19;h.add(ins);
   for(const sd of[1,-1])box(h,L*.86,.03,.03,'#4a3420',0,.2,sd*.34,0,0,0,false);box(h,.06,.03,.66,W3,.15,.2,0,0,0,0,false);box(h,.06,.03,.66,W3,-.3,.2,0,0,0,0,false);
   for(const sd of[1,-1])box(h,.9,.025,.035,'#c9a26b',.25,.24,sd*.42,sd*.25,0,0,false);return h}
  box(h,L,.06,.07,DK,0,.03,0);box(h,.07,.42,.07,DK,L/2-.02,.22,0,0,0,-.25);box(h,.07,.36,.07,DK,-L/2+.02,.19,0,0,0,.2);
  for(let k=0;k<7;k++){const t=(k+.5)/7,px=(t-.5)*L*.92,bw=.08+.28*Math.sin(Math.PI*t),rib=new TH.Mesh(new TH.TorusGeometry(bw,.022,4,10,Math.PI),mat(W3));rib.rotation.set(0,Math.PI/2,Math.PI);rib.scale.set(1,1.1,1);rib.position.set(px,.06+bw*1.1,0);rib.castShadow=true;h.add(rib)}
  for(const sd of[1,-1]){const sg=new TH.SphereGeometry(R,16,8,sd>0?0:Math.PI,Math.PI*.45,Math.PI/2+.25,Math.PI*.3);const m=new TH.Mesh(sg,mat(W1));m.material.side=TH.DoubleSide;m.scale.set(L/2/R*.95,1.25,.36/R);m.position.y=.24;h.add(m)}
  return h}
 function werftA(){const g=new TH.Group();// offener Schuppen über der Helling, Hütte, Holzlager
  for(const[px,pz]of[[-.8,-.5],[.8,-.5],[-.8,.5],[.8,.5],[0,-.5],[0,.5]])box(g,.1,1.05,.1,W2,px,.52,pz);
  box(g,1.8,.08,.1,W2,0,1.05,-.5);box(g,1.8,.08,.1,W2,0,1.05,.5);for(const px of[-.8,0,.8])box(g,.08,.08,1.1,W2,px,1.07,0,0,0,0,false);
  prism(g,2.05,1.3,.5,SH,0,1.09,0);for(let k=0;k<5;k++)for(const sd of[1,-1])box(g,2.06,.012,.02,'#454b58',0,1.13+k*.085,sd*(.6-k*.12),0,0,0,false);
  // Helling: zwei Gleitbalken schräg ins Wasser
  for(const pz of[-.18,.18])box(g,3.2,.06,.08,DK,.55,-.05,pz,0,0,-.09);for(let k=0;k<6;k++)box(g,.08,.05,.5,W2,-.6+k*.5,.0-k*.045,0,0,0,0,false);
  hull(g,1.5,false,-.05,.12,0,0);
  // Werkbank, Brettstapel, Teerfass mit Feuer
  box(g,.5,.06,.22,W3,-.3,.42,.85);box(g,.05,.38,.05,W2,-.5,.2,.78);box(g,.05,.38,.05,W2,-.1,.2,.78);box(g,.05,.38,.05,W2,-.5,.2,.92);box(g,.05,.38,.05,W2,-.1,.2,.92);
  for(let k=0;k<4;k++)box(g,1,.05,.3,k%2?W3:W1,-1.3,.03+k*.055,.2,0.05*k);cyl(g,.12,.12,.28,TAR,-1.2,.14,-.75);cyl(g,.13,.13,.03,'#3a2a20',-1.2,.29,-.75);
  const f=new TH.Mesh(new TH.ConeGeometry(.08,.16,6),new TH.MeshBasicMaterial({color:0xf0a040}));f.position.set(-.85,.1,-.85);g.add(f);for(const a of[0,2.1,4.2])box(g,.24,.04,.04,DK,-.85+Math.cos(a)*.05,.03,-.85+Math.sin(a)*.05,a,0,0,false);
  // kleine Bootsbauerhütte hinten
  const hx=-1.55,hz=-.2;box(g,.8,.62,.8,W1,hx,.31,hz);box(g,.08,.4,.22,DK,hx+.41,.2,hz);prism(g,.92,.95,.42,RF,hx,.62,hz);box(g,.12,.3,.12,ST,hx-.2,.85,hz+.15);
  // Steg mit vertäutem Kahn
  for(let k=0;k<5;k++)box(g,.3,.04,.55,k%2?W3:W1,1.35+k*.0,-.06,1.0+k*.0,0,0,0,false);box(g,1.4,.05,.5,W1,2.0,-.05,1.0);for(const[px,pz]of[[1.4,.78],[1.4,1.22],[2.6,.78],[2.6,1.22]])box(g,.08,.4,.08,DK,px,-.2,pz);
  hull(g,1.3,true,2.0,-.12,1.45,0);return g}
 function werftB(){const g=new TH.Group();// geschlossenes Bootshaus, Giebel zum Wasser, große Tore, Helling davor
  box(g,1.6,.85,1.3,W2,-.3,.42,0);box(g,.06,.7,1.0,DK,.51,.36,0);box(g,.04,.66,.46,W1,.56,.34,-.27,0,0,0);box(g,.04,.66,.46,W1,.56,.34,.27);
  prism(g,1.8,1.5,.55,RF,-.3,.85,0);
  // Giebeldreieck
  const sh=new TH.Shape();sh.moveTo(-.66,0);sh.lineTo(.66,0);sh.lineTo(0,.5);sh.lineTo(-.66,0);const gg=new TH.Mesh(new TH.ShapeGeometry(sh),mat(W1));gg.position.set(.5,.85,0);gg.rotation.y=Math.PI/2;g.add(gg);
  box(g,.04,.14,.3,'#d8c9a0',.53,1.0,0);// Schild
  for(const pz of[-.2,.2])box(g,2.6,.06,.08,DK,1.6,-.07,pz,0,0,-.1);for(let k=0;k<5;k++)box(g,.08,.05,.52,W2,.7+k*.45,-.02-k*.045,0,0,0,0,false);
  hull(g,1.4,true,1.35,.05,0,0);
  for(let k=0;k<3;k++)for(let j=0;j<2-k%2;j++)cyl(g,.06,.06,1.1,W1,-1.0,.06+k*.1,-.85+j*.13+k*.06,0,Math.PI/2);
  cyl(g,.12,.12,.28,TAR,-1.25,.14,.75);box(g,.6,.05,.3,W3,-.6,.4,.85);return g}
 function bridgeA(L){const g=new TH.Group();// Balkenbrücke auf Pfahljochen
  const n=Math.max(2,Math.round(L/1.2)),dh=.38;box(g,L+.6,.06,.62,W1,0,dh,0);for(let k=0;k<Math.round((L+.6)/.16);k++)box(g,.14,.03,.64,k%3?W3:W1,-L/2-.3+.08+k*.16,dh+.045,0,0,0,0,false);
  for(const pz of[-.27,.27])box(g,L+.6,.1,.1,DK,0,dh-.08,pz);
  for(let k=1;k<n;k++){const px=-L/2+k*L/n;for(const pz of[-.22,.22])cyl(g,.07,.08,1.0,DK,px,dh-.5,pz);box(g,.1,.08,.62,DK,px,dh-.12,0)}
  for(const pz of[-.3,.3]){box(g,L+.5,.05,.05,W2,0,dh+.38,pz);for(let k=0;k<=n*2;k++){const px=-L/2-.2+k*(L+.4)/(n*2);box(g,.05,.38,.05,W2,px,dh+.2,pz)}}
  return g}
 function bridgeB(L){const g=new TH.Group();// geschwungene Holzbrücke mit Bogen
  const S=24,arc=x=>.35+.32*Math.cos(Math.PI*x/(L+.6));for(let k=0;k<S;k++){const x0=-L/2-.3+k*(L+.6)/S,x1=x0+(L+.6)/S,y0=arc(x0),y1=arc(x1),len=Math.hypot(x1-x0,y1-y0);box(g,len+.01,.05,.64,k%2?W3:W1,(x0+x1)/2,(y0+y1)/2,0,0,0,Math.atan2(y1-y0,x1-x0),false)}
  for(const pz of[-.3,.3]){for(let k=0;k<S;k++){const x0=-L/2-.3+k*(L+.6)/S,x1=x0+(L+.6)/S,y0=arc(x0)+.4,y1=arc(x1)+.4;box(g,Math.hypot(x1-x0,y1-y0)+.01,.05,.05,W2,(x0+x1)/2,(y0+y1)/2,pz,0,0,Math.atan2(y1-y0,x1-x0),false);if(k%3===0)box(g,.05,.4,.05,W2,x0,arc(x0)+.2,pz)}
   // Bogen-Unterzug
   for(let k=0;k<S;k++){const x0=-L/2+k*L/S,x1=x0+L/S,a=x=>.05+.25*Math.cos(Math.PI*x/L);box(g,Math.hypot(x1-x0,a(x1)-a(x0))+.01,.08,.08,DK,(x0+x1)/2,(a(x0)+a(x1))/2,pz*.75,0,0,Math.atan2(a(x1)-a(x0),x1-x0))}}
  for(const sx of[-1,1])box(g,.5,.5,.8,ST,sx*(L/2+.35),.05,0);return g}
 return{werftA,werftB,bridgeA,bridgeB}})();
