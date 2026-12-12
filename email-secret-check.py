from pathlib import Path
import subprocess
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
secrets=[]
for line in (r.parent/'nagrikone/.env.local').read_text(encoding='utf-8-sig').splitlines():
 if '=' in line and ('SECRET_KEY' in line.split('=',1)[0] or 'GEMINI_API_KEY'==line.split('=',1)[0]):secrets.append(line.split('=',1)[1].strip().strip('\"\''))
hits=[]
for name in subprocess.check_output(['git','ls-files'],cwd=r,text=True).splitlines():
 data=(r/name).read_bytes()
 if any(value and value.encode() in data for value in secrets):hits.append(name)
print('PASS no configured server/API secrets found in tracked public files' if not hits else 'FAIL secret-bearing files found (values suppressed)')
if hits:raise SystemExit(1)
