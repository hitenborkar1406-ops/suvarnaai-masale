// Build and serve dist before running. Only the loopback preview is contacted.
const {chromium}=require('playwright-core');
const axe=require('axe-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const pages=require('../tools/pages.cjs');
const base='http://127.0.0.1:8173/';
const paths=['',...Object.keys(pages).map(k=>k+'/')];
const widths=[320,375,390,768,1024,1440];
const languages=['en','hi','mr'];
const problems=new Set();
async function run(browser){
  const page=await browser.newPage({reducedMotion:'reduce'});
  page.setDefaultTimeout(3500);
  page.on('pageerror',err=>{problems.add(err.message);console.error(err)});
  page.on('response',r=>{if(r.status()>=400)problems.add(r.url())});
  await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  await page.addInitScript(()=>{
    window.open=url=>{window.draft=url};
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}});
    Object.defineProperty(navigator,'share',{value:async ({text})=>window.shared=text});
  });
  const go=async path=>{await page.goto(base+path);await page.evaluate(()=>document.fonts.ready)};
  const lang=l=>page.selectOption('#language',l);
  const size=width=>page.setViewportSize({width,height:840});
  const click=id=>page.click('#'+id);
  const fill=(id,v)=>page.fill('#'+id,v);
  const read=id=>page.innerText('#'+id);
  const draft=async()=>new URL(await page.evaluate(()=>window.draft)).searchParams.get('text');
  await size(390);
  await go('');
  assert.equal(await page.locator('.pack').count(),3);
  if(process.env.SHOTS){
    for(const w of [320,390,1440]){
      await size(w);
      await go('#prices');
      await page.screenshot({path:'/tmp/price'+w+'.png'});
    }
    await size(390);await go('');await page.reload();
  }
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.className),'guideLink');await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'plus0');
  for(let i=0;i<3;i++){
    await click('add'+i);await click('plus'+i);await click('minus'+i);
  }
  assert.equal(await read('cost'),'₹455 · 400 g');
  await lang('mr');await page.reload();
  assert.equal(await page.inputValue('#language'),'mr');
  assert.match(await read('cartNet'),/455/);
  await lang('en');
  await page.locator('.dock a[href="./#cart"]').click();
  await click('delete2');await click('more1');await click('less1');await click('more1');
  assert.equal(await read('cartNet'),'₹305');
  await click('swap');assert.equal(await read('cartNet'),'₹270');
  await fill('coupon','FAKE');assert.match(await read('couponStatus'),/unavailable/);
  await click('checkout');await click('whatsapp');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'fullName');
  await fill('pin','000000');await click('checkPin');assert.match(await read('pinStatus'),/6-digit/);
  for(const [key,value] of Object.entries({fullName:'Test Buyer',mobile:'९८७६५४३२१०',street:'10 Example',area:'Example',pin:'४४०००१',instructions:'Noon & bell'}))await fill(key,value);
  await click('checkPin');assert.match(await read('pinStatus'),/confirmation/);
  await page.selectOption('#payment','upi');
  await page.check('#ingredients');await page.check('#sample');
  await page.locator('#messagePreview summary').click();
  for(const l of languages){
    await lang(l);await click('whatsapp');
    assert.equal(await draft(),await read('msg'));
    assert.match(await draft(),/UPI/);assert.match(await draft(),/440001/);
    await click('copy');await click('share');
    assert.equal(await page.evaluate(()=>window.copied),await draft());
    assert.equal(await page.evaluate(()=>window.shared),await draft());
  }
  assert.doesNotMatch(await page.evaluate(()=>JSON.stringify(localStorage)),/Buyer|440001|Noon/);
  await page.check('#pickup');await click('whatsapp');assert.doesNotMatch(await draft(),/440001|Noon/);
  await page.check('#ask');await click('whatsapp');assert.doesNotMatch(await draft(),/Buyer/);
  await click('clearFields');await click('emptyCart');assert(await page.isVisible('#empty'));
  await click('buy0');assert(await page.isChecked('#delivery'));
  await lang('en');
  for(const route of ['bulk/?grams=1000','partner/','samples/']){
    await go(route);
    if(route.startsWith('bulk'))assert.equal(await page.inputValue('#purpose'),'1000');
    await fill('mobile','12');await fill('business','Test Kitchen');await fill('locality','Test Area');
    if(await page.isVisible('#volume'))await fill('volume','8');
    if(await page.isVisible('#wantSample'))await page.check('#wantSample');
    await page.click('#lead button');assert(await read('formError'));
    await fill('mobile','9876543210');
    for(const l of languages){
      await lang(l);await page.click('#lead button');
      const href=new URL(await page.getAttribute('#sendLead','href'));
      assert.equal(href.pathname,'/918208668789');
      assert.equal(href.searchParams.get('text'),await read('leadText'));
      assert.match(await read('leadText'),/Test Kitchen/);
      await fill('note',l);assert(!await page.isVisible('#leadReview'));
    }
  }
  await go('guide/');await lang('en');await fill('uses','17');await page.click('#finder button');
  assert.match(await read('plan'),/exceed/);await fill('uses','4');await page.click('#finder button');assert.match(await read('plan'),/100 g/);
  await page.selectOption('#audience','business');await page.click('#finder button');
  assert.equal(await page.getAttribute('#recommended','href'),'../bulk/');
  const [ics]=await Promise.all([page.waitForEvent('download'),page.click('#refill button')]);
  assert.match(fs.readFileSync(await ics.path(),'utf8'),/BEGIN:VALARM/);
  await go('batch/?code=unknown');assert.match(await read('record'),/No verified/);
  await fill('code','constructor');await page.click('#batchForm button');assert.match(await read('record'),/No verified/);
  await go('kitchen/#chole');assert(await page.isVisible('#chole ol'));
  for(const a of await page.locator('details').all()){
    if(await a.getAttribute('open')===null)await a.locator('summary').click();
    assert.match(decodeURIComponent(await a.locator('a.recipeShare').getAttribute('href')),/SuvarnAai/);
  }
  await go('');
  for(const detail of await page.locator('.pack details,#faq details').all()){
    await detail.locator('summary').click();
    assert(await detail.locator('p').first().isVisible());
    await detail.locator('summary').click();
  }
  for(const a of await page.locator('.dock a').all()){
    const u=new URL(await a.getAttribute('href'),base);
    if(u.pathname==='/'){
      await a.click();assert.equal(page.url(),u.href);
    }
  }
  await page.locator('.dock a').last().click();
  assert.equal(page.url(),base+'contact/');
  console.log('Cart, storage, draft, enquiries, calendar and kitchen passed');
  const internal=new Set();
  for(const path of paths){
    await go(path);
    await page.addScriptTag({content:axe.source});
    for(const l of languages){
      await lang(l);
      await page.evaluate(()=>document.fonts.ready);
      for(const w of widths){
        await size(w);
        if((w===320||w===1440)&&['','bulk/','card/'].includes(path)){
          const v=await page.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes[0].target]));
          for(const issue of v)problems.add([path,l,w,JSON.stringify(issue)].join(' '));
        }
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        if(overflow>1)problems.add(path+' '+l+' '+w+' overflow '+overflow);
        if(process.env.SHOTS && (w===390||w===1440)&&l==='en'&&['','guide/','bulk/','card/'].includes(path))
          await page.screenshot({path:'/tmp/store'+(path.split('/')[0]||'home')+w+'.png'});
      }
    }
    await lang('en');await size(390);
    const violations=await page.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes[0].target]));
    for(const v of violations)problems.add(path+' '+JSON.stringify(v));
    for(const href of await page.locator('a[href]').evaluateAll(links=>links.map(a=>a.href))){
      if(href.startsWith(base))internal.add(href);
      else assert.match(href,/^(https:\/\/wa.me\/|tel:\+918208668789)/);
    }
    console.log(path||'home',violations.length,'axe findings');
  }
  for(const href of internal){
    const u=new URL(href);
    if(/\.(pdf|png)$/.test(u.pathname)){assert((await page.request.head(href)).ok());continue}
    if(!paths.includes(u.pathname.slice(1)))problems.add('link '+href);
    if(u.hash){
      const target=href.split('#')[0];
      if((await page.url()).split('#')[0]!==target)await page.goto(target);
      if(!await page.locator(u.hash).count())problems.add('missing '+href);
    }
  }
  console.log(internal.size,'internal links checked');
  // Synthetic fixtures stay in this isolated browser. Never use them as store settings.
  const isolated=await browser.newPage({reducedMotion:'reduce'});
  await isolated.route('**/store.js',async route=>{
    const response=await route.fetch();
    const body=await response.text()+`
    Object.assign(Store.config,{
      zones:{'440001':{fee:25,eta:['Test estimate','समय','वेळ']}},
      restrictToZones:true, discounts:{TEST:{minimum:100,percent:10}},referral:'TEST',
      batches:{'QA-ONLY':{packed:'2030-01-01',bestBefore:'2030-01-02',storage:['Example','उदाहरण','उदाहरण']}}
    });
    Store.config.packs[2].enabled=false;`;
    await route.fulfill({response,body});
  });
  await isolated.addInitScript(()=>window.open=url=>{window.draft=url});
  await isolated.goto(base+'?ref=TEST');
  assert(!await isolated.isVisible('#add2'));
  await isolated.click('#buy1');
  assert.equal(await isolated.innerText('#cartNet'),'₹108');
  for(const [key,val] of Object.entries({fullName:'QA',mobile:'9000000000',street:'Example',area:'Example',pin:'400001'}))await isolated.fill('#'+key,val);
  await isolated.click('#whatsapp');
  assert.equal(await isolated.evaluate(()=>window.draft),undefined);
  assert.match(await isolated.innerText('#pinError'),/Outside/);
  await isolated.fill('#pin','440001');
  await isolated.selectOption('#payment','cash');
  await isolated.click('#whatsapp');
  assert.match(decodeURIComponent(await isolated.evaluate(()=>window.draft)),/₹133/);
  await isolated.goto(base+'batch/?code=qa-only');
  assert.match(await isolated.innerText('#record'),/2030-01-02/);
  await isolated.close();
  const fallback=await browser.newPage({javaScriptEnabled:false});
  await fallback.goto(base);
  assert(await fallback.locator('.fallback a').first().isVisible());
  await fallback.close();
  assert.deepEqual([...problems],[]);
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'/opt/microsoft/msedge/msedge'});
 try{await run(browser)}finally{await browser.close()}
})();
