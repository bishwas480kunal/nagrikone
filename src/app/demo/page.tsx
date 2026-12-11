'use client';

import {useEffect, useRef, useState} from 'react';
import Assistant from '@/components/assistant/Assistant';
import examples from '@/locales/examples.json';
import copy from '@/locales/journey.json';
import type {State} from '@/lib/demo';

type Language = keyof typeof copy;
const views = ['journey','ai','status','officer','privacy'] as const;
const scenarios = ['complete','missing','conflict'] as const;
const languageNames = {hi:'हिन्दी',en:'English',bn:'বাংলা',or:'ଓଡ଼ିଆ'};
const events = {
  'Demo consent diya gaya':'on',
  'Synthetic rule check: human review needed':'review',
  'Synthetic rule check: result unknown':'unknown',
  'Citizen ne demo draft confirm kiya':'saved',
  'Demo human review requested':'pending'
} as const;

export default function Home(){
  const [language, setLanguage] = useState<Language>('hi');
  const [view,setView] = useState<typeof views[number]>('journey');
  const [state,setState] = useState<State>({consent:false,draft:false,escalated:false,events:[]});
  const [busy,setBusy] = useState(true);
  const [withdrawn,setWithdrawn] = useState(false);
  const [failed,setFailed] = useState(false);
  const [confirm,setConfirm] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const t = copy[language];
  const samples = examples[language];

  useEffect(()=>{
    const preferred = localStorage.getItem('haq-language');
    if(preferred && Object.hasOwn(languageNames, preferred)) setLanguage(preferred as Language);
    fetch('/api/state',{cache:'no-store'}).then(async response=>{
      if(!response.ok) throw Error();
      setState(await response.json());
    }).catch(()=>setFailed(true)).finally(()=>setBusy(false));
  },[]);
  useEffect(()=>{
    document.documentElement.lang=language;
    return ()=>window.speechSynthesis?.cancel();
  },[language,view]);

  async function run(action:string,value?:string){
    setBusy(true);
    setFailed(false);
    try{
      const response=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({value})});
      if(!response.ok) throw Error();
      setState(await response.json());
      setWithdrawn(action === "withdraw");
      setConfirm(false);
    }catch{setFailed(true)}finally{setBusy(false)}
  }
  function button(label:string,click:()=>void){
    return <button key={label} className="outline" disabled={busy} onClick={click}>{label}</button>;
  }
  const scenario=scenarios.find(key=>key===state.scenario);
  const status=state.escalated?t.pending:state.draft?t.saved:state.result==='unknown'?t.unknown:state.result?t.review:t.empty;
  const consent=<><p>{t.notice}</p><p>{t.erase}</p>{button(t.allow,()=>run('consent'))}</>;
  return <main lang={language}><div className="demo-banner">{t.demo}</div>
    <header><strong className="brand">NagrikOne</strong><div className="header-actions">
      {button(t.read,()=>{
        if(!window.speechSynthesis){setFailed(true);return}
        window.speechSynthesis.cancel();
        const speech=new SpeechSynthesisUtterance(panel.current?.innerText || t.demo);
        speech.lang=language+'-IN';window.speechSynthesis.speak(speech);
      })}
      <label>{t.language} <select id="language" value={language} onChange={e=>{
        const next=e.target.value as Language;
        setLanguage(next);localStorage.setItem('haq-language',next);
      }}>{Object.entries(languageNames).map(([code,name])=><option key={code} value={code}>{name}</option>)}</select></label>
    </div></header>
    <div className="layout"><aside><nav>{views.map(key=><button key={key} className={view===key?'active':''} onClick={()=>{setView(key);setConfirm(false)}}>{t[key]}</button>)}</nav></aside>
    <section className="content" ref={panel}><h1>{t[view]}</h1>{failed&&<p role="alert">{t.error}</p>}
    {view==='journey'&&!state.consent&&<section className="samples"><h2>{samples.title}</h2><p>{samples.hint}</p>
      {scenarios.map((key,i)=><details key={key}><summary><small>DEMO-00{i+1}</small> {samples[key][0]}</summary><p>{samples[key][1]}</p><p><strong>{samples[key][2]}</strong></p></details>)}
    </section>}
    {view==='ai'&&state.consent?<Assistant key={language} lang={language} consent aiConsent={!!state.aiConsent} onAIConsent={v=>run('ai-consent',v?'yes':'no')}/>:
    <div className="panel" aria-live="polite">
      {view==='privacy'?<><p>{state.consent?t.on:withdrawn?t.withdrawn:t.off}</p>{state.consent&&<p>{t.erase}</p>}{state.consent&&button(t.withdraw,()=>run('withdraw'))}</>:
       view==='status'||view==='officer'?<><h2>{view==='officer'&&!state.escalated?t.empty:status}</h2>
         {scenario&&(view==='status'||state.escalated)&&<p><strong>{samples[scenario][0]}</strong><br/>{samples[scenario][1]}</p>}
         <ol>{state.events.map((event,i)=>{const key=events[event as keyof typeof events];return key?<li key={i}>{t[key]}</li>:null})}</ol></>:
       !state.consent?consent:!scenario?<><h2>{t.pick}</h2>{scenarios.map(key=><div className="sample-choice" key={key}><strong>{samples[key][0]}</strong><p>{samples[key][1]}</p>{button(t[key],()=>run('check',key))}</div>)}</>:
       <><p><strong>{samples[scenario][0]}</strong><br/>{samples[scenario][1]}</p><h2>{status}</h2>{state.result==='review'&&!state.draft&&!state.escalated&&(confirm?<><p>{t.confirm}</p>{button(t.yes,()=>run('draft','confirm'))}{button(t.cancel,()=>setConfirm(false))}</>:button(t.draft,()=>setConfirm(true)))}
       {!state.escalated&&button(t.refer,()=>run('escalate','confirm'))}{button(t.status,()=>setView('status'))}</>}
    </div>}</section></div></main>
}
