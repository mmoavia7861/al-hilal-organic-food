const {chromium}=require('playwright-core');
const fs=require('fs');
const exe=process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell';
const OUT=process.env.HOME+'/workspace/al-hilal-organic-food/preview/';
(async()=>{const browser=await chromium.launch({executablePath:exe});
 const ctx=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await ctx.newPage(); const log=[];
 const check=(n,c)=>{log.push((c?'PASS ':'FAIL ')+n); if(!c)process.exitCode=1;};
 await page.goto('http://localhost:3100/',{waitUntil:'networkidle'});
 check('home H1', (await page.textContent('h1')).replace(/\s+/g,' ').includes('Khalis Shahad'));
 const homeBody=await page.textContent('body'); check('home sections', ['Best Sellers','Danedar Desi Ghee','Money-Back Guarantee','Aksar Poochay'].every(t=>homeBody.includes(t)));
 await page.screenshot({path:OUT+'v4-12-home-full-desktop.png',fullPage:true});
 await page.screenshot({path:OUT+'v4-01-home-desktop.png'});
 await page.goto('http://localhost:3100/shop',{waitUntil:'networkidle'});
 check('shop 5 products', await page.locator('article').count()===5);
 check('shop hero', (await page.textContent('h1')).includes('Shop All Products'));
 await page.screenshot({path:OUT+'v4-02-shop-desktop.png'});
 await page.goto('http://localhost:3100/shop?cat=Honey',{waitUntil:'networkidle'});
 check('shop honey filter 2', await page.locator('article').count()===2);
 await page.goto('http://localhost:3100/product/chhoti-makhi-shahad',{waitUntil:'networkidle'});
 check('first-load price ½kg Rs 2,000', (await page.getByTestId('price').textContent()).includes('2,000'));
 await page.getByRole('button',{name:/1 kg — Rs 4,000/}).first().click();
 check('1kg price Rs 4,000', (await page.getByTestId('price').textContent()).includes('4,000'));
 check('baby warning', (await page.textContent('body')).includes('1 saal se kam'));
 await page.screenshot({path:OUT+'v4-03-product-desktop.png'});
 await page.getByRole('button',{name:/Add to Cart —/}).click();
 await page.goto('http://localhost:3100/cart',{waitUntil:'networkidle'});
 check('cart total 4,000', (await page.textContent('body')).includes('Rs 4,000'));
 await page.screenshot({path:OUT+'v4-04-cart-desktop.png'});
 await page.goto('http://localhost:3100/checkout',{waitUntil:'networkidle'});
 await page.fill('input[name=name]','Test Customer'); await page.fill('input[name=phone]','0300-1234567');
 await page.fill('textarea[name=address]','House 1, Street 2, Paradise City'); await page.fill('input[name=city]','Jhang');
 await page.getByRole('button',{name:/Order Confirm/}).click();
 await page.waitForSelector('text=Order mil gaya');
 const body=await page.textContent('body'); const oid=body.match(/AH-[A-Z0-9]+/)[0];
 check('order placed '+oid, !!oid);
 await page.screenshot({path:OUT+'v4-05-order-placed.png'});
 // tracking
 await page.goto('http://localhost:3100/track-order',{waitUntil:'networkidle'});
 await page.fill('input[name=id]',oid); await page.fill('input[name=phone]','0300-1234567');
 await page.getByRole('button',{name:/Track Karein/}).click();
 await page.waitForSelector('text=Pending');
 check('tracking shows Pending', true);
 // admin setup (first run) with throwaway test password, then verify order visible
 await page.goto('http://localhost:3100/admin',{waitUntil:'networkidle'});
 if(page.url().includes('/setup')){ await page.fill('input[name=password]','test-admin-pass-123');
   await page.getByRole('button',{name:/Create Admin/}).click(); await page.waitForURL('**/admin'); }
 else if(page.url().includes('/login')){ await page.fill('input[name=password]','test-admin-pass-123');
   await page.getByRole('button',{name:'Login'}).click(); await page.waitForURL('**/admin'); }
 check('admin dashboard', (await page.textContent('body')).includes('Admin Dashboard'));
 await page.screenshot({path:OUT+'v4-06-admin-desktop.png'});
 await page.goto('http://localhost:3100/admin/orders',{waitUntil:'networkidle'});
 check('order in admin', (await page.textContent('body')).includes(oid));
 await page.screenshot({path:OUT+'v4-07-admin-orders.png'});
 await page.goto('http://localhost:3100/admin/products',{waitUntil:'networkidle'});
 check('admin products prices', (await page.textContent('body')).includes('Chhoti Makhi'));
 await page.goto('http://localhost:3100/honey-price-in-pakistan',{waitUntil:'networkidle'});
 check('price page table', (await page.textContent('body')).includes('Rs 4,000'));
 await page.screenshot({path:OUT+'v4-08-price-page-desktop.png'});
 // mobile
 const m=await browser.newContext({viewport:{width:390,height:844}});
 const mp=await m.newPage();
 await mp.goto('http://localhost:3100/',{waitUntil:'networkidle'});
 await mp.screenshot({path:OUT+'v4-09-home-mobile.png'});
 await mp.goto('http://localhost:3100/product/desi-ghee',{waitUntil:'networkidle'});
 check('mobile ghee ½kg 1,500', (await mp.getByTestId('price').textContent()).includes('1,500'));
 await mp.screenshot({path:OUT+'v4-10-product-mobile.png'});
 await mp.goto('http://localhost:3100/shop',{waitUntil:'networkidle'});
 await mp.screenshot({path:OUT+'v4-11-shop-mobile.png'});
 // animation checks (v4)
 const mp2=await m.newPage();
 await mp2.goto('http://localhost:3100/product/chhoti-makhi-shahad',{waitUntil:'networkidle'});
 await mp2.evaluate(()=>window.scrollTo(0,1400)); await mp2.waitForTimeout(900);
 check('sticky mobile buy bar shows', await mp2.locator('.ah-sticky-bar.ah-show').count()===1);
 await mp2.screenshot({path:OUT+'v4-13-sticky-bar-mobile.png'});
 await mp2.goto('http://localhost:3100/',{waitUntil:'networkidle'});
 await mp2.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,160));}});
 await mp2.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await mp2.waitForTimeout(2200);
 const hidden=await mp2.evaluate(()=>[...document.querySelectorAll('.reveal')].filter(e=>getComputedStyle(e).opacity==='0').length);
 check('all reveals visible after scroll ('+hidden+' hidden)', hidden===0);
 // v4 motion checks
 await page.goto('http://localhost:3100/',{waitUntil:'networkidle'}); await page.waitForTimeout(1600);
 check('rotating badge present', await page.locator('.ah-rot-badge svg').count()===1);
 check('spark field present', await page.locator('.ah-spark').count()>=10);
 const wordOp=await page.evaluate(()=>[...document.querySelectorAll('.ah-word')].every(e=>getComputedStyle(e).opacity==='1'));
 check('hero words revealed', wordOp);
 // desktop tilt on product card
 await page.goto('http://localhost:3100/shop',{waitUntil:'networkidle'});
 const card=page.locator('[data-tilt-card]').first(); await card.scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
 const bb=await card.boundingBox(); await page.mouse.move(bb.x+bb.width*0.8, bb.y+bb.height*0.25); await page.waitForTimeout(500);
 const tilt=await card.evaluate(e=>e.style.transform);
 check('card 3D tilt on hover ('+tilt.slice(0,40)+')', tilt.includes('rotateX'));
 // gallery auto-crossfade
 const gp=await ctx.newPage(); await gp.goto('http://localhost:3100/product/chhoti-makhi-shahad',{waitUntil:'networkidle'});
 const dot0=await gp.evaluate(()=>[...document.querySelectorAll('.ah-dot')].findIndex(e=>e.classList.contains('ah-dot-on')));
 await gp.waitForTimeout(4000);
 const dot1=await gp.evaluate(()=>[...document.querySelectorAll('.ah-dot')].findIndex(e=>e.classList.contains('ah-dot-on')));
 check('gallery auto-advance dot '+dot0+'->'+dot1, dot0===0 && dot1>0);
 // ambient pause offscreen + no h-overflow (mobile)
 await mp2.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await mp2.waitForTimeout(700);
 const heroLive=await mp2.evaluate(()=>document.querySelector('[data-ambient]').classList.contains('ah-live'));
 check('ambient paused offscreen', heroLive===false);
 const overflow=await mp2.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
 check('no horizontal overflow mobile', overflow);
 console.log(log.join('\n')); console.log('ORDER_ID='+oid);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
