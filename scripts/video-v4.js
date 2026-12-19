const {chromium}=require('playwright-core');
const fs=require('fs');
const exe=process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell';
const OUT=process.env.HOME+'/workspace/al-hilal-organic-food/preview/';
async function record(browser,name,vp,mobile){
  const dir='/tmp/ah-vid-'+name; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
  const ctx=await browser.newContext({viewport:vp,recordVideo:{dir,size:vp},isMobile:mobile,hasTouch:mobile});
  const page=await ctx.newPage();
  await page.goto('http://localhost:3100/',{waitUntil:'networkidle'});
  await page.waitForTimeout(2600); // hero choreography + ambient
  if(!mobile){ await page.mouse.move(vp.width*0.72,vp.height*0.38,{steps:18}); await page.waitForTimeout(700);
               await page.mouse.move(vp.width*0.6,vp.height*0.55,{steps:18}); await page.waitForTimeout(700); }
  await page.evaluate(async()=>{const H=document.body.scrollHeight-innerHeight;const t0=performance.now(),D=11000;
    await new Promise(res=>{const step=(t)=>{const k=Math.min(1,(t-t0)/D);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,H*e);k<1?requestAnimationFrame(step):res()};requestAnimationFrame(step)});});
  await page.waitForTimeout(1200);
  await page.evaluate(async()=>{const y=scrollY,t0=performance.now(),D=2600;
    await new Promise(res=>{const step=(t)=>{const k=Math.min(1,(t-t0)/D);scrollTo(0,y*(1-k));k<1?requestAnimationFrame(step):res()};requestAnimationFrame(step)});});
  await page.waitForTimeout(1500);
  const vid=page.video(); await ctx.close();
  const src=await vid.path(); fs.copyFileSync(src,OUT+'v4-scroll-home-'+name+'.webm');
  console.log('saved',name);
}
(async()=>{const b=await chromium.launch({executablePath:exe});
 await record(b,'desktop',{width:1280,height:800},false);
 await record(b,'mobile',{width:390,height:844},true);
 // fresh hero screenshots after spacing fix
 const d=await b.newContext({viewport:{width:1440,height:900}}); const dp=await d.newPage();
 await dp.goto('http://localhost:3100/',{waitUntil:'networkidle'}); await dp.waitForTimeout(1800);
 await dp.screenshot({path:OUT+'v4-01-home-desktop.png'});
 const m=await b.newContext({viewport:{width:390,height:844}}); const mp=await m.newPage();
 await mp.goto('http://localhost:3100/',{waitUntil:'networkidle'}); await mp.waitForTimeout(1800);
 await mp.screenshot({path:OUT+'v4-09-home-mobile.png'});
 await b.close();})().catch(e=>{console.error(e);process.exit(1)});
