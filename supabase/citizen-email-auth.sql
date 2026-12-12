-- Only the Edge Function service role can resolve an email account workspace.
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

grant usage on schema auth to service_role;
grant select(id,user_id,not_after) on auth.sessions to service_role;
grant select(id,email_confirmed_at) on auth.users to service_role;
