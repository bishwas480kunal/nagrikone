import test from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.DEMO_URL || 'http://localhost:3000';
async function req(path,method='GET',value,cookie='') {const r=await fetch(base+'/api/'+path,{method,headers:{'content-type':'application/json',...(cookie?{cookie}:{})},...(method==='POST'?{body:JSON.stringify({value})}:{})});return {status:r.status,body:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};}
test('consent, unknown, confirmation, isolation and withdrawal',async()=>{
 const a=await req('state'); const cookie=a.cookie; assert.ok(cookie); assert.equal(a.body.consent,false);
 assert.equal((await req('check','POST','missing',cookie)).status,400);
 assert.equal((await req('consent','POST',undefined,cookie)).body.consent,true);
 let r=await req('check','POST','missing',cookie); assert.equal(r.body.result,'unknown');
 assert.equal((await req('draft','POST','confirm',cookie)).status,400);
 assert.equal((await req('escalate','POST','confirm',cookie)).body.escalated,true);
 const b=await req('state'); assert.equal(b.body.consent,false); assert.equal(b.body.escalated,false);
 r=await req('withdraw','POST',undefined,cookie);assert.equal(r.body.consent,false);assert.deepEqual(r.body.events,[]);
});
test('draft requires confirmation and never submits',async()=>{
 const cookie=(await req('state')).cookie;await req('consent','POST',undefined,cookie);await req('check','POST','complete',cookie);
 assert.equal((await req('draft','POST',undefined,cookie)).status,400);
 const r=await req('draft','POST','confirm',cookie);assert.equal(r.body.draft,true);assert.equal(r.body.escalated,false);assert.equal(r.body.submitted,undefined);const review=await req('escalate','POST','confirm',cookie);assert.equal(review.body.escalated,true);assert.equal(review.body.draft,true);await req('withdraw','POST',undefined,cookie);
});
test('conflicting records are unknown',async()=>{const cookie=(await req('state')).cookie;await req('consent','POST',undefined,cookie);const r=await req('check','POST','conflict',cookie);assert.equal(r.body.result,'unknown');assert.equal((await req('escalate','POST','confirm',cookie)).body.reason,'Synthetic records mein conflict');await req('withdraw','POST',undefined,cookie);});
test('assistant requires consent and does not execute actions',async()=>{
 const cookie=(await req('state')).cookie;
 assert.equal((await req('assistant','POST',undefined,cookie)).status,403);
 await req('consent','POST',undefined,cookie);
 const r=await fetch(base+'/api/assistant',{method:'POST',headers:{'content-type':'application/json',cookie},body:JSON.stringify({text:'eligibility'})});const a=await r.json();assert.equal(a.intent,'eligibility');assert.equal(a.mode,'local');
 const state=await req('state','GET',undefined,cookie);assert.equal(state.body.result,undefined);assert.equal(state.body.draft,false);
 const sensitive=await fetch(base+'/api/assistant',{method:'POST',headers:{'content-type':'application/json',cookie},body:JSON.stringify({text:'9876543210'})});assert.equal(sensitive.status,400);
 await req('ai-consent','POST','yes',cookie);assert.equal((await req('state','GET',undefined,cookie)).body.aiConsent,true);await req('withdraw','POST',undefined,cookie);assert.equal((await req('state','GET',undefined,cookie)).body.aiConsent,false);
});
