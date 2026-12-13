import {phoneCopy} from './phone-copy.js';
import {renderInstall} from './pwa.js?v=nav';
import {preparationCopy,documentIds,documentLabels} from './preparation.js';
import {authUI} from './auth-ui-copy.js';
import {journeyCopy,journeySteps} from './journey-copy.js';
import {searchPanel} from './search-panel.js';
import {renderFooter,infoPage} from './footer.js';
import {faqSection} from './faq.js';
import {schemeFacts,factLabels} from './scheme-facts.js';
import {detailCopy} from './detail-copy.js';
import {dashboardCopy} from './dashboard-copy.js';
import {auth,remember,hasSession,accessToken,clearEmailSession,redirectTo,onSessionEnd,discardSession} from './email-auth.js';
import {emailCopy} from './email-copy.js';
import {stopVoice, voiceControls} from './voice.js?v=playback';
import {copy} from './copy.js';
import {schemes, categories, states, labels} from './schemes.js?v=catalogue';

const endpoint = 'https://vmwcmscropfrewtqzhkx.supabase.co/functions/v1/citizen-workspace';
const $ = id => document.getElementById(id);
const sections = ['discover','track','drafts'];
let lang = localStorage.getItem('nagrikone-language') || 'en';
if (!Object.hasOwn(copy,lang)) lang = 'en';
let t = copy[lang], key = '', drafts = [], busy = false, pendingScheme;
const dialog = $('dialog'), body = $('dialog-body');
function node(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function button(label, action, cls) {
  const el = node('button',label,cls);
  el.type = 'button'; el.onclick = action; return el;
}
function link(label,url,cls='btn') {
  const a = node('a',label,cls); a.href = url; a.target = '_blank';
  a.rel = 'noopener noreferrer'; return a;
}
function check(text, value=false) {
  const label = node('label','','check'), input = node('input');
  input.type='checkbox';input.checked=value;label.append(input,text);
  return {label,input};
}
function message(text) {
  const target = dialog.open ? body.querySelector('[role=status]') : $('notice');
  if (target) target.textContent = text;
}
function modal(title,...children) {
  const status = node('p');status.setAttribute('role','status');
  dialog.classList.remove('auth-dialog','checklist-dialog');
  const heading=node('h2',title);heading.id='dialog-title';dialog.setAttribute('aria-labelledby',heading.id);
  body.replaceChildren(heading,...children,status);
  if (!dialog.open) dialog.showModal();
}
async function request(action,payload={}) {
  const token = emailMode ? await accessToken() : null;
  const res = await fetch(endpoint,{method:'POST',cache:'no-store',
    headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify({action,key,...payload})});
  if (!res.ok){if(res.status===401 && emailMode){discardSession();emailMode=false;key='';signedIn=false;drafts=[];render()}throw Error(res.status===401?t.invalid:t.error)}
  return res.json();
}
async function perform(task) {
  if(busy) return;
  busy=true;
  document.body.inert=true;
  try {await task()} catch(err){message(err.message === t.invalid?t.invalid:t.error)}
  finally {document.body.inert=false;busy=false}
}
let pendingBookmark=false;
function afterLogin() {
  dialog.close();location.hash='drafts';render();
  if(pendingScheme){const item=pendingScheme,saveBookmark=pendingBookmark;pendingScheme=null;pendingBookmark=false;if(saveBookmark)modal(preparationCopy.bookmark[lang],node('p',item.name),button(preparationCopy.bookmark[lang],()=>toggleBookmark(item),'solid'));else edit(item)}
}
function showKey() {
  const code=node('code',key,'secret');
  modal(t.key,node('p',t.keyHelp),code,button(t.copy,async()=>{
    try {await navigator.clipboard.writeText(key);message(t.copied)} catch {message(t.keyHelp)}
  }),button(t.open,afterLogin,'solid'));
}
let signedIn=false,emailMode=false;
let restoring=false,restoreFailed=false;
onSessionEnd(()=>{if(emailMode){emailMode=false;key='';signedIn=false;drafts=[];pendingScheme=null;render()}});
const recoveryLink=new URLSearchParams(location.hash.slice(1)).get('type')==='recovery';
const authCallback=location.hash.includes('access_token=') || location.hash.includes('error=');
const accountText={
 en:['Create account','Sign in','Username','Password','Choose a username (4–32 letters a–z, numbers or underscores) and a password of at least 12 characters (up to 72 bytes). Keep them safe to reopen your drafts.','I agree to use my username to access my private drafts.','This username is unavailable.','Check your username and password. After repeated attempts, wait five minutes.','Save your preparation checklist and sign in on another device to continue.'],
 hi:['नया खाता बनाएँ','साइन इन करें','यूज़रनेम','पासवर्ड','यूज़रनेम में 4–32 अंग्रेज़ी अक्षर, अंक या अंडरस्कोर रखें। पासवर्ड कम से कम 12 अक्षर (अधिकतम 72 बाइट) रखें। अपने ड्राफ्ट दोबारा खोलने के लिए दोनों सुरक्षित रखें।','मैं अपने निजी ड्राफ्ट खोलने के लिए यूज़रनेम इस्तेमाल करने की अनुमति देता हूँ।','यह यूज़रनेम उपलब्ध नहीं है।','यूज़रनेम और पासवर्ड जाँचें। कई बार कोशिश की है तो पाँच मिनट रुकें।','अपनी तैयारी की सूची सेव करें। दूसरे फ़ोन पर भी साइन इन करके इसे खोलें।'],
 bn:['নতুন অ্যাকাউন্ট খুলুন','সাইন ইন করুন','ব্যবহারকারীর নাম','পাসওয়ার্ড','নামে ৪–৩২টি ইংরেজি অক্ষর, সংখ্যা বা আন্ডারস্কোর দিন। পাসওয়ার্ড অন্তত ১২ অক্ষর (সর্বোচ্চ ৭২ বাইট)। দুটিই নিরাপদে রাখুন।','আমার ব্যক্তিগত খসড়া খুলতে ব্যবহারকারীর নাম ব্যবহারে সম্মত।','এই নামটি পাওয়া যাচ্ছে না।','নাম ও পাসওয়ার্ড দেখুন। একাধিক বার চেষ্টা করলে পাঁচ মিনিট অপেক্ষা করুন।','প্রস্তুতির তালিকা সংরক্ষণ করুন। অন্য ফোনে সাইন ইন করে আবার খুলুন।'],
 or:['ନୂଆ ଖାତା ଖୋଲନ୍ତୁ','ସାଇନ୍ ଇନ୍ କରନ୍ତୁ','ୟୁଜରନେମ୍','ପାସୱାର୍ଡ','ନାମରେ ୪–୩୨ଟି ଇଂରାଜୀ ଅକ୍ଷର, ଅଙ୍କ ବା ଅଣ୍ଡରସ୍କୋର ରଖନ୍ତୁ। ପାସୱାର୍ଡ ଅତିକମରେ ୧୨ ଅକ୍ଷର (ସର୍ବାଧିକ ୭୨ ବାଇଟ୍)। ଉଭୟ ସୁରକ୍ଷିତ ରଖନ୍ତୁ।','ନିଜ ଚିଠା ଖୋଲିବାକୁ ୟୁଜରନେମ୍ ବ୍ୟବହାର ପାଇଁ ସମ୍ମତି ଦେଉଛି।','ଏହି ନାମ ଉପଲବ୍ଧ ନାହିଁ।','ନାମ ଓ ପାସୱାର୍ଡ ଯାଞ୍ଚ କରନ୍ତୁ। ବାରମ୍ବାର ଚେଷ୍ଟା କରିଥିଲେ ପାଞ୍ଚ ମିନିଟ୍ ଅପେକ୍ଷା କରନ୍ତୁ।','ପ୍ରସ୍ତୁତି ତାଲିକା ସଞ୍ଚୟ କରନ୍ତୁ। ଅନ୍ୟ ଫୋନରେ ସାଇନ୍ ଇନ୍ କରି ଖୋଲନ୍ତୁ।']
};
function entryButtons(){
 const w=emailCopy[lang];
 return [button(w.signup,()=>emailForm('signup'),'solid'),' ',button(w.signin,()=>emailForm('signin')),' ',button(w.legacy,()=>credentials(false)),' ',button(phoneCopy.title[lang],phoneForm)];
}
function passwordToggle(inputs){
 let shown=false;const toggle=button(authUI.show[lang],()=>{shown=!shown;inputs.forEach(input=>input.type=shown?'text':'password');toggle.textContent=(shown?authUI.hide:authUI.show)[lang];toggle.setAttribute('aria-pressed',String(shown))},'password-toggle');toggle.setAttribute('aria-pressed','false');return toggle;
}
function emailForm(mode){
 const w=emailCopy[lang], form=node('form','','credentials');
 const consent=check((mode==='reset'||mode==='resend')?authUI.resetConsent[lang]:w.consent), fields=node('fieldset');fields.disabled=true;fields.className='auth-fields';
 const email=node('input');email.type='email';email.required=true;email.autocomplete='email';email.maxLength=254;email.inputMode='email';email.autocapitalize='none';email.spellcheck=false;email.placeholder='name@example.com';
 const label=node('label',w.email);label.append(email);fields.append(label);
 const password=node('input');password.type='password';password.autocomplete=mode==='signup'?'new-password':'current-password';password.minLength=12;password.maxLength=128;password.required=true;
 const confirm=node('input');confirm.type='password';confirm.autocomplete='new-password';confirm.required=true;confirm.maxLength=128;
 const stay=check(w.remember);
 if(mode==='signup'||mode==='signin'){
  const pl=node('label',w.password);pl.append(password);fields.append(pl);
  if(mode==='signup'){const cl=node('label',w.confirm);cl.append(confirm);fields.append(cl)}
  fields.append(node('p',authUI.password[lang],'field-hint'),passwordToggle(mode==='signup'?[password,confirm]:[password]),stay.label);
 }
 const submit=node('button',w[mode],'solid');submit.type='submit';fields.append(submit);
 consent.input.onchange=()=>fields.disabled=!consent.input.checked;
 form.append(node('p',authUI.permission[lang],'consent-instruction'),consent.label,fields);
 form.onsubmit=e=>{e.preventDefault();if(!consent.input.checked)return;
  if(mode==='signup' && password.value!==confirm.value){message(w.mismatch);return}
  perform(async()=>{try{
   remember(stay.input.checked);
   const a=auth();let result;
   if(mode==='signup')result=await a.signUp({email:email.value.trim(),password:password.value,options:{emailRedirectTo:redirectTo}});
   if(mode==='signin')result=await a.signInWithPassword({email:email.value.trim(),password:password.value});
   if(mode==='reset')result=await a.resetPasswordForEmail(email.value.trim(),{redirectTo});
   if(mode==='resend')result=await a.resend({type:'signup',email:email.value.trim(),options:{emailRedirectTo:redirectTo}});
   if(result.error){message(w.error);return}
   password.value='';confirm.value='';
   if(mode==='signin'){await openEmailWorkspace(true);afterLogin()}
   else message(w.sent);
  }catch{message(w.error)}});
 };
 const navigation=node('div','','auth-switches');
 if(mode==='signin')navigation.append(button(w.signup,()=>emailForm('signup')),button(w.forgot,()=>emailForm('reset')),button(w.resend,()=>emailForm('resend')));
 else navigation.append(button(w.signin,()=>emailForm('signin')));
 modal(w[mode],node('p',authUI[mode][lang],'auth-intro'),...(mode!=='signin'?[node('p',authUI.delivery[lang],'auth-delivery')]:[]),form,navigation);
 dialog.classList.add('auth-dialog');form.dataset.mode=mode;consent.input.focus({preventScroll:true});dialog.scrollTop=0;
}
async function openEmailWorkspace(consent=false){
 emailMode=true;
 try{const result=await request(consent?'email-open':'list',consent?{consent:true}:{});key='email';signedIn=true;drafts=result.drafts}
 catch(error){emailMode=false;key='';signedIn=false;drafts=[];throw error}
}
function newPasswordForm(){
 const w=emailCopy[lang];sessionStorage.setItem('nagrikone-recovery','yes');
 const form=node('form','','credentials'),password=node('input'),confirm=node('input');
 for(const input of [password,confirm]){input.type='password';input.autocomplete='new-password';input.minLength=12;input.maxLength=128;input.required=true}
 const pl=node('label',w.password),cl=node('label',w.confirm);pl.append(password);cl.append(confirm);
 const submit=node('button',w.save,'solid');submit.type='submit';form.append(pl,cl,node('p',authUI.password[lang],'field-hint'),passwordToggle([password,confirm]),submit);
 form.onsubmit=e=>{e.preventDefault();if(password.value!==confirm.value){message(w.mismatch);return}
 perform(async()=>{try{
  const {error}=await auth().updateUser({password:password.value});if(error){message(w.error);return}
  await clearEmailSession();emailMode=false;key='';signedIn=false;drafts=[];password.value='';confirm.value='';dialog.close();render();message(w.changed);
 }catch{message(w.error)}})};
 modal(w.newPassword,form);dialog.classList.add('auth-dialog');
}
async function restoreEmail(){
 restoring=true;restoreFailed=false;render();
 try{
  const {data,error}=await auth().getSession();
  if(error)throw error;
  if(recoveryLink || sessionStorage.getItem('nagrikone-recovery')==='yes'){
   if(!data.session)throw Error('expired');
   newPasswordForm();return;
  }
  if(data.session){
   // Callback confirms previously granted signup consent; normal refresh never creates a workspace.
   await openEmailWorkspace(authCallback);location.hash='drafts';
  }
 }catch{restoreFailed=true;message(authCallback?emailCopy[lang].expired:emailCopy[lang].error)}
 finally{restoring=false;render()}
}
function credentials(register){
 const words=accountText[lang], title=words[register?0:1];
 const consent=check(words[5]+' '+t.consent),form=node('form','','credentials');
 const name=node('input'),password=node('input');
 name.autocomplete='username';name.pattern='[a-zA-Z0-9_]{4,32}';name.maxLength=32;name.required=true;
 password.type='password';password.autocomplete=register?'new-password':'current-password';password.minLength=12;password.maxLength=72;password.required=true;
 const nameLabel=node('label',words[2]),passLabel=node('label',words[3]);
 nameLabel.append(name);passLabel.append(password);
 const submit=node('button',title,'solid');submit.type='submit';
 const fields=node('fieldset');fields.disabled=true;fields.append(nameLabel,passLabel,submit);
 consent.input.onchange=()=>fields.disabled=!consent.input.checked;
 form.append(consent.label,fields);
 form.onsubmit=e=>{
   e.preventDefault();
   if(!consent.input.checked)return;
   if(new TextEncoder().encode(password.value).length>72){message(words[4]);return}
   perform(async()=>{
     const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
       body:JSON.stringify({action:register?'signup':'signin',consent:true,username:name.value.toLowerCase(),password:password.value})});
     if(!res.ok){message(res.status===409?words[6]:res.status===401?words[7]:t.error);return}
     const session=await res.json();
     const saved=await request('list',{key:session.key});
     key=session.key;signedIn=true;drafts=saved.drafts;password.value='';afterLogin();
   });
 };
 modal(title,node('p',register?words[4]:words[8]),form);
}
async function phoneForm() {
 const w=Object.fromEntries(Object.entries(phoneCopy).map(([k,v])=>[k,v[lang]]));
 const form=node('form','','credentials');form.dataset.mode='phone';
 const consent=check(w.consent),fields=node('fieldset');fields.className='auth-fields';fields.disabled=true;
 const phone=node('input');phone.type='tel';phone.inputMode='tel';phone.autocomplete='tel-national';phone.pattern='[6-9][0-9]{9}';phone.maxLength=10;phone.required=true;
 const phoneLabel=node('label',w.phone);phoneLabel.append(phone);
 const otp=node('input');otp.type='text';otp.inputMode='numeric';otp.autocomplete='one-time-code';otp.pattern='[0-9]{6}';otp.maxLength=6;
 const otpLabel=node('label',w.code);otpLabel.append(otp);otpLabel.hidden=true;
 const stay=check(emailCopy[lang].remember),submit=node('button',w.send,'solid');submit.type='submit';
 let enabled=false,pending=false,sent=false,target='',nextSend=0;
 const resend=button(w.resend,()=>sendCode()),change=button(w.change,()=>{sent=false;target='';otp.value='';otp.required=false;otpLabel.hidden=true;phone.readOnly=false;submit.textContent=w.send;resend.hidden=true;change.hidden=true;phone.focus()});
 resend.hidden=true;change.hidden=true;
 fields.append(phoneLabel,otpLabel,stay.label,submit,resend,change);form.append(consent.label,fields);
 const notice=node('p',w.checking,'auth-delivery');notice.setAttribute('role','status');
 modal(w.title,node('p',w.intro,'auth-intro'),notice,form,button(emailCopy[lang].signin,()=>emailForm('signin')));dialog.classList.add('auth-dialog');dialog.scrollTop=0;
 function feedback(value){notice.textContent=value}
 function lock(value){pending=value;fields.disabled=value||!enabled||!consent.input.checked;consent.input.disabled=value}
 consent.input.onchange=()=>{fields.disabled=!enabled||!consent.input.checked;if(!consent.input.checked){phone.value='';otp.value='';target='';sent=false;otp.required=false;otpLabel.hidden=true;phone.readOnly=false;submit.textContent=w.send;resend.hidden=true;change.hidden=true}};
 async function sendCode(){
  if(pending||!enabled||!consent.input.checked||!phone.reportValidity())return;
  if(Date.now()<nextSend){feedback(w.wait);return}
  lock(true);const number='+91'+phone.value;
  try{const {error}=await auth().signInWithOtp({phone:number,options:{shouldCreateUser:true,channel:'sms'}});
   if(!form.isConnected)return;
   if(error){feedback(w.error);return}
   nextSend=Date.now()+60000;target=number;sent=true;otp.value='';otp.required=true;otpLabel.hidden=false;phone.readOnly=true;submit.textContent=w.verify;resend.hidden=false;change.hidden=false;feedback(w.sent);
  }catch{if(form.isConnected)feedback(w.error)}finally{lock(false);if(sent&&form.isConnected)otp.focus()}
 }
 form.onsubmit=async e=>{e.preventDefault();if(pending||!enabled||!consent.input.checked)return;if(!sent){await sendCode();return}
  lock(true);try{remember(stay.input.checked);const {data,error}=await auth().verifyOtp({phone:target,token:otp.value,type:'sms'});
   if(!form.isConnected){if(data?.session)await clearEmailSession();return}
   if(error||!data?.session){feedback(w.error);return}
   otp.value='';await openEmailWorkspace(true);phone.value='';target='';afterLogin();
  }catch{if(form.isConnected)feedback(w.error)}finally{lock(false)}
 };
 try{const res=await fetch('https://vmwcmscropfrewtqzhkx.supabase.co/auth/v1/settings',{headers:{apikey:'sb_publishable_tERc5-Vdg0-A5XnzWLkPYg_eCSlaMOI'},cache:'no-store'});const settings=await res.json();enabled=res.ok&&settings.external?.phone===true&&settings.phone_autoconfirm===false;
 }catch{enabled=false}
 if(!form.isConnected)return;feedback(enabled?'':w.unavailable);consent.input.disabled=!enabled;lock(false);
}
function bookmarkButton(s){const saved=!!drafts.find(d=>d.scheme===s.id)?.bookmarked;const b=button((saved?'★ ':'☆ ')+(saved?preparationCopy.remove:preparationCopy.bookmark)[lang],()=>toggleBookmark(s),'bookmark-button');b.setAttribute('aria-pressed',String(saved));return b}
function toggleBookmark(s){
 if(!key){pendingScheme=s;pendingBookmark=true;modal(preparationCopy.bookmark[lang],node('p',accountText[lang][8]),...entryButtons());return}
 perform(async()=>{const saved=!!drafts.find(d=>d.scheme===s.id)?.bookmarked;const result=await request('bookmark',{scheme:s.id,bookmarked:!saved});drafts=result.drafts;if(dialog.open)dialog.close();render();message(preparationCopy.saved[lang])});
}
function edit(s) {
  pendingBookmark=false;
  if(!key){pendingScheme=s;modal(t.prepare,node('p',accountText[lang][8]),...entryButtons());return}
  const previous=drafts.find(d=>d.scheme===s.id),w=preparationCopy;
  const read=check(t.read,previous?.details_read),docs=check(t.docs,previous?.documents_ready);
  const ids=documentIds[s.id]||[],docSection=node('section','','document-checklist'),items=ids.map(id=>({id,...check(documentLabels[id][lang],previous?.document_checks?.includes(id))}));
  docSection.append(node('h3',w.title[lang]),node('p',w.help[lang],'muted'),node('p',schemeFacts[s.id].documents.text[lang],'document-source-summary'));
  for(const url of schemeFacts[s.id].documents.sources)docSection.append(link(factLabels.source[lang],url,'source-link'));
  const count=node('p','','document-count');count.setAttribute('aria-live','polite');
  function update(){count.textContent=w.progress[lang]+' · '+items.filter(x=>x.input.checked).length+'/'+items.length}
  for(const item of items){item.input.dataset.document=item.id;item.input.onchange=update;docSection.append(item.label)}
  if(items.length){update();docSection.append(count)}else docSection.append(node('p',w.unknown[lang],'dashboard-notice'));
  modal(s.name,node('p',dashboardCopy[lang].notice,'muted'),link(t.official,s.site),read.label,docs.label,docSection,button(t.save,()=>perform(async()=>{
    const result=await request('save',{scheme:s.id,details_read:read.input.checked,documents_ready:docs.input.checked,document_checks:items.filter(x=>x.input.checked).map(x=>x.id)});
    drafts=result.drafts;dialog.close();location.hash='drafts';render();message(t.saved);
  }),'solid'));
  dialog.classList.add('checklist-dialog');dialog.scrollTop=0;
}
const filters = {state:'', category:'', query:''};
function picker(title, all, options, selected, onchange) {
  const label=node('label', title, 'search');
  const select=node('select');
  select.add(new Option(all,''));
  for(const [value,text] of options) select.add(new Option(text,value));
  select.value=selected;
  select.onchange=()=>onchange(select.value);
  label.append(select);
  return label;
}
function draftCard(s){
 const w=dashboardCopy[lang],d=drafts.find(x=>x.scheme===s.id),el=node('article','','draft-card');
 const completed=Number(d.details_read)+Number(d.documents_ready);
 const docTotal=(documentIds[s.id]||[]).length,docDone=(d.document_checks||[]).filter(id=>documentIds[s.id]?.includes(id)).length;
 el.append(bookmarkButton(s));
 el.append(node('small',s.state==='IN'?labels[lang].national:s.state,'category'),node('h2',s.name),node('span',completed===2?w.ready:w.pending,'draft-badge'));
 const progress=node('progress');progress.max=2;progress.value=completed;progress.setAttribute('aria-label',w.progress);
 el.append(node('p',w.progress+' · '+completed+'/2'),progress);
 const steps=node('ul','','draft-steps');
 for(const [text,done] of [[w.rules,d.details_read],[w.documents,d.documents_ready]]){
  const li=node('li');li.append(node('strong',(done?'✓ '+w.done:'○ '+w.todo)+' — '),text);steps.append(li);
 }
 if(docTotal)el.append(node('p',preparationCopy.progress[lang]+' · '+docDone+'/'+docTotal,'document-count'));
 el.append(steps,node('h3',w.next),node('p',!d.details_read?w.readNext:!d.documents_ready?w.docsNext:w.applyNext));
 const actions=node('div','','actions');actions.append(button(completed===2?w.review:w.edit,()=>edit(s),'solid'),detailLink(s),link(w.official,s.site));
 el.append(actions,node('p',w.statusHelp,'muted'),link(s.track?w.status:w.portal,s.track||s.site));
 const time=node('time',new Date(d.updated_at).toLocaleString(lang+'-IN'));time.dateTime=d.updated_at;
 const saved=node('p',t.updated+' · ','muted');saved.append(time);el.append(saved);
 return el;
}
function dashboard(content){
 const w=dashboardCopy[lang];
 if(!key){
  if(!restoring){const guide=node('article');guide.append(node('h2',w.guideTitle),node('p',w.guide),button(t.track,()=>location.hash='track'));content.append(guide)}
  return;
 }
 const ready=drafts.filter(d=>d.details_read && d.documents_ready).length;
 const summary=node('section','','dashboard-summary');summary.setAttribute('aria-label',w.title);
 for(const [label,value] of [[w.saved,drafts.length],[w.pending,drafts.length-ready],[w.ready,ready]]){
  const metric=node('div','','metric');metric.append(node('strong',String(value)),node('span',label));summary.append(metric);
 }
 content.append(node('h2',w.title),summary,node('p',w.notice,'dashboard-notice'));
 if(!drafts.length){const empty=node('article');empty.append(node('h2',w.emptyTitle),node('p',w.emptyHelp),button(t.discover,()=>location.hash='discover','solid'));content.append(empty);return}
 const results=node('div','','draft-grid');results.setAttribute('aria-live','polite');
 function display(value){
  const visible=drafts.filter(d=>!value||(value==='favourites'?d.bookmarked:value==='ready'?(d.details_read&&d.documents_ready):!(d.details_read&&d.documents_ready)));
  results.replaceChildren(...visible.map(d=>schemes.find(s=>s.id===d.scheme)).filter(Boolean).map(draftCard));
  if(!visible.length)results.append(node('p',w.noMatches));
 }
 content.append(picker(w.filter,w.all,[['favourites',preparationCopy.favourites[lang]],['pending',w.pending],['ready',w.ready]],'',display),results,button(w.add,()=>location.hash='discover'));
 display('');
}
function card(s,mode) {
  if(mode==='drafts')return draftCard(s);
  const l=labels[lang];
  const el=node('article','',mode==='track'?'tracking-card':'');
  const region=s.state==='IN'?l.national:s.state;
  el.append(node('small',region+' · '+l[s.cat],'category'),node('h2',s.name));
  if(mode==='track') el.append(node('span',(s.track?journeyCopy.tracker:journeyCopy.portal)[lang],'tracking-badge'),node('p',s.track?t['how'+s.sector]:l.noTracker));
  else el.append(node('strong',l.eligibility),node('p',s.rule[lang]),link(l.rules,s.source,'source-link'));
  const row=node('div','','actions');
  if(mode!=='track')row.append(detailLink(s));
  if(mode==='track') row.append(link(s.track?dashboardCopy[lang].status:dashboardCopy[lang].portal,s.track||s.site,'btn solid'),detailLink(s));
  else row.append(link(t.official,s.site,'btn solid'),button(t.prepare,()=>edit(s)),bookmarkButton(s));
  if(mode==='drafts'){
    const d=drafts.find(d=>d.scheme===s.id);
    el.append(node('p',t.updated+' · '+new Date(d.updated_at).toLocaleDateString(lang+'-IN'),'muted'));
    if(s.track) row.append(link(t.status,s.track));
  }
  if(mode==='track')el.append(node('small',journeyCopy.external[lang],'external-hint'));
  el.append(row,node('small',t.source+' · '+new URL(mode==='track'&&s.track?s.track:s.site).hostname,'muted'));
  return el;
}
function detailLink(s){const a=node('a',detailCopy[lang].view,'btn');a.href='#scheme/'+s.id;return a}
function schemeDetail(content,id){
 const w=detailCopy[lang],s=schemes.find(x=>x.id===id);
 content.append(button(w.back,()=>location.hash='discover'));
 if(!s){$('title').textContent=w.missing;$('intro').textContent='';return}
 $('title').textContent=s.name;$('intro').textContent=w.intro;
 document.title=s.name+' | NagrikOne';
 const top=node('div','','actions');top.append(button(t.prepare,()=>edit(s),'solid'),button(w.share,async()=>{try{await navigator.clipboard.writeText(location.href);message(w.copied)}catch{message(t.error)}}));top.append(bookmarkButton(s));content.append(top);
 function panel(title,...children){const el=node('article','','scheme-detail');el.append(node('h2',title),...children);content.append(el)}
 panel(w.eligibility,node('small',(s.state==='IN'?labels[lang].national:s.state)+' · '+labels[lang][s.cat],'category'),node('p',s.rule[lang]),node('p',w.limits,'muted'),link(labels[lang].rules,s.source));
 const facts=schemeFacts[s.id];
 content.append(node('p',factLabels.summary[lang],'dashboard-notice'),node('small',factLabels.reviewed[lang]+': '+facts.reviewed));
 for(const field of ['benefits','documents','exclusions','dates']){
  const info=facts[field]||{text:factLabels.unknownDates,sources:[s.source],uncertain:true};
  const el=node('article','','scheme-detail');el.dataset.fact=field;
  el.append(node('h2',factLabels[field][lang]),node('p',info.text[lang]));
  if(info.uncertain)el.append(node('p',factLabels.partial[lang],'dashboard-notice'));
  const refs=node('div','','actions');info.sources.forEach((url,i)=>refs.append(link(factLabels.source[lang]+' '+(i+1),url)));el.append(refs);content.append(el);
 }
 const steps=node('ol');for(const text of [w.step1,w.step2,w.step3])steps.append(node('li',text));
 panel(w.apply,steps,link(dashboardCopy[lang].official,s.site,'btn solid'));
 panel(w.status,node('p',w.statusHelp),link(s.track?dashboardCopy[lang].status:dashboardCopy[lang].portal,s.track||s.site));
 content.append(node('p',w.privacy,'dashboard-notice'));
}
function render() {
  stopVoice();
  const section=sections.includes(location.hash.slice(1))?location.hash.slice(1):'discover';
  document.documentElement.lang=lang;
  $('language').value=lang;$('close').textContent=t.close;
  $('nav').replaceChildren(...sections.map(id=>{
    const b=button(t[id],()=>location.hash=id,id===section?'active':'');
    if(id===section)b.setAttribute('aria-current','page');return b;
  }));
  $('title').textContent=t[section];$('intro').textContent=section==='drafts'?dashboardCopy[lang].intro:t[section+'Intro'];
  const content=$('content');content.replaceChildren();content.dataset.view=section;
  document.title='NagrikOne | Citizen portal';
  renderFooter(lang);renderInstall(lang);
  if(infoPage(content,location.hash.slice(1),lang))return;
  if(location.hash.startsWith('#scheme/')){schemeDetail(content,location.hash.slice(8));return}
  if(section==='drafts') {
    content.append(journeySteps(lang,'draft'));
    const account=node('div','','account');
    if(restoring)account.append(node('p',emailCopy[lang].loading));
    else if(!key){account.classList.add('signin-panel');account.append(node('h2',journeyCopy.open[lang]),node('p',dashboardCopy[lang].guide,'muted'),button(emailCopy[lang].signin,()=>emailForm('signin'),'solid'),button(emailCopy[lang].signup,()=>emailForm('signup')),button(emailCopy[lang].legacy,()=>credentials(false)),button(phoneCopy.title[lang],phoneForm));if(restoreFailed)account.append(button(emailCopy[lang].retry,restoreEmail))}
    else {
      account.classList.add('account-toolbar');account.append(node('strong',journeyCopy.account[lang]));
      if(!signedIn)account.append(button(t.key,showKey),' ');
      account.append(button(t.logout,()=>perform(async()=>{if(emailMode)await clearEmailSession();else if(signedIn)await request('logout');emailMode=false;key='';signedIn=false;drafts=[];pendingScheme=null;render()})),' ',
        button(t.withdraw,()=>modal(t.withdraw,node('p',t.deleteHelp),button(t.withdraw,()=>perform(async()=>{
          await request('withdraw');if(emailMode)await clearEmailSession();emailMode=false;key='';signedIn=false;drafts=[];pendingScheme=null;dialog.close();render();message(t.done);
        })))));
      if(!drafts.length)account.append(node('p',t.none));
    }
    content.append(account);
    dashboard(content);
  } else {
    if(section==='track'){$('intro').textContent=journeyCopy.trackIntro[lang];content.append(journeySteps(lang,'track'),node('p',journeyCopy.noLive[lang],'tracking-notice'));}
    const l=labels[lang],results=node('div','','scheme-results');results.setAttribute('aria-live','polite');
    function filter(){
      const q=filters.query.toLowerCase();
      const matches=schemes.filter(s=>(!filters.state||s.state==='IN'||s.state===filters.state)&&(!filters.category||s.cat===filters.category)&&[s.name,s.id,s.state,s.keywords,l[s.cat],s.rule[lang]].join(' ').toLowerCase().includes(q));
      const count=node('p',l.results+' · '+matches.length,'results-heading');
      const grid=node('div','','scheme-grid');grid.append(...matches.map(s=>card(s,section)));
      results.replaceChildren(count,grid);if(!matches.length)results.append(node('p',t.empty,'empty-results'));
    }
    filter();content.append(searchPanel(lang,t,filters,results,filter),node('p',l.notice,'muted source-notice'),results,link(t.more,'https://www.myscheme.gov.in/'));
    if(section==='discover')content.append(faqSection(lang));
  }
}
$('close').onclick=()=>{pendingScheme=null;dialog.close()};
dialog.oncancel=()=>{pendingScheme=null};
$('language').onchange=e=>{lang=e.target.value;t=copy[lang];localStorage.setItem('nagrikone-language',lang);$('notice').textContent='';render()};
window.addEventListener('hashchange',()=>{if(location.hash.includes('access_token=')){location.reload();return}render();$('title').tabIndex=-1;$('title').focus();window.scrollTo(0,0)});
render();

if(hasSession() || authCallback)restoreEmail();
