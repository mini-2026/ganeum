// 공통 도구: const {open}=require('./h.js'); const {page,log,close,ctx}=await open({w:360,h:740,dark:false,native:false,ls:{},rates:'ok'|'fail',big:false})
const {chromium}=require('playwright');const fs=require('fs');const A=process.env.ASSETS||require('path').join(__dirname,'../android/assets/');
const R={USD:1,KRW:1400,JPY:150,EUR:.92,CNY:7.2,THB:34,VND:25400,TWD:32,HKD:7.8,GBP:.78,SGD:1.34,PHP:58,AUD:1.5,CAD:1.38,CHF:.88,MYR:4.4,IDR:16000};
exports.open=async(o={})=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:o.w||360,height:o.h||740},hasTouch:true,isMobile:true,locale:'ko-KR',timezoneId:'Asia/Seoul',colorScheme:o.dark?'dark':'light',permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});
const log=[],reqs=[];
await ctx.route('**/*',r=>{const u=r.request().url();
 if(u.startsWith('https://mini-2026.github.io/ganeum/app/')){let f=u.split('/app/')[1].split(/[?#]/)[0]||'index.html';return fs.existsSync(A+f)?r.fulfill({path:A+f}):r.fulfill({status:404,body:''});}
 reqs.push(u);if(u.includes('api.github.com')||u.startsWith('https://mini-2026.github.io'))return r.fulfill({status:404,body:'{}'});
 if(o.rates==='fail')return r.abort();
 return r.fulfill({json:{result:'success',base:'USD',base_code:'USD',date:'2026-12-30',time_last_update_unix:Math.floor(Date.now()/1000)-3600,rates:o.R||R,usd:Object.fromEntries(Object.entries(o.R||R).map(([k,v])=>[k.toLowerCase(),v]))},headers:{'access-control-allow-origin':'*'}});});
if(o.ls)await ctx.addInitScript(l=>{if(!sessionStorage.__i){sessionStorage.__i=1;for(const k in l)localStorage.setItem(k,typeof l[k]==='string'?l[k]:JSON.stringify(l[k]));}},o.ls);
const page=await ctx.newPage();page.on('pageerror',e=>log.push('PAGEERR '+e.message));page.on('console',m=>{if(m.type()==='error'&&!/404|ERR_FAILED/.test(m.text()))log.push('CON '+m.text())});
await page.goto('https://mini-2026.github.io/ganeum/app/');await page.waitForTimeout(500);
const press=async s=>{const m={'÷':'/','×':'*','−':'-'};for(const k of s.split(' '))await page.locator(`[data-k="${m[k]||k}"]`).click();};
return{page,ctx,log,reqs,press,close:()=>b.close()};};
