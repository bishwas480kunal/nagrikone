import {stopVoice, voiceControls} from './voice.js';
import {copy} from './copy.js';
import {schemes, categories, states, labels} from './schemes.js';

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
function create() {
  const consent=check(t.consent);
  const submit=button(t.create,()=>perform(async()=>{
    if(!consent.input.checked)return;
    const result=await request('create',{consent:true});
    key=result.key;drafts=[];showKey();render();
  }),'solid');
  submit.disabled=true;consent.input.onchange=()=>submit.disabled=!consent.input.checked;
  modal(t.create,node('p',t.keyHelp),consent.label,submit);
}
function login() {
  const input=node('input');input.type='password';input.autocomplete='off';
  input.maxLength=64;input.spellcheck=false;input.id='workspace-key';
  const label=node('label',t.key);label.htmlFor=input.id;
  const consent=check(t.consent);
  const submit=button(t.login,()=>perform(async()=>{
    if(!consent.input.checked)return;
    const entered=input.value.trim().toLowerCase();
    const result=await request('list',{key:entered});key=entered;drafts=result.drafts;
    afterLogin();
  }),'solid');
  submit.disabled=true;consent.input.onchange=()=>submit.disabled=!consent.input.checked;
  modal(t.login,label,input,consent.label,submit);
}
function edit(s) {
  if(!key){pendingScheme=s;modal(t.prepare,node('p',t.draftIntro),button(t.create,create,'solid'),button(t.login,login));return}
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
  $('independent').textContent=t.independent;
  $('nav').replaceChildren(...sections.map(id=>{
    const b=button(t[id],()=>location.hash=id,id===section?'active':'');
    if(id===section)b.setAttribute('aria-current','page');return b;
  }));
  $('title').textContent=t[section];$('intro').textContent=t[section==='drafts'?'draftIntro':section+'Intro'];
  const content=$('content');content.replaceChildren();
  if(section==='drafts') {
    const account=node('div','','account');
    if(!key)account.append(button(t.create,create,'solid'),' ',button(t.login,login));
    else {
      account.append(button(t.key,showKey),' ',button(t.logout,()=>{key='';drafts=[];pendingScheme=null;render()}),' ',
        button(t.withdraw,()=>modal(t.withdraw,node('p',t.deleteHelp),button(t.withdraw,()=>perform(async()=>{
          await request('withdraw');key='';drafts=[];pendingScheme=null;dialog.close();render();message(t.done);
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
