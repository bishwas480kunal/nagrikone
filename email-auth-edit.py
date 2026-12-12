import pathlib
root=pathlib.Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=root/'supabase/citizen-email-auth.sql'
p.write_text('''-- Only the Edge Function service role can resolve an email account workspace.
alter table public.citizen_workspaces add column if not exists auth_owner uuid unique references auth.users(id) on delete cascade;
create or replace function public.citizen_email_workspace(p_user uuid, p_session uuid, p_create boolean default false)
returns text language plpgsql security invoker set search_path = '' as $$
declare owner_key text;
begin
  if not exists(select 1 from auth.users where id=p_user and email_confirmed_at is not null)
    or not exists(select 1 from auth.sessions where id=p_session and user_id=p_user and (not_after is null or not_after>now())) then
    return null;
  end if;
  if p_create then
    insert into public.citizen_workspaces(key_hash,auth_owner)
    values(encode(extensions.gen_random_bytes(32),'hex'),p_user)
    on conflict(auth_owner) do nothing;
  end if;
  select key_hash into owner_key from public.citizen_workspaces where auth_owner=p_user;
  return owner_key;
end $$;
revoke all on function public.citizen_email_workspace(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.citizen_email_workspace(uuid,uuid,boolean) to service_role;
''',encoding='utf-8')
p=root/'supabase/functions/citizen-workspace/index.ts'
s=p.read_text(encoding='utf-8')
s=s.replace("'Access-Control-Allow-Headers': 'Content-Type'", "'Access-Control-Allow-Headers': 'Content-Type, Authorization'")
s=s.replace("  const key = (create || account)", "  const bearer = req.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];\n  const key = (create || account)")
s=s.replace("  if (typeof key !== 'string'", "  if (!bearer && (typeof key !== 'string'").replace("!/^[a-f0-9]{64}$/.test(key)) return", "!/^[a-f0-9]{64}$/.test(key))) return")
s=s.replace('new TextEncoder().encode(key));','new TextEncoder().encode(key || ""));')
s=s.replace('  try {\n    if (account)', '''  let authUser: string | undefined;
  try {
    if (bearer) {
      const verified = await fetch(Deno.env.get('SUPABASE_URL')+'/auth/v1/user', {
        headers:{apikey:Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,Authorization:'Bearer '+bearer}
      });
      if(!verified.ok)return respond({},401);
      const user=await verified.json();
      if(!user.email_confirmed_at)return respond({},401);
      // Decode only after the Auth server has validated the token and its user.
      const claims=JSON.parse(atob(bearer.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
      if(!claims.session_id)return respond({},401);
      if(input.action==='email-open' && input.consent!==true)return respond({},400);
      hash=await (await database('rpc/citizen_email_workspace','POST',{
        p_user:user.id,p_session:claims.session_id,p_create:input.action==='email-open'
      })).json();
      if(!hash)return respond({},401);
      authUser=user.id;
    }
    if (!bearer && account)''')
s=s.replace('    if (!create) {','    if (!bearer && !create) {').replace('    if (create) {','    if (!bearer && create) {')
s=s.replace("      await database(workspace,'DELETE');", """      if(authUser){
        const deleted=await fetch(Deno.env.get('SUPABASE_URL')+'/auth/v1/admin/users/'+authUser,{
          method:'DELETE',headers:{apikey:Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,Authorization:'Bearer '+Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!}
        });
        if(!deleted.ok)throw new Error('Deletion failed');
      }else await database(workspace,'DELETE');""")
s=s.replace("input.action !== 'list'", "input.action !== 'list' && input.action !== 'email-open'")
p.write_text(s,encoding='utf-8')
