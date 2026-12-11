import { createHash } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import nextEnv from '@next/env';
import assert from 'node:assert/strict';
nextEnv.loadEnvConfig(process.cwd());
const { SUPABASE_URL, SUPABASE_SECRET_KEY, GEMINI_API_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SECRET_KEY || !GEMINI_API_KEY) { console.error('Missing Supabase or Gemini configuration.'); process.exit(1); }
const base=process.env.DEMO_URL || 'http://localhost:3000';
const db=createClient(SUPABASE_URL,SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
let cookie='', hash='';
async function request(path,body) {
 const r=await fetch(`${base}/api/${path}`,{method:body?'POST':'GET',headers:{...(cookie?{cookie}:{}),...(body?{'content-type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const sc=r.headers.get('set-cookie');if(sc)cookie=sc.split(';')[0];
 let data;try{data=await r.json()}catch{throw Error(`${path}: non-JSON response (${r.status})`)}
 if(!r.ok)throw Error(`${path}: HTTP ${r.status}`);
 return data;
}
try {
 await request('state');const token=cookie.split('=')[1];assert.ok(token,'Missing demo session cookie');hash=createHash('sha256').update(token).digest('hex');
 await request('consent',{});await request('check',{value:'missing'});
 let {data,error}=await db.from('nagrikone_demo_sessions').select('state').eq('session_hash',hash).single();if(error)throw Error('Supabase read failed');assert.equal(data.state.result,'unknown');
 console.log('PASS Supabase: synthetic state persisted and missing data is unknown.');
 await request('ai-consent',{value:'yes'});
 const reply=await request('assistant',{text:'Please explain eligibility in this synthetic demo.'});
 assert.equal(reply.mode,'gemini','Gemini did not respond; assistant fell back to local mode');
 assert.equal(reply.intent,'eligibility','Gemini returned an unexpected topic');
 console.log('PASS Gemini: live model classified a synthetic question.');
 await request('withdraw',{});
 ({data,error}=await db.from('nagrikone_demo_sessions').select('session_hash').eq('session_hash',hash).maybeSingle());if(error)throw Error('Supabase deletion verification failed');assert.equal(data,null);
 console.log('PASS Consent withdrawal: synthetic database record deleted.');
} catch(e) {console.error('FAIL:',e instanceof Error?e.message:'Integration test failed');process.exitCode=1;}
finally {if(hash){const {error}=await db.from('nagrikone_demo_sessions').delete().eq('session_hash',hash);if(error){console.error('FAIL: test record cleanup was not confirmed.');process.exitCode=1;}}}
