from pathlib import Path
import subprocess,zipfile,shutil
root=Path(r'C:/Users/kunal/OneDrive/Documents/ChatGPT/HaqSetu')
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
with zipfile.ZipFile(root/'NagrikOne-handoff.zip','w',zipfile.ZIP_DEFLATED) as z:
 for n in subprocess.check_output(['git','ls-files'],cwd=r,text=True).splitlines():
  if '.env' in n and n!='.env.example':continue
  z.write(r/n,'nagrikone/'+n)
 z.write(root/'PROJECT_STATUS.md','PROJECT_STATUS.md')
shutil.copy2(root/'NagrikOne-handoff.zip',r.parent/'NagrikOne-handoff.zip')
print('Updated source backup without runtime secrets or private submission files.')
