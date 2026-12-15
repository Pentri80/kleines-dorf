// baut ein Mittelspiel-Dorf im Browser auf
module.exports=async function town(pg,o={}){return pg.evaluate((o)=>{const D=window.__dorf,G=D.G;window.__reveal(48,48,40);G.tier=5;G.baseOK=true;
for(const k of ['Bretter','Stein','Holz','Fisch','Brot','Wurst','Bier','Werkzeug','Eisen','Getreide','Mehl','Wasser','Kleidung','Wild','Beeren'])G.stock[k]=(G.stock[k]||0)+150;
const T=o.types||['holz','holz','saege','stein','jaeger','sammler','fischer','fischer','bauhuette','wohnhaus','wohnhaus','wohnhaus','wohnhaus','wohnhaus','foerster','bauer','muehle','baecker','scheune','schwein','metzger','brauerei','gasthaus','schule','brunnen','brunnen','schmied','werkzeug','erzmine','kraeuter','kirche','rathaus','markt','weber','schaefer','wohnhaus','wohnhaus'];
const placed=[],miss=[];for(const t of T){if(!D.B[t]){miss.push(t);continue}let ok=false;for(let r=3;r<34&&!ok;r++)for(let a=0;a<r*8&&!ok;a++){const ang=a/(r*8)*Math.PI*2,x=Math.round(47+Math.cos(ang)*r),y=Math.round(48+Math.sin(ang)*r);for(let rr=0;rr<4&&!ok;rr++)if(D.canPlace(x,y,rr)){D.mkB(t,x,y,true,2,rr);ok=true;placed.push(t)}}if(!ok)miss.push(t)}
const n=o.adults||30;for(let i=0;i<n;i++)D.mkS(47*32+Math.random()*200,48*32+Math.random()*200,{age:20+Math.random()*30});
return {placed:placed.length,miss,s:G.s.length}},o)}
