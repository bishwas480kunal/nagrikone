from pathlib import Path
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=r/'tests/email-auth.e2e.cjs';s=p.read_text(encoding='utf-8');s=s.replace("assert.equal((await post(token,'save',{scheme:'pm-kisan',details_read:true,documents_ready:false})).status,200);", """assert.equal((await post(token,'save',{scheme:'pm-kisan',details_read:true,documents_ready:false})).status,200);
assert.equal((await post('forged','list')).status,401);
assert.equal((await post(token,'signup',{consent:true})).status,410);
const refreshed=await client.auth.refreshSession();assert.ifError(refreshed.error);token=refreshed.data.session.access_token;
assert.equal((await post(token,'list')).status,200);
console.log('PASS forged token denied, legacy signup retired, token refresh');""")
s=s.replace("await p.getByRole('dialog').locator('input[type=password]').count(),2);", "await p.getByRole('dialog').locator('input[type=password]').count(),2);")
p.write_text(s,encoding='utf-8')
p=r/'supabase/functions/citizen-workspace/index.ts';p.write_text(p.read_text(encoding='utf-8-sig').rstrip()+'\n',encoding='utf-8')
p=r/'docs/email-auth.md';s=p.read_text(encoding='utf-8');s=s.replace('- Existing username/key workspaces remain separate.', '- New legacy username/key creation endpoints return 410; all new accounts use email verification. Existing username/key workspaces remain separate.');p.write_text(s,encoding='utf-8')
import shutil
for rel in ['tests/email-auth.e2e.cjs','docs/email-auth.md','supabase/functions/citizen-workspace/index.ts']:shutil.copy2(r/rel,r.parent/'nagrikone'/rel)
