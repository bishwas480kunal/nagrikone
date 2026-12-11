// Optional browser voice controls for scheme discovery and status navigation.
const labels = {
 hi:['बोलकर खोजें','ब्राउज़र आवाज़ पहचानने के लिए ऑडियो अपने सेवा प्रदाता को भेज सकता है। इस बार माइक्रोफ़ोन इस्तेमाल करें?','सुनना बंद करें','परिणाम सुनें','आवाज़ उपलब्ध नहीं है। खोज बॉक्स में लिखें।','माइक्रोफ़ोन की अनुमति नहीं मिली। लिखकर खोज सकते हैं।','बोलें…','आवाज़ रोकें'],
 en:['Search by voice','Your browser may send audio to its speech provider. Use the microphone for this search?','Stop listening','Listen to results','Speech is unavailable. Type in the search box.','Microphone permission was denied. You can type instead.','Listening…','Stop playback'],
 bn:['বলে খুঁজুন','কথা শনাক্ত করতে ব্রাউজার অডিও তার পরিষেবা প্রদানকারীকে পাঠাতে পারে। এই অনুসন্ধানে মাইক্রোফোন ব্যবহার করবেন?','শোনা বন্ধ করুন','ফলাফল শুনুন','ভয়েস সুবিধা নেই। অনুসন্ধানের ঘরে লিখুন।','মাইক্রোফোনের অনুমতি মেলেনি। লিখে খুঁজুন।','বলুন…','পড়া বন্ধ করুন'],
 or:['କହି ଖୋଜନ୍ତୁ','କଥା ଚିହ୍ନିବାକୁ ବ୍ରାଉଜର ଅଡିଓ ତାହାର ସେବା ପ୍ରଦାତାଙ୍କୁ ପଠାଇପାରେ। ଏହି ଖୋଜା ପାଇଁ ମାଇକ୍ ବ୍ୟବହାର କରିବେ?','ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ','ଫଳାଫଳ ଶୁଣନ୍ତୁ','ସ୍ୱର ସୁବିଧା ନାହିଁ। ଖୋଜିବା ପାଇଁ ଲେଖନ୍ତୁ।','ମାଇକ୍ ଅନୁମତି ମିଳିଲା ନାହିଁ। ଲେଖି ଖୋଜନ୍ତୁ।','କୁହନ୍ତୁ…','ପଢ଼ିବା ବନ୍ଦ କରନ୍ତୁ']
};
let recognition;
export function stopVoice(){
 if(recognition){recognition.onresult=null;recognition.onend=null;recognition.onerror=null;recognition.abort();recognition=null}
 window.speechSynthesis?.cancel();
}
export function voiceControls(lang,input,results){
 const words=labels[lang],row=document.createElement('div'),msg=document.createElement('span');
 row.className='actions';msg.setAttribute('role','status');
 const mic=document.createElement('button'),play=document.createElement('button');
 mic.textContent=words[0];play.textContent=words[3];
 mic.onclick=()=>{
   if(recognition){recognition.stop();return}
   const Engine=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!Engine){msg.textContent=words[4];input.focus();return}
   if(!window.confirm(words[1]))return;
   recognition=new Engine();recognition.lang=lang+'-IN';
   recognition.onresult=e=>{input.value=e.results[0][0].transcript;input.dispatchEvent(new Event('input'));input.focus()};
   recognition.onend=()=>{recognition=null;mic.textContent=words[0];if(msg.textContent===words[6])msg.textContent=''};
   recognition.onerror=e=>{msg.textContent=e.error==='not-allowed'?words[5]:words[4]};
   try{recognition.start();mic.textContent=words[2];msg.textContent=words[6]}catch{stopVoice();msg.textContent=words[4]}
 };
 const names={hi:['अभी रोकें','फिर से सुनें'],en:['Pause playback','Resume playback'],bn:['বিরতি দিন','আবার শুনুন'],or:['ବିରତି ଦିଅନ୍ତୁ','ପୁଣି ଶୁଣନ୍ତୁ']}[lang];
 const stop=document.createElement('button');
 stop.textContent=words[7];stop.hidden=true;
 let current=null, paused=false;
 function reset(){current=null;paused=false;play.textContent=words[3];stop.hidden=true}
 stop.onclick=()=>{reset();window.speechSynthesis.cancel()};
 play.onclick=()=>{
   const synth=window.speechSynthesis;
   if(!synth){msg.textContent=words[4];return}
   if(current){
     if(paused){synth.resume();play.textContent=names[0]}
     else{synth.pause();play.textContent=names[1]}
     paused=!paused;
     return;
   }
   const speech=new SpeechSynthesisUtterance(results.innerText);
   current=speech;speech.lang=lang+'-IN';
   speech.onend=()=>{if(current===speech)reset()};
   speech.onerror=()=>{if(current===speech){reset();msg.textContent=words[4]}};
   play.textContent=names[0];stop.hidden=false;synth.speak(speech);
 };
 row.append(mic,play,stop,msg);return row;
}