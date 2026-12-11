// Workspace keys are 256-bit bearer credentials. The database only stores their digest.
const schemes = new Set(['pm-kisan', 'pmay-u', 'csss', 'pmuy', 'pm-vishwakarma', 'wb-svmcm', 'bihar-pms', 'od-subhadra', 'mh-postmatric', 'delhi-oap']);
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};
const respond = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {status, headers});

async function database(path: string, method = 'GET', body?: object, prefer = '') {
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const response = await fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/' + path, {
    method,
    headers: {apikey: serviceKey, Authorization: 'Bearer ' + serviceKey,
      'Content-Type': 'application/json', Prefer: prefer},
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new Error('Storage unavailable');
  return response;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null, {headers});
  if (req.method !== 'POST') return respond({}, 405);
  let input;
  try {
    const body = await req.text();
    if (body.length > 1024) return respond({}, 413);
    input = JSON.parse(body);
  } catch { return respond({}, 400); }
  if (!input || typeof input !== 'object') return respond({}, 400);
  const create = input.action === 'create';
  const account = input.action === 'signup' || input.action === 'signin';
  if ((create || account) && input.consent !== true) return respond({}, 400);
  const key = (create || account) ? Array.from(crypto.getRandomValues(new Uint8Array(32)),
    n => n.toString(16).padStart(2, '0')).join('') : input.key;
  if (typeof key !== 'string' || !/^[a-f0-9]{64}$/.test(key)) return respond({}, 401);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  let hash = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
  try {
    if (account) {
      if (typeof input.username !== 'string' || typeof input.password !== 'string' ||
          !/^[a-z0-9_]{4,32}$/.test(input.username) || input.password.length < 12 ||
          new TextEncoder().encode(input.password).length > 72) return respond({},400);
      const response = await database('rpc/citizen_auth','POST',{
        p_create:input.action==='signup', p_name:input.username,p_password:input.password,p_token_hash:hash
      });
      const outcome=await response.json();
      if(outcome!=='ok')return respond({},outcome==='unavailable'?409:401);
      return respond({key});
    }
    if (!create) {
      const sessionQuery='citizen_login_sessions?token_hash=eq.'+hash;
      if(input.action==='logout'){await database(sessionQuery,'DELETE');return respond({ok:true})}
      const sessions=await (await database(sessionQuery+'&select=owner_hash&expires_at=gt.'+encodeURIComponent(new Date().toISOString()))).json();
      if(sessions.length) hash=sessions[0].owner_hash;
    }
    if (create) {
      await database('citizen_workspaces','POST',{key_hash:hash});
      return respond({key,drafts:[]},201);
    }
    const workspace = 'citizen_workspaces?key_hash=eq.' + hash;
    const rows = await (await database(workspace + '&select=consent_at')).json();
    if (!rows.length) return respond({},401);
    if (input.action === 'withdraw') {
      await database(workspace,'DELETE');
      return respond({deleted:true});
    }
    if (input.action === 'save') {
      if (!schemes.has(input.scheme) || typeof input.details_read !== 'boolean' ||
          typeof input.documents_ready !== 'boolean') return respond({},400);
      await database('citizen_drafts?on_conflict=owner_hash,scheme','POST',{
        owner_hash:hash,scheme:input.scheme,details_read:input.details_read,
        documents_ready:input.documents_ready,updated_at:new Date().toISOString()
      },'resolution=merge-duplicates');
    } else if (input.action !== 'list') return respond({},400);
    const drafts = await (await database('citizen_drafts?owner_hash=eq.'+hash+
      '&select=scheme,details_read,documents_ready,updated_at&order=updated_at.desc')).json();
    return respond({drafts});
  } catch { return respond({error:'Storage unavailable'},503); }
});
