import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const journey=JSON.parse((await readFile(new URL('../src/locales/journey.json',import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const cases = [
  ['en','Speak','Microphone access is blocked','Speech recognition is not available'],
  ['hi','बोलें','माइक्रोफ़ोन की अनुमति बंद है','इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है'],
  ['bn','বলুন','মাইক্রোফোন ব্যবহারের অনুমতি বন্ধ আছে','এই ব্রাউজারে ভয়েস শনাক্তকরণ নেই'],
  ['or','କୁହନ୍ତୁ','ମାଇକ୍ରୋଫୋନ୍ ବ୍ୟବହାର ପାଇଁ ଅନୁମତି ବନ୍ଦ ଅଛି','ଏହି ବ୍ରାଉଜରରେ ସ୍ୱର ଚିହ୍ନଟ ନାହିଁ']
];
const browser=await chromium.launch({channel:'msedge'});
try {
  for(const outcome of ['denied','unsupported']){
    const page=await browser.newPage();
    await page.addInitScript(mode=>{
      const engine=mode==='unsupported'?undefined:class {start(){this.onerror({error:'not-allowed'})}};
      for(const key of ['SpeechRecognition','webkitSpeechRecognition']) Object.defineProperty(window,key,{value:engine,configurable:true});
    },outcome);
    await page.route('**/api/state',route=>route.fulfill({json:{consent:true,events:[],draft:false,escalated:false}}));
    await page.goto(new URL('/demo',process.env.DEMO_URL||'http://127.0.0.1:3111').href);
    for(const [lang,speak,blocked,unsupported] of cases){
      await page.locator('#language').selectOption(lang);
      await page.getByRole('button',{name:journey[lang].ai,exact:true}).click();
      await page.getByRole('checkbox').last().check();
      await page.getByRole('button',{name:speak,exact:true}).click();
      await page.getByRole('alert').filter({hasText:outcome==='denied'?blocked:unsupported}).waitFor({timeout:5000});
      await page.getByRole('textbox').fill('Demo');
      assert.equal(await page.getByRole('textbox').inputValue(),'Demo');
      console.log('PASS',lang,outcome);
    }
    await page.close();
  }
}finally{await browser.close()}

