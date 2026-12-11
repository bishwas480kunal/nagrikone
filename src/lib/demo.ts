import 'server-only';
import {createHash,randomUUID} from 'crypto';
import {createClient} from '@supabase/supabase-js';
export type State={consent:boolean;aiConsent?:boolean;scenario?:string;result?:string;draft:boolean;escalated:boolean;reason?:string;events:string[]};
const globalStore=globalThis as typeof globalThis & {haqSessions?:Map<string,State>};
const sessions=globalStore.haqSessions ||= new Map<string,State>();
export function fresh():State{return {consent:false,aiConsent:false,draft:false,escalated:false,events:[]}}
function client(){const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;if(!url&&!key)return null;if(!url||!key)throw Error('Supabase configuration incomplete');return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})}
function digest(id:string){return createHash('sha256').update(id).digest('hex')}
export async function session(raw?:string){const id=raw && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(raw)?raw:randomUUID();const db=client();if(db){const {data,error}=await db.from('nagrikone_demo_sessions').select('state').eq('session_hash',digest(id)).maybeSingle();if(error)throw Error('Demo storage unavailable');return {id,state:(data?.state as State)||fresh()}}return {id,state:structuredClone(sessions.get(id)||fresh())}}
export async function save(id:string,state:State){const db=client();if(db){if(!state.consent){const {error}=await db.from('nagrikone_demo_sessions').delete().eq('session_hash',digest(id));if(error)throw Error('Demo storage unavailable')}else{const {error}=await db.from('nagrikone_demo_sessions').upsert({session_hash:digest(id),state,updated_at:new Date().toISOString()});if(error)throw Error('Demo storage unavailable')}}else if(state.consent)sessions.set(id,structuredClone(state));else sessions.delete(id)}
export function act(s:State,action:string,value?:string){
 if(action==='consent'){s.consent=true;s.events.push('Demo consent diya gaya');return}
 if(action==='withdraw'){Object.assign(s,fresh());delete s.scenario;delete s.result;delete s.reason;return}
 if(!s.consent)throw Error('Pehle demo consent zaroori hai.');
 if(action==='ai-consent'){s.aiConsent=value==='yes';return}
 if(action==='check'){if(!['complete','missing','conflict'].includes(value||''))throw Error('Demo scenario choose karein.');s.scenario=value;s.draft=false;s.escalated=false;s.reason=undefined;s.result=value==='complete'?'review':'unknown';s.events.push(value==='complete'?'Synthetic rule check: human review needed':'Synthetic rule check: result unknown')}
 else if(action==='draft'){if(s.result!=='review')throw Error('Draft se pehle complete demo check zaroori hai.');if(value!=='confirm')throw Error('Draft banane ki confirmation zaroori hai.');s.draft=true;s.events.push('Citizen ne demo draft confirm kiya')}
 else if(action==='escalate'){if(!s.result)throw Error('Pehle demo check karein.');if(value!=='confirm')throw Error('Human review ke liye confirmation zaroori hai.');s.escalated=true;s.reason=s.scenario==='conflict'?'Synthetic records mein conflict':s.scenario==='missing'?'Information missing':'Citizen requested review';s.events.push('Demo human review requested')}
 else throw Error('Unknown action');
}
