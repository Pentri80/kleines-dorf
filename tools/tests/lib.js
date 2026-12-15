const {chromium}=require('playwright-core');
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=process.env.ROOT||'/home/claude/kleines-dorf';
function serve(){return new Promise(r=>{const s=http.createServer((q,res)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'application/octet-stream'});res.end(d)})});s.listen(0,()=>r(s))})}
async function open(opts={}){const srv=await serve();const br=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await br.newContext({viewport:opts.vp||{width:390,height:844}});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const url=`http://localhost:${srv.address().port}/index.html`;
if(opts.save)await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');localStorage.setItem('kleinesdorf1',s)}},opts.save);
await pg.goto(url);await pg.waitForTimeout(1500);
const b=pg.getByText('Los geht’s!');if(await b.count())await b.first().click().catch(()=>{});await pg.waitForTimeout(500);
return {br,pg,errs,srv,ctx,url,close:async()=>{await br.close();srv.close()}}}
module.exports={open};
