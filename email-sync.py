from pathlib import Path
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
p=r/'public/portal/email-copy.js';s=p.read_text(encoding='utf-8-sig');s=s.replace('Email delivery requires the project’s mail service. If no email arrives, try later or contact support.','Public email delivery is being set up. Signup and reset emails are currently limited to project-team test addresses.');s=s.replace('ईमेल पहुँचाने के लिए मेल सेवा चाहिए। ईमेल न आए तो बाद में कोशिश करें या सहायता लें।','सार्वजनिक ईमेल सेवा की तैयारी चल रही है। अभी खाता बनाने और पासवर्ड रीसेट के ईमेल केवल प्रोजेक्ट टीम के टेस्ट पतों पर उपलब्ध हैं।');s=s.replace('ইমেল পাঠাতে মেল পরিষেবা দরকার। ইমেল না এলে পরে চেষ্টা করুন বা সাহায্য নিন।','সবার জন্য ইমেল পরিষেবা এখনও তৈরি হচ্ছে। এখন অ্যাকাউন্ট ও রিসেট ইমেল শুধু প্রকল্প দলের পরীক্ষার ঠিকানায় পাওয়া যায়।');s=s.replace('ଇମେଲ୍ ପଠାଇବାକୁ ମେଲ୍ ସେବା ଦରକାର। ଇମେଲ୍ ନ ଆସିଲେ ପରେ ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ସହାୟତା ନିଅନ୍ତୁ।','ସମସ୍ତଙ୍କ ପାଇଁ ଇମେଲ୍ ସେବା ଏବେ ପ୍ରସ୍ତୁତ ହେଉଛି। ଖାତା ଓ ରିସେଟ୍ ଇମେଲ୍ ଏବେ କେବଳ ପ୍ରକଳ୍ପ ଦଳର ପରୀକ୍ଷା ଠିକଣାରେ ଉପଲବ୍ଧ।');p.write_text(s,encoding='utf-8')
import shutil
for rel in ['public/portal','supabase/functions/citizen-workspace','docs/email-auth.md','supabase/citizen-email-auth.sql','tests/email-auth.e2e.cjs']:
 src=r/rel;dest=r.parent/'nagrikone'/rel
 if src.is_dir():shutil.copytree(src,dest,dirs_exist_ok=True)
 else:dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src,dest)
