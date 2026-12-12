// Browser-only dashboard regression. API replies are synthetic; no real accounts are accessed.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({channel:'msedge'});try{
const page=await browser.newPage({viewport:{width:449,height:646}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
let drafts=[{scheme:'pm-kisan',details_read:false,documents_ready:false},{scheme:'pmay-u',details_read:true,documents_ready:false},{scheme:'csss',details_read:true,documents_ready:true}].map(d=>({...d,updated_at:new Date().toISOString()}));
await page.route('**/functions/v1/citizen-workspace',async route=>{const body=route.request().postDataJSON();if(body.action==='save'){const d=drafts.find(x=>x.scheme===body.scheme);Object.assign(d,{details_read:body.details_read,documents_ready:body.documents_ready})}await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({drafts})})});
await page.goto((process.argv[2]||'http://127.0.0.1:3113/')+'#drafts',{waitUntil:'domcontentloaded',timeout:60000});await page.locator('#language').selectOption('en');
await page.getByRole('heading',{name:'How to use My drafts'}).waitFor();assert.equal(await page.locator('.draft-card').count(),0);
await page.getByRole('button',{name:'Log in with a key',exact:true}).click();const dialog=page.getByRole('dialog');await dialog.getByLabel('Private login key',{exact:true}).fill('a'.repeat(64));await dialog.getByRole('checkbox').check();await dialog.getByRole('button',{name:'Log in with a key',exact:true}).click();await page.locator('.draft-card').first().waitFor();
for(const lang of ['en','hi','bn','or']){
 await page.locator('#language').selectOption(lang);
 assert.deepEqual(await page.locator('.metric strong').allTextContents(),['3','2','1']);
 assert.equal(await page.locator('.draft-card').count(),3);
 assert.deepEqual(await page.locator('.draft-card progress').evaluateAll(es=>es.map(e=>e.value)),[0,1,2]);
 assert(await page.locator('.dashboard-notice').innerText());
 const picker=page.locator('#content select');await picker.selectOption('ready');assert.equal(await page.locator('.draft-card').count(),1);await picker.selectOption('pending');assert.equal(await page.locator('.draft-card').count(),2);await picker.selectOption('');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
}
await page.locator('#language').selectOption('en');
await page.getByRole('button',{name:'Continue checklist',exact:true}).first().click();await dialog.getByRole('checkbox').nth(0).check();await dialog.getByRole('checkbox').nth(1).check();await dialog.getByRole('button',{name:'Save checklist',exact:true}).click();await page.getByText('Checklist saved.',{exact:true}).waitFor();assert.deepEqual(await page.locator('.metric strong').allTextContents(),['3','1','2']);
const first=page.locator('.draft-card').first();await first.getByRole('button',{name:'Review checklist',exact:true}).waitFor();assert.equal(await first.getByRole('link',{name:'Open official application portal ↗',exact:true}).getAttribute('href'),'https://pmkisan.gov.in/RegistrationFormupdated.aspx');
await page.setViewportSize({width:320,height:720});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
await page.getByRole('button',{name:'Log out',exact:true}).click();assert.equal(await page.locator('.draft-card').count(),0);
drafts=[];await page.getByRole('button',{name:'Log in with a key',exact:true}).click();await dialog.getByLabel('Private login key',{exact:true}).fill('b'.repeat(64));await dialog.getByRole('checkbox').check();await dialog.getByRole('button',{name:'Log in with a key',exact:true}).click();await page.getByRole('heading',{name:'Start with one scheme'}).waitFor();assert.deepEqual(await page.locator('.metric strong').allTextContents(),['0','0','0']);assert.deepEqual(errors,[]);
console.log('PASS dashboard in 4 languages: saved/pending/complete counts, progress, filters, edit/save updates, official links, logout privacy, empty state, 449px and 320px layouts. API mocked; no citizen records touched.');
}finally{await browser.close()}})().catch(e=>{console.error(e.message);process.exitCode=1});


