import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const copy=JSON.parse((await readFile(new URL('../src/locales/journey.json',import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const browser=await chromium.launch({channel:process.env.TEST_BROWSER || 'msedge',headless:true});
try {
  for(const [lang,t] of Object.entries(copy)){
    const context=await browser.newContext();
    const page=await context.newPage();
    const button=name=>page.getByRole('button',{name,exact:true});
    const nav=name=>page.locator('nav').getByRole('button',{name,exact:true}).click();
    const heading=name=>page.getByRole('heading',{name,exact:true}).waitFor();
    try{
      await page.goto(new URL('/demo',process.env.DEMO_URL || 'http://localhost:3111').href);
      await page.locator('#language').selectOption(lang);
      for(const scenario of ['complete','missing','conflict']){
        await nav(t.journey);
        await button(t.allow).click();
        await button(t[scenario]).click();
        await heading(scenario==='complete'?t.review:t.unknown);
        if(scenario==='complete'){
          await button(t.draft).click();
          await button(t.yes).click();
          await heading(t.saved);
        }else assert.equal(await button(t.draft).count(),0);
        await button(t.refer).click();
        await heading(t.pending);
        await nav(t.status);
        await heading(t.pending);
        await page.reload();
        await heading(t.pending);
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        await nav(t.officer);
        await heading(t.pending);
        await nav(t.privacy);
        await button(t.withdraw).click();
        await page.getByText(t.withdrawn,{exact:true}).waitFor();
        await nav(t.status);
        await heading(t.empty);
      }
      console.log('PASS',lang,'complete, missing, conflict, referral, tracking, refresh and withdrawal');
    }finally{
      await page.request.post(new URL('/api/withdraw',page.url()).href,{data:{}});
      await context.close();
    }
  }
}finally{await browser.close()}

