import {stopVoice, voiceControls} from './voice.js?v=playback';
import {copy} from './copy.js';
import {schemes, categories, states, labels} from './schemes.js?v=catalogue';

const endpoint = 'https://vmwcmscropfrewtqzhkx.supabase.co/functions/v1/citizen-workspace';
const $ = id => document.getElementById(id);
const sections = ['discover','track','drafts'];
let lang = localStorage.getItem('nagrikone-language') || 'hi';
if (!Object.hasOwn(copy,lang)) lang = 'hi';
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
  body.replaceChildren(node('h2',title),...children,status);
  if (!dialog.open) dialog.showModal();
}
async function request(action,payload={}) {
  const res = await fetch(endpoint,{method:'POST',cache:'no-store',
    headers:{'Content-Type':'application/json'},body:JSON.stringify({action,key,...payload})});
  if (!res.ok) throw Error(res.status===401?t.invalid:t.error);
  return res.json();
}
async function perform(task) {
  if(busy) return;
  busy=true;
  document.body.inert=true;
  try {await task()} catch(err){message(err.message === t.invalid?t.invalid:t.error)}
  finally {document.body.inert=false;busy=false}
}
function afterLogin() {
  dialog.close();location.hash='drafts';render();
  if(pendingScheme){const item=pendingScheme;pendingScheme=null;edit(item)}
}
function showKey() {
  const code=node('code',key,'secret');
  modal(t.key,node('p',t.keyHelp),code,button(t.copy,async()=>{
    try {await navigator.clipboard.writeText(key);message(t.copied)} catch {message(t.keyHelp)}
  }),button(t.open,afterLogin,'solid'));
}
let signedIn=false;
const accountText={
 en:['Create account','Sign in','Username','Password','Choose a username (4–32 letters a–z, numbers or underscores) and a password of at least 12 characters (up to 72 bytes). Keep them safe to reopen your drafts.','I agree to use my username to access my private drafts.','This username is unavailable.','Check your username and password. After repeated attempts, wait five minutes.','Save your preparation checklist and sign in on another device to continue.'],
 hi:['नया खाता बनाएँ','साइन इन करें','यूज़रनेम','पासवर्ड','यूज़रनेम में 4–32 अंग्रेज़ी अक्षर, अंक या अंडरस्कोर रखें। पासवर्ड कम से कम 12 अक्षर (अधिकतम 72 बाइट) रखें। अपने ड्राफ्ट दोबारा खोलने के लिए दोनों सुरक्षित रखें।','मैं अपने निजी ड्राफ्ट खोलने के लिए यूज़रनेम इस्तेमाल करने की अनुमति देता हूँ।','यह यूज़रनेम उपलब्ध नहीं है।','यूज़रनेम और पासवर्ड जाँचें। कई बार कोशिश की है तो पाँच मिनट रुकें।','अपनी तैयारी की सूची सेव करें। दूसरे फ़ोन पर भी साइन इन करके इसे खोलें।'],
 bn:['নতুন অ্যাকাউন্ট খুলুন','সাইন ইন করুন','ব্যবহারকারীর নাম','পাসওয়ার্ড','নামে ৪–৩২টি ইংরেজি অক্ষর, সংখ্যা বা আন্ডারস্কোর দিন। পাসওয়ার্ড অন্তত ১২ অক্ষর (সর্বোচ্চ ৭২ বাইট)। দুটিই নিরাপদে রাখুন।','আমার ব্যক্তিগত খসড়া খুলতে ব্যবহারকারীর নাম ব্যবহারে সম্মত।','এই নামটি পাওয়া যাচ্ছে না।','নাম ও পাসওয়ার্ড দেখুন। একাধিক বার চেষ্টা করলে পাঁচ মিনিট অপেক্ষা করুন।','প্রস্তুতির তালিকা সংরক্ষণ করুন। অন্য ফোনে সাইন ইন করে আবার খুলুন।'],
 or:['ନୂଆ ଖାତା ଖୋଲନ୍ତୁ','ସାଇନ୍ ଇନ୍ କରନ୍ତୁ','ୟୁଜରନେମ୍','ପାସୱାର୍ଡ','ନାମରେ ୪–୩୨ଟି ଇଂରାଜୀ ଅକ୍ଷର, ଅଙ୍କ ବା ଅଣ୍ଡରସ୍କୋର ରଖନ୍ତୁ। ପାସୱାର୍ଡ ଅତିକମରେ ୧୨ ଅକ୍ଷର (ସର୍ବାଧିକ ୭୨ ବାଇଟ୍)। ଉଭୟ ସୁରକ୍ଷିତ ରଖନ୍ତୁ।','ନିଜ ଚିଠା ଖୋଲିବାକୁ ୟୁଜରନେମ୍ ବ୍ୟବହାର ପାଇଁ ସମ୍ମତି ଦେଉଛି।','ଏହି ନାମ ଉପଲବ୍ଧ ନାହିଁ।','ନାମ ଓ ପାସୱାର୍ଡ ଯାଞ୍ଚ କରନ୍ତୁ। ବାରମ୍ବାର ଚେଷ୍ଟା କରିଥିଲେ ପାଞ୍ଚ ମିନିଟ୍ ଅପେକ୍ଷା କରନ୍ତୁ।','ପ୍ରସ୍ତୁତି ତାଲିକା ସଞ୍ଚୟ କରନ୍ତୁ। ଅନ୍ୟ ଫୋନରେ ସାଇନ୍ ଇନ୍ କରି ଖୋଲନ୍ତୁ।']
};
function entryButtons(){
 const words=accountText[lang];
 return [button(words[0],()=>credentials(true),'solid'),' ',button(words[1],()=>credentials(false)),' ',button(t.login,login)];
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
function login() {
  const input=node('input');input.type='password';input.autocomplete='off';
  input.maxLength=64;input.spellcheck=false;input.id='workspace-key';
  const label=node('label',t.key);label.htmlFor=input.id;
  const consent=check(t.consent);
  const submit=button(t.login,()=>perform(async()=>{
    if(!consent.input.checked)return;
    const entered=input.value.trim().toLowerCase();
    const result=await request('list',{key:entered});key=entered;signedIn=false;drafts=result.drafts;
    afterLogin();
  }),'solid');
  submit.disabled=true;consent.input.onchange=()=>submit.disabled=!consent.input.checked;
  modal(t.login,label,input,consent.label,submit);
}
function edit(s) {
  if(!key){pendingScheme=s;modal(t.prepare,node('p',accountText[lang][8]),...entryButtons());return}
  const previous=drafts.find(d=>d.scheme===s.id);
  const read=check(t.read,previous?.details_read),docs=check(t.docs,previous?.documents_ready);
  modal(s.name,link(t.official,s.site),read.label,docs.label,button(t.save,()=>perform(async()=>{
    const result=await request('save',{scheme:s.id,details_read:read.input.checked,documents_ready:docs.input.checked});
    drafts=result.drafts;dialog.close();location.hash='drafts';render();message(t.saved);
  }),'solid'));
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
function card(s,mode) {
  const l=labels[lang];
  const el=node('article');
  const region=s.state==='IN'?l.national:s.state;
  el.append(node('small',region+' · '+l[s.cat],'category'),node('h2',s.name));
  if(mode==='track') el.append(node('p',s.track?t['how'+s.sector]:l.noTracker));
  else el.append(node('strong',l.eligibility),node('p',s.rule[lang]),link(l.rules,s.source,'source-link'));
  const row=node('div','','actions');
  if(mode==='track') row.append(link(s.track?t.status:t.official,s.track||s.site,'btn solid'));
  else row.append(link(t.official,s.site,'btn solid'),button(t.prepare,()=>edit(s)));
  if(mode==='drafts'){
    const d=drafts.find(d=>d.scheme===s.id);
    el.append(node('p',t.updated+' · '+new Date(d.updated_at).toLocaleDateString(lang+'-IN'),'muted'));
    if(s.track) row.append(link(t.status,s.track));
  }
  el.append(row,node('small',t.source+' · '+new URL(mode==='track'&&s.track?s.track:s.site).hostname,'muted'));
  return el;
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
  $('title').textContent=t[section];$('intro').textContent=section==='drafts'?accountText[lang][8]:t[section+'Intro'];
  const content=$('content');content.replaceChildren();
  if(section==='drafts') {
    const account=node('div','','account');
    if(!key)account.append(...entryButtons());
    else {
      if(!signedIn)account.append(button(t.key,showKey),' ');
      account.append(button(t.logout,()=>perform(async()=>{if(signedIn)await request('logout');key='';signedIn=false;drafts=[];pendingScheme=null;render()})),' ',
        button(t.withdraw,()=>modal(t.withdraw,node('p',t.deleteHelp),button(t.withdraw,()=>perform(async()=>{
          await request('withdraw');key='';signedIn=false;drafts=[];pendingScheme=null;dialog.close();render();message(t.done);
        })))));
      if(!drafts.length)account.append(node('p',t.none));
    }
    content.append(account);
    for(const d of drafts){const s=schemes.find(x=>x.id===d.scheme);if(s)content.append(card(s,section))}
  } else {
    const label=node('label',t.search,'search'),input=node('input');
    input.type='search';input.value=filters.query;label.append(input);
    const results=node('div');results.setAttribute('aria-live','polite');
    function filter(){
      const q=input.value.trim().toLowerCase();
      filters.query=input.value;
      const matches=schemes.filter(s=>{
        if(filters.state && s.state!=='IN' && s.state!==filters.state) return false;
        if(filters.category && s.cat!==filters.category) return false;
        return [s.name,s.id,s.state,s.keywords,labels[lang][s.cat],s.rule[lang]].join(' ').toLowerCase().includes(q);
      });
      results.replaceChildren(node('p',labels[lang].results+' · '+matches.length),...matches.map(s=>card(s,section)));

      if(!matches.length)results.append(node('p',t.empty));
    }
    input.oninput=filter;filter();
    const l=labels[lang], controls=node('div','','filter-grid');
    controls.append(picker(l.state,l.allStates,states.map(v=>[v,v]),filters.state,v=>{filters.state=v;filter()}),
      picker(l.category,l.allTopics,categories.map(v=>[v,l[v]]),filters.category,v=>{filters.category=v;filter()}));
    content.append(label,controls,node('p',l.notice,'muted'),voiceControls(lang,input,results),results,link(t.more,'https://www.myscheme.gov.in/'));
  }
}
$('close').onclick=()=>{pendingScheme=null;dialog.close()};
dialog.oncancel=()=>{pendingScheme=null};
$('language').onchange=e=>{lang=e.target.value;t=copy[lang];localStorage.setItem('nagrikone-language',lang);$('notice').textContent='';render()};
window.addEventListener('hashchange',()=>{render()});
render();
