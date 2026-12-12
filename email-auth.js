
const storageKey='nagrikone-email-session';
const preference='nagrikone-remember';
let client, ended=()=>{};
export function onSessionEnd(fn){ended=fn}
export function discardSession(){storage.removeItem(storageKey);localStorage.removeItem(preference);sessionStorage.removeItem('nagrikone-recovery')}
const storage={
 getItem(k){return localStorage.getItem(k)||sessionStorage.getItem(k)},
 setItem(k,v){const persistent=localStorage.getItem(preference)==='yes';(persistent?localStorage:sessionStorage).setItem(k,v);(persistent?sessionStorage:localStorage).removeItem(k)},
 removeItem(k){localStorage.removeItem(k);sessionStorage.removeItem(k)}
};
export function remember(value){
 const existing=storage.getItem(storageKey);
 if(value)localStorage.setItem(preference,'yes');else localStorage.removeItem(preference);
 if(existing)storage.setItem(storageKey,existing);
}
export function hasSession(){return !!storage.getItem(storageKey)}
export function auth(){
 if(!client){client=globalThis.supabase.createClient('https://vmwcmscropfrewtqzhkx.supabase.co','sb_publishable_tERc5-Vdg0-A5XnzWLkPYg_eCSlaMOI',{
  auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storage,storageKey,flowType:'implicit'}
 });
 client.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT')setTimeout(ended,0)});
 }
 return client.auth;
}
export const redirectTo=new URL('./',location.href).href;
export async function accessToken(){const {data,error}=await auth().getSession();if(error)throw error;return data.session?.access_token}
export async function clearEmailSession(){
 const {error}=await auth().signOut({scope:'global'});
 if(error && error.status!==401 && error.status!==403 && error.status!==404)throw error;
 storage.removeItem(storageKey);localStorage.removeItem(preference);sessionStorage.removeItem('nagrikone-recovery');
}

