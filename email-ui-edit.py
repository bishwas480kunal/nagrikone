from pathlib import Path
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=r/'public/portal/portal.js'
s=p.read_text(encoding='utf-8')
s="import {auth,remember,hasSession,accessToken,clearEmailSession,redirectTo} from './email-auth.js';\nimport {emailCopy} from './email-copy.js';\n"+s
s=s.replace("const res = await fetch(endpoint,{method:'POST',cache:'no-store',", "const token = emailMode ? await accessToken() : null;\n  const res = await fetch(endpoint,{method:'POST',cache:'no-store',")
s=s.replace("headers:{'Content-Type':'application/json'},body:JSON.stringify({action,key,...payload})", "headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify({action,key,...payload})")
s=s.replace("let signedIn=false;", "let signedIn=false,emailMode=false;\nlet restoring=false;\nconst recoveryLink=new URLSearchParams(location.hash.slice(1)).get('type')==='recovery';\nconst authCallback=location.hash.includes('access_token=') || location.hash.includes('error=');")
a=s.index('function entryButtons()');b=s.index('function credentials(',a)
s=s[:a]+'''function entryButtons(){
 const w=emailCopy[lang];
 return [button(w.signup,()=>emailForm('signup'),'solid'),' ',button(w.signin,()=>emailForm('signin')),' ',button(w.legacy,()=>credentials(false)),' ',button(t.login,login)];
}
function emailForm(mode){
 const w=emailCopy[lang], form=node('form','','credentials');
 const consent=check(w.consent), fields=node('fieldset');fields.disabled=true;
 const email=node('input');email.type='email';email.required=true;email.autocomplete='email';email.maxLength=254;
 const label=node('label',w.email);label.append(email);fields.append(label);
 const password=node('input');password.type='password';password.autocomplete=mode==='signup'?'new-password':'current-password';password.minLength=12;password.maxLength=128;password.required=true;
 const confirm=node('input');confirm.type='password';confirm.autocomplete='new-password';confirm.required=true;confirm.maxLength=128;
 const stay=check(w.remember);
 if(mode==='signup'||mode==='signin'){
  const pl=node('label',w.password);pl.append(password);fields.append(pl);
  if(mode==='signup'){const cl=node('label',w.confirm);cl.append(confirm);fields.append(cl)}
  fields.append(stay.label);
 }
 const submit=node('button',w[mode],'solid');submit.type='submit';fields.append(submit);
 consent.input.onchange=()=>fields.disabled=!consent.input.checked;
 form.append(consent.label,fields);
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
 modal(w[mode],node('p',w.help),form,...(mode==='signin'?[button(w.forgot,()=>emailForm('reset')),button(w.resend,()=>emailForm('resend'))]:[]));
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
 const submit=node('button',w.save,'solid');submit.type='submit';form.append(pl,cl,submit);
 form.onsubmit=e=>{e.preventDefault();if(password.value!==confirm.value){message(w.mismatch);return}
 perform(async()=>{try{
  const {error}=await auth().updateUser({password:password.value});if(error){message(w.error);return}
  await clearEmailSession();emailMode=false;key='';signedIn=false;drafts=[];password.value='';confirm.value='';dialog.close();render();message(w.changed);
 }catch{message(w.error)}})};
 modal(w.newPassword,form);
}
async function restoreEmail(){
 restoring=true;render();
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
 }catch{message(emailCopy[lang].expired)}
 finally{restoring=false;render()}
}
''' +s[b:]
s=s.replace("if(!key)account.append(...entryButtons());", "if(restoring)account.append(node('p',emailCopy[lang].loading));\n    else if(!key)account.append(...entryButtons());")
s=s.replace("if(signedIn)await request('logout');key='';", "if(emailMode)await clearEmailSession();else if(signedIn)await request('logout');emailMode=false;key='';")
s=s.replace("await request('withdraw');key='';", "await request('withdraw');if(emailMode)await clearEmailSession();emailMode=false;key='';")
s += "\nif(hasSession() || authCallback)restoreEmail();\n"
p.write_text(s,encoding='utf-8')
p=r/'public/portal/index.html';s=p.read_text();s=s.replace('portal.js?v=account-access','portal.js?v=email-auth');p.write_text(s)
