from pathlib import Path
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=r/'public/portal/portal.js';s=p.read_text(encoding='utf-8');s="import {detailCopy} from './detail-copy.js';\n"+s
pos=s.index('function render()')
s=s[:pos]+'''function detailLink(s){const a=node('a',detailCopy[lang].view,'btn');a.href='#scheme/'+s.id;return a}
function schemeDetail(content,id){
 const w=detailCopy[lang],s=schemes.find(x=>x.id===id);
 content.append(button(w.back,()=>location.hash='discover'));
 if(!s){$('title').textContent=w.missing;$('intro').textContent='';return}
 $('title').textContent=s.name;$('intro').textContent=w.intro;
 document.title=s.name+' | NagrikOne';
 const top=node('div','','actions');top.append(button(t.prepare,()=>edit(s),'solid'),button(w.share,async()=>{try{await navigator.clipboard.writeText(location.href);message(w.copied)}catch{message(t.error)}}));content.append(top);
 function panel(title,...children){const el=node('article','','scheme-detail');el.append(node('h2',title),...children);content.append(el)}
 panel(w.eligibility,node('small',(s.state==='IN'?labels[lang].national:s.state)+' · '+labels[lang][s.cat],'category'),node('p',s.rule[lang]),node('p',w.limits,'muted'),link(labels[lang].rules,s.source));
 panel(w.documents,node('p',w.documentHelp),link(labels[lang].rules,s.source));
 const steps=node('ol');for(const text of [w.step1,w.step2,w.step3])steps.append(node('li',text));
 panel(w.apply,steps,link(dashboardCopy[lang].official,s.site,'btn solid'));
 panel(w.status,node('p',w.statusHelp),link(s.track?dashboardCopy[lang].status:dashboardCopy[lang].portal,s.track||s.site));
 content.append(node('p',w.privacy,'dashboard-notice'));
}
''' +s[pos:]
s=s.replace("  const row=node('div','','actions');\n  if(mode==='track')", "  const row=node('div','','actions');\n  row.append(detailLink(s));\n  if(mode==='track')")
s=s.replace(" const actions=node('div','','actions');actions.append(button(completed", " const actions=node('div','','actions');actions.append(detailLink(s),button(completed")
s=s.replace("  const content=$('content');content.replaceChildren();", "  const content=$('content');content.replaceChildren();\n  document.title='NagrikOne | Citizen portal';\n  if(location.hash.startsWith('#scheme/')){schemeDetail(content,location.hash.slice(8));return}")
s=s.replace("window.addEventListener('hashchange',()=>{if(location.hash.includes('access_token=')){location.reload();return}render()});", "window.addEventListener('hashchange',()=>{if(location.hash.includes('access_token=')){location.reload();return}render();$('title').tabIndex=-1;$('title').focus();window.scrollTo(0,0)});")
p.write_text(s,encoding='utf-8')
p=r/'public/portal/index.html';s=p.read_text(encoding='utf-8').replace('portal.js?v=dashboard','portal.js?v=scheme-details');p.write_text(s,encoding='utf-8')
