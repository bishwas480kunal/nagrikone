create table public.citizen_logins (
 username text primary key, owner_hash text not null unique references public.citizen_workspaces(key_hash) on delete cascade,
 password_hash text not null, failures integer not null default 0, retry_after timestamptz
);
create table public.citizen_login_sessions (
 token_hash text primary key, owner_hash text not null references public.citizen_workspaces(key_hash) on delete cascade,
 expires_at timestamptz not null default (now() + interval '8 hours')
);
create index citizen_login_sessions_owner on public.citizen_login_sessions(owner_hash);
alter table public.citizen_logins enable row level security;
alter table public.citizen_login_sessions enable row level security;
revoke all on public.citizen_logins,public.citizen_login_sessions from public,anon,authenticated;
grant select,insert,update on public.citizen_logins to service_role;
grant select,insert,delete on public.citizen_login_sessions to service_role;
create function public.citizen_auth(p_create boolean,p_name text,p_password text,p_token_hash text)
returns text language plpgsql security invoker set search_path='' as $$
declare owner_id text; acct public.citizen_logins%rowtype;
begin
 if p_name !~ '^[a-z0-9_]{4,32}$' or length(p_password)<12 or octet_length(p_password)>72 or p_token_hash !~ '^[0-9a-f]{64}$' then return 'invalid'; end if;
 if p_create then
   owner_id:=encode(extensions.gen_random_bytes(32),'hex');
   insert into public.citizen_workspaces(key_hash) values(owner_id);
   insert into public.citizen_logins(username,owner_hash,password_hash) values(p_name,owner_id,extensions.crypt(p_password,extensions.gen_salt('bf',11)));
 else
   select * into acct from public.citizen_logins where username=p_name for update;
   if not found then return 'invalid'; end if;
   if acct.retry_after>now() then return 'invalid'; end if;
   if extensions.crypt(p_password,acct.password_hash)<>acct.password_hash then
     update public.citizen_logins set failures=(failures+1)%5,
       retry_after=case when failures>=4 then now()+interval '5 minutes' end where username=p_name;
     return 'invalid';
   end if;
   update public.citizen_logins set failures=0,retry_after=null where username=p_name;
   owner_id:=acct.owner_hash;
 end if;
 delete from public.citizen_login_sessions where owner_hash=owner_id and expires_at<=now();
 insert into public.citizen_login_sessions(token_hash,owner_hash) values(p_token_hash,owner_id);
 return 'ok';
exception when unique_violation then return 'unavailable';
end $$;
revoke all on function public.citizen_auth(boolean,text,text,text) from public,anon,authenticated;
grant execute on function public.citizen_auth(boolean,text,text,text) to service_role;
notify pgrst,'reload schema';
