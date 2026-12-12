if(process.env.RUN_LIVE_AUTH_TESTS!=='1')throw Error('Set RUN_LIVE_AUTH_TESTS=1 to run disposable synthetic-account tests.');
const {chromium}=require('playwright-core');
const {createClient}=require('@supabase/supabase-js');
const fs=require('fs'),assert=require('assert/strict'),crypto=require('crypto');
const env=Object.fromEntries(fs.readFileSync(require('path').join(__dirname,'../.env.local'),'utf8').split(/\r?\n/).filter(l=>/^[A-Z_]+=/.test(l)).map(l=>{const i=l.indexOf('=');return[l.slice(0,i),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const admin=createClient(env.SUPABASE_URL,env.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
const pub='sb_publishable_tERc5-Vdg0-A5XnzWLkPYg_eCSlaMOI';
const api=env.SUPABASE_URL+'/functions/v1/citizen-workspace';
const base=process.argv[2]||'https://bishwas480kunal.github.io/nagrikone/';
const email='qa-'+crypto.randomBytes(8).toString('hex')+'@example.com',password=crypto.randomBytes(20).toString('hex');let userId,b;
async function post(token,action,extra={}){return fetch(api,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,...extra})})}
(async()=>{try{
const generated=await admin.auth.admin.generateLink({type:'signup',email,password});assert.ifError(generated.error);userId=generated.data.user.id;
const client=createClient(env.SUPABASE_URL,pub,{auth:{persistSession:false,autoRefreshToken:false}});
let denied=await client.auth.signInWithPassword({email,password});assert(denied.error);console.log('PASS unverified email sign-in denied');
const verified=await client.auth.verifyOtp({token_hash:generated.data.properties.hashed_token,type:'signup'});assert.ifError(verified.error);let token=verified.data.session.access_token;
assert.equal((await post(token,'email-open')).status,400);
assert.equal((await post(token,'list')).status,401);
assert.equal((await post(token,'email-open',{consent:true})).status,200);
assert.equal((await post(token,'save',{scheme:'pm-kisan',details_read:true,documents_ready:false})).status,200);
assert.equal((await post('forged','list')).status,401);
assert.equal((await post(token,'signup',{consent:true})).status,410);
const refreshed=await client.auth.refreshSession();assert.ifError(refreshed.error);token=refreshed.data.session.access_token;
assert.equal((await post(token,'list')).status,200);
console.log('PASS forged token denied, legacy signup retired, token refresh');
console.log('PASS real verification token, consent gate and draft save');
b=await chromium.launch({channel:'msedge'});const context=await b.newContext({viewport:{width:449,height:646}});const p=await context.newPage();p.setDefaultTimeout(20000);const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',async r=>{if(r.url().includes('/auth/v1/')||r.url()===api){console.log('HTTP',new URL(r.url()).pathname,r.status());if(!r.ok()){const j=await r.json().catch(()=>({}));console.log('ERROR',j.code||j.error_code||j.error||j.message)}}});
await p.goto(base+'#drafts');await p.locator('#language').selectOption('en');
await p.getByRole('button',{name:'Sign in with email',exact:true}).click();let d=p.getByRole('dialog');
assert.equal(await d.getByLabel('Email address',{exact:true}).isEnabled(),false);
await d.getByRole('checkbox').first().check();await d.getByLabel('Email address',{exact:true}).fill(email);await d.getByLabel('Password',{exact:true}).fill(password);
await d.getByRole('button',{name:'Sign in with email',exact:true}).click();await p.getByRole('button',{name:'Log out',exact:true}).waitFor();await p.getByRole('heading',{name:'PM-KISAN',exact:true}).waitFor();
assert.equal(await p.evaluate(()=>!!sessionStorage.getItem('nagrikone-email-session')),true);assert.equal(await p.evaluate(()=>!!localStorage.getItem('nagrikone-email-session')),false);
await p.reload();await p.getByRole('heading',{name:'PM-KISAN',exact:true}).waitFor();console.log('PASS consent-gated email login and refresh restore; default tab-only session');
const browserToken=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('nagrikone-email-session')).access_token);
await p.getByRole('button',{name:'Log out',exact:true}).click();await p.getByRole('button',{name:'Sign in with email',exact:true}).waitFor();assert.equal((await post(browserToken,'list')).status,401);
await p.reload();await p.getByRole('button',{name:'Sign in with email',exact:true}).waitFor();console.log('PASS logout removes browser session and server access');
await p.getByRole('button',{name:'Sign in with email',exact:true}).click();d=p.getByRole('dialog');await d.getByRole('checkbox').first().check();await d.getByLabel('Email address',{exact:true}).fill(email);await d.getByLabel('Password',{exact:true}).fill(password);await d.getByRole('checkbox').nth(1).check();await d.getByRole('button',{name:'Sign in with email',exact:true}).click();await p.getByRole('heading',{name:'PM-KISAN',exact:true}).waitFor();
assert.equal(await p.evaluate(()=>!!localStorage.getItem('nagrikone-email-session')),true);const q=await context.newPage();await q.goto(base+'#drafts');await q.getByRole('heading',{name:'PM-KISAN',exact:true}).waitFor();console.log('PASS opt-in persistent login and second-tab restoration');
const recovery=await admin.auth.admin.generateLink({type:'recovery',email});assert.ifError(recovery.error);
const recovering=createClient(env.SUPABASE_URL,pub,{auth:{persistSession:false,autoRefreshToken:false}});const session=await recovering.auth.verifyOtp({token_hash:recovery.data.properties.hashed_token,type:'recovery'});assert.ifError(session.error);
const rs=session.data.session;await q.goto('about:blank');await q.goto(base+'#access_token='+rs.access_token+'&refresh_token='+rs.refresh_token+'&expires_in=3600&token_type=bearer&type=recovery');
await q.getByRole('heading',{name:'Set a new password'}).waitFor();const np=crypto.randomBytes(20).toString('hex');d=q.getByRole('dialog');await d.getByLabel('Password',{exact:true}).fill(np);await d.getByLabel('Confirm password',{exact:true}).fill(np);await d.getByRole('button',{name:'Save new password',exact:true}).click();await q.getByText('Password updated. Sign in again with your new password.',{exact:true}).waitFor();
const old=await client.auth.signInWithPassword({email,password});assert(old.error);const fresh=await client.auth.signInWithPassword({email,password:np});assert.ifError(fresh.error);token=fresh.data.session.access_token;console.log('PASS real recovery token, new password, old password denied');
assert.equal((await post(token,'withdraw')).status,200);assert.equal((await post(token,'list')).status,401);assert.equal((await post(token,'email-open',{consent:true})).status,401);console.log('PASS withdrawal deletes account and rejects old access token');
for(const lang of ['hi','en','bn','or']){await p.goto(base+'#drafts');await p.reload();await p.locator('#language').selectOption(lang);await p.locator('.account button').first().click();assert.equal(await p.getByRole('dialog').locator('input[type=email]').count(),1);assert.equal(await p.getByRole('dialog').locator('input[type=password]').count(),2);await p.locator('#close').click();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
assert.deepEqual(errors,[]);console.log('PASS all four language signup forms, mobile width, zero browser exceptions');
console.log('NOTE: Verification/recovery tested using admin-generated test links; SMTP inbox delivery not tested.');
}finally{if(userId)await admin.auth.admin.deleteUser(userId);if(b)await b.close()}})().catch(e=>{console.error(e.message);process.exitCode=1});



