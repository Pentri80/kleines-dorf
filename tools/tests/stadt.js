const {open}=require('./lib');(async()=>{const o=await open();const pg=o.pg;
const imgs=await pg.evaluate(()=>{const TH=THREE,M=window.__mdl,{bx,P,PR,merge,mesh,cyl,sph}=M;
 let SD=1;const rnd=()=>{SD=(SD*16807)%2147483647;return SD/2147483647};
 function win(a,x,y,z,w,h,fr,sh){a.push(bx(w+.04,h+.04,.02,fr,x,y,z),bx(w,h,.025,'#2b3d50',x,y,z+.004),bx(.012,h,.03,fr,x,y,z+.008),bx(w,.012,.03,fr,x,y+h*.12,z+.008),bx(w+.06,.025,.05,fr,x,y-h/2-.02,z+.015));if(sh){a.push(bx(w*.5,h+.02,.015,sh,x-w*.76,y,z+.012),bx(w*.5,h+.02,.015,sh,x+w*.76,y,z+.012))}}
 function roof(a,w,len,zc,y,rh,ov,col){const an=Math.atan2(rh,w/2),hx=w/2+ov,ey=y-ov*Math.tan(an),L=Math.hypot(hx,y+rh-ey),dk=new TH.Color(col).multiplyScalar(.78).getStyle();
  const nx=Math.sin(an)*.03,ny=Math.cos(an)*.03;for(const sg of[1,-1]){a.push(bx(L+.04,.05,len,col,sg*(hx/2+nx),(y+rh+ey)/2+ny,zc,0,0,-sg*an));for(let k=1;k<6;k++){const f=k/6;a.push(bx(.035,.03,len+.01,dk,sg*(hx*f+nx*1.6),y+rh-(y+rh-ey)*f+ny*1.6,zc,0,0,-sg*an))}}
  a.push(bx(.09,.08,len+.02,new TH.Color(col).multiplyScalar(.6).getStyle(),0,y+rh+.04,zc))}
 function gable(a,w,len,zc,y,rh,col){a.push(P(PR,col,0,y,zc,len,rh,w,0,Math.PI/2,0))}

 function roofX(a,w,len,y,rh,ov,col){const an=Math.atan2(rh,len/2),hz=len/2+ov,ey=y-ov*Math.tan(an),L=Math.hypot(hz,y+rh-ey),nz=Math.sin(an)*.03,ny=Math.cos(an)*.03,dk=new TH.Color(col).multiplyScalar(.78).getStyle();
  for(const sg of[1,-1]){a.push(bx(w+.06,.05,L+.04,col,0,(y+rh+ey)/2+ny,sg*(hz/2+nz),sg*an,0,0));for(let k=1;k<6;k++){const f=k/6;a.push(bx(w+.07,.03,.035,dk,0,y+rh-(y+rh-ey)*f+ny*1.6,sg*(hz*f+nz*1.6),sg*an,0,0))}}a.push(bx(w+.08,.08,.09,new TH.Color(col).multiplyScalar(.6).getStyle(),0,y+rh+.04,0))}
 function hausA(o){let sd=o.seed*9301+49297;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pk=A=>A[Math.floor(r()*A.length)],j=m=>(r()-.5)*2*m;
  const w=o.w,d=1.5,fl=o.fl,a=[],y0=.08,eg=.5+r()*.1,J=pk([0,.04,.06,.08]),TB=o.tb||pk(['#4a2e17','#3a2418','#5a2f1c','#2e2620','#6b3b22']),col=o.col,FR=pk(['#efe6d2','#f6f1e4','#d8cdb6']),sh=r()<.45?pk(['#3f6b4a','#7a2e24','#34506e','#5b4a2a']):null,pat=o.pat||pk(['mann','kreuz','raute','schlicht','mann']),trauf=!!o.trauf,egT=o.eg||pk(['klapp','schau','tor','wohn']),egF=r()<.3;
  const egC=egF?col:pk(['#d6cdbd','#cfc5b2','#ddd3c0','#c9bfae']);a.push(bx(w,.12,d,'#8d8579',0,.03,0),bx(w,eg,d,egC,0,y0+eg/2,0));
  if(!egF)for(let k=0;k<12;k++)a.push(bx(.12,.05,.012,k%2?'#bdb4a4':'#e6ddcd',(r()-.5)*w*.9,y0+.04+r()*(eg-.1),d/2+.004));else{for(const xx of[-w/2+.02,w/2-.02,0])a.push(bx(.045,eg,.02,TB,xx,y0+eg/2,d/2+.006));a.push(bx(w,.045,.02,TB,0,y0+eg-.02,d/2+.006))}
  const dl=r()<.5?1:-1,dx=dl*(w/2-.17),z=d/2;
  if(egT!=='tor'){a.push(bx(.26,.44,.02,TB,dx,y0+.22,z+.006),bx(.22,.4,.03,pk(['#6b4423','#4f5d3a','#5a3a22','#7a3a2a']),dx,y0+.2,z+.012),bx(.3,.03,.16,'#8d8579',dx,.07,z+.08));if(r()<.5)a.push(P(cyl(.11,.11,.03,12,Math.PI/2,Math.PI),TB,dx,y0+.42,z+.006,1,1,1,Math.PI/2,0,0))}
  const sx=-dl*(w/2-Math.min(.5,w*.33)-.06),sw=Math.min(.62,w*.5);
  if(egT==='klapp'){a.push(bx(sw,.3,.03,'#2a1d12',sx,y0+.26,z+.006),bx(sw+.06,.04,.05,TB,sx,y0+.43,z+.012),bx(sw,.025,.17,'#7a4f2a',sx,y0+.1,z+.09),bx(sw,.16,.02,'#7a4f2a',sx,y0+.5,z+.08,-1.05,0,0));for(let k=0;k<3;k++)a.push(bx(.06+r()*.03,.05+r()*.03,.07,pk(['#c9772f','#7a9a3a','#a33b2a','#d8b35a','#8a5a3a']),sx-sw/3+k*sw/3,y0+.14,z+.1))}
  if(egT==='schau'){const hh=.3;a.push(bx(sw+.06,hh+.06,.03,FR,sx,y0+.27,z+.006),bx(sw,hh,.035,'#3d4f5e',sx,y0+.27,z+.01));for(let k=1;k<4;k++)a.push(bx(.015,hh,.04,FR,sx-sw/2+k*sw/4,y0+.27,z+.014));a.push(bx(.015+sw,.015,.04,FR,sx,y0+.27+hh*.2,z+.014),bx(sw+.1,.04,.12,'#8d8579',sx,y0+.1,z+.05));
   for(let k=0;k<5;k++)a.push(P(sph(.035,8,6),pk(['#c48a3a','#a8682a','#d8a85a','#7a9a3a','#b03a2a']),sx-sw*.4+k*sw*.2,y0+.15,z-.02,1.3,.8,1))}
  if(egT==='tor'){const tw=Math.min(.46,w*.42),tx=-dl*(w/2-tw/2-.1);a.push(P(cyl(tw/2+.04,tw/2+.04,.03,14,Math.PI/2,Math.PI),'#8d8579',tx,y0+.3,z+.004,1,1,1,Math.PI/2,0,0),bx(tw+.08,.3,.03,'#8d8579',tx,y0+.15,z+.004),P(cyl(tw/2,tw/2,.035,14,Math.PI/2,Math.PI),'#5a3a22',tx,y0+.3,z+.01,1,1,1,Math.PI/2,0,0),bx(tw,.3,.035,'#5a3a22',tx,y0+.15,z+.01),bx(.015,.3+tw/2,.04,'#3a2614',tx,y0+(.3+tw/2)/2,z+.014));for(let k=0;k<3;k++)a.push(bx(tw*.9,.02,.04,'#3a2614',tx,y0+.06+k*.1,z+.014));
   a.push(bx(.24,.38,.03,'#6b4423',-tx*.15+dl*.0,y0+.19,z+.006))}
  if(egT==='wohn'){a.push(bx(.4,.03,.1,'#6b4423',sx,y0+.12,z+.08),bx(.03,.08,.08,'#6b4423',sx-.17,y0+.06,z+.08),bx(.03,.08,.08,'#6b4423',sx+.17,y0+.06,z+.08));win(a,sx,y0+.33,z+.006,.14,.16,FR,sh)}
  if(r()<.55){const sg=dl,bxp=sg*(w/2-.06);a.push(bx(.02,.02,.22,'#2e2620',bxp,y0+eg+.1,z+.11),bx(.15,.15,.015,pk(['#c9a227','#8a6a3a','#b5652a']),bxp,y0+eg-.0,z+.2,0,Math.PI/2,0))}
  let y=y0+eg,zf=z;
  for(let f=0;f<fl;f++){const oh=.42+r()*.08,jd=J*(f+1),dd=d+jd,zc=jd/2,ox=j(.018),pt=f===0?pat:(r()<.6?pat:pk(['mann','kreuz','raute','schlicht']));zf=z+jd;
   a.push(bx(w,.05,dd+.02,TB,ox,y+.025,zc),bx(w,oh,dd,col,ox,y+.05+oh/2,zc));if(J)for(let k=0;k<Math.round(w/.3);k++)a.push(bx(.05,.05,.06,TB,ox-w/2+.1+k*(w-.2)/Math.max(1,Math.round(w/.3)-1),y-.005,zf-.02));
   const yt=y+.05,n=Math.max(2,Math.round(w/(.36+r()*.12))),sp=w/n,fz=zf+.006,wy=.34+r()*.06;a.push(bx(w,.045,.02,TB,ox,yt+.02,fz),bx(w,.045,.02,TB,ox,yt+oh-.02,fz),bx(w,.035,.02,TB,ox,yt+oh*wy,fz));
   for(let k=0;k<=n;k++)a.push(bx(.045,oh,.02,TB,ox-w/2+k*sp+j(.012),yt+oh/2,fz,0,0,j(.03)));
   const ww=Math.min(.18,sp*(.38+r()*.12)),wh=.18+r()*.06;
   for(let k=0;k<n;k++){const cx=ox-w/2+sp*(k+.5),bh=oh*wy;
    if(pt==='kreuz'){const L=Math.hypot(sp,bh)*.98,an=Math.atan2(sp,bh);a.push(bx(.03,L,.02,TB,cx,yt+bh/2,fz+.002,0,0,an),bx(.03,L,.02,TB,cx,yt+bh/2,fz+.002,0,0,-an))}
    if(pt==='raute'){const L=Math.hypot(sp/2,bh/2),an=Math.atan2(sp/2,bh/2);for(const[qx,qy,s2]of[[-1,-1,1],[1,-1,-1],[-1,1,-1],[1,1,1]])a.push(bx(.028,L,.02,TB,cx+qx*sp/4,yt+bh/2+qy*bh/4,fz+.002,0,0,s2*an))}
    if(pt==='mann'&&(k===0||k===n-1)){const sg=k===0?1:-1,L=Math.hypot(sp*.5,oh*.5);a.push(bx(.035,L,.02,TB,cx-sg*sp*.25,yt+oh*.25,fz+.002,0,0,sg*Math.atan2(sp*.5,oh*.5)),bx(.035,L,.02,TB,cx-sg*sp*.25,yt+oh*.75,fz+.002,0,0,-sg*Math.atan2(sp*.5,oh*.5)))}
    if(r()<.9)win(a,cx+j(.015),yt+bh+(oh-bh)*.5,fz+.002,ww,wh,FR,sh)}
   
   y+=oh+.05}
  const len=d+J*fl,zc=J*fl/2,rf=o.rf||pk(['#9a3b2a','#8a3426','#a5452f','#7d3226','#6e4a3a','#94503a']);
  if(trauf){const rh=.55+r()*.15;a.push(P(PR,col,0,y,zc,w,rh,len));roofX(a,w,len,y,rh,.12,rf);const dw=.3,dxo=j(w*.2),fz2=zc+len/2-(.06/rh)*(len/2),cz=fz2-.16;a.push(bx(dw,.27,.32,col,dxo,y+.135,cz),bx(dw+.02,.03,.02,TB,dxo,y+.02,fz2+.003),P(PR,rf,dxo,y+.27,cz+.02,.4,.14,dw+.1,0,Math.PI/2,0));win(a,dxo,y+.14,fz2+.004,.13,.15,FR)}
  else{const rh=w*(.8+r()*.35);gable(a,w,len,zc,y,rh,col);a.push(bx(w,.045,.02,TB,0,y+.02,zf+.006));
   const gp=pk(['king','king2','cross']);a.push(bx(.045,rh*.9,.02,TB,0,y+rh*.45,zf+.006),bx(w*.6,.04,.02,TB,0,y+rh*.42,zf+.006));if(gp!=='king')for(const sg of[-1,1]){const L=Math.hypot(w/4,rh*.42);a.push(bx(.035,L,.02,TB,sg*w/8,y+rh*.21,zf+.008,0,0,sg*Math.atan2(w/4,rh*.42)*(gp==='cross'?-1:1)))}
   const gw=r()<.5?2:1;for(let k=0;k<gw;k++)win(a,gw===1?0:(k?1:-1)*w*.2,y+rh*.22,zf+.01,.11,.15,FR,sh);if(r()<.7)a.push(bx(.13,.17,.03,'#3a2614',0,y+rh*.62,zf+.01),bx(.05,.05,.3,TB,0,y+rh*.8,zf+.12));
   roof(a,w,len+.26,zc+.06,y,rh,.05,rf)}
  a.push(bx(.12,.5,.12,pk(['#8a6f5a','#7a6a5e','#9a5a46']),j(w*.3),y+.5,-d*.25));return a}
 // B: Inn-Salzach
 function hausB(o){const{w,d=1.5,fl=3,col,top=0}=o,a=[],y0=.08,eg=.64,oh=.44,ar=.36,FR='#fbf7ee',dkc=new TH.Color(col).multiplyScalar(.62).getStyle();
  const H=fl*oh+.34+top*.12;a.push(bx(w,.12,d,'#8d8579',0,.03,0),bx(w,eg,d-ar,dkc,0,y0+eg/2,-ar/2));
  const n=Math.max(1,Math.round(w/.75)),sp=w/n;for(let k=0;k<=n;k++)a.push(bx(.13,eg-.14,.13,col,-w/2+k*sp+(k===0?.065:k===n?-.065:0),y0+(eg-.14)/2,d/2-.07));
  a.push(bx(w,.16,ar+.02,col,0,y0+eg-.08,d/2-ar/2));
  for(let k=0;k<n;k++){const cx=-w/2+sp*(k+.5),r=(sp-.14)/2;a.push(P(cyl(r,r,.02,16,Math.PI/2,Math.PI),dkc,cx,y0+eg-.16,d/2+.005,1,1,1,Math.PI/2,0,0));
   win(a,cx-sp*.15,y0+.3,d/2-ar+.01,.2,.26,'#e8dcc0');a.push(bx(.16,.36,.02,'#5a3a22',cx+sp*.22,y0+.18,d/2-ar+.01))}
  const yb=y0+eg;a.push(bx(w,H,d,col,0,yb+H/2,0));
  const m=Math.max(2,Math.round(w/.36)),ws=w/m;
  for(let f=0;f<fl;f++){const yy=yb+f*oh+oh*.55;a.push(bx(w,.03,.03,FR,0,yb+f*oh+.02,d/2+.012));for(let k=0;k<m;k++)win(a,-w/2+ws*(k+.5),yy,d/2+.006,.15,.23,FR,o.sh)}
  const yt=yb+H;a.push(bx(w+.02,.06,.08,FR,0,yt-.03,d/2+.02),bx(w,.05,d,'#8d8579',0,yt+.02,0));
  if(top===1)for(let k=0;k<3;k++)a.push(bx(w*(.5-k*.15),.12,.1,col,0,yt+.08+k*.12,d/2-.04));
  if(top===2)a.push(P(cyl(w*.22,w*.22,.1,16,Math.PI/2,Math.PI),col,0,yt+.02,d/2-.05,1,1,1,Math.PI/2,0,0));
  a.push(P(PR,'#7a3a2a',0,yt-.05,-.1,w*.9,.25,d*.8));return a}
 // C: Treppengiebel
 function hausC(o){const{w,d=1.5,fl=2,col,st='#e2dccf'}=o,a=[],y0=.08,eg=.6,oh=.46;
  a.push(bx(w,.12,d,'#8d8579',0,.03,0));const H=eg+fl*oh;a.push(bx(w,H,d,col,0,y0+H/2,0));
  if(o.brick)for(let k=0;k<40;k++)a.push(bx(.1,.035,.01,rnd()<.5?'#8f4630':'#b86a4c',(rnd()-.5)*w*.92,y0+.05+rnd()*(H-.1),d/2+.004));
  a.push(P(cyl(.17,.17,.03,16,Math.PI/2,Math.PI),st,-w*.2,y0+.42,d/2+.004,1,1,1,Math.PI/2,0,0),bx(.34,.42,.03,st,-w*.2,y0+.21,d/2+.004),P(cyl(.14,.14,.035,16,Math.PI/2,Math.PI),'#3a2614',-w*.2,y0+.42,d/2+.01,1,1,1,Math.PI/2,0,0),bx(.28,.42,.035,'#5a3a22',-w*.2,y0+.21,d/2+.01));
  win(a,w*.22,y0+.32,d/2+.006,.26,.26,st);
  for(let f=0;f<fl;f++){const yy=y0+eg+f*oh+oh*.5,m=Math.max(2,Math.round(w/.4));a.push(bx(w,.035,.03,st,0,y0+eg+f*oh,d/2+.01));for(let k=0;k<m;k++)win(a,-w/2+w/m*(k+.5),yy,d/2+.006,.13,.26,st)}
  const y=y0+H,rh=w*1.05,ns=5;roof(a,w-.04,d-.1,0,y,rh,.02,'#6f3328');
  for(let k=0;k<ns;k++){const wk=w*(1-k/ns),sh=rh/ns;for(const zz of[d/2-.09]){a.push(bx(wk,sh,.18,col,0,y+k*sh+sh/2,zz),bx(wk+.03,.04,.2,st,0,y+(k+1)*sh+.01,zz))}}
  a.push(bx(.05,.02,.02,st,0,y+rh+.1,d/2));win(a,0,y+rh*.3,d/2+.006,.14,.22,st);win(a,0,y+rh*.62,d/2+.006,.1,.14,st);return a}
 const R=new TH.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1400,820,false);R.shadowMap.enabled=true;R.setClearColor(0xbcd6e8);
 const out=[];
 const streets=[
  ['A',hausA,[{seed:3,w:1.05,fl:2,col:'#efe3c8',eg:'klapp'},{seed:11,w:1.35,fl:3,col:'#e9d6a8',eg:'schau',pat:'kreuz'},{seed:7,w:1.7,fl:2,col:'#f1e9dc',trauf:1,eg:'tor',pat:'raute'},{seed:21,w:.95,fl:3,col:'#e8c9a6',eg:'wohn',pat:'mann'},{seed:5,w:1.25,fl:2,col:'#dfe0cf',eg:'schau',pat:'schlicht'}]],
  ['A2',hausA,[{seed:41,w:1.2,fl:2,col:'#f0dcc4'},{seed:42,w:1.0,fl:3,col:'#e4d8bf'},{seed:43,w:1.45,fl:2,col:'#efe3c8'},{seed:44,w:1.1,fl:2,col:'#d9c7a5',trauf:1},{seed:45,w:1.3,fl:3,col:'#f1e9dc'}]],
  ['B',hausB,[{w:1.5,fl:3,col:'#e9c46a',sh:'#3f6b4a'},{w:1.2,fl:3,col:'#a9cfc0',top:1},{w:1.6,fl:2,col:'#e6a7a2',sh:'#3f5a7a',top:2},{w:1.3,fl:3,col:'#f0e3c6'}]],
  ['C',hausC,[{w:1.2,fl:2,col:'#a9573c',brick:1},{w:1.1,fl:3,col:'#e8e2d4'},{w:1.35,fl:2,col:'#b4613f',brick:1},{w:1.05,fl:2,col:'#d9cdb4'}]]];
 for(const[k,fn,hs]of streets.filter(q=>q[0]==='A2')){SD=7;const sc=new TH.Scene();sc.add(new TH.HemisphereLight(0xfff6e6,0x7a6a4a,.62));const dl=new TH.DirectionalLight(0xfff1d6,.72);dl.position.set(-4,9,7);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);dl.shadow.bias=-.0008;dl.shadow.normalBias=.02;Object.assign(dl.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sc.add(dl);
  const gr=new TH.Mesh(new TH.PlaneGeometry(30,30),new TH.MeshLambertMaterial({color:0x77a04f}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;sc.add(gr);
  const tot=hs.reduce((s,h)=>s+h.w,0);let x=-tot/2;const sa=[];for(let ix=0;ix<(tot+1.4)/.13;ix++)for(let iz=0;iz<9;iz++)sa.push(P(cyl(.06,.062,.02,6),['#a39d90','#8f897d','#b3ac9e','#9a9387'][(ix*7+iz*3)%4],-(tot+1.4)/2+ix*.13+(iz%2)*.065,.012,.08+iz*.125));sa.push(bx(tot+1.6,.012,1.25,'#6f695e',0,.004,.62));
  const sm=mesh(merge(sa),null,false,0);sm.receiveShadow=true;sc.add(sm);
  for(const h of hs){const a=fn(h),m=mesh(merge(a));m.position.set(x+h.w/2,0,-.75+(fn===hausA?((h.seed*37)%5-2)*.025:0));if(fn===hausA)m.rotation.z=((h.seed*13)%5-2)*.004;m.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}});sc.add(m);x+=h.w}
  const cam=new TH.PerspectiveCamera(32,1400/820,.1,100);cam.position.set(-2.9,2.9,6.6);cam.lookAt(.2,1.3,-.4);R.render(sc,cam);out.push([k,R.domElement.toDataURL('image/jpeg',.9)])}
 return out});
const fs=require('fs');for(const[k,u]of imgs)fs.writeFileSync(`/home/claude/t/stadt_${k}.jpg`,Buffer.from(u.split(',')[1],'base64'));
console.log('errs',o.errs.filter(e=>!/404/.test(e)));await o.close()})();
