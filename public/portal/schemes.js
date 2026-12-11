import {catalogue} from './catalogue.js';

const tracking = {
  'pm-kisan': ['https://pmkisan.gov.in/FarmerStatus.aspx',0,'farmer kisan खेती কৃষক ଚାଷ'],
  'pmay-u': ['https://pmaymis.gov.in/track_application_status.aspx',1,'awas home housing घर বাড়ি ଘର'],
  csss: ['https://scholarships.gov.in/Students',2,'nsp scholarship छात्रवृत्ति বৃত্তি ଛାତ୍ରବୃତ୍ତି']
};
export const schemes = catalogue.map(s => {
  const [track,sector,keywords] = tracking[s.id] || [null,null,s.id==='wb-svmcm'?'SVMCM':s.id==='pmuy'?'Ujjwala LPG उज्ज्वला উজ্জ্বলা ଉଜ୍ଜ୍ୱଳା':''];
  return {...s,track,sector,keywords,site:s.apply};
});
export const states = 'Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal'.split('|');
export const categories=['farm','housing','education','women','work','pension'];
const keys=['state','category','allStates','allTopics','national','eligibility','rules','notice','noTracker','farm','housing','education','women','work','pension','results'];
const strings={
 en:'State or UT|Scheme category|All states and UTs|All categories|Central scheme|Key eligibility conditions|Read full official rules ↗|Check the official rules, exclusions and application window before applying.|For this scheme, use the department’s portal or its helpdesk for updates.|Agriculture|Housing|Education|Women and families|Livelihoods|Senior citizens|Matching schemes',
 hi:'राज्य या केंद्रशासित प्रदेश|योजना की श्रेणी|सभी राज्य और केंद्रशासित प्रदेश|सभी श्रेणियाँ|केंद्रीय योजना|पात्रता की मुख्य शर्तें|पूरे सरकारी नियम पढ़ें ↗|आवेदन करने से पहले पूरे नियम, अपवाद और आवेदन की तारीखें देखें।|इस योजना की स्थिति के लिए विभाग के पोर्टल या सहायता केंद्र से जानकारी लें।|खेती|आवास|शिक्षा|महिला और परिवार|रोज़गार|वरिष्ठ नागरिक|मिली योजनाएँ',
 bn:'রাজ্য বা কেন্দ্রশাসিত অঞ্চল|প্রকল্পের বিভাগ|সব রাজ্য ও কেন্দ্রশাসিত অঞ্চল|সব বিভাগ|কেন্দ্রীয় প্রকল্প|যোগ্যতার প্রধান শর্ত|সম্পূর্ণ সরকারি নিয়ম পড়ুন ↗|আবেদনের আগে সম্পূর্ণ নিয়ম, ব্যতিক্রম ও আবেদনের সময়সীমা দেখুন।|এই প্রকল্পের খবর জানতে বিভাগের পোর্টাল বা সহায়তা কেন্দ্রে যোগাযোগ করুন।|কৃষি|আবাসন|শিক্ষা|মহিলা ও পরিবার|জীবিকা|প্রবীণ নাগরিক|মিলে যাওয়া প্রকল্প',
 or:'ରାଜ୍ୟ ବା କେନ୍ଦ୍ରଶାସିତ ଅଞ୍ଚଳ|ଯୋଜନା ବିଭାଗ|ସମସ୍ତ ରାଜ୍ୟ ଓ କେନ୍ଦ୍ରଶାସିତ ଅଞ୍ଚଳ|ସମସ୍ତ ବିଭାଗ|କେନ୍ଦ୍ରୀୟ ଯୋଜନା|ଯୋଗ୍ୟତାର ମୁଖ୍ୟ ସର୍ତ୍ତ|ସମ୍ପୂର୍ଣ୍ଣ ସରକାରୀ ନିୟମ ପଢ଼ନ୍ତୁ ↗|ଆବେଦନ ପୂର୍ବରୁ ନିୟମ, ବ୍ୟତିକ୍ରମ ଓ ଆବେଦନ ସମୟ ଦେଖନ୍ତୁ।|ସ୍ଥିତି ପାଇଁ ବିଭାଗର ପୋର୍ଟାଲ ବା ସହାୟତା କେନ୍ଦ୍ରରେ ଯୋଗାଯୋଗ କରନ୍ତୁ।|କୃଷି|ଆବାସ|ଶିକ୍ଷା|ମହିଳା ଓ ପରିବାର|ଜୀବିକା|ବରିଷ୍ଠ ନାଗରିକ|ମେଳ ଖାଉଥିବା ଯୋଜନା'
};
export const labels=Object.fromEntries(Object.entries(strings).map(([lang,line])=>{
  const values=line.split('|');return [lang,Object.fromEntries(keys.map((key,i)=>[key,values[i]]))];
}));
