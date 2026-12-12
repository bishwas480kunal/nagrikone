from pathlib import Path
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=r/'public/portal/portal.js';s=p.read_text(encoding='utf-8');s="import {dashboardCopy} from './dashboard-copy.js';\n"+s
s=s.replace("modal(s.name,link(t.official,s.site),read.label", "modal(s.name,node('p',dashboardCopy[lang].notice,'muted'),link(t.official,s.site),read.label")
a=s.index('function card(s,mode)');s=s[:a]+'''function draftCard(s){
 const w=dashboardCopy[lang],d=drafts.find(x=>x.scheme===s.id),el=node('article','','draft-card');
 const completed=Number(d.details_read)+Number(d.documents_ready);
 el.append(node('small',s.state==='IN'?labels[lang].national:s.state,'category'),node('h2',s.name),node('span',completed===2?w.ready:w.pending,'draft-badge'));
 const progress=node('progress');progress.max=2;progress.value=completed;progress.setAttribute('aria-label',w.progress);
 el.append(node('p',w.progress+' · '+completed+'/2'),progress);
 const steps=node('ul','','draft-steps');
 for(const [text,done] of [[w.rules,d.details_read],[w.documents,d.documents_ready]]){
  const li=node('li');li.append(node('strong',(done?'✓ '+w.done:'○ '+w.todo)+' — '),text);steps.append(li);
 }
 el.append(steps,node('h3',w.next),node('p',!d.details_read?w.readNext:!d.documents_ready?w.docsNext:w.applyNext));
 const actions=node('div','','actions');actions.append(button(completed===2?w.review:w.edit,()=>edit(s),'solid'),link(w.official,s.site));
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
 const results=node('div');results.setAttribute('aria-live','polite');
 function display(value){
  const visible=drafts.filter(d=>!value||(value==='ready'?(d.details_read&&d.documents_ready):!(d.details_read&&d.documents_ready)));
  results.replaceChildren(...visible.map(d=>schemes.find(s=>s.id===d.scheme)).filter(Boolean).map(draftCard));
  if(!visible.length)results.append(node('p',w.noMatches));
 }
 content.append(picker(w.filter,w.all,[['pending',w.pending],['ready',w.ready]],'',display),results,button(w.add,()=>location.hash='discover'));
 display('');
}
''' +s[a:]
s=s.replace("function card(s,mode) {", "function card(s,mode) {\n  if(mode==='drafts')return draftCard(s);")
s=s.replace("section==='drafts'?accountText[lang][8]:", "section==='drafts'?dashboardCopy[lang].intro:")
s=s.replace("    for(const d of drafts){const s=schemes.find(x=>x.id===d.scheme);if(s)content.append(card(s,section))}", "    dashboard(content);")
p.write_text(s,encoding='utf-8')
p=r/'public/portal/index.html';s=p.read_text(encoding='utf-8');s=s.replace('portal.js?v=email-auth','portal.js?v=dashboard').replace('portal.css?v=account','portal.css?v=dashboard');p.write_text(s,encoding='utf-8')
