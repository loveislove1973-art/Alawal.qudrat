/* منصة سلسلة الأول: القدرات والتحصيلي، منطق التطبيق */
{
/* ================= إعدادات ================= */
const CFG={sheetUrl:'https://script.google.com/macros/s/AKfycbx2diTRwTvZwr9ch4YwN7_RvpFgOHeyH15pQeIN5IhtGhpTavcYp-KAS9MHngTQTfh8/exec',whatsapp:'966566379404',author:'فاتن للحلول البرمجية',authorRole:'إدارة: المهندسة فاتن السعيد البيلي',authorTitle:'المشرف العام',supervisor:'أ. السعيد محمد عبدالعزيز البيلي',bioAuthor:'أ. ياسر شحاتة',chemAuthor:'أ. أحمد الدكروري',verbalAuthor:'د. عصام قرني',physAuthor:'أ. عصام زكي',mathDir:'rtl',dev:'م. فاتن السعيد البيلي',
 /* رقم واتساب لكل مادة، وما ليس له رقم يذهب إلى مشرف المنصة. tphys محجوز للفيزياء عند إضافتها */
 phones:{tahsili:'966550128799',tchem:'966541513779',tphys:'966541513779',qverbal:'966598960882'}};
/* الأقسام في الصفحة الرئيسية، ولكل قسم فروعه */
const GROUPS={qudrat:{name:'القدرات',logo:'img/logo.png',tracks:['qudrat','qverbal'],desc:'اختبار القدرات العامة بقسميه الكمي واللفظي'},
 tahsili:{name:'التحصيلي',logo:'img/logo-tahsili.svg',tracks:['tahsili','tmath','tchem','tphys'],desc:'الاختبار التحصيلي في الأحياء والرياضيات والكيمياء والفيزياء'}};
const GL=['qudrat','tahsili'];
const grpOf=tr=>GL.find(g=>GROUPS[g].tracks.includes(tr));
const AUTH={tahsili:'bioAuthor',tmath:'author',tchem:'chemAuthor',qudrat:'author',qverbal:'verbalAuthor',tphys:'physAuthor'};
const ph=tr=>(tr&&CFG.phones[tr])||CFG.whatsapp;
/* المسارات: كل اختبار فيه track، وما ليس فيه track فهو من القدرات */
const TRK={qudrat:{name:'القدرات، القسم الكمي',short:'القدرات (كمي)',logo:'img/logo.png',subj:'الكمي'},tahsili:{name:'التحصيلي، الأحياء',short:'التحصيلي (أحياء)',logo:'img/logo-tahsili.svg',subj:'الأحياء'},tmath:{name:'التحصيلي، الرياضيات',short:'التحصيلي (رياضيات)',logo:'img/logo-tahsili.svg',subj:'الرياضيات'},tchem:{name:'التحصيلي، الكيمياء',short:'التحصيلي (كيمياء)',logo:'img/logo-tahsili.svg',subj:'الكيمياء'},qverbal:{name:'القدرات، القسم اللفظي',short:'القدرات (لفظي)',logo:'img/logo.png',subj:'اللفظي'},tphys:{name:'التحصيلي، الفيزياء',short:'التحصيلي (فيزياء)',logo:'img/logo-tahsili.svg',subj:'الفيزياء'}};
const TRL=['tahsili','tmath','tchem','tphys','qudrat','qverbal'];
/* مسار الطالب الدراسي: قدرات فقط، أو تحصيلي فقط، أو الاثنان معاً.
   يختاره عند التسجيل ويقدر يغيّره من صفحة سجله، والمنصة تعرض مواد مساره فقط.
   الحساب القديم بلا مسار يرى القسمين حتى يختار بنفسه. */
const STUDY_TRACKS=[
 {code:'qudrat',label:'قدرات',desc:'الكمي واللفظي فقط',icon:'🎯'},
 {code:'tahsili',label:'تحصيلي',desc:'رياضيات وأحياء وكيمياء وفيزياء فقط',icon:'🔬'},
 {code:'both',label:'قدرات وتحصيلي',desc:'الاتنين مع بعض، كل مواد المنصة',icon:'🏆'}];
const normStudyTrack=v=>{const t=String(v||'').trim();
  if(t==='qudrat'||t==='قدرات')return'qudrat';
  if(t==='tahsili'||t==='تحصيلي')return'tahsili';
  if(t==='both'||t==='قدرات وتحصيلي')return'both';return''};
const studyTrackLabel=code=>(STUDY_TRACKS.find(t=>t.code===code)||STUDY_TRACKS[2]).label;
const myTrack=()=>normStudyTrack(DB.student&&DB.student.track)||'both';
const myGroups=()=>myTrack()==='both'?GL:[myTrack()];
const mySubjects=()=>TRL.filter(tr=>myGroups().includes(grpOf(tr)));
const inMyTrack=tr=>mySubjects().includes(tr);
const byUnit=tr=>tr!=='qudrat';
/* اللفظي بلا لوحة قوانين مثل التحصيلي، لكن تحليله بالمهارة لا بالوحدة */
const unitW=tr=>byUnit(tr)&&tr!=='qverbal';
const nTests=n=>ar(n)+(n>=3&&n<=10?' اختبارات':' اختباراً');
const trOf=t=>(t&&t.track)||'qudrat';
const atTr=a=>a.tr||trOf(TESTS.find(t=>t.id===a.tid));
const waContact=tr=>`https://wa.me/${ph(tr)}?text=${encodeURIComponent((tr?'السلام عليكم، أنا ':'السلام عليكم، أنا ')+(DB.student.name||'طالب')+' من منصة الأول، وعندي استفسار'+(tr?' في '+TRK[tr].name:'')+': ')}`;
const phTxt=tr=>'0'+ph(tr).slice(3);
const phoneTxt='0'+CFG.whatsapp.slice(3);
const contactBox=tr=>`<div class="contact"><b>${tr?'للتواصل في '+TRK[tr].name:'للتواصل مع مشرف المنصة'}</b><div class="row"><a class="btn wa" href="${waContact(tr)}" target="_blank" rel="noopener">مراسلة عبر واتساب</a><a class="btn" href="tel:+${ph(tr)}">اتصال هاتفي</a></div></div>`;
/* فريق المدربين: يُقرأ من ورقة «المستخدمون» في جدول Google. الأسماء التالية تظهر فقط إذا تعذّر الوصول إلى الجدول */
const TEAM_STATIC=[{name:'أ. ياسر شحاتة',tracks:['التحصيلي، الأحياء']},{name:'د. عصام قرني',tracks:['القدرات، القسم اللفظي']},{name:'أ. أحمد الدكروري',tracks:['التحصيلي، الكيمياء','التحصيلي، الفيزياء']}];
const trLabel=tracks=>{const g={};tracks.forEach(t=>{const [a,b]=t.split('، ');(g[a]??=[]).push(b||'')});return Object.entries(g).map(([a,b])=>b.filter(Boolean).length?a+'، '+b.filter(Boolean).join(' و'):a).join('؛ ')};
const titled=n=>String(n||'').replace(/^أ\.\s*/,'الأستاذ ').replace(/^د\.\s*/,'الدكتور ').replace(/^م\.\s*/,'المهندس ');
const teamList=()=>{const L=TEAM&&Array.isArray(TEAM.list)?TEAM.list:TEAM_STATIC,ix=t=>Math.min(...t.tracks.map(x=>{const i=TRL.findIndex(k=>TRK[k].name===x);return i<0?99:i}),99);return L.slice().sort((a,b)=>ix(a)-ix(b))};
const teamBox=dark=>`<div class="team ${dark?'dk':''}" data-team="${dark?1:0}"><div><span>${CFG.authorTitle}</span><b>${CFG.supervisor}</b><small>${CFG.author}</small><em>إعداد المادة العلمية والاختبارات: القدرات (الكمي) والتحصيلي (الرياضيات)</em></div>${teamList().map(c=>`<div><span>${esc(trLabel(c.tracks))}</span><b>${esc(titled(c.name))}</b><small>${c.tracks.length>1?'مدرب المواد':'مدرب المادة'}</small></div>`).join('')}<div class="dev"><span>فاتن للحلول البرمجية · إدارة</span><b>${CFG.dev.replace('م. ','المهندسة ')}</b><small dir="ltr">Faten Software Solutions</small></div></div>`;
let TEAM=null,teamAsked=false;
const coachOf=tr=>{if(!TEAM||!Array.isArray(TEAM.list))return CFG[AUTH[tr]];const L=TEAM.list.filter(c=>c.tracks.includes(TRK[tr].name));return L.length?L.map(c=>c.name).join(' و'):AUTH[tr]==='author'?CFG.author:''};
function paintTeam(){document.querySelectorAll('[data-team]').forEach(el=>{el.outerHTML=teamBox(el.dataset.team==='1')});const f=document.getElementById('footTeam');if(f)f.textContent=teamList().map(c=>trLabel(c.tracks)+': '+titled(c.name)).join(' · ')}
async function refreshTeam(force){if(teamAsked&&!force)return;teamAsked=true;
  try{const l=(await api('team')).team;const ch=JSON.stringify(l)!==JSON.stringify(TEAM&&TEAM.list);TEAM={t:Date.now(),list:l};save('alawal-team',TEAM);if(ch){paintTeam();const h=location.hash.slice(1);if(/^(home|g-|t-)/.test(h)||!h)route()}}catch(e){}}
const fullName=t=>TRK[trOf(t)].short+' · '+t.title;
const LS='alawal-qudrat-v1',LX='alawal-exam-v1';
const LET=['أ','ب','ج','د'];
const COMPARE=['القيمة الأولى أكبر','القيمة الثانية أكبر','القيمتان متساويتان','المعطيات غير كافية'];
const NUMW=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون'];
const TESTS=window.TESTS||[];
const loadedScripts={};
function loadScript(src){if(loadedScripts[src])return loadedScripts[src];loadedScripts[src]=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=()=>{delete loadedScripts[src];rej(new Error('تعذّر تحميل الاختبار. تأكد من الإنترنت وحاول مرة أخرى'))};document.head.appendChild(sc)});return loadedScripts[src]}
async function loadTest(t){if(!t)return null;if(!t.questions)await loadScript(t.file);if(trOf(t)==='qudrat'&&!window.FIGS)await loadScript('js/figures.js?v=20261221');return t}

/* ================= أدوات النص ================= */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/([٠-٩])\.(?=[٠-٩])/g,'$1٫');
/* الكسر [بسط/مقام] يُعرض بسطاً فوق مقام؛ يسمح بوسوم <sup> داخله */
function frac(s){return String(s).replace(/\[([^\[\]]+)\]/g,(m,inner)=>{let k=-1;for(let i=inner.length-1;i>=0;i--)if(inner[i]==='/'&&inner[i-1]!=='<'){k=i;break}
  return k<0?m:`<span class="fr"><span>${inner.slice(0,k)}</span><span>${inner.slice(k+1)}</span></span>`})}
const md=s=>ar(frac(mx(s)));
/* الأسس والجذور: كل قوة وكل جذر وحدة مستقلة تُكتب بالاتجاه المعتمد في CFG.mathDir.
   ltr: الجذر يسار المجذور والأس أعلى يمين الأساس (كما في كتب الرياضيات المدرسية). rtl: الجذر معكوس يمين المجذور والأس أعلى يسار الأساس. */
const SUPC={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−'},SUBC={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'};
function mx(s){s=String(s??'');if(!/[√⁰¹²³⁴-⁹₀-₉⟦]|<sup>/.test(s))return s;
  s=s.replace(/[⁰¹²³⁴-⁹⁺⁻]+/g,m=>'<sup>'+[...m].map(c=>SUPC[c]).join('')+'</sup>').replace(/[₀-₉]+/g,m=>'<sub>'+[...m].map(c=>SUBC[c]).join('')+'</sub>');
  let rtl=CFG.mathDir==='rtl';const box=[];
  /* داخل الوحدة في الوضع ltr يتبع كل حرف عربي أو رقم أو رمز علامةُ LRM، فتبقى الوحدة من اليسار إلى اليمين مهما كان النص حولها */
  const LL=x=>x.replace(/(\uE000\d+\uE001)|(<[^>]*>)|([\u0600-\u06FF]|[0-9٠-٩.٫]+|[ +−\-×÷=(),\/√])/g,(m,tk,tag,ch)=>tk||tag||ch+'\u200E'),L=x=>rtl?x:LL(x);
  const put=h=>'\uE000'+(box.push(L(h))-1)+'\uE001';
  const G='\\((?:[^()]|\\([^()]*\\))*\\)|\\[[^\\[\\]]*\\]',T='\uE000\\d+\uE001',N='[\\d٠-٩]+(?:[.٫][\\d٠-٩]+)?',V='(?<![\u0621-\u064A])[\u0621-\u064A](?![\u0621-\u064A\u064B-\u0652])',A=`(?:${G}|${T}|${N}|${V})`;
  const RT=new RegExp(`([\\d٠-٩]*)√(${A})`,'g'),PW=new RegExp(`(${A})<sup>(.*?)</sup>`,'g');
  const strip=r=>/^\((?:[^()]|\([^()]*\))*\)$/.test(r)?r.slice(1,-1):r;
  const f=x=>x.replace(RT,(m,c,r)=>{r=f(strip(r));return put(rtl?`<span class="mx rtl root">${c?`<span>${c}</span>`:''}<span class="rt" aria-label="جذر"></span><span class="rd">${r}</span></span>`:`<span class="mx">${c}<span class="rt">√</span><span class="rd">${r}</span></span>`)})
              .replace(PW,(m,b,e)=>put(`<span class="mx${rtl?' rtl':''}"><span>${/^\uE000\d+\uE001$/.test(b)?b:f(b)}</span><sup>${f(e)}</sup></span>`));
  /* ⟦...⟧ قانون أو قيمة بوحدتها (في الفيزياء) تُعرض دائماً من اليسار إلى اليمين */
  s=s.replace(/⟦([^⟧]*)⟧/g,(m,x)=>{const k=rtl;rtl=false;const h=LL(`<span class="mx">${f(x)}</span>`);rtl=k;return '\uE000'+(box.push(h)-1)+'\uE001'});
  s=f(s);
  for(let k=0;k<8&&/\uE000/.test(s);k++)s=s.replace(/\uE000(\d+)\uE001/g,(m,i)=>box[i]);
  return s}
const pctCls=p=>p>=80?'b-ok':p>=60?'b-mid':'b-low';
const barColor=p=>p>=80?'var(--ok)':p>=60?'var(--warn)':'var(--bad)';
const fmt=s=>{s=Math.max(0,Math.round(s));return ar(String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'))};
const dstr=ts=>{try{return new Date(ts).toLocaleDateString('ar-SA-u-ca-gregory-nu-arab',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ar(new Date(ts).toLocaleDateString())}};
const testName=i=>TESTS[i]?TESTS[i].title:'الاختبار '+(NUMW[i]||ar(i+1));
const inTrack=tr=>TESTS.map((t,i)=>[t,i]).filter(([t])=>trOf(t)===tr&&!String(t.id).startsWith('bank:'));
const nextInTrack=i=>{const tr=trOf(TESTS[i]);for(let j=i+1;j<TESTS.length;j++)if(trOf(TESTS[j])===tr&&!String(TESTS[j].id).startsWith('bank:'))return j;return -1};

/* ================= التخزين على جهاز الطالب ================= */
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const save=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const deviceId=()=>{let v=load('alawal-device','');if(!v){v=(crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(16).slice(2));save('alawal-device',v)}return v};
let DB=Object.assign({student:{name:'',cls:'',phone:'',city:'',username:'',track:''},attempts:[],account:null,history:[],owner:''},load(LS,{}));
/* بيانات الطالب إلزامية قبل أي اختبار: الاسم (اسمان على الأقل) ورقم الجوال */
const toEn=v=>String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const normPhone=v=>{let d=toEn(v).replace(/\D/g,'');if(d.startsWith('00966'))d=d.slice(5);else if(d.startsWith('966'))d=d.slice(3);if(/^5\d{8}$/.test(d))d='0'+d;return /^05\d{8}$/.test(d)?d:''};
const nameOK=n=>String(n||'').trim().split(/\s+/).filter(Boolean).length>=2;
const studentOK=()=>!!(DB.account&&DB.account.token&&DB.account.username)&&nameOK(DB.student.name)&&!!normPhone(DB.student.phone);
/* إرسال بيانات الطالب ونتائجه إلى جدول Google (رابط Apps Script في CFG.sheetUrl) */
function toSheet(ev,extra){if(!CFG.sheetUrl)return;const st=DB.student;
  const row=Object.assign({event:ev,time:new Date().toLocaleString('en-GB',{hour12:false}),name:st.name||'',phone:normPhone(st.phone)||st.phone||'',cls:st.cls||'',username:st.username||'',city:st.city||'',device:navigator.userAgent.slice(0,120)},extra||{});
  let q=load('alawal-outbox',[]);q.push(row);q=q.slice(-50);save('alawal-outbox',q);flushSheet()}
function flushSheet(){if(!CFG.sheetUrl)return;const q=load('alawal-outbox',[]);if(!q.length)return;
  fetch(CFG.sheetUrl,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({rows:q})}).then(()=>save('alawal-outbox',[])).catch(()=>{})}
function askStudent(after){
  modal('<h3>سجّل دخولك أولاً</h3><p>الاختبارات والتدريب لحسابات الطلاب المفعّلة. سجّل الدخول باسم المستخدم أو الجوال، أو أنشئ حساباً جديداً وفعّله عبر واتساب.</p>',
    [['رجوع'],['دخول الطالب','pri',()=>go('login')]])}
let X=load(LX,null);   // اختبار جارٍ
/* ترتيب الخيارات ثابت أ ب ج د دائماً حتى يطابق الحرف نص الخيار؛
   اختبار جارٍ بدأ قبل هذا التعديل تُردّ إجاباته المعروضة إلى ترتيبها الأصلي مرة واحدة */
if(X&&!X.fixedOpts){try{
  if(X.bank&&X.bank.optMap){Object.entries(X.ans||{}).forEach(([i,v])=>{const m=X.bank.optMap[+i];if(m&&m[v]!=null)X.ans[i]=m[v]});
    if(Array.isArray(X.bank.qs))X.bank.qs.forEach((q,i)=>{const m=X.bank.optMap[i];if(m&&q.choices){const orig=[];m.forEach((o,d)=>orig[o]=q.choices[d]);q.choices=orig}});
    X.bank.optMap=X.bank.optMap.map(m=>m.map((_,i)=>i))}
  else if(X.optMap){Object.entries(X.ans||{}).forEach(([i,v])=>{const oi=X.qOrder?X.qOrder[+i]:+i,m=X.optMap[oi];if(m&&m[v]!=null)X.ans[i]=m[v]});
    X.optMap=X.optMap.map(m=>m.map((_,i)=>i))}
  X.fixedOpts=1;save(LX,X)}catch(e){}}
let lastResult=null;
const saveDB=()=>save(LS,DB),saveX=()=>save(LX,X);

/* ================= القوانين ================= */
const FORMULAS=[
 ['المساحات والمحيطات',[['المربع','م = ل² ، مح = 4ل'],['المستطيل','م = ل × ع ، مح = 2(ل + ع)'],['المثلث','م = [1/2] ق × ع'],['متوازي الأضلاع','م = ق × ع'],['شبه المنحرف','م = [1/2] (ق١ + ق٢) × ع'],['المعين','م = [1/2] ف١ × ف٢'],['الدائرة','م = ط نق² ، مح = 2ط نق']]],
 ['فيثاغورس والمثلثات',[['المثلث القائم','أ² + ب² = جـ²'],['ثلاثيات شائعة','3 ، 4 ، 5 / 5 ، 12 ، 13'],['','6 ، 8 ، 10 / 8 ، 15 ، 17'],['30° ، 60° ، 90°','س ، س√3 ، 2س'],['45° ، 45° ، 90°','س ، س ، س√2'],['المتطابق الأضلاع','م = [√3/4] ل²']]],
 ['الزوايا',[['مجموع زوايا المثلث','180°'],['مجموع زوايا الرباعي','360°'],['مضلع عدد أضلاعه ن','(ن − 2) × 180°'],['الزاوية المستقيمة','180°'],['المتقابلتان بالرأس','متساويتان'],['الخارجية للمثلث','مجموع الداخليتين البعيدتين'],['متوازيان وقاطع','المتبادلة متساوية']]],
 ['الدائرة',[['القطر','2 نق'],['طول القوس','[هـ/360] × 2ط نق'],['مساحة القطاع','[هـ/360] × ط نق²'],['المحيطية','نصف المركزية'],['المرسومة في نصف دائرة','90°'],['ط تقريباً','3.14 أو [22/7]']]],
 ['المجسمات',[['المكعب','ح = ل³ ، ك = 6ل²'],['متوازي المستطيلات','ح = ل × ع × ر'],['','ك = 2(لع + لر + عر)'],['الأسطوانة','ح = ط نق² ع'],['','الجانبية = 2ط نق ع'],['المخروط','ح = [1/3] ط نق² ع'],['الهرم','ح = [1/3] القاعدة × ع'],['الكرة','ح = [4/3] ط نق³']]]
];
const ALG=[['مربع مجموع حدين','(أ + ب)² = أ² + 2أب + ب²'],['مربع الفرق','(أ − ب)² = أ² − 2أب + ب²'],['الفرق بين مربعين','أ² − ب² = (أ − ب)(أ + ب)'],['ضرب القوى','س<sup>م</sup> × س<sup>ن</sup> = س<sup>م + ن</sup>'],['قسمة القوى','[س<sup>م</sup>/س<sup>ن</sup>] = س<sup>م − ن</sup>'],['قوة القوة','(س<sup>م</sup>)<sup>ن</sup> = س<sup>م ن</sup>'],['الأس السالب','س<sup>−ن</sup> = [1/س<sup>ن</sup>]'],['الأس الصفري','س<sup>0</sup> = 1'],['النسبة المئوية','الجزء = [النسبة/100] × الكل'],['نسبة التغير','[(الجديد − القديم)/القديم] × 100٪'],['المتوسط الحسابي','[مجموع القيم/عددها]'],['المدى','أكبر قيمة − أصغر قيمة'],['الاحتمال','[عدد النواتج المطلوبة/عدد النواتج الكلي]'],['السرعة','[المسافة/الزمن]'],['عدد المصافحات','[ن(ن − 1)/2]']];
const fxAside=()=>`<aside class="fx" aria-label="القوانين الهندسية"><h2>القوانين الهندسية</h2><p class="n">م المساحة، مح المحيط، ح الحجم، ك المساحة الكلية، نق نصف القطر، ع الارتفاع، ط ≈ ٣٫١٤</p>${FORMULAS.map(([h,l])=>`<h3>${h}</h3><ul>${l.map(([a,b])=>`<li><span>${md(a)}</span><span>${md(b)}</span></li>`).join('')}</ul>`).join('')}</aside>`;

/* نصائح لكل مهارة */
const TIPS={'الكسور':'وحّد المقامات قبل الجمع، والقسمة ضرب في المقلوب.','الكسور العشرية':'حوّل الكسر العشري إلى كسر عادي عند المقارنة.','النسبة المئوية':'الجزء = النسبة × الكل، وزيادة 20٪ تعني الضرب في 1.2.','النسبة والتناسب':'اجمع أجزاء النسبة واقسم الكل عليها لتجد قيمة الجزء.','الجذور والأسس':'احفظ قوانين ضرب القوى وقسمتها، وبسّط الجذور بإخراج المربعات الكاملة.','المعادلات':'انقل الحدود المتشابهة لطرف واحد ثم اقسم على المعامل.','العبارات الجبرية':'وحّد المقامات واجمع الحدود المتشابهة بعناية.','التحليل والمتطابقات':'تذكّر الفرق بين مربعين ومربع المجموع.','المتباينات':'تعامل معها كالمعادلة، واقلب الرمز عند الضرب في سالب.','مقارنة جبرية':'جرّب أعداداً مختلفة: موجبة وسالبة وصفراً وكسوراً؛ إن اختلفت النتيجة فالمعطيات غير كافية.','مقارنة الأعداد':'حوّل القيمتين إلى صورة واحدة (كسر عشري أو قوة للأساس نفسه).','الزوايا':'مجموع زوايا المثلث 180°، والزاويتان على خط مستقيم مجموعهما 180°.','فيثاغورس':'احفظ الثلاثيات الشهيرة: 3 ، 4 ، 5 و 5 ، 12 ، 13 و 6 ، 8 ، 10.','الدائرة':'المحيط 2ط نق والمساحة ط نق²، والزاوية المرسومة في نصف دائرة قائمة.','المساحات':'قسّم الشكل المركّب إلى أشكال بسيطة، أو اطرح غير المظلل من الكل.','المحيطات':'المحيط مجموع أطوال الحدود الخارجية فقط.','المجسمات':'الحجم = مساحة القاعدة × الارتفاع للمنشورات والأسطوانة.','المثلثات الخاصة':'في 30° ، 60° ، 90° الضلع المقابل للزاوية 30° نصف الوتر.','قراءة التمثيلات البيانية':'اقرأ عنوان المحورين والوحدة قبل الحساب.','الجداول التكرارية':'اجمع التكرارات المطلوبة بدقة ولا تنس قراءة رأس الجدول.','المتوسط الحسابي':'المجموع = المتوسط × العدد؛ وهي أسرع طريقة لإيجاد القيمة المفقودة.','الوسيط والمنوال':'رتّب القيم أولاً؛ الوسيط في المنتصف والمنوال الأكثر تكراراً.','الاحتمالات':'الاحتمال = عدد الحالات المطلوبة ÷ عدد الحالات الكلية.','الأنماط':'ابحث عن الفرق الثابت أو النسبة الثابتة بين الحدود.','المسائل اللفظية':'حوّل الكلام إلى معادلة، وتحقق من الإجابة بالتعويض.','مسائل الأعمار':'الفرق بين عمرين ثابت مهما مرّ الزمن.','السرعة والمسافة':'المسافة = السرعة × الزمن، وانتبه لتحويل الدقائق إلى ساعات.'};
Object.assign(TIPS,{'مقدمة في علم الأحياء':'راجع خصائص الحياة وخطوات الطرائق العلمية، وفرّق بين المتغير المستقل والتابع.','التصنيف، البكتيريا والفيروسات':'احفظ ترتيب مستويات التصنيف وقواعد التسمية الثنائية، وفرّق بين البكتيريا والبدائيات والفيروسات.','الطلائعيات والفطريات':'صنّف الطلائعيات حسب شبهها بالحيوانات أو النباتات أو الفطريات، واحفظ شعب الفطريات وأمثلتها.','المملكة الحيوانية: اللافقاريات':'اعمل جدولاً للشعب: التناظر، والتجويف الجسمي، ومثال لكل شعبة.','المملكة الحيوانية: الفقاريات':'قارن بين الطوائف في عدد حجرات القلب وطريقة التنفس والإخصاب.','أجهزة جسم الإنسان':'راجع وظيفة كل جزء من الدماغ، والهرمونات ووظائفها، وأجزاء الجهاز الهضمي.','المملكة النباتية':'احفظ الهرمونات النباتية ووظائفها، وأنواع الأنسجة والخلايا النباتية.','الخلية والطاقة والانقسام':'اربط كل عضية بوظيفتها، وراجع مراحل التنفس الخلوي وأطوار الانقسام.','الوراثة':'تدرّب على مربع بانيت والنسب 3:1 و 1:2:1، وراجع الاختلالات الكروموسومية.','علم البيئة':'فرّق بين العوامل الحيوية واللاحيوية، ومستويات التنظيم، والعلاقات بين المخلوقات.','التنوع الحيوي وسلوك الحيوان':'فرّق بين مستويات التنوع الحيوي، وأنواع السلوك الغريزي والمكتسب.'});
Object.assign(TIPS,{'القياس والمتجهات':'فرّق بين الكميات القياسية والمتجهة، واجمع المتجهات المتعامدة بفيثاغورس.','الحركة في بعد واحد':'احفظ معادلات الحركة الثلاث بتسارع ثابت، واقرأ الميل والمساحة في منحنيات الحركة.','القوى وقوانين نيوتن':'ارسم مخطط الجسم الحر أولاً، ثم طبّق ⟦F = ma⟧ على المحصلة.','الحركة في بعدين والجاذبية':'افصل الحركة الأفقية عن الرأسية في المقذوفات، وتذكر أن قوة الجذب تتناسب عكسياً مع مربع المسافة.','الزخم والشغل والطاقة':'الزخم محفوظ في كل تصادم، والشغل = ⟦Fd cos θ⟧، والطاقة الحركية تتناسب مع مربع السرعة.','الحرارة وحالات المادة':'⟦Q = mcΔT⟧ عند تغير درجة الحرارة، و ⟦Q = mH⟧ عند تغير الحالة. راجع مبادئ باسكال وأرخميدس وبرنولي.','الموجات والصوت':'⟦v = λf⟧، وفرّق بين الأنبوب المغلق (⟦λ = 4L⟧) والمفتوح (⟦λ = 2L⟧).','الضوء والمرايا والعدسات':'استخدم ⟦1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub>⟧ للمرايا والعدسات، وتذكر شرطي الانعكاس الكلي.','الكهرباء الساكنة والتيار':'على التوالي تُجمع المقاومات ويتساوى التيار، وعلى التوازي يتساوى الجهد. راجع قانوني أوم وكولوم.','المغناطيسية والحث':'⟦F = BIL sin θ⟧ و ⟦EMF = BLv⟧، وفي المحول نسبة الجهدين تساوي نسبة عدد اللفات.','الفيزياء الحديثة':'⟦E = hf⟧، وطاقة الإلكترون المتحرر = طاقة الفوتون − دالة الشغل. احفظ تغير العددين الذري والكتلي في ألفا وبيتا.'});
Object.assign(TIPS,{'نظرية الأعداد':'راجع قابلية القسمة والعوامل والمضاعفات وباقي القسمة.','الكسور العشرية والاعتيادية':'وحّد المقامات قبل الجمع، والقسمة ضرب في المقلوب.','النسبة والتناسب':'اجمع أجزاء النسبة واقسم الكل عليها، وانتبه للنسبة المئوية والربح والخصم.','الجذور والأسس':'احفظ قوانين ضرب القوى وقسمتها، وبسّط الجذور بإخراج المربعات الكاملة.','الجبر':'انقل الحدود المتشابهة لطرف واحد، وتحقق بالتعويض.','المتتابعات والأنماط':'ابحث عن الفرق الثابت أو النسبة الثابتة بين الحدود.','مسائل لفظية خاصة':'حوّل الكلام إلى معادلة، وانتبه للسرعة والأعمار والعمل والخلط.','الإحصاء':'المجموع = المتوسط × العدد، ورتّب القيم قبل الوسيط.','الرسوم البيانية':'اقرأ عنوان المحورين والوحدة ومفتاح الرسم قبل الحساب.','الاحتمالات ومبادئ العد':'الاحتمال = الحالات المطلوبة ÷ الحالات الكلية، وفرّق بين الترتيب والاختيار.','قوانين الهندسة':'ارسم الشكل وعلّم الزوايا والأطوال، ثم اختر القانون المناسب.','تجميعات الهندسة':'قسّم الشكل المركب أو اطرح غير المظلل من الكل.','الهندسة الإحداثية':'الميل = فرق الصادات ÷ فرق السينات، وانتبه لإشارة الإحداثيات.','المجسمات':'الحجم = مساحة القاعدة × الارتفاع للمنشورات والأسطوانة.','أسئلة المقارنة':'بسّط القيمتين لصورة واحدة، وجرّب قيماً مختلفة عند وجود متغير.'});
const tipOf=k=>TIPS[k]||'راجع أمثلة هذه المهارة في الكتاب وحلّ عليها تدريبات إضافية.';

/* ================= عرض السؤال ================= */
function fig(f){if(!f)return'';
  if(f.table){const rows=f.table;return `<div class="fig"><div class="scroll"><table>${rows.map((r,i)=>'<tr>'+r.map(c=>(i||f.noHead)?`<td>${md(c)}</td>`:`<th>${md(c)}</th>`).join('')+'</tr>').join('')}</table></div></div>`}
  if(f.img)return `<div class="fig${f.q?' qimg':''}"><img src="${esc(f.img)}" alt="${esc(f.alt||'شكل السؤال')}" data-zoom="1"></div>`;
  const g=window.FIGS&&FIGS[f];return g?`<div class="fig">${g()}</div>`:''}
const choicesOf=q=>q.compare?COMPARE:q.choices;
const qText=q=>`${q.passage?`<div class="passage">${q.passage.title?`<b>${esc(q.passage.title)}</b>`:''}${md(q.passage.text)}</div>`:''}${q.passageFig?fig(q.passageFig):''}<p class="stem">${md(q.text)}</p>${q.compare?`<div class="cmp"><div><b>القيمة الأولى</b>${md(q.compare[0])}</div><div><b>القيمة الثانية</b>${md(q.compare[1])}</div></div>`:''}${fig(q.figure)}`;

/* ================= التحليل ================= */
function stats(tr){const at=tr?DB.attempts.filter(a=>atTr(a)===tr):DB.attempts.filter(a=>inMyTrack(atTr(a)));if(!at.length)return null;
  const pcts=at.map(a=>a.pct),avg=Math.round(pcts.reduce((a,b)=>a+b,0)/pcts.length),best=Math.max(...pcts);
  const agg=(key)=>{const m={};at.forEach(a=>a.items.forEach(it=>{const k=key(it);if(!k)return;(m[k]??=[0,0]);m[k][1]++;if(it.ok)m[k][0]++}));return Object.entries(m).map(([k,[c,n]])=>({k,c,n,p:Math.round(c/n*100)}))};
  const types=agg(it=>it.t).sort((a,b)=>a.p-b.p),cmp=agg(it=>it.c?'أسئلة المقارنة':null),skills=agg(it=>it.k).sort((a,b)=>a.p-b.p||b.n-a.n);
  const weak=skills.filter(s=>s.n>=2&&s.p<60),mid=skills.filter(s=>s.n>=2&&s.p>=60&&s.p<80),strong=skills.filter(s=>s.n>=2&&s.p>=80).sort((a,b)=>b.p-a.p);
  return{n:at.length,avg,best,last:at[at.length-1],types,cmp,skills,weak,mid,strong,done:new Set(at.map(a=>a.tid)).size,at}}
const bestOf=tid=>{const a=DB.attempts.filter(x=>x.tid===tid);return a.length?Math.max(...a.map(x=>x.pct)):null};
const bar=(label,c,n)=>{const p=n?Math.round(c/n*100):0;return `<div class="r"><span>${label}</span><div class="tr"><i style="width:${p}%;background:${barColor(p)}"></i></div><span>${ar(p)}٪ <small class="small">(${ar(c)}/${ar(n)})</small></span></div>`};

function reportText(only){const st=DB.student;const L=[];
  L.push('تقرير منصة سلسلة الأول'+(only?': '+TRK[only].name:' (القدرات والتحصيلي)'));
  L.push('الطالب: '+(st.name||'بدون اسم')+(st.cls?' ، '+st.cls:''));
  L.push('جوال الطالب: '+(normPhone(st.phone)||'غير مسجل'));
  L.push('تاريخ التقرير: '+dstr(Date.now()));
  let any=false;
  for(const tr of (only?[only]:mySubjects())){const s=stats(tr);if(!s)continue;any=true;
   L.push('');L.push('━━ '+TRK[tr].name+' ━━');
   L.push(`عدد مرات الاختبار: ${ar(s.n)} (اختبارات مختلفة: ${ar(s.done)} من ${ar(inTrack(tr).length)})`);
   L.push(`متوسط النتائج: ${ar(s.avg)}٪ ، أفضل نتيجة: ${ar(s.best)}٪`);
   L.push('آخر النتائج:');s.at.slice(-6).reverse().forEach(a=>L.push(`• ${a.title}: ${ar(a.pct)}٪ (${ar(a.score)} من ${ar(a.total)}) ، ${dstr(a.ts)}`));
   L.push(byUnit(tr)?'الأداء حسب الوحدة أو الباب:':'الأداء حسب المجال:');s.types.concat(s.cmp).forEach(t=>L.push(`• ${t.k}: ${ar(t.p)}٪`));
   L.push((byUnit(tr)?'وحدات':'مهارات')+' تحتاج إلى دعم: '+(s.weak.length?s.weak.map(x=>`${x.k} (${ar(x.p)}٪)`).join('، '):'لا توجد'));
   if(s.mid.length)L.push('تحتاج إلى تثبيت: '+s.mid.map(x=>`${x.k} (${ar(x.p)}٪)`).join('، '));
   if(s.strong.length)L.push('نقاط القوة: '+s.strong.slice(0,6).map(x=>x.k).join('، '))}
  if(!any)L.push('لم يؤدِّ الطالب أي اختبار بعد.');
  return L.join('\n')}
const waLink=tr=>`https://wa.me/${ph(tr)}?text=${encodeURIComponent(reportText(tr))}`;
const waTo=(phone,text)=>{const p=normPhone(phone);return p?`https://wa.me/${'966'+p.slice(1)}?text=${encodeURIComponent(text)}`:''};
const parentWaLink=()=>waTo(DB.student.parentPhone,'السلام عليكم، هذا ملخص متابعة ابني/ابنتي من منصة الأول:\n\n'+parentText());
const studentWaLink=()=>waTo(DB.student.phone,'تقريرك من منصة الأول:\n\n'+parentText());

/* ================= خطة المذاكرة والهدف الأسبوعي =================
   الخطة مبنية على نتائج الطالب المحفوظة على جهازه (نقاط الضعف والاختبارات
   التي لم يؤدِّها بعد)، واختياراته تُحفظ محلياً مرتبطة باسم مستخدمه حتى
   لا تختلط خطة طالب بآخر على الجهاز نفسه. لا تحتاج أي تغيير في الخادم
   ولا في التسجيل، وكلها متاحة مجاناً الآن مثل بقية المنصة. */
const planKey=()=>'alawal-plan-'+((DB.student&&DB.student.username)||normPhone(DB.student&&DB.student.phone)||'طالب');
const planState=()=>{const p=Object.assign({goal:3,done:{},remind:{on:false,time:'19:00'},dismissed:'',notified:''},load(planKey(),{}));
  p.remind=Object.assign({on:false,time:'19:00'},p.remind||{});p.done=p.done||{};return p};
const savePlan=p=>save(planKey(),p);
const dayKey=ts=>{const d=new Date(ts);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay());return d.getTime()}; /* الأسبوع يبدأ الأحد */
const myAttempts=()=>DB.attempts.filter(a=>inMyTrack(atTr(a)));
const weekAttempts=()=>myAttempts().filter(a=>a.ts>=weekStart());
const attemptedToday=()=>myAttempts().some(a=>dayKey(a.ts)===dayKey(Date.now()));
function streakDays(){const days=new Set(myAttempts().map(a=>dayKey(a.ts)));let n=0;const d=new Date();d.setHours(0,0,0,0);
  if(!days.has(dayKey(d.getTime())))d.setDate(d.getDate()-1);
  while(days.has(dayKey(d.getTime()))){n++;d.setDate(d.getDate()-1)}return n}
/* أضعف المهارات والوحدات في كل مواد مسار الطالب، الأضعف أولاً */
function weakAcross(){const out=[];
  for(const tr of mySubjects()){const s=stats(tr);if(!s)continue;
    s.weak.concat(s.mid).forEach(x=>out.push({tr,k:x.k,p:x.p,c:x.c,n:x.n}))}
  return out.sort((a,b)=>a.p-b.p||b.n-a.n)}
function nextTestOf(tr){const done=new Set(DB.attempts.map(a=>a.tid));
  const f=inTrack(tr).find(([t])=>!done.has(t.id));return f?{t:f[0],i:f[1]}:null}
/* مهام الأسبوع: تشخيص لمن لم يبدأ، ثم نقاط الضعف، ثم اختبارات جديدة، ثم إعادة الأقل نتيجة */
function studyTasks(){const tasks=[],weak=weakAcross(),at=myAttempts();
  const dueMistakes=GROWTH&&GROWTH.summary?GROWTH.summary.due:0;
  if(dueMistakes)tasks.push({id:'mistakes:due:'+dayKey(Date.now()),kind:'دفتر أخطائي',
    title:'راجع '+ar(dueMistakes)+' من أخطائك المستحقة اليوم',
    desc:'مراجعة متباعدة بعد يوم و٣ و٧ أيام حتى تتقن كل سؤال، وكل مراجعة صحيحة نقاط في تحدي الأسبوع.',
    href:'#mistakes',cta:'افتح دفتر أخطائي'});
  if(!at.length){for(const tr of mySubjects().slice(0,2)){const nx=nextTestOf(tr);
      if(nx)tasks.push({id:'diag:'+nx.t.id,kind:'تشخيص',title:'اختبار تشخيصي: '+TRK[tr].name+' · '+nx.t.title,desc:'ابدأ به لتعرف مستواك ونقاط ضعفك، وستُبنى خطتك على نتيجته.',href:'#t-'+tr,cta:'ابدأ من المادة'})}
    tasks.push({id:'goal:set',kind:'هدف',title:'اختر هدفك الأسبوعي',desc:'هدف صغير ثابت كل أسبوع أفضل من حماس يوم واحد.',href:'#plan',cta:'اختر الهدف بالأسفل'});
    return tasks}
  weak.slice(0,3).forEach((w,i)=>{const qt=w.tr==='qudrat'?qTopicByName(w.k):null,vt=w.tr==='qverbal'?vTopicByName(w.k):null,bt=w.tr==='tahsili'?bTopicByName(w.k):null,mt=w.tr==='tmath'?mTopicByName(w.k):null,ct=w.tr==='tchem'?cTopicByName(w.k):null,pt=w.tr==='tphys'?pTopicByName(w.k):null;
    tasks.push({id:'weak:'+w.tr+':'+w.k,kind:'نقطة ضعف',
    title:ar(i+1)+'. ركّز على: '+w.k+' ('+TRK[w.tr].subj+')',
    desc:'إتقانك الحالي '+ar(w.p)+'٪ ('+ar(w.c)+' من '+ar(w.n)+'). '+tipOf(w.k),
    href:qt?'#qtrain-'+qt.code:vt?'#vtrain-'+vt.code:bt?'#btrain-'+bt.code:mt?'#mtrain-'+mt.code:ct?'#ctrain-'+ct.code:pt?'#ptrain-'+pt.code:'#bank-'+w.tr,cta:(qt||vt||bt||mt||ct||pt)?'تدرّب على الموضوع':'تدرّب عليها',
    alt:qt?[qLessonHref(qt),'درس الموضوع PDF']:vt?[vLessonHref(vt),'درس الموضوع PDF']:bt?[bLessonHref(bt),'درس الموضوع PDF']:mt?[mLessonHref(mt),'درس الموضوع PDF']:ct?[cLessonHref(ct),'درس الموضوع PDF']:pt?[pLessonHref(pt),'درس الموضوع PDF']:['#l-'+w.tr,'شاهد الشرح']})});
  for(const tr of mySubjects()){if(tasks.length>=6)break;const nx=nextTestOf(tr);
    if(nx)tasks.push({id:'next:'+nx.t.id,kind:'اختبار جديد',title:'أكمل: '+TRK[tr].name+' · '+nx.t.title,
      desc:'اختبار لم تؤدِّه بعد في هذه المادة.',href:'#t-'+tr,cta:'اذهب للاختبار'})}
  const low=[...at].sort((a,b)=>a.pct-b.pct)[0];
  if(low&&low.pct<80&&tasks.length<7)tasks.push({id:'redo:'+low.tid+':'+dayKey(low.ts),kind:'إعادة',
    title:'أعد: '+low.title+' ('+ar(low.pct)+'٪)',
    desc:'أقل نتائجك حتى الآن. راجع أخطاءها من سجلك أولاً ثم أعدها لترى الفرق بنفسك.',href:'#record',cta:'راجع من سجلك'});
  return tasks.slice(0,7)}
const reminderDue=p=>{if(!p.remind.on||attemptedToday()||p.dismissed===dayKey(Date.now()))return false;
  const[h,m]=String(p.remind.time||'19:00').split(':').map(Number),now=new Date();
  return now.getHours()*60+now.getMinutes()>=(h||0)*60+(m||0)};
/* إشعار المتصفح اختياري ويظهر فقط والمنصة مفتوحة، مرة واحدة في اليوم */
function checkReminder(){const p=planState();if(!reminderDue(p))return;
  if('Notification'in window&&Notification.permission==='granted'&&p.notified!==dayKey(Date.now())){
    try{new Notification('منصة الأول: وقت مذاكرتك',{body:'لم تؤدِّ اختباراً اليوم بعد. افتح خطتك وابدأ بأول مهمة.'});
      p.notified=dayKey(Date.now());savePlan(p)}catch(e){}}}
const reminderBanner=()=>{const p=planState();if(!reminderDue(p))return'';
  return `<div class="livebanner planremind"><span>⏰ <b>وقت مذاكرتك يا ${esc((DB.student.name||'').split(' ')[0]||'بطل')}</b> — لم تؤدِّ اختباراً اليوم بعد، وهدفك الأسبوعي ${ar(weekAttempts().length)} من ${ar(p.goal)}.</span><a class="btn gold" href="#plan">افتح خطتي</a><button type="button" data-plan-dismiss>ذكّرني غداً</button></div>`};
/* ملخص قصير لولي الأمر: بلا رقم جوال، يُنسخ أو يُشارك بيد الطالب نفسه */
function parentText(){const st=DB.student,s=stats(),p=planState(),wk=weekAttempts(),weak=weakAcross();
  const L=['ملخص متابعة من منصة الأول للقدرات والتحصيلي'];
  L.push('الطالب: '+(st.name||'بدون اسم')+(st.cls?' · '+st.cls:'')+' · المسار: '+studyTrackLabel(myTrack()));
  L.push('التاريخ: '+dstr(Date.now()));
  if(!s){L.push('لم يبدأ الطالب الاختبارات بعد، وخطته الأولى: اختبار تشخيصي لمعرفة مستواه ونقاط ضعفه.')}
  else{L.push('عدد مرات الاختبار: '+ar(s.n)+' · متوسط النتائج: '+ar(s.avg)+'٪ · أفضل نتيجة: '+ar(s.best)+'٪');
    L.push('هذا الأسبوع: '+ar(wk.length)+' من هدف '+ar(p.goal)+' اختبارات'+(streakDays()>1?' · سلسلة مذاكرة '+ar(streakDays())+' أيام':''));
    const last=s.at[s.at.length-1];if(last)L.push('آخر اختبار: '+last.title+' — '+ar(last.pct)+'٪ ('+dstr(last.ts)+')');
    L.push('أهم ما يحتاج دعماً الآن: '+(weak.length?weak.slice(0,3).map(w=>w.k+' ('+TRK[w.tr].subj+'، '+ar(w.p)+'٪)').join('، '):'لا توجد نقاط ضعف واضحة'));
    const nx=studyTasks().filter(t=>!p.done[t.id])[0];
    if(nx)L.push('خطوته القادمة في الخطة: '+nx.title)}
  L.push('المنصة متاحة مجاناً الآن للاختبارات والشروحات والبث المباشر، ويمكن متابعة التفاصيل من صفحة «سجلي وتحليلي» في حساب الطالب.');
  return L.join('\n')}
function goalBar(p){const n=weekAttempts().length,pct=Math.min(100,Math.round(n/Math.max(1,p.goal)*100));
  return `<div class="goalbar" role="img" aria-label="أنجزت ${ar(n)} من هدف ${ar(p.goal)} اختبارات هذا الأسبوع"><i style="width:${pct}%"></i></div>
  <p class="small" style="margin:6px 0 0">${n>=p.goal?'🎉 حققت هدف الأسبوع! زد الهدف أو حافظ على إيقاعك.':'أنجزت '+ar(n)+' من '+ar(p.goal)+' اختبارات هذا الأسبوع'}${streakDays()>1?' · 🔥 سلسلة '+ar(streakDays())+' أيام مذاكرة':''}</p>`}
function planBox(){const p=planState(),tasks=studyTasks(),weak=weakAcross();
  return `<div class="card planbox" id="planBox">
  <div class="row" style="justify-content:space-between"><h3 style="margin:0">🗓️ خطة مذاكرتي هذا الأسبوع</h3><span class="tag">مجانية الآن</span></div>
  <p class="small">خطة مبنية على نتائجك ونقاط ضعفك، تتحدث وحدها بعد كل اختبار. علّم على المهمة بعد إنجازها.</p>
  <div class="plangoal"><b>هدفي الأسبوعي:</b>
   ${[2,3,5].map(g=>`<button type="button" class="countchip ${p.goal===g?'pri':''}" data-plan-goal="${g}">${ar(g)} اختبارات</button>`).join('')}
   ${goalBar(p)}</div>
  ${weak.length?`<p class="small" style="margin:10px 0 4px"><b>أضعف مهاراتك الآن:</b> ${weak.slice(0,4).map(w=>`<span class="st ${w.p<60?'u':'f'}">${esc(w.k)} · ${esc(TRK[w.tr].subj)} ${ar(w.p)}٪</span>`).join(' ')}</p>`:''}
  <ul class="plantasks">${tasks.map(t=>`<li class="${p.done[t.id]?'done':''}">
    <label><input type="checkbox" data-plan-task="${esc(t.id)}" ${p.done[t.id]?'checked':''}>
    <span><b>${esc(t.title)}</b> <span class="tag">${esc(t.kind)}</span><small>${esc(t.desc)}</small></span></label>
    <span class="row"><a class="btn" href="${t.href}">${esc(t.cta)}</a>${t.alt?`<a class="btn" href="${t.alt[0]}">${esc(t.alt[1])}</a>`:''}</span></li>`).join('')}</ul>
  <div class="planremindrow">
   <b>⏰ تذكير يومي داخل المنصة:</b>
   <input type="time" id="planRemindTime" value="${esc(p.remind.time||'19:00')}" aria-label="وقت التذكير اليومي">
   <button type="button" id="planRemindToggle" class="${p.remind.on?'':'pri'}">${p.remind.on?'إيقاف التذكير':'تفعيل التذكير'}</button>
   <span class="small" id="planRemindMsg">${p.remind.on?'التذكير مفعّل: سيظهر هنا وفي الرئيسية إذا فتحت المنصة بعد الوقت ولم تذاكر اليوم.':'فعّله ليظهر لك تنبيه داخل المنصة في وقتك المفضل إذا لم تذاكر ذلك اليوم.'}</span>
  </div>
  <div class="row" style="margin-top:14px">
   <button type="button" class="pri" id="parentCopy">نسخ ملخص ولي الأمر</button>
   <button type="button" id="parentShare">مشاركة الملخص</button>
   ${normPhone(DB.student.parentPhone)?`<a class="btn wa" target="_blank" rel="noopener" href="${parentWaLink()}">إرسال الملخص لولي الأمر واتساب</a>`:'<span class="small">أضف جوال ولي الأمر من سجلك ليظهر زر الإرسال له مباشرة.</span>'}
   ${normPhone(DB.student.phone)?`<a class="btn wa" target="_blank" rel="noopener" href="${studentWaLink()}">إرسال الملخص لجوالك واتساب</a>`:''}
   <span class="small" id="parentMsg"></span>
  </div>
  <p class="small" style="margin:8px 0 0">رقم ولي الأمر محفوظ في حسابك ولا يظهر إلا لك وللمشرف والمدربين، والإرسال بيدك من واتساب. كل الاختبارات والشروحات والبث متاحة مجاناً الآن، بدون بطاقة دفع وبدون اشتراك.</p>
 </div>`}
function planMini(){const p=planState(),nx=studyTasks().find(t=>!p.done[t.id]);
  return `${reminderBanner()}<div id="growthCards">${growthCards()}</div><div class="card planbox" style="margin-top:18px">
  <div class="row" style="justify-content:space-between"><h3 style="margin:0">🗓️ خطتي وهدفي الأسبوعي</h3><a class="btn pri" href="#plan">افتح الخطة كاملة</a></div>
  ${goalBar(p)}
  ${nx?`<p style="margin:10px 0 0"><b>خطوتك القادمة:</b> ${esc(nx.title)} <a href="${nx.href}">${esc(nx.cta)} ‹</a></p>`:'<p style="margin:10px 0 0">أنجزت مهام خطتك الحالية، أحسنت! ستتجدد الخطة بعد اختبارك القادم.</p>'}
 </div>`}
function bindPlan(rerender){const redraw=()=>{if(rerender)rerender()};
  document.querySelectorAll('[data-plan-goal]').forEach(b=>b.onclick=()=>{const p=planState();p.goal=+b.dataset.planGoal;savePlan(p);redraw()});
  document.querySelectorAll('[data-plan-task]').forEach(c=>c.onchange=()=>{const p=planState();
    if(c.checked)p.done[c.dataset.planTask]=Date.now();else delete p.done[c.dataset.planTask];savePlan(p);redraw()});
  document.querySelectorAll('[data-plan-dismiss]').forEach(b=>b.onclick=()=>{const p=planState();p.dismissed=dayKey(Date.now());savePlan(p);redraw()});
  const tg=$('planRemindToggle');
  if(tg)tg.onclick=async()=>{const p=planState(),tm=$('planRemindTime');
    if(tm&&tm.value)p.remind.time=tm.value;
    p.remind.on=!p.remind.on;if(p.remind.on)p.dismissed='';savePlan(p);
    if(p.remind.on&&'Notification'in window&&Notification.permission==='default'){try{await Notification.requestPermission()}catch(e){}}
    redraw()};
  const cp=$('parentCopy');
  if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(parentText());$('parentMsg').textContent='نُسخ الملخص، الصقه لمن تريد.'}
    catch(e){modal(`<h3>ملخص ولي الأمر</h3><textarea style="width:100%;height:260px;font:inherit" readonly>${esc(parentText())}</textarea>`,[['إغلاق','pri']])}};
  const sh=$('parentShare');
  if(sh)sh.onclick=async()=>{const txt=parentText();
    if(navigator.share){try{await navigator.share({title:'ملخص متابعة من منصة الأول',text:txt})}catch(e){}}
    else if(cp)cp.click()};
  checkReminder()}
function planView(){$('view').innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">
  <h2>خطة مذاكرتي</h2>
  <p class="small">خطتك تُبنى من نتائجك الفعلية: أضعف مهاراتك أولاً، ثم الاختبارات التي لم تؤدِّها، ثم إعادة أقل نتائجك. اختياراتك (الهدف والمهام والتذكير) محفوظة على هذا الجهاز لحسابك، ولا تُرسل لأحد إلا ملخصاً تشاركه بنفسك.</p>
  ${reminderBanner()}<div id="growthCards">${growthCards()}</div>${planBox()}
  <div class="row" style="margin-top:16px"><a class="btn" href="#tests">الاختبارات</a><a class="btn" href="#lessons">الشروحات</a><a class="btn" href="#live">🔴 البث المباشر</a><a class="btn" href="#record">سجلي وتحليلي</a></div>
 </div></section>`;bindPlan(planView);fillGrowthCards().then(()=>{if(location.hash.slice(1)==='plan')bindPlan(planView)})}


/* ================= المشرف والمدربون ================= */
/* دخول المشرف والمدربين. التحقق من كلمة المرور يتم في سكربت Google (google-sheet/Code.gs)، ولا تُحفظ كلمات المرور في ملفات المنصة. */

/* ================= مكتبة ملفات PDF والاشتراك =================
   التصميم جاهز للمجاني و«الأول بلس»، لكن الإلزام مقفول في فترة الانتشار:
   كل محتوى حالي مفتوح، ولا أسعار ولا قفل. رابط ملف «بلس» لا يصل إلى
   صفحة الطالب في القائمة؛ يبقى في الخادم ويُفتح برمز مؤقت عند الطلب. */
const ACCESS_FREE='مجاني',ACCESS_PLUS='الأول بلس';
const accessOf=v=>String(v||'').trim()===ACCESS_PLUS?ACCESS_PLUS:ACCESS_FREE;
const accessBadge=v=>accessOf(v)===ACCESS_PLUS
  ?'<span class="bdg plusbdg">🔒 الأول بلس</span>'
  :'<span class="bdg ok">مجاني</span>';
const accessOpenNote=v=>accessOf(v)===ACCESS_PLUS
  ?'<span class="small accessnote">مفتوح لك الآن في فترة الانتشار، دون اشتراك.</span>':'';
/* تأمين المحتوى v15: المشاهدة داخل المنصة فقط قدر الإمكان.
   العلامة المائية والمنع من النسخ/السحب/الطباعة رادع وتتبع، وليست DRM؛
   تسجيل الشاشة بكاميرا خارجية لا يمكن منعه برمجياً. */
const maskedPhone=v=>{const d=normPhone(v)||String(v||'').replace(/\D/g,'');return d.length>=7?d.slice(0,3)+'•••'+d.slice(-3):''};
const viewerIdentity=()=>{const st=staffS();if(st)return st.user.name+' · '+st.user.role;
  return DB.student.name?DB.student.name+(maskedPhone(DB.student.phone)?' · '+maskedPhone(DB.student.phone):''):'زائر منصة الأول'};
const watermarkHTML=()=>`<div class="content-watermark" aria-hidden="true">${Array.from({length:12},()=>`<span>${esc(viewerIdentity())} · ${new Date().toLocaleString('ar-SA-u-ca-gregory',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</span>`).join('')}</div>`;
let ytSeq=0;const ytPlayers={};
const ytEmbed=(id,title,auto)=>`<iframe class="yt-native" src="https://www.youtube-nocookie.com/embed/${esc(id)}?rel=0&modestbranding=1&playsinline=1${auto?'&autoplay=1':''}" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>${watermarkHTML()}`;
const ytFmt=t=>{t=Math.max(0,Math.floor(t||0));const h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;return (h?h+':':'')+m+':'+String(x).padStart(2,'0')};
function ytSync(uid){const pl=ytPlayers[uid];if(!pl||!pl.getCurrentTime)return;
 const cur=pl.getCurrentTime()||0,dur=pl.getDuration()||0;
 const tm=document.querySelector(`[data-yt-time="${uid}"]`),sk=document.querySelector(`[data-yt-seek="${uid}"]`),pb=document.querySelector(`[data-yt-play="${uid}"]`);
 if(tm)tm.textContent=ytFmt(cur)+' / '+ytFmt(dur);
 if(sk&&document.activeElement!==sk)sk.value=dur?Math.round(cur/dur*1000):0;
 if(pb)pb.textContent=pl.getPlayerState&&pl.getPlayerState()===1?'⏸':'▶';
 const poster=document.querySelector(`[data-yt-poster="${uid}"]`),state=pl.getPlayerState?pl.getPlayerState():-1;
 if(poster)poster.hidden=state===1||state===3}
function initYtPlayers(){const frames=[...document.querySelectorAll('iframe.yt-frame')].filter(f=>!ytPlayers[f.id]);
 if(!frames.length)return;
 const create=()=>frames.forEach(f=>{if(!document.getElementById(f.id)||ytPlayers[f.id])return;
   ytPlayers[f.id]=new YT.Player(f.id,{events:{onReady:e=>{ytSync(f.id);setInterval(()=>ytSync(f.id),500)},onStateChange:()=>ytSync(f.id)}})});
 if(window.YT&&YT.Player)create();
 else{window.__ytQueue=(window.__ytQueue||[]);window.__ytQueue.push(create);
  if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){
   const prev=window.onYouTubeIframeAPIReady;
   window.onYouTubeIframeAPIReady=()=>{if(prev)prev();(window.__ytQueue||[]).forEach(fn=>fn());window.__ytQueue=[]};
   const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';document.head.appendChild(sc)}}}
document.addEventListener('click',e=>{
 const tgl=e.target.closest('[data-yt-toggle]'),play=e.target.closest('[data-yt-play]'),mute=e.target.closest('[data-yt-mute]'),full=e.target.closest('[data-yt-full]'),poster=e.target.closest('[data-yt-poster]');
 const uid=(tgl&&tgl.dataset.ytToggle)||(play&&play.dataset.ytPlay)||(mute&&mute.dataset.ytMute)||(full&&full.dataset.ytFull)||(poster&&poster.dataset.ytPoster);
 if(!uid)return;const pl=ytPlayers[uid];
 if(full){const wrap=full.closest('.vid');if(wrap){if(document.fullscreenElement)document.exitFullscreen();else if(wrap.requestFullscreen)wrap.requestFullscreen()}return}
 if(!pl){const fr=document.getElementById(uid);if(fr&&fr.contentWindow){fr.contentWindow.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}),'*');if(poster)poster.hidden=true}return}
 if(mute){if(pl.isMuted()){pl.unMute();mute.textContent='🔊'}else{pl.mute();mute.textContent='🔇'}return}
 if(poster){pl.playVideo();poster.hidden=true}else if(pl.getPlayerState()===1)pl.pauseVideo();else pl.playVideo();setTimeout(()=>ytSync(uid),300)});
document.addEventListener('input',e=>{
 const sk=e.target.closest('[data-yt-seek]'),vol=e.target.closest('[data-yt-vol]');
 if(sk){const pl=ytPlayers[sk.dataset.ytSeek];if(pl&&pl.getDuration)pl.seekTo(pl.getDuration()*sk.value/1000,true)}
 if(vol){const pl=ytPlayers[vol.dataset.ytVol];if(pl){pl.setVolume(+vol.value);if(+vol.value>0)pl.unMute()}}});
document.addEventListener('change',e=>{const sp=e.target.closest('[data-yt-speed]');
 if(sp){const pl=ytPlayers[sp.dataset.ytSpeed];if(pl&&pl.setPlaybackRate)pl.setPlaybackRate(+sp.value)}});
let contentGuardOn=false;
function contentGuard(on){if(on===contentGuardOn)return;contentGuardOn=on;
  const block=e=>{if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;e.preventDefault();e.stopPropagation()};
  const keys=e=>{const k=String(e.key||'').toLowerCase();
    if(k==='f12'||k==='printscreen'||((e.ctrlKey||e.metaKey)&&['s','p','u'].includes(k))||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c','s'].includes(k))){e.preventDefault();e.stopPropagation()}};
  if(on){['contextmenu','copy','cut','selectstart','dragstart'].forEach(ev=>document.addEventListener(ev,block,true));
    document.addEventListener('keydown',keys,true);document.body.classList.add('content-protected');contentGuard._h={block,keys}}
  else if(contentGuard._h){['contextmenu','copy','cut','selectstart','dragstart'].forEach(ev=>document.removeEventListener(ev,contentGuard._h.block,true));
    document.removeEventListener('keydown',contentGuard._h.keys,true);document.body.classList.remove('content-protected');contentGuard._h=null}}

/* ================= أخبار المنصة والإعلانات =================
   بانر جذاب في الرئيسية وصفحة أخبار وشارة غير مقروء ونافذة مرة واحدة
   لكل خبر مهم. التنبيه داخل المنصة فقط، وليس Push خارجياً. */
let NEWS=null,newsAsked=false,newsPopupShown=false;
const NEWS_TYPES={'خبر':['📰','news'],'تحديث':['✨','update'],'عرض':['🎁','offer'],'بث مباشر':['🔴','live']};
const newsLocalRead=()=>load('alawal-news-read-'+((DB.student&&DB.student.username)||'guest'),{});
const newsMarkLocal=id=>{const m=newsLocalRead();m[id]=Date.now();save('alawal-news-read-'+((DB.student&&DB.student.username)||'guest'),m)};
function paintNewsBadge(){
  const b=$('newsBadge');if(!b)return;
  const n=NEWS?NEWS.filter(a=>!a.read).length:0;
  b.hidden=!n;b.textContent=n?ar(n):'';b.setAttribute('aria-label',n?ar(n)+' أخبار غير مقروءة':'');
}

/* شريط أخبار متحرك أعلى الصفحات من نفس أخبار المنصة، وترحيب ثابت عند غيابها */
const TICKER_DEFAULT=['أهلًا بكم في منصة الأول للقدرات والتحصيلي','اختبارات محاكية وتدريب بالموضوعات ودفتر أخطائي','تابعوا أخبار المنصة لآخر التحديثات ومواعيد البث المباشر'];
function paintNewsTicker(list){
  const bar=$('newsTicker');if(!bar)return;
  const items=(list&&list.length?list.slice(0,8).map(a=>a.title+(a.body?' — '+String(a.body).replace(/\s+/g,' ').slice(0,120):'')):TICKER_DEFAULT);
  const seq=items.map(x=>`<a class="ticker-item" href="#news"><span aria-hidden="true">📣</span> ${esc(x)}</a>`).join('<span class="ticker-sep" aria-hidden="true">✦</span>');
  bar.innerHTML='<span class="ticker-label">📰 أخبار المنصة</span><div class="ticker-viewport"><div class="ticker-track">'
    +'<div class="ticker-seq">'+seq+'</div><div class="ticker-seq" aria-hidden="true">'+seq+'</div></div></div>';
  const track=bar.querySelector('.ticker-track');
  if(track)track.style.animationDuration=Math.max(18,items.join(' ').length/4)+'s';
}
async function getNews(force){
  if(!force&&NEWS)return NEWS;
  try{const j=await api('announcements');NEWS=(j.announcements||[]).map(a=>({...a,read:!!a.read||!!newsLocalRead()[a.id]}))}
  catch(e){NEWS=NEWS||[]}
  paintNewsBadge();paintNewsTicker(NEWS);return NEWS;
}
async function markNewsRead(id){
  newsMarkLocal(id);if(NEWS)NEWS.forEach(a=>{if(!id||a.id===id)a.read=true});paintNewsBadge();
  if(studentOK()){try{await api('announcementRead',id?{id}:{all:true})}catch(e){}}
}
const newsDate=v=>v?dstr(new Date(v).getTime()):'';
function newsCountdown(a){
  if(a.type!=='بث مباشر'||!a.publishAt)return'';
  const ms=new Date(a.publishAt).getTime()-Date.now();
  if(ms<=0)return'<span class="newslivepulse">● مباشر الآن أو بدأ</span>';
  const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);
  return `<span class="newscount">يبدأ بعد ${h?ar(h)+' ساعة و':''}${ar(m)} دقيقة</span>`;
}
function newsCard(a,banner){
  const [icon,cls]=NEWS_TYPES[a.type]||NEWS_TYPES['خبر'];
  return `<article class="newscard ${cls} ${a.read?'read':'unread'} ${banner?'newsbanner':''}">
   ${a.image?`<img class="newsimg" src="${esc(a.image)}" alt="" loading="lazy" onerror="this.remove()">`:banner?'<img class="newsmascot" src="img/mascot.svg" alt="فطين">':''}
   <div class="newsbody">
    <div class="row newsmeta"><span class="bdg newstype">${icon} ${esc(a.type)}</span>${a.pinned?'<span class="bdg warn">📌 مثبت</span>':''}${a.read?'':'<span class="bdg bad">جديد</span>'}<span class="small">${newsDate(a.publishAt||a.createdAt)}</span>${newsCountdown(a)}</div>
    <h3>${esc(a.title)}</h3><p>${esc(a.body).replace(/\n/g,'<br>')}</p>
    <div class="row">${a.link?`<a class="btn gold" href="${esc(a.link)}" ${a.link.startsWith('http')?'target="_blank" rel="noopener"':''} data-news-open="${esc(a.id)}">${esc(a.cta||'اعرف التفاصيل')}</a>`:''}
    ${banner?'<a class="btn" href="#news">كل أخبار المنصة</a>':''}
    ${a.read?'':`<button type="button" data-news-read="${esc(a.id)}">تمت القراءة</button>`}</div>
   </div></article>`;
}
function bindNewsCards(scope,rerender){
  (scope||document).querySelectorAll('[data-news-read]').forEach(b=>b.onclick=async()=>{await markNewsRead(b.dataset.newsRead);if(rerender)rerender();else fillNewsBanner()});
  (scope||document).querySelectorAll('[data-news-open]').forEach(a=>a.onclick=()=>markNewsRead(a.dataset.newsOpen));
}
async function fillNewsBanner(){
  const box=$('newsBanner');if(!box)return;
  const list=await getNews();
  if(!$('newsBanner'))return;
  const top=list[0];
  box.innerHTML=top?newsCard(top,true):'';
  bindNewsCards(box);
  maybeNewsPopup(list);
}
function maybeNewsPopup(list){
  if(newsPopupShown||!studentOK()||staffS()||location.hash==='#exam'||$('modal').innerHTML)return;
  const a=(list||[]).find(x=>!x.read&&(x.pinned||x.priority>=7||x.type==='بث مباشر'));
  if(!a)return;
  const seen=load('alawal-news-popup-'+((DB.student&&DB.student.username)||'guest'),{});
  if(seen[a.id])return;
  newsPopupShown=true;seen[a.id]=Date.now();save('alawal-news-popup-'+((DB.student&&DB.student.username)||'guest'),seen);
  const [icon]=NEWS_TYPES[a.type]||NEWS_TYPES['خبر'];
  modal(`<div class="newspopup">${a.image?`<img src="${esc(a.image)}" alt="" onerror="this.remove()">`:'<img class="newsmascot" src="img/mascot.svg" alt="فطين">'}
   <span class="bdg newstype">${icon} ${esc(a.type)} · جديد في منصة الأول</span>
   <h3>${esc(a.title)}</h3><p>${esc(a.body).replace(/\n/g,'<br>')}</p>${newsCountdown(a)}</div>`,
   [['لاحقاً'],['قرأته','',()=>markNewsRead(a.id)],...(a.link?[[a.cta||'اعرف التفاصيل','pri',()=>{markNewsRead(a.id);if(a.link.startsWith('#'))go(a.link.slice(1));else open(a.link,'_blank','noopener')}]]:[['كل الأخبار','pri',()=>{markNewsRead(a.id);go('news')}]])]);
}
const newsCreateButton=()=>isAdmin()?'<button type="button" class="gold" id="newsCreate">➕ إنشاء / نشر خبر جديد</button>':'';
function bindNewsCreateButton(){
  const b=$('newsCreate');if(!b)return;
  b.onclick=()=>{SF.tab='news';SF.newsEdit=null;go('staff')};
}
async function newsView(){
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['أخبار المنصة'])}
   <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>📰 أخبار منصة الأول</h2>
   <p>آخر التحديثات والاختبارات والشروحات والعروض ومواعيد البث المباشر، في مكان واحد.</p>
   <span class="small">التنبيهات تظهر داخل المنصة عند دخولك، وليست إشعارات Push خارجية.</span></div>
   ${newsCreateButton()}</div>
   <p class="loading">جارٍ تحميل الأخبار...</p></div></section>`;
  bindNewsCreateButton();
  const list=await getNews(true);
  if(location.hash.slice(1)!=='news')return;
  const paint=()=>{
    const unread=NEWS.filter(a=>!a.read).length;
    V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['أخبار المنصة'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>📰 أخبار منصة الأول</h2>
     <p>آخر التحديثات والاختبارات والشروحات والعروض ومواعيد البث المباشر، في مكان واحد.</p>
     <span class="small">${unread?ar(unread)+' خبر غير مقروء':'أنت مطّلع على كل الأخبار'} · التنبيه داخل المنصة فقط</span></div>
     <div class="row">${newsCreateButton()}${unread?'<button class="gold" id="newsReadAll">تعليم الكل كمقروء</button>':''}</div></div>
     ${NEWS.length?`<div class="newsgrid">${NEWS.map(a=>newsCard(a,false)).join('')}</div>`:'<div class="card"><h3>لا أخبار منشورة بعد</h3><p>أول ما ينشر المشرف خبراً أو تحديثاً أو موعد بث هيظهر هنا وفي بانر الرئيسية.</p></div>'}
    </div></section>`;
    bindNewsCreateButton();
    bindNewsCards(V,paint);
    const all=$('newsReadAll');if(all)all.onclick=async()=>{await markNewsRead(null);paint()};
  };
  paint();
}
/* إدارة الأخبار للمشرف فقط */
async function newsTab(){
  const B=$('sBody');
  if(!SF.news){B.innerHTML='<p class="loading">جارٍ تحميل أخبار المنصة...</p>';
    try{SF.news=(await api('announcementListStaff')).announcements||[]}catch(e){return staffErr(e.message)}}
  const typeOpts=t=>Object.keys(NEWS_TYPES).map(x=>`<option ${x===t?'selected':''}>${x}</option>`).join('');
  const audOpts=t=>['الكل','قدرات','تحصيلي','المشتركون','المجانيون'].map(x=>`<option ${x===t?'selected':''}>${x}</option>`).join('');
  const e=SF.newsEdit||{};
  const waText=a=>`📰 ${a.type} من منصة الأول للقدرات والتحصيلي\n\n${a.title}\n${a.body}\n\n${a.link&&a.link.startsWith('http')?a.link:'https://loveislove1973-art.github.io/Alawal.qudrat/#news'}`;
  B.innerHTML=`<div class="card newsadmin">
   <h3>${e.id?'تعديل خبر':'نشر خبر جديد'}</h3>
   <p class="small">الخبر يظهر في بانر الرئيسية وصفحة «أخبار المنصة» مع شارة غير مقروء. الخبر المثبت أو أولويته ٧ فأكثر أو البث المباشر يظهر نافذة مرة واحدة لكل طالب. التنبيه داخل المنصة فقط وليس Push خارجياً، وتقدر تنسخ نص واتساب جاهز من كل خبر.</p>
   <div class="sfilter">
    <label>العنوان<input id="anTitle" value="${esc(e.title||'')}" placeholder="مثال: اختبارات لفظي جديدة وصلت"></label>
    <label>النوع<select id="anType">${typeOpts(e.type||'خبر')}</select></label>
    <label>الجمهور<select id="anAud">${audOpts(e.audience||'الكل')}</select></label>
    <label>الأولوية ٠–١٠<input id="anPri" type="number" min="0" max="10" value="${e.priority??5}"></label>
   </div>
   <label>نص الخبر<textarea id="anBody" rows="4" placeholder="اكتب الخبر بوضوح وباختصار">${esc(e.body||'')}</textarea></label>
   <div class="sfilter">
    <label>رابط صورة https (اختياري)<input id="anImage" dir="ltr" value="${esc(e.image||'')}" placeholder="https://..."></label>
    <label>رابط الزر: #live أو https<input id="anLink" dir="ltr" value="${esc(e.link||'')}" placeholder="#tests"></label>
    <label>نص الزر<input id="anCta" value="${esc(e.cta||'')}" placeholder="ابدأ الآن"></label>
   </div>
   <div class="sfilter">
    <label>موعد النشر<input id="anPub" type="datetime-local" value="${esc(e.publishAt||'')}"></label>
    <label>موعد الانتهاء (اختياري)<input id="anExp" type="datetime-local" value="${esc(e.expiresAt||'')}"></label>
    <label class="checkline"><input id="anPin" type="checkbox" ${e.pinned?'checked':''}> مثبت أعلى الأخبار</label>
    <label class="checkline"><input id="anActive" type="checkbox" ${e.active===false?'':'checked'}> نشط</label>
   </div>
   <p class="small err" id="anErr"></p>
   <div class="row"><button class="pri" id="anSave">${e.id?'حفظ التعديل':'نشر الخبر'}</button>
   ${e.id?'<button id="anCancel">إلغاء التعديل</button>':''}</div></div>
   <h3>الأخبار المنشورة والمجدولة (${ar(SF.news.length)})</h3>
   ${SF.news.length?SF.news.map(a=>`<div class="card newsadminrow">${newsCard(a,false)}
     <p class="small">الجمهور: ${esc(a.audience)} · الأولوية ${ar(a.priority)} · ${a.active?'نشط':'موقوف'} · قرأه ${ar(a.readCount||0)} طالب · النشر ${esc(a.publishAt||'الآن')}${a.expiresAt?' · ينتهي '+esc(a.expiresAt):''}</p>
     <div class="row"><button data-an-edit="${esc(a.id)}">تعديل</button>
     <button data-an-copy="${esc(a.id)}">نسخ نص واتساب</button>
     <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(waText(a))}">مشاركة واتساب</a>
     <button data-an-del="${esc(a.id)}">حذف</button></div></div>`).join(''):'<p>لا أخبار بعد. انشر أول خبر من النموذج بالأعلى.</p>'}`;
  $('anSave').onclick=async()=>{
    const announcement={id:e.id||'',title:$('anTitle').value.trim(),body:$('anBody').value.trim(),
      type:$('anType').value,audience:$('anAud').value,priority:+$('anPri').value||0,
      image:$('anImage').value.trim(),link:$('anLink').value.trim(),cta:$('anCta').value.trim(),
      publishAt:$('anPub').value,expiresAt:$('anExp').value,pinned:$('anPin').checked,active:$('anActive').checked};
    try{await api('announcementSave',{announcement});SF.news=null;SF.newsEdit=null;NEWS=null;getNews(true);await newsTab()}
    catch(x){$('anErr').textContent=x.message}};
  const cancel=$('anCancel');if(cancel)cancel.onclick=()=>{SF.newsEdit=null;newsTab()};
  B.querySelectorAll('[data-an-edit]').forEach(b=>b.onclick=()=>{SF.newsEdit=SF.news.find(a=>a.id===b.dataset.anEdit);newsTab();scrollTo(0,0)});
  B.querySelectorAll('[data-an-del]').forEach(b=>b.onclick=async()=>{if(!confirm('حذف هذا الخبر نهائياً؟'))return;
    try{await api('announcementDelete',{id:b.dataset.anDel});SF.news=null;NEWS=null;getNews(true);await newsTab()}catch(x){alert(x.message)}});
  B.querySelectorAll('[data-an-copy]').forEach(b=>b.onclick=async()=>{
    const a=SF.news.find(x=>x.id===b.dataset.anCopy);
    try{await navigator.clipboard.writeText(waText(a));b.textContent='اتنسخ ✓'}catch(x){prompt('انسخ نص واتساب:',waText(a))}});
}


/* ================= دفتر أخطائي الذكي وتحدي الأسبوع =================
   الأخطاء والنقاط محفوظة في الخادم مرتبطة بحساب الطالب، فتظهر على أي جهاز.
   نص السؤال الجاهز وصورته يُقرآن من ملف بيانات الاختبار كما هما، وسؤال البنك
   يأتي من الخادم بلا إجابة ولا شرح. التصحيح عند إعادة المحاولة في الخادم،
   ولا يظهر الشرح إلا بعد أن يجيب الطالب. المراجعة بعد يوم ثم ٣ ثم ٧ أيام. */
const MISTAKE_REASONS={concept:'ما فهمت الفكرة',calculation:'غلطة حساب',time:'ضغط الوقت',careless:'تسرّع وقلة تركيز',reading:'ما قرأت السؤال كويس'};
const STAGE_LABEL=['مراجعة أولى','مراجعة ثانية','مراجعة أخيرة','متقن'];
let GROWTH=null; // ملخص الدفتر والتحدي للشارة وبطاقات الرئيسية وخطتي
const growthKey=()=>'alawal-growth-'+((DB.student&&DB.student.username)||'guest');
function paintMistakeBadge(){
  const b=$('mistakeBadge');if(!b)return;
  const n=GROWTH&&GROWTH.summary?GROWTH.summary.due:0;
  b.hidden=!n;b.textContent=n?ar(n):'';
  b.setAttribute('aria-label',n?ar(n)+' أخطاء مستحقة للمراجعة اليوم':'');
}
async function getGrowth(force){
  if(!studentOK()){GROWTH=null;paintMistakeBadge();return null}
  if(!force&&GROWTH&&Date.now()-GROWTH.t<5*60000)return GROWTH;
  try{
    const [m,c]=await Promise.all([api('mistakesSummary'),api('challenge')]);
    GROWTH={t:Date.now(),summary:m.summary,challenge:c.me,week:c.week};
    save(growthKey(),GROWTH);
  }catch(e){GROWTH=GROWTH||load(growthKey(),null)}
  paintMistakeBadge();return GROWTH;
}
const subjLabel=code=>TRK[code]?TRK[code].short:(code||'');
const dueLabel=m=>m.mastered?'متقن ✓':m.dueNow?'مستحق اليوم':('يستحق '+dstr(new Date(m.due+'T12:00:00').getTime()));
function growthCards(){
  const s=GROWTH&&GROWTH.summary,c=GROWTH&&GROWTH.challenge;
  return `<div class="growthgrid">
   <a class="growthcard mistakes" href="#mistakes">
     <span class="growthic">📓</span>
     <span class="growthbody"><b>دفتر أخطائي الذكي</b>
     <small>${s?(s.due?ar(s.due)+' سؤال مستحق للمراجعة اليوم':s.active?ar(s.active)+' خطأ في الدفتر، ولا شيء مستحق اليوم':'دفترك فاضي، أحسنت'):'أخطاؤك ترجع لك بمراجعة متباعدة حتى تتقنها'}</small></span>
     ${s&&s.due?`<span class="growthnum">${ar(s.due)}</span>`:''}
   </a>
   <a class="growthcard challenge" href="#challenge">
     <span class="growthic">🏆</span>
     <span class="growthbody"><b>تحدي الأسبوع</b>
     <small>${c?ar(c.points)+' نقطة'+(c.rank?' · ترتيبك '+ar(c.rank)+' من '+ar(c.participants):' · ابدأ أول اختبار وادخل الترتيب'):'نقاط على التحسن والاستمرارية وإعادة أخطائك'}</small></span>
     ${c&&c.points?`<span class="growthnum">${ar(c.points)}</span>`:''}
   </a>
  </div>`;
}
async function fillGrowthCards(){
  const box=$('growthCards');if(!box)return;
  await getGrowth();
  if($('growthCards'))$('growthCards').innerHTML=growthCards();
}

/* ---- صفحة دفتر الأخطاء ---- */
let MKF={subject:'',sel:{},res:{},busy:{}};
async function mistakesView(){
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['دفتر أخطائي'])}
   <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>📓 دفتر أخطائي الذكي</h2>
   <p>كل سؤال أخطأت فيه يرجع لك هنا بمراجعة متباعدة: بعد يوم، ثم ٣ أيام، ثم ٧ أيام، حتى تتقنه. صنّف سبب خطئك لتفهم نمطك.</p></div></div>
   <p class="loading">جارٍ تحميل دفتر أخطائك...</p></div></section>`;
  let j;
  try{j=await api('mistakes')}
  catch(e){
    if(location.hash.slice(1)!=='mistakes')return;
    V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['دفتر أخطائي'])}
     <div class="card"><h2>📓 دفتر أخطائي الذكي</h2><p class="err">${esc(e.message)}</p>
     <p>لو ظهرت لك رسالة عن نسخة السكربت، فالدفتر يحتاج نشر إصدار الخادم الجديد من المشرف، وبعدها يشتغل على طول وأخطاؤك من يومها تتسجل تلقائياً.</p>
     <div class="row"><button class="pri" id="mkRe">إعادة المحاولة</button><a class="btn" href="#tests">الاختبارات</a><a class="btn" href="#plan">خطتي</a></div></div></div></section>`;
    $('mkRe').onclick=mistakesView;return;
  }
  if(location.hash.slice(1)!=='mistakes')return;
  GROWTH=Object.assign(GROWTH||{},{t:Date.now(),summary:j.summary});save(growthKey(),GROWTH);paintMistakeBadge();
  // تحميل ملفات الاختبارات الجاهزة التي فيها أخطاء، لعرض نص السؤال وصورته كما هما
  const tids=[...new Set(j.mistakes.filter(m=>m.testId).map(m=>m.testId))];
  await Promise.all(tids.map(async id=>{const t=TESTS.find(x=>x.id===id);if(t){try{await loadTest(t)}catch(e){}}}));
  const qbids=[...new Set(j.mistakes.filter(m=>m.quantBankId).map(m=>m.quantBankId))];
  await Promise.all(qbids.map(async id=>{try{await loadQuantBank(id)}catch(e){}}));
  const vbids=[...new Set(j.mistakes.filter(m=>m.verbalBankId).map(m=>m.verbalBankId))];
  await Promise.all(vbids.map(async id=>{try{await loadVerbalBank(id)}catch(e){}}));
  const bbids=[...new Set(j.mistakes.filter(m=>m.bioBankId).map(m=>m.bioBankId))];
  await Promise.all(bbids.map(async id=>{try{await loadBioBank(id)}catch(e){}}));
  const mbids=[...new Set(j.mistakes.filter(m=>m.mathBankId).map(m=>m.mathBankId))];
  await Promise.all(mbids.map(async id=>{try{await loadMathBank(id)}catch(e){}}));
  if(location.hash.slice(1)!=='mistakes')return;
  paintMistakes(j);
}
function mistakeQuestion(m){
  if(m.quantBankId&&window.QBANKS&&window.QBANKS[m.quantBankId]){
    const q=window.QBANKS[m.quantBankId].questions[m.quantIndex];
    if(q)return quantQ(q,m.quantBankId);
  }
  if(m.verbalBankId&&window.VBANKS&&window.VBANKS[m.verbalBankId]){
    const q=window.VBANKS[m.verbalBankId].questions[m.verbalIndex];
    if(q)return verbalQ(q,m.verbalBankId);
  }
  if(m.bioBankId&&window.BBANKS&&window.BBANKS[m.bioBankId]){
    const q=window.BBANKS[m.bioBankId].questions[m.bioIndex];
    if(q)return bioQ(q,m.bioBankId);
  }
  if(m.mathBankId&&window.MBANKS&&window.MBANKS[m.mathBankId]){
    const q=window.MBANKS[m.mathBankId].questions[m.mathIndex];
    if(q)return mathQ(q,m.mathBankId);
  }
  if(m.question)return Object.assign(bankQ(m.question),{skill:m.skill});
  if(m.testId){
    const t=TESTS.find(x=>x.id===m.testId);
    if(t&&t.questions&&t.questions[m.questionIndex])return t.questions[m.questionIndex];
  }
  return null;
}
function reasonChips(m){
  return `<div class="reasonrow"><span class="small">سبب الخطأ:</span>
   ${Object.entries(MISTAKE_REASONS).map(([k,label])=>`<button type="button" class="reasonchip ${m.reason===k?'on':''}" data-mk-reason="${esc(m.id)}" data-reason="${k}">${label}</button>`).join('')}
   <span class="small" data-mk-reason-msg="${esc(m.id)}"></span></div>`;
}
function mistakeCard(m){
  const q=mistakeQuestion(m),res=MKF.res[m.id],sel=MKF.sel[m.id];
  const cs=q?choicesOf(q):[];
  return `<article class="card mistakecard ${m.mastered?'mastered':m.dueNow?'due':''}" data-mk-card="${esc(m.id)}">
   <div class="row mistakemeta">
     <span class="bdg ${m.mastered?'ok':m.dueNow?'bad':'warn'}">${dueLabel(m)}</span>
     <span class="bdg">${esc(subjLabel(m.subject))}</span>
     ${m.skill?`<span class="bdg">${esc(m.skill)}</span>`:''}
     <span class="small">${esc(m.testTitle||'')}${m.testId?' · السؤال '+ar(m.questionIndex+1):''} · ${STAGE_LABEL[Math.min(m.stage,3)]}</span>
     <span class="small">أخطأت فيه ${ar(m.wrongCount)} ${m.wrongCount===1?'مرة':'مرات'}${m.rightCount?' · أصبت '+ar(m.rightCount):''}</span>
   </div>
   ${q?qText(q):'<p class="err">نص هذا السؤال غير متاح حالياً. لو استمرت المشكلة تواصل مع مدرب المادة.</p>'}
   ${q&&m.dueNow&&!res?`<div class="prch">${cs.map((c,i)=>`<button type="button" data-mk-choice="${esc(m.id)}" data-choice="${i}" class="${sel===i?'on':''}" ${MKF.busy[m.id]?'disabled':''}><span class="l">${LET[i]}</span><span>${md(c)}</span></button>`).join('')}</div>
   <div class="row" style="margin-top:12px"><button type="button" class="pri" data-mk-retry="${esc(m.id)}" ${sel==null||MKF.busy[m.id]?'disabled':''}>${MKF.busy[m.id]?'جارٍ التصحيح...':'تأكيد الإجابة'}</button>
   <span class="small">${sel==null?'اختر إجابتك أولاً، والشرح يظهر بعد التأكيد.':''}</span></div>`:''}
   ${q&&!m.dueNow&&!m.mastered?`<p class="small">إجابتك السابقة: ${m.chosen<0?'لم تُجب عنها':LET[m.chosen]}. المراجعة ${dueLabel(m)} حتى تثبت المعلومة، فلا إعادة قبل موعدها.</p>
   <div class="prch">${cs.map((c,i)=>`<button type="button" disabled><span class="l">${LET[i]}</span><span>${md(c)}</span></button>`).join('')}</div>`:''}
   ${res?`<div class="prres ${res.correct?'ok':'no'}"><b>${res.correct?(res.mastered?'إجابة صحيحة، وأتقنت هذا السؤال خلاص 🎉':'إجابة صحيحة، أحسنت'):'إجابة خاطئة، والصحيحة '+LET[res.answer]}</b>
     ${res.explain?`<p>${md(res.explain)}</p>`:''}
     <p class="small">${res.mastered?'خرج من قائمة المراجعة إلى المتقن.':res.correct?'المراجعة القادمة '+dstr(new Date(res.nextDue+'T12:00:00').getTime())+'.':'يرجع لك بكرة من جديد حتى يثبت.'}${res.pointsAwarded?' · +'+ar(res.pointsAwarded)+' نقطة في تحدي الأسبوع':''}</p></div>`:''}
   ${m.subject==='qudrat'&&qTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#qtrain-${qTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${qLessonHref(qTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.subject==='qverbal'&&vTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#vtrain-${vTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${vLessonHref(vTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.subject==='tahsili'&&bTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#btrain-${bTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${bLessonHref(bTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.subject==='tchem'&&cTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#ctrain-${cTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${cLessonHref(cTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.subject==='tphys'&&pTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#ptrain-${pTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${pLessonHref(pTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.subject==='tmath'&&mTopicByName(m.skill)?`<div class="row" style="margin-top:14px"><a class="btn pri" href="#mtrain-${mTopicByName(m.skill).code}">أسئلة مشابهة من ${esc(m.skill)}</a><a class="btn" href="${mLessonHref(mTopicByName(m.skill))}">درس الموضوع PDF</a></div>`:''}
   ${m.mastered?'':reasonChips(m)}
  </article>`;
}
function paintMistakes(j){
  const V=$('view'),s=j.summary;
  const subjects=[...new Set(j.mistakes.map(m=>m.subject).filter(Boolean))];
  const list=MKF.subject?j.mistakes.filter(m=>m.subject===MKF.subject):j.mistakes;
  const due=list.filter(m=>m.dueNow),upcoming=list.filter(m=>!m.dueNow&&!m.mastered),mastered=list.filter(m=>m.mastered);
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['دفتر أخطائي'])}
   <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>📓 دفتر أخطائي الذكي</h2>
   <p>كل سؤال أخطأت فيه يرجع لك بمراجعة متباعدة: بعد يوم، ثم ٣ أيام، ثم ٧ أيام، حتى تتقنه. صنّف سبب خطئك لتفهم نمطك.</p>
   <span class="small">أخطاؤك محفوظة في حسابك وتظهر على أي جهاز تسجل منه.</span></div></div>
   <div class="stats">
     <div class="stat"><b>${ar(s.due)}</b><span>مستحق للمراجعة اليوم</span></div>
     <div class="stat"><b>${ar(s.active)}</b><span>خطأ نشط في الدفتر</span></div>
     <div class="stat"><b>${ar(s.mastered)}</b><span>سؤال أتقنته</span></div>
     <div class="stat"><b>${ar(s.unclassified)}</b><span>بلا تصنيف سبب بعد</span></div>
   </div>
   ${j.bySkill.length?`<div class="card" style="margin-bottom:16px"><h3>أخطاؤك حسب المهارة</h3>
     <div class="bars">${j.bySkill.slice(0,8).map(x=>bar(esc(x.skill)+' · '+esc(subjLabel(x.subject)),x.mastered,x.total)).join('')}</div>
     <p class="small">الشريط يوضح ما أتقنته من كل مهارة. ${j.byReason.length?'أكثر أسباب خطئك: '+j.byReason.map(r=>esc(r.label)+' ('+ar(r.count)+')').join('، ')+'.':''}</p></div>`:''}
   ${subjects.length>1?`<div class="tabs"><button data-mk-sub="" class="${MKF.subject?'':'on'}">كل المواد</button>${subjects.map(code=>`<button data-mk-sub="${esc(code)}" class="${MKF.subject===code?'on':''}">${esc(subjLabel(code))}</button>`).join('')}</div>`:''}
   ${!j.mistakes.length?`<div class="card" style="text-align:center"><img src="img/mascot.svg" alt="فطين" width="90" height="90">
     <h3>دفترك فاضي، ودي بداية ممتازة</h3>
     <p>أول ما تخطئ في سؤال في اختبار جاهز أو مولد أو تدريب بنك الأسئلة، هيدخل هنا تلقائياً ويرجع لك بكرة للمراجعة، وبعدها بـ٣ أيام ثم ٧ حتى تتقنه.</p>
     <div class="row" style="justify-content:center"><a class="btn pri" href="#tests">ابدأ اختباراً</a><a class="btn" href="#plan">خطتي</a><a class="btn gold" href="#challenge">تحدي الأسبوع</a></div></div>`:''}
   ${due.length?`<h3 class="mkhead">⏰ مستحق اليوم (${ar(due.length)})</h3><div class="mistakelist">${due.map(mistakeCard).join('')}</div>`:''}
   ${j.mistakes.length&&!due.length?`<div class="card" style="margin-bottom:16px"><h3>لا شيء مستحق اليوم، أحسنت 🎉</h3><p>أخطاؤك القادمة تحت بمواعيدها. المراجعة المتباعدة تشتغل أحسن لما ترجع للسؤال في موعده، فارجع بكرة أو كمّل اختباراً جديداً من خطتك.</p><div class="row"><a class="btn pri" href="#plan">خطتي</a><a class="btn gold" href="#challenge">تحدي الأسبوع</a></div></div>`:''}
   ${upcoming.length?`<h3 class="mkhead">📅 قادم في الدفتر (${ar(upcoming.length)})</h3><div class="mistakelist">${upcoming.map(mistakeCard).join('')}</div>`:''}
   ${mastered.length?`<h3 class="mkhead">✅ أتقنته (${ar(mastered.length)})</h3><div class="mistakelist">${mastered.map(mistakeCard).join('')}</div>`:''}
  </div></section>`;
  V.querySelectorAll('[data-mk-sub]').forEach(b=>b.onclick=()=>{MKF.subject=b.dataset.mkSub;paintMistakes(j)});
  V.querySelectorAll('[data-mk-choice]').forEach(b=>b.onclick=()=>{MKF.sel[b.dataset.mkChoice]=+b.dataset.choice;paintMistakes(j)});
  V.querySelectorAll('[data-mk-retry]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.mkRetry;if(MKF.busy[id])return;MKF.busy[id]=true;paintMistakes(j);
    try{
      const r=await api('mistakeRetry',{id,choice:MKF.sel[id]});
      MKF.res[id]=r;
      const m=j.mistakes.find(x=>x.id===id);
      if(m){m.dueNow=false;m.mastered=r.mastered;m.stage=r.stage;m.due=r.nextDue||m.due;
        if(r.correct)m.rightCount++;else{m.wrongCount++;m.reason='';m.chosen=MKF.sel[id]}}
      if(r.summary){j.summary=r.summary;GROWTH=Object.assign(GROWTH||{},{t:Date.now(),summary:r.summary});save(growthKey(),GROWTH);paintMistakeBadge()}
      getGrowth(true);
    }catch(e){modal('<h3>تعذّرت المراجعة</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']])}
    MKF.busy[id]=false;paintMistakes(j);
    const card=V.querySelector(`[data-mk-card="${CSS.escape(id)}"]`);if(card)card.scrollIntoView({block:'center'});
  });
  V.querySelectorAll('[data-mk-reason]').forEach(b=>b.onclick=async()=>{
    const id=b.dataset.mkReason,reason=b.dataset.reason;
    try{
      const r=await api('mistakeReason',{id,reason});
      const m=j.mistakes.find(x=>x.id===id);if(m)m.reason=reason;
      paintMistakes(j);
      const msg=V.querySelector(`[data-mk-reason-msg="${CSS.escape(id)}"]`);
      if(msg)msg.textContent='اتحفظ ✓'+(r.pointsAwarded?' +'+ar(r.pointsAwarded)+' نقطة':'');
    }catch(e){modal('<h3>تعذّر حفظ السبب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']])}
  });
  bindZoom();
}

/* ---- صفحة تحدي الأسبوع ---- */
let CH=null;
const challengeShareText=()=>CH?`🏆 تحدي الأسبوع في منصة الأول للقدرات والتحصيلي\nأنا ${CH.me.displayName} وجمعت ${ar(CH.me.points)} نقطة هذا الأسبوع${CH.me.rank?' وترتيبي '+ar(CH.me.rank)+' من '+ar(CH.me.participants):''}.\nالنقاط على التحسن والاستمرارية وإعادة أخطائك، مو بس أعلى درجة. ادخل التحدي:\nhttps://loveislove1973-art.github.io/Alawal.qudrat/#challenge`:'';
function drawShareCard(){
  const cv=$('shareCanvas');if(!cv||!CH)return;
  const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#16285f');g.addColorStop(1,'#1f3b8f');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(242,183,5,.16)';
  for(let i=0;i<26;i++){ctx.beginPath();ctx.arc((i*173)%W,(i*211)%H,10+(i%4)*9,0,7);ctx.fill()}
  ctx.strokeStyle='#f2b705';ctx.lineWidth=10;ctx.strokeRect(24,24,W-48,H-48);
  ctx.direction='rtl';ctx.textAlign='center';ctx.fillStyle='#fff';
  ctx.font='700 44px Tahoma, Arial';ctx.fillText('🏆 تحدي الأسبوع',W/2,130);
  ctx.font='400 30px Tahoma, Arial';ctx.fillStyle='#ffe08a';
  ctx.fillText('منصة الأول للقدرات والتحصيلي',W/2,185);
  ctx.fillStyle='#fff';ctx.font='700 58px Tahoma, Arial';
  ctx.fillText(CH.me.displayName,W/2,300);
  ctx.fillStyle='#f2b705';ctx.font='700 120px Tahoma, Arial';
  ctx.fillText(ar(CH.me.points),W/2,450);
  ctx.fillStyle='#fff';ctx.font='400 34px Tahoma, Arial';
  ctx.fillText('نقطة هذا الأسبوع'+(CH.me.rank?' · الترتيب '+ar(CH.me.rank)+' من '+ar(CH.me.participants):''),W/2,520);
  ctx.font='400 27px Tahoma, Arial';ctx.fillStyle='#c8d5f5';
  ctx.fillText('النقاط على التحسن والاستمرارية وإعادة أخطائك',W/2,585);
  ctx.fillText('أسبوع '+dstr(new Date(CH.week.start+'T12:00:00').getTime())+' إلى '+dstr(new Date(CH.week.end+'T12:00:00').getTime()),W/2,635);
}
async function challengeView(){
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['تحدي الأسبوع'])}
   <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🏆 تحدي الأسبوع</h2>
   <p>نقاط على التحسن والاستمرارية وإعادة أخطائك وإكمال اختباراتك، مو بس أعلى درجة. الأسبوع من الأحد إلى السبت ويتجدد وحده.</p></div></div>
   <p class="loading">جارٍ تحميل تحدي الأسبوع...</p></div></section>`;
  let j;
  try{j=await api('challenge')}
  catch(e){
    if(location.hash.slice(1)!=='challenge')return;
    V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['تحدي الأسبوع'])}
     <div class="card"><h2>🏆 تحدي الأسبوع</h2><p class="err">${esc(e.message)}</p>
     <p>لو ظهرت لك رسالة عن نسخة السكربت، فالتحدي يحتاج نشر إصدار الخادم الجديد من المشرف، وبعدها نقاطك تتجمع تلقائياً من اختباراتك ومراجعاتك.</p>
     <div class="row"><button class="pri" id="chRe">إعادة المحاولة</button><a class="btn" href="#tests">الاختبارات</a><a class="btn" href="#mistakes">دفتر أخطائي</a></div></div></div></section>`;
    $('chRe').onclick=challengeView;return;
  }
  if(location.hash.slice(1)!=='challenge')return;
  CH=j;GROWTH=Object.assign(GROWTH||{},{t:Date.now(),challenge:j.me,week:j.week});save(growthKey(),GROWTH);
  const me=j.me;
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1000px">${crumbs(['تحدي الأسبوع'])}
   <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🏆 تحدي الأسبوع</h2>
   <p>نقاط على التحسن والاستمرارية وإعادة أخطائك وإكمال اختباراتك، مو بس أعلى درجة.</p>
   <span class="small">أسبوع ${dstr(new Date(j.week.start+'T12:00:00').getTime())} إلى ${dstr(new Date(j.week.end+'T12:00:00').getTime())} · يتجدد الأحد القادم · ${esc(j.privacy)}</span></div></div>
   <div class="stats">
     <div class="stat"><b>${ar(me.points)}</b><span>نقاطك هذا الأسبوع من ${ar(j.weekCap)}</span></div>
     <div class="stat"><b>${me.rank?ar(me.rank):'—'}</b><span>ترتيبك من ${ar(me.participants)} طالب</span></div>
     <div class="stat"><b>${ar(me.activeDays)}</b><span>أيام نشاط هذا الأسبوع</span></div>
     <div class="stat"><b style="font-size:20px">${esc(me.displayName)}</b><span>اسمك الظاهر في اللوحة</span></div>
   </div>
   <div class="split">
     <div class="card"><h3>نقاطك من وين جت؟</h3>
       <div class="bars">${me.breakdown.map(b=>bar(esc(b.label),b.points,b.cap)).join('')}</div>
       <p class="small">كل نوع له حد أسبوعي، وتكرار الاختبار نفسه نقاطه تتناقص، فالأسرع للصدارة هو التحسن والاستمرارية ومراجعة أخطائك.</p>
       <div class="row"><a class="btn pri" href="#mistakes">راجع أخطاءك</a><a class="btn" href="#plan">خطتي</a><a class="btn" href="#tests">اختبار جديد</a></div>
     </div>
     <div class="card"><h3>كيف تكسب النقاط؟</h3>
       <ul class="chrules">${j.rules.map(r=>`<li><b>${esc(r.label)}</b><small>${esc(r.detail)} · بحد أقصى ${ar(r.cap)} نقطة في الأسبوع</small></li>`).join('')}</ul>
     </div>
   </div>
   <div class="card" style="margin-top:16px"><h3>🏅 لوحة ترتيب الأسبوع</h3>
     ${j.leaderboard.length?`<div class="scroll"><table class="lbtable"><tr><th>الترتيب</th><th>الطالب</th><th>المسار</th><th>النقاط</th></tr>
       ${j.leaderboard.map(e=>`<tr class="${e.isMe?'me':''}"><td>${e.rank<=3?['🥇','🥈','🥉'][e.rank-1]+' ':''}${ar(e.rank)}</td><td>${esc(e.displayName)}${e.isMe?' <span class="bdg ok">أنت</span>':''}</td><td>${esc(e.track)}</td><td><b>${ar(e.points)}</b></td></tr>`).join('')}</table></div>
       ${me.rank&&me.rank>20?`<p class="small">ترتيبك ${ar(me.rank)} من ${ar(me.participants)}، واللوحة تعرض أول ٢٠. كمّل مراجعة أخطائك واختبارات خطتك وتقرب.</p>`:''}`
     :'<p>لسه ما حد جمع نقاط هذا الأسبوع. أول اختبار تكمله أو خطأ تراجعه هيحطك في الصدارة.</p>'}
     ${j.lastWeekTop.length?`<p class="small">أبطال الأسبوع اللي فات: ${j.lastWeekTop.map(e=>esc(e.displayName)+' ('+ar(e.points)+' نقطة)').join('، ')}</p>`:''}
   </div>
   <div class="split" style="margin-top:16px">
     <div class="card"><h3>اسمك المستعار في اللوحة</h3>
       <p class="small">اختياري. لو تركته فاضي تظهر باسمك الأول وحرف من الثاني. الاسم المستعار لا يظهر معه جوال ولا اسم كامل أبداً.</p>
       <label>الاسم المستعار<input id="chNick" maxlength="20" value="${esc(me.nickname||'')}" placeholder="مثال: بطل الكمي"></label>
       <p class="small err" id="chNickErr"></p>
       <div class="row"><button class="pri" id="chNickSave">حفظ الاسم المستعار</button><span class="small" id="chNickMsg"></span></div>
     </div>
     <div class="card"><h3>شارك تقدمك</h3>
       <canvas id="shareCanvas" width="900" height="700" class="sharecanvas" aria-label="بطاقة تقدمك في تحدي الأسبوع"></canvas>
       <div class="row" style="margin-top:12px">
         <button class="pri" id="chShareImg">مشاركة البطاقة</button>
         <button id="chDownload">تنزيل البطاقة</button>
         <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(challengeShareText())}">مشاركة واتساب نصاً</a>
         <button id="chCopy">نسخ النص</button>
       </div>
       <p class="small" id="chShareMsg">البطاقة تتولد على جهازك وفيها اسمك الظاهر ونقاطك وترتيبك بس، والإرسال بيدك.</p>
     </div>
   </div>
  </div></section>`;
  drawShareCard();
  $('chNickSave').onclick=async()=>{
    const nickname=$('chNick').value.trim();
    try{const r=await api('challengeNickname',{nickname});CH.me.nickname=r.nickname;CH.me.displayName=r.displayName;
      $('chNickMsg').textContent='اتحفظ، تظهر الآن باسم «'+r.displayName+'»';$('chNickErr').textContent='';drawShareCard();getGrowth(true)}
    catch(e){$('chNickErr').textContent=e.message}
  };
  $('chDownload').onclick=()=>{
    const a=document.createElement('a');a.download='تحدي-الأسبوع-منصة-الأول.png';
    a.href=$('shareCanvas').toDataURL('image/png');a.click();
  };
  $('chShareImg').onclick=async()=>{
    const cv=$('shareCanvas');
    try{
      const blob=await new Promise(res=>cv.toBlob(res,'image/png'));
      const file=new File([blob],'تحدي-الأسبوع-منصة-الأول.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({title:'تحدي الأسبوع في منصة الأول',text:challengeShareText(),files:[file]});
      }else if(navigator.share){await navigator.share({title:'تحدي الأسبوع في منصة الأول',text:challengeShareText()})}
      else{$('chDownload').click();$('chShareMsg').textContent='نزّلت البطاقة على جهازك، شاركها من واتساب بنفسك.'}
    }catch(e){/* ألغى الطالب المشاركة بنفسه */}
  };
  $('chCopy').onclick=async()=>{
    try{await navigator.clipboard.writeText(challengeShareText());$('chShareMsg').textContent='اتنسخ النص، الصقه لمن تريد.'}
    catch(e){prompt('انسخ نص المشاركة:',challengeShareText())}
  };
}


let PDFS=load('alawal-pdfs',null),pdfFilter={subject:'',access:'',q:''};
async function getPdfs(force){
  if(!force&&PDFS&&Date.now()-PDFS.t<5*60000)return PDFS.list||[];
  try{const j=await api('pdfs');PDFS={t:Date.now(),list:j.pdfs||[],enforcement:!!j.enforcement};
    save('alawal-pdfs',PDFS);return PDFS.list}
  catch(e){if(PDFS)return PDFS.list||[];throw e}}
function pdfCard(p){
  const plus=accessOf(p.access)===ACCESS_PLUS;
  return `<article class="tcard pdfcard ${esc(p.subject||'')} ${plus?'pluscard':''}">
   <div class="pdficon" aria-hidden="true">${plus?'🔒':'📄'}</div>
   <span class="trb">${esc(TRK[p.subject]?TRK[p.subject].name:(p.track||''))}${p.unit?' · '+esc(p.unit):''}</span>
   <h3>${esc(p.title)}</h3>
   ${p.desc?`<span class="meta">${esc(p.desc)}</span>`:''}
   <div class="row accessrow">${accessBadge(p.access)}<span class="bdg">${esc(pdfSourceLabel(p))}</span>${p.pageCount?`<span class="small">${ar(p.pageCount)} صفحة</span>`:''}${p.by?`<span class="small">إعداد ${esc(p.by)}</span>`:''}</div>
   ${p.downloadable?'':'<span class="small accessnote">تصفح داخل المنصة فقط، دون تنزيل.</span>'}
   ${accessOpenNote(p.access)}
   <button class="${plus?'gold':'pri'}" data-pdf-open="${esc(p.id)}">مشاهدة داخل المنصة</button>
  </article>`}
const pdfPreviewCard=`<article class="tcard pdfcard pluscard pdfpreview" aria-label="معاينة تصميم بطاقة الأول بلس">
  <div class="pdficon" aria-hidden="true">🔒</div>
  <span class="trb">معاينة تصميم فقط</span><h3>ملخص شرح ضمن «الأول بلس»</h3>
  <span class="meta">هكذا ستظهر بطاقة الملف المدفوع لاحقاً. ليست ملفاً حقيقياً، ولا يوجد أي قفل مفعّل الآن.</span>
  <div class="row accessrow"><span class="bdg plusbdg">🔒 الأول بلس</span><span class="bdg warn">قريباً</span></div>
  <button type="button" disabled>الباقات قريباً</button></article>`;
const PDF_UPLOAD_MAX_BYTES=25*1024*1024,PDF_UPLOAD_MAX_PAGES=200,PDF_PAGE_MAX_BYTES=2*1024*1024;
const pdfSourceLabel=p=>p.sourceType==='رفع مباشر'?'رفع مباشر · تصفح داخل المنصة':'رابط Drive قديم';
async function loadPdfJs(){
  if(window.pdfjsLib)return window.pdfjsLib;
  await loadScript('js/vendor/pdf.min.js?v=3.11.174');
  window.pdfjsLib.GlobalWorkerOptions.workerSrc='js/vendor/pdf.worker.min.js?v=3.11.174';
  return window.pdfjsLib;
}
function bytesToBase64(bytes){
  let bin='';const step=0x8000;
  for(let i=0;i<bytes.length;i+=step)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+step));
  return btoa(bin);
}
async function uploadPdfChunks(id,kind,page,bytes,onChunk,isCancelled){
  const chunkBytes=270000,total=Math.max(1,Math.ceil(bytes.length/chunkBytes));
  for(let i=0;i<total;i++){
    if(isCancelled())throw new Error('أُلغي الرفع');
    const part=bytes.subarray(i*chunkBytes,(i+1)*chunkBytes);
    await api('pdfUploadChunk',{id,kind,page:page||0,chunkIndex:i,totalChunks:total,data:bytesToBase64(part)});
    onChunk();
  }
}
async function renderPdfPageJpeg(pdf,pageNo){
  const page=await pdf.getPage(pageNo);
  let scale=2.2,quality=.84;
  for(let attempt=0;attempt<5;attempt++){
    const vp=page.getViewport({scale});
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(vp.width));canvas.height=Math.max(1,Math.round(vp.height));
    const ctx=canvas.getContext('2d',{alpha:false});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    await page.render({canvasContext:ctx,viewport:vp}).promise;
    const blob=await new Promise(res=>canvas.toBlob(res,'image/jpeg',quality));
    if(!blob)throw new Error('تعذّر تحويل الصفحة '+ar(pageNo)+' إلى صورة');
    const bytes=new Uint8Array(await blob.arrayBuffer());
    if(bytes.length<=PDF_PAGE_MAX_BYTES)return bytes;
    scale*=.78;quality=Math.max(.62,quality-.07);
  }
  throw new Error('صفحة '+ar(pageNo)+' كبيرة جداً بعد التحويل؛ قسّم الملف أو اضغطه ثم أعد الرفع');
}
async function directPdfUpload(file,pdfMeta,onProgress,isCancelled){
  if(!file)throw new Error('اختر ملف PDF من جهازك');
  if(file.type&&file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name))throw new Error('الملف المختار ليس PDF');
  if(file.size>PDF_UPLOAD_MAX_BYTES)throw new Error('حجم ملف PDF أكبر من 25 ميجابايت؛ قسّمه أو اضغطه أولاً');
  onProgress(2,'جارٍ قراءة ملف PDF وتجهيز صفحاته...');
  const original=new Uint8Array(await file.arrayBuffer());
  if(String.fromCharCode.apply(null,original.subarray(0,4))!=='%PDF')throw new Error('الملف المختار ليس PDF صحيحاً');
  const pdfjs=await loadPdfJs();
  let pdf;
  try{pdf=await pdfjs.getDocument({data:original.slice()}).promise}
  catch(e){throw new Error('تعذّرت قراءة ملف PDF؛ قد يكون محمياً بكلمة مرور أو تالفاً')}
  if(pdf.numPages<1||pdf.numPages>PDF_UPLOAD_MAX_PAGES)throw new Error('عدد صفحات PDF يجب أن يكون من 1 إلى '+ar(PDF_UPLOAD_MAX_PAGES)+' صفحة');
  const start=await api('pdfUploadStart',{pdf:pdfMeta,pageCount:pdf.numPages,originalSize:file.size,fileName:file.name});
  const id=start.id;
  let done=0;const totalChunks=Math.ceil(original.length/270000)+pdf.numPages;
  const tick=label=>{done++;onProgress(5+Math.round(done/Math.max(1,totalChunks)*90),label)};
  try{
    for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){
      if(isCancelled())throw new Error('أُلغي الرفع');
      onProgress(5+Math.round(done/Math.max(1,totalChunks)*90),'جارٍ تحويل ورفع الصفحة '+ar(pageNo)+' من '+ar(pdf.numPages)+'...');
      const bytes=await renderPdfPageJpeg(pdf,pageNo);
      await uploadPdfChunks(id,'page',pageNo,bytes,()=>tick('تم رفع الصفحة '+ar(pageNo)+' من '+ar(pdf.numPages)),isCancelled);
    }
    onProgress(94,'جارٍ حفظ النسخة الأصلية في مجلد المنصة الخاص...');
    await uploadPdfChunks(id,'original',0,original,()=>tick('جارٍ حفظ النسخة الأصلية في مجلد المنصة الخاص...'),isCancelled);
    onProgress(97,'جارٍ إنهاء الرفع والتحقق من الصفحات...');
    const out=await api('pdfUploadFinish',{id});
    onProgress(100,'اكتمل رفع الملف وصفحاته.');
    return out;
  }catch(e){
    try{await api('pdfUploadAbort',{id})}catch(_){}
    throw e;
  }finally{
    try{await pdf.destroy()}catch(_){}
  }
}
function openUploadedPdf(j){
  const total=Math.max(1,Math.floor(Number(j.pageCount)||1));
  let page=1,zoom=100;
  const wm=esc(j.watermark||viewerIdentity());
  const pageHTML=n=>`<figure class="pdfpagewrap" data-page="${n}">
     <div class="pdfpageph" data-ph>جارٍ تحميل الصفحة ${ar(n)} من ${ar(total)}...</div>
     <img alt="صفحة ${ar(n)} من ملف الشرح" draggable="false" hidden>
     <div class="content-watermark" aria-hidden="true">${Array.from({length:6},()=>`<span>${wm}</span>`).join('')}</div>
     <figcaption>صفحة ${ar(n)} من ${ar(total)}</figcaption>
   </figure>`;
  modal(`<h3>${esc(j.title||'ملف شرح')}</h3>
   <p class="small">تصفح متصل داخل المنصة فقط · مرّر لأسفل لقراءة الملف كله · ${wm}</p>
   <div class="pdfpagebar" dir="rtl">
    <button type="button" id="pdfPrev">السابق</button>
    <label>صفحة <input id="pdfPageNo" type="number" min="1" max="${total}" value="1" dir="ltr"> من ${ar(total)}</label>
    <button type="button" id="pdfNext">التالي</button>
    <span class="pdfzoom"><button type="button" id="pdfZoomOut" aria-label="تصغير">−</button><b id="pdfZoomVal">${ar(zoom)}٪</b><button type="button" id="pdfZoomIn" aria-label="تكبير">+</button></span>
    ${j.downloadable?'<button type="button" class="gold" id="pdfDownloadOriginal">تنزيل الملف</button>':''}
   </div>
   <div class="pdfpageviewer pdfscrollviewer" id="pdfPageViewer" tabindex="0">
     <div class="pdfpages" id="pdfPages">${Array.from({length:total},(_,i)=>pageHTML(i+1)).join('')}</div>
   </div>
   <p class="small err" id="pdfPageErr" role="alert"></p>`,[['إغلاق','pri']],true);
  const viewer=$('pdfPageViewer'),pagesEl=$('pdfPages'),err=$('pdfPageErr');
  const wraps=[...pagesEl.querySelectorAll('.pdfpagewrap')];
  ['contextmenu','copy','cut','selectstart','dragstart'].forEach(ev=>viewer.addEventListener(ev,e=>e.preventDefault(),true));
  viewer.addEventListener('keydown',e=>{const k=String(e.key||'').toLowerCase();
    if(k==='f12'||k==='printscreen'||((e.ctrlKey||e.metaKey)&&['s','p','u'].includes(k)))e.preventDefault()},true);
  const paintNav=()=>{
    const input=$('pdfPageNo');
    if(document.activeElement!==input)input.value=page;
    $('pdfPrev').disabled=page<=1;
    $('pdfNext').disabled=page>=total;
    $('pdfZoomVal').textContent=ar(zoom)+'٪';
  };
  const goPage=(next,smooth=true)=>{
    page=Math.max(1,Math.min(total,Math.floor(Number(next)||1)));
    const wrap=wraps[page-1];
    if(wrap)viewer.scrollTo({top:Math.max(0,wrap.offsetTop-10),behavior:smooth?'smooth':'auto'});
    paintNav();
  };
  let scrollTick=false;
  viewer.addEventListener('scroll',()=>{
    if(scrollTick)return;scrollTick=true;
    requestAnimationFrame(()=>{
      scrollTick=false;
      const mark=viewer.scrollTop+viewer.clientHeight*0.35;
      let cur=1;
      for(const w of wraps){if(w.offsetTop<=mark)cur=Number(w.dataset.page);else break}
      if(viewer.scrollTop+viewer.clientHeight>=viewer.scrollHeight-4)cur=total;
      if(cur!==page){page=cur;paintNav()}
    });
  },{passive:true});
  const setZoom=next=>{
    zoom=Math.max(60,Math.min(220,next));
    pagesEl.style.setProperty('--pdfzoom',zoom+'%');
    paintNav();
    requestAnimationFrame(()=>goPage(page,false));
  };
  /* تحميل الصفحات تباعاً بثلاثة طلبات متوازية كحد أقصى، دون أي ضغط من الطالب */
  const queue=wraps.map(w=>Number(w.dataset.page));
  let active=0;
  const loadOne=async n=>{
    const wrap=wraps[n-1],ph=wrap.querySelector('[data-ph]'),img=wrap.querySelector('img');
    ph.hidden=false;ph.innerHTML='جارٍ تحميل الصفحة '+ar(n)+' من '+ar(total)+'...';
    try{
      const out=await api('pdfPage',{id:j.id,page:n});
      if(!viewer.isConnected)return;
      img.src=out.imageDataUrl;img.hidden=false;ph.hidden=true;wrap.classList.add('loaded');
    }catch(e){
      if(!viewer.isConnected)return;
      ph.innerHTML='تعذّر تحميل الصفحة '+ar(n)+'. <button type="button" class="sm" data-retry="'+n+'">إعادة المحاولة</button>';
      const btn=ph.querySelector('[data-retry]');
      if(btn)btn.onclick=()=>{queue.unshift(n);pump()};
    }
  };
  const pump=()=>{
    while(active<3&&queue.length&&viewer.isConnected){
      const n=queue.shift();active++;
      loadOne(n).finally(()=>{active--;pump()});
    }
  };
  $('pdfPrev').onclick=()=>goPage(page-1);
  $('pdfNext').onclick=()=>goPage(page+1);
  $('pdfPageNo').onchange=e=>goPage(e.target.value);
  $('pdfZoomIn').onclick=()=>setZoom(zoom+20);
  $('pdfZoomOut').onclick=()=>setZoom(zoom-20);
  const dl=$('pdfDownloadOriginal');
  if(dl)dl.onclick=async()=>{
    const old=dl.textContent;dl.disabled=true;dl.textContent='جارٍ تجهيز التنزيل...';err.textContent='';
    try{
      const out=await api('pdfDownloadOriginal',{id:j.id});
      const bin=atob(out.dataBase64),bytes=new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      a.download=out.fileName||'alawal-pdf.pdf';document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    }catch(e){err.textContent=e.message}
    dl.disabled=false;dl.textContent=old;
  };
  paintNav();pump();
}
async function pdfsView(){
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['ملفات PDF'])}
   <h2>مكتبة الشروحات PDF</h2>
   <p class="small">ملخصات وملفات شرح من مدربي المنصة. كل الملفات مفتوحة الآن في فترة الانتشار، المجاني منها و«الأول بلس» على السواء، دون بطاقة دفع ودون اشتراك.</p>
   <p class="loading">جارٍ تحميل الملفات...</p></div></section>`;
  let list=[],err='';
  try{list=await getPdfs()}catch(e){err=e.message}
  if(location.hash.slice(1)!=='pdfs')return;
  list=(list||[]).filter(p=>inMyTrack(p.subject));
  const paint=()=>{
    const q=pdfFilter.q.trim();
    const rows=list.filter(p=>(!pdfFilter.subject||p.subject===pdfFilter.subject)
      &&(!pdfFilter.access||accessOf(p.access)===pdfFilter.access)
      &&(!q||(p.title+' '+(p.unit||'')+' '+(p.desc||'')).includes(q)));
    V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['ملفات PDF'])}
     <h2>مكتبة الشروحات PDF</h2>
     <p class="small">ملخصات وملفات شرح من مدربي المنصة. كل الملفات مفتوحة الآن في فترة الانتشار، المجاني منها و«الأول بلس» على السواء، دون بطاقة دفع ودون اشتراك.</p>
     ${err?`<div class="card"><p class="err">تعذّر تحميل قائمة الملفات من الخادم. ${esc(err)}</p><p class="small">إذا ظهرت هذه الرسالة بعد تحديث المنصة، فالخادم يحتاج نشر النسخة الجديدة من سكربت Google مرة واحدة.</p></div>`:''}
     <div class="sfilter pdffilters">
      <label>المادة<select id="pdfSub"><option value="">كل مواد مساري</option>${mySubjects().map(t=>`<option value="${t}" ${pdfFilter.subject===t?'selected':''}>${TRK[t].name}</option>`).join('')}</select></label>
      <label>نوع الوصول<select id="pdfAcc"><option value="">الكل</option><option ${pdfFilter.access===ACCESS_FREE?'selected':''}>${ACCESS_FREE}</option><option ${pdfFilter.access===ACCESS_PLUS?'selected':''}>${ACCESS_PLUS}</option></select></label>
      <label>بحث<input id="pdfQ" value="${esc(pdfFilter.q)}" placeholder="عنوان الملف أو الوحدة"></label>
     </div>
     <p class="small">${rows.length?ar(rows.length)+' ملفاً معتمداً في مسارك':'لا توجد ملفات PDF معتمدة في مسارك بعد. يضيفها المدربون من لوحتهم، ويعتمد المشرف ملفات «الأول بلس» قبل ظهورها.'}</p>
     <div class="grid pdfgrid">${rows.map(pdfCard).join('')}${pdfPreviewCard}</div>
     ${rightsNote}
    </div></section>`;
    $('pdfSub').onchange=e=>{pdfFilter.subject=e.target.value;paint()};
    $('pdfAcc').onchange=e=>{pdfFilter.access=e.target.value;paint()};
    $('pdfQ').oninput=e=>{pdfFilter.q=e.target.value;const v=e.target.value,pos=e.target.selectionStart;paint();const i=$('pdfQ');i.focus();i.setSelectionRange(pos,pos)};
    V.querySelectorAll('[data-pdf-open]').forEach(b=>b.onclick=async()=>{
      if(!studentOK()&&!staffS())return modal('<h3>سجّل دخولك أولاً</h3><p>ملفات الشرح تُشاهد داخل المنصة بحساب الطالب، ولا تُفتح بروابط خارجية.</p>',[['رجوع'],['تسجيل الدخول','pri',()=>go('login')]]);
      const old=b.textContent;b.disabled=true;b.textContent='جارٍ تجهيز الملف...';
      try{const j=await api('pdfOpen',{id:b.dataset.pdfOpen});
        b.disabled=false;b.textContent=old;
        if(j.sourceType==='رفع مباشر')openUploadedPdf(j);
        else{
          if(!j.url)throw new Error('لم يصل رابط الملف من الخادم');
          modal(`<h3>${esc(j.title||'ملف شرح')}</h3><p class="small">مشاهدة داخل المنصة فقط · الرابط المؤقت صالح ${ar(Math.round((j.expiresInSeconds||300)/60))} دقائق ولمرة واحدة، ومسجل باسم حسابك.</p><div class="pdfviewer"><iframe src="${esc(j.url)}" title="${esc(j.title||'PDF')}" sandbox="allow-scripts allow-same-origin"></iframe>${watermarkHTML()}</div>`,[['إغلاق','pri']],true)}}
      catch(e){b.disabled=false;b.textContent=old;
        modal(`<h3>تعذّر فتح الملف</h3><p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}})};
  paint()}

/* ملفات PDF في لوحة المشرف والمدرب: المدرب يضيف مادته، والمشرف يعتمد «بلس» */
async function pdfTab(){
  const B=$('sBody'),u=staffS().user,adm=isAdmin();
  const subs=TRL.filter(t=>adm||u.tracks.includes(TRK[t].name));
  if(!SF.pdfSubject||!subs.includes(SF.pdfSubject))SF.pdfSubject=subs[0]||'';
  if(!SF.pdfs){B.innerHTML='<p class="loading">جارٍ تحميل ملفات PDF...</p>';
    try{SF.pdfs=(await api('pdfListStaff')).pdfs||[]}catch(e){return staffErr(e.message)}}
  const L=SF.pdfs.filter(p=>p.subject===SF.pdfSubject);
  const stBadge=s=>s==='معتمد'?'<span class="bdg ok">معتمد</span>':s==='مرفوض'?'<span class="bdg bad">مرفوض</span>':'<span class="bdg warn">بانتظار الاعتماد</span>';
  B.innerHTML=`<div class="sfilter"><label>المادة<select id="pdfStaffSub">${subs.map(t=>`<option value="${t}" ${t===SF.pdfSubject?'selected':''}>${TRK[t].name}</option>`).join('')}</select></label>
    <div class="row"><button class="pri" id="pdfNew">إضافة ملف PDF</button>${adm?'<button id="contentRevoke">إلغاء كل روابط المحتوى المؤقتة</button><button id="contentAudit">سجل فتح المحتوى</button>':''}</div></div>
   <p class="small">الأفضل الآن: اختر ملف PDF من جهازك في نموذج الإضافة، وستحوّل المنصة صفحاته صوراً وتحفظها مع الأصل في مجلد خاص بحساب المنصة، ويتصفح الطالب الملف كله بتمرير متصل داخل المنصة دون ملف PDF أو رابط تنزيل. رابط Google Drive باقٍ للملفات القديمة فقط؛ شاركها مع alawalqrd2026@gmail.com بصلاحية عرض واجعل الوصول العام مقيداً (Restricted). إلزام الدفع مقفول الآن، فالمعتمد مفتوح للمسجلين في فترة الانتشار.</p>
   <div id="pdfForm"></div>
   ${L.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الترتيب</th><th>الوحدة أو الفصل</th><th>عنوان الملف</th><th>الوصول</th><th>المصدر</th><th>الاعتماد</th><th>أضافه</th><th></th></tr></thead><tbody>
    ${L.map(p=>`<tr><td>${ar(p.order||0)}</td><td>${esc(p.unit||'')}</td><td style="white-space:normal">${esc(p.title)}${p.desc?`<br><small class="small">${esc(p.desc)}</small>`:''}</td>
     <td>${accessBadge(p.access)}<br><small>${p.downloadable?'تنزيل مسموح':'تصفح فقط'}</small></td><td>${esc(pdfSourceLabel(p))}${p.pageCount?`<br><small>${ar(p.pageCount)} صفحة</small>`:''}</td><td>${stBadge(p.status)}</td><td>${esc(p.byName||p.by||'')}</td>
     <td>${adm&&p.status!=='معتمد'?`<button class="sm" data-pdf-approve="${esc(p.id)}">اعتماد</button> `:''}${adm&&p.status!=='مرفوض'?`<button class="sm" data-pdf-reject="${esc(p.id)}">رفض</button> `:''}<button class="sm" data-pdf-edit="${esc(p.id)}">تعديل</button> <button class="sm" data-pdf-del="${esc(p.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p>لا توجد ملفات PDF في هذه المادة بعد.</p>'}`;
  $('pdfStaffSub').onchange=e=>{SF.pdfSubject=e.target.value;SF.pdfEdit=null;pdfTab()};
  $('pdfNew').onclick=()=>{const last=L.length?Math.max(...L.map(p=>+p.order||0)):0;
    SF.pdfEdit={id:'',subject:SF.pdfSubject,unit:'',title:'',desc:'',url:'',access:ACCESS_FREE,status:adm?'معتمد':'بانتظار الاعتماد',order:last+1,sourceType:'رفع مباشر',pageCount:0,allowDownload:false};pdfForm()};
  const rv=$('contentRevoke');if(rv)rv.onclick=()=>modal('<h3>إلغاء روابط المحتوى</h3><p>سيُلغى كل رابط PDF مؤقت لم يُستخدم بعد، ويحتاج الطالب فتح الملف من المنصة من جديد. لا يؤثر على الحسابات أو النتائج.</p>',[['رجوع'],['إلغاء الروابط','pri',async()=>{try{await api('contentRevoke');modal('<p>تم إلغاء كل روابط المحتوى المؤقتة.</p>',[['حسناً','pri']])}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]]);
  const au=$('contentAudit');if(au)au.onclick=async()=>{au.disabled=true;try{const j=await api('contentAudit');const rows=j.rows||[];
    modal(`<h3>سجل فتح المحتوى</h3>${rows.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الوقت</th><th>الحساب</th><th>المحتوى</th><th>الجهاز</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.time)}</td><td>${esc(r.name)}<br><small>${esc(r.username)}</small></td><td style="white-space:normal">${esc(r.title)}<br><small>${esc(r.kind)} · ${esc(r.access)}</small></td><td><small>${esc(r.device)}</small></td></tr>`).join('')}</tbody></table></div>`:'<p>لا توجد عمليات فتح مسجلة بعد.</p>'}`,[['إغلاق','pri']],true)}
    catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}au.disabled=false};
  B.querySelectorAll('[data-pdf-edit]').forEach(b=>b.onclick=()=>{SF.pdfEdit=Object.assign({},SF.pdfs.find(p=>String(p.id)===b.dataset.pdfEdit));pdfForm()});
  const setStatus=async(id,status,btn)=>{btn.disabled=true;
    try{await api('pdfSave',{pdf:{id,statusOnly:true,status}});SF.pdfs=null;PDFS=null;save('alawal-pdfs',null);pdfTab()}
    catch(e){btn.disabled=false;modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}};
  B.querySelectorAll('[data-pdf-approve]').forEach(b=>b.onclick=()=>setStatus(b.dataset.pdfApprove,'معتمد',b));
  B.querySelectorAll('[data-pdf-reject]').forEach(b=>b.onclick=()=>setStatus(b.dataset.pdfReject,'مرفوض',b));
  B.querySelectorAll('[data-pdf-del]').forEach(b=>b.onclick=()=>{const p=SF.pdfs.find(x=>String(x.id)===b.dataset.pdfDel);
    modal(`<h3>حذف ملف PDF</h3><p>سيُحذف «${esc(p.title)}» من المكتبة${p.sourceType==='رفع مباشر'?' وتُنقل صفحاته وأصله في مجلد المنصة الخاص إلى مهملات Drive':'. الملف نفسه يبقى في Google Drive'}.</p>`,[['رجوع'],['حذف','pri',async()=>{
      try{await api('pdfDelete',{id:p.id});SF.pdfs=null;PDFS=null;save('alawal-pdfs',null);pdfTab()}
      catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  if(SF.pdfEdit)pdfForm()}
function pdfForm(){
  const v=SF.pdfEdit,box=$('pdfForm'),adm=isAdmin();if(!box)return;
  const uploaded=v.sourceType==='رفع مباشر'&&v.id;
  box.innerHTML=`<form class="card ufm" id="pdfF" novalidate><h3>${v.id?'تعديل ملف PDF':'إضافة ملف PDF في '+esc(TRK[v.subject].name)}</h3>
   <div class="form">
    <label>عنوان الملف<input id="pdfTitle" value="${esc(v.title||'')}" placeholder="مثال: ملخص قوانين نيوتن"></label>
    <label>الوحدة أو الفصل (اختياري)<input id="pdfUnit" value="${esc(v.unit||'')}"></label>
    <label>وصف مختصر (اختياري)<input id="pdfDesc" value="${esc(v.desc||'')}" placeholder="ماذا سيجد الطالب في الملف؟"></label>
    <label>رفع ملف PDF من الجهاز (الأفضل)
      <input id="pdfFile" type="file" accept="application/pdf,.pdf">
      <small class="small">${uploaded?`الملف الحالي مرفوع مباشرة (${ar(v.pageCount||0)} صفحة). اختيار ملف جديد يستبدل صفحاته وأصله بعد اكتمال الرفع.`:'حتى 25 ميجابايت و200 صفحة. تُحوّل الصفحات صوراً واضحة وتُحفظ مع الأصل في مجلد خاص، ويتصفحها الطالب داخل المنصة فقط.'}</small></label>
    <label>أو رابط Google Drive للملفات القديمة<input id="pdfUrl" dir="ltr" value="${esc(v.url||'')}" placeholder="https://drive.google.com/file/d/.../view">
      <small class="small">اتركه فارغاً عند الرفع المباشر. الملف القديم برابط Drive يبقى بالعارض السابق حتى تعيد رفعه من الجهاز.</small></label>
    <label>نوع الوصول<select id="pdfAccess"><option ${accessOf(v.access)===ACCESS_FREE?'selected':''}>${ACCESS_FREE}</option><option ${accessOf(v.access)===ACCESS_PLUS?'selected':''}>${ACCESS_PLUS}</option></select></label>
    ${adm?`<label class="checkline"><input id="pdfAllowDownload" type="checkbox" ${v.allowDownload?'checked':''}> السماح بتنزيل الملف الأصلي
      <small class="small" id="pdfDownloadNote">للمشرف فقط، ولملفات «الأول بلس» المرفوعة مباشرة فقط. المجاني تصفح داخل المنصة دائماً دون تنزيل.</small></label>`:''}
    <label>حالة الاعتماد<select id="pdfStatus" ${adm?'':'disabled'}>
      ${['بانتظار الاعتماد','معتمد','مرفوض'].map(s=>`<option ${v.status===s?'selected':''}>${s}</option>`).join('')}</select>
      ${adm?'':'<small class="small">المشرف يعتمد ملفات «الأول بلس» قبل ظهورها.</small>'}</label>
    <label>الترتيب<input id="pdfOrd" type="number" min="0" dir="ltr" value="${esc(v.order||0)}"></label>
   </div>
   <div id="pdfUploadProgress" class="pdfuploadprogress" hidden>
     <div class="pdfprogress"><i id="pdfProgressBar"></i></div>
     <p class="small" id="pdfProgressText" role="status"></p>
   </div>
   <p class="small">عند استخدام رابط Drive قديم: شارك الملف مع alawalqrd2026@gmail.com بصلاحية «عارض»، واجعل الوصول العام «مقيد»، وأوقف خيارات العارض للتنزيل والطباعة والنسخ. لا تستخدم «أي شخص لديه الرابط» للمحتوى المحمي.</p>
   <p class="small err" id="pdfErr" role="alert"></p>
   <div class="row"><button type="button" id="pdfCancel">إلغاء</button><button class="pri" type="submit" id="pdfSave">حفظ الملف</button></div></form>`;
  let cancelled=false,uploading=false;
  const syncDownload=()=>{
    const cb=$('pdfAllowDownload');if(!cb)return;
    const free=$('pdfAccess').value===ACCESS_FREE;
    cb.disabled=free;if(free)cb.checked=false;
    $('pdfDownloadNote').textContent=free
      ?'الملف المجاني تصفح داخل المنصة فقط، ولا يمكن فتح التنزيل له.'
      :'للمشرف فقط، ولملفات «الأول بلس» المرفوعة مباشرة فقط. اتركه مغلقاً للتصفح فقط.';
  };
  $('pdfAccess').onchange=syncDownload;syncDownload();
  $('pdfCancel').onclick=()=>{
    if(uploading){cancelled=true;$('pdfProgressText').textContent='جارٍ إلغاء الرفع وتنظيف الملفات المؤقتة...';return}
    SF.pdfEdit=null;box.innerHTML='';
  };
  $('pdfF').onsubmit=async e=>{e.preventDefault();const b=$('pdfSave'),er=$('pdfErr'),file=$('pdfFile').files[0];
    const pdf={id:v.id||'',subject:v.subject,title:$('pdfTitle').value.trim(),unit:$('pdfUnit').value.trim(),
      desc:$('pdfDesc').value.trim(),url:$('pdfUrl').value.trim(),access:$('pdfAccess').value,
      allowDownload:adm&&$('pdfAllowDownload')?$('pdfAllowDownload').checked:false,
      status:adm?$('pdfStatus').value:(v.status||'بانتظار الاعتماد'),order:+toEn($('pdfOrd').value)||0};
    if(!pdf.title){er.textContent='اكتب عنوان الملف.';return}
    if(!file&&!uploaded&&!/drive\.google\.com|docs\.google\.com/.test(pdf.url)){
      er.textContent='اختر ملف PDF من جهازك، أو ضع رابط ملف قديم من Google Drive.';return}
    if(file&&pdf.url){er.textContent='اختر طريقة واحدة: ملف من الجهاز أو رابط Drive، لا الاثنين معاً.';return}
    b.disabled=true;er.textContent='';cancelled=false;
    try{
      let j;
      if(file){
        uploading=true;b.textContent='جارٍ رفع الملف...';$('pdfCancel').textContent='إلغاء الرفع';
        const progress=$('pdfUploadProgress');progress.hidden=false;
        j=await directPdfUpload(file,pdf,(pct,text)=>{
          $('pdfProgressBar').style.width=pct+'%';
          $('pdfProgressText').textContent=text+' ('+ar(pct)+'٪)';
        },()=>cancelled);
        uploading=false;
      }else{
        b.textContent='جارٍ الحفظ...';
        j=await api('pdfSave',{pdf});
      }
      SF.pdfEdit=null;SF.pdfs=null;PDFS=null;save('alawal-pdfs',null);await pdfTab();
      if(j.pending)modal('<h3>تم الحفظ</h3><p>الملف بانتظار اعتماد المشرف قبل ظهوره للطلاب.</p>',[['حسناً','pri']]);
      else if(file)modal('<h3>اكتمل الرفع</h3><p>حُفظت صفحات الملف وأصله في مجلد المنصة الخاص، وسيتصفحه الطالب داخل المنصة بتمرير متصل لصفحاته كلها دون تنزيل للمجاني.</p>',[['حسناً','pri']]);
    }catch(x){
      uploading=false;er.textContent=x.message;b.disabled=false;b.textContent='حفظ الملف';
      $('pdfCancel').textContent='إلغاء';
      const progress=$('pdfUploadProgress');if(progress)progress.hidden=true;
    }};
  box.scrollIntoView({block:'nearest'});$('pdfTitle').focus()}



/* الأسعار والاشتراكات: إعدادات المشرف تظهر للطالب «مجاني الآن / قريباً»
   حتى قرار التفعيل. لا دفع ولا خصم فعلي في فترة الانتشار. */
const DEFAULT_PACKAGES_CLIENT=[
 {id:'plus-qudrat',name:'الأول بلس · قدرات',scope:'قدرات',days:90,price:0,oldPrice:0,trialDays:0,status:'قريباً',currency:'ر.س',features:['ملفات PDF واختبارات بلس للقدرات','خطة مهارات وتحليل متقدم','تسجيلات وشروحات مختارة']},
 {id:'plus-tahsili',name:'الأول بلس · تحصيلي',scope:'تحصيلي',days:90,price:0,oldPrice:0,trialDays:0,status:'قريباً',currency:'ر.س',features:['ملفات PDF واختبارات بلس للتحصيلي','خطة مهارات وتحليل متقدم','تسجيلات وشروحات مختارة']},
 {id:'plus-both',name:'الأول بلس · شامل',scope:'قدرات وتحصيلي',days:90,price:0,oldPrice:0,trialDays:0,status:'قريباً',currency:'ر.س',features:['كل مواد القدرات والتحصيلي','ملفات واختبارات بلس كاملة','متابعة وتقارير أوسع']}];
const money=(n,c)=>ar(Number(n||0).toLocaleString('en-US'))+' '+(c||'ر.س');
async function subscriptionView(){
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1100px">${crumbs(['اشتراكي'])}
   <h2>اشتراكي</h2><p class="loading">جارٍ تحميل الباقات وحالة الاشتراك...</p></div></section>`;
  let sub=null,pricing=null;
  try{[sub,pricing]=await Promise.all([api('mySubscription'),api('pricingPublic')])}catch(e){}
  if(location.hash.slice(1)!=='subscription')return;
  const packages=(pricing&&pricing.packages&&pricing.packages.length)?pricing.packages:DEFAULT_PACKAGES_CLIENT;
  const rules=(pricing&&pricing.rules)||{};
  const ent=sub&&sub.entitlement;
  const pkgCard=p=>`<article class="tcard pkgcard"><span class="trb">${esc(p.scope)} · ${ar(p.days||0)} يوماً</span><h3>${esc(p.name)}</h3>
    <div class="pkgprice">${p.price?`<b>${money(p.price,p.currency)}</b>${p.oldPrice>p.price?`<s>${money(p.oldPrice,p.currency)}</s><span class="bdg warn">خصم ${ar(p.discountPercent||Math.round((1-p.price/p.oldPrice)*100))}٪</span>`:''}`:'<b>السعر يُعلن قريباً</b>'}</div>
    ${p.trialDays?`<span class="small">تجربة ${ar(p.trialDays)} أيام عند الإطلاق</span>`:''}
    <ul class="pkglist">${(p.features||[]).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
    <span class="bdg ${p.status==='نشطة'?'ok':'warn'}">${esc(p.status||'قريباً')} · الدفع غير مفعل الآن</span></article>`;
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:1100px">${crumbs(['اشتراكي'])}
   <h2>اشتراكي</h2>
   <div class="card substatus">
    <div><span class="bdg ok">مجاني الآن</span><h3 style="margin-top:8px">كل محتوى المنصة مفتوح لك</h3>
    <p class="small">في فترة الانتشار لا دفع ولا بطاقة ولا قفل على الاختبارات أو ملفات PDF أو الشروحات أو البث. الأسعار والخصومات الظاهرة إعدادات تحضيرية، ولن يُخصم شيء.</p>
    <p class="small">${esc(rules.freeLimits||'سيبقى جزء مجاني مفيد دائماً، ولن يُقفل محتوى حالي فجأة دون إعلان.')}</p></div>
    <div class="subent"><b>حالة حق الوصول</b><span>${ent?esc(ent.plan||ACCESS_PLUS)+' · '+esc(ent.scope||'شامل')+(ent.endsAt?' · حتى '+esc(ent.endsAt):''):'لا يوجد اشتراك مدفوع مسجل، ولا تحتاجه الآن.'}</span>
    <small>المسار الحالي: ${esc(studyTrackLabel(myTrack()))}</small></div>
   </div>
   <h3 style="margin-top:24px">باقات «الأول بلس»</h3>
   <div class="grid pkggrid">${packages.map(pkgCard).join('')}</div>
   <div class="split" style="margin-top:18px">
    <div class="card"><h3>خصم الإخوة</h3>
     <p class="small">إذا كان لك أخ أو أخت على المنصة، يُربط حساباكما بجوال ولي الأمر ويعتمد المشرف الربط قبل أي خصم، منعاً للتلاعب.</p>
     <ul class="pkglist">
      <li>الأخ أو الأخت الثاني: ${rules.siblingSecondPercent?ar(rules.siblingSecondPercent)+'٪':'يُعلن عند الإطلاق'}</li>
      <li>الثالث فأكثر: ${rules.siblingThirdPercent?ar(rules.siblingThirdPercent)+'٪':'يُعلن عند الإطلاق'}</li>
      ${rules.siblingMaxPercent?`<li>أقصى خصم للأسرة: ${ar(rules.siblingMaxPercent)}٪</li>`:''}
     </ul>
     <a class="btn wa" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent('السلام عليكم، أنا طالب في منصة الأول ولي أخ/أخت على المنصة، وأريد ربط حسابينا لخصم الإخوة عند إطلاق الباقات.')}" target="_blank" rel="noopener">اطلب ربط الإخوة</a></div>
    <div class="card"><h3>حاسبة تحضيرية</h3>
     <div class="form">
      <label>الباقة<select id="qPkg">${packages.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></label>
      <label>عدد الإخوة على المنصة<select id="qSib"><option value="1">طالب واحد</option><option value="2">أخوان/أختان</option><option value="3">ثلاثة فأكثر</option></select></label>
      <label>كود خصم (اختياري)<input id="qCoupon" dir="ltr" placeholder="CODE"></label>
     </div>
     <div class="row" style="margin-top:10px"><button class="pri" id="qGo">احسب تحضيرياً</button></div>
     <p class="small" id="qOut">الحساب للتجربة فقط، والدفع غير مفعل.</p></div>
   </div>
   <div class="card" style="margin-top:18px"><h3>قبل أي دفع مستقبلاً</h3>
    <ul class="pkglist">
     ${rules.earlyBirdPercent?`<li>حجز مبكر: خصم ${ar(rules.earlyBirdPercent)}٪${rules.earlyBirdEndsAt?' حتى '+esc(rules.earlyBirdEndsAt):''}.</li>`:''}
     ${rules.renewalDiscountPercent?`<li>خصم تجديد: ${ar(rules.renewalDiscountPercent)}٪.</li>`:''}
     <li>الترقية بين الباقات: ${esc(rules.upgradeProration||'نعم')==='نعم'?'يُحتسب الفرق تناسبياً عن المدة المتبقية.':'تُعلن آليتها عند الإطلاق.'}</li>
     <li>الاسترداد: ${esc(rules.refundPolicy||'تُعلن السياسة قبل تفعيل الدفع.')}${rules.refundDays?' المهلة المعدة: '+ar(rules.refundDays)+' أيام.':''}</li>
     <li>${esc(rules.manualPaymentInstructions||'عند الإطلاق يكون التفعيل بعد تحقق المشرف من السداد.')}</li>
     <li>${esc(rules.trialPolicy||'لا تبدأ تجربة مدفوعة تلقائياً دون موافقة.')}</li>
    </ul>
    <div class="row"><a class="btn" href="#pdfs">مكتبة ملفات PDF</a><a class="btn" href="#tests">الاختبارات</a></div></div>
  </div></section>`;
  $('qGo').onclick=async()=>{const b=$('qGo'),out=$('qOut');b.disabled=true;out.textContent='جارٍ الحساب...';
    try{const j=await api('priceQuote',{packageId:$('qPkg').value,siblingCount:+$('qSib').value,couponCode:$('qCoupon').value.trim()});
      out.innerHTML=`السعر المعد: <b>${money(j.base,j.currency)}</b> · الخصم التحضيري: <b>${money(j.discount,j.currency)}</b> (${ar(j.appliedPercent||0)}٪) · الإجمالي التحضيري: <b>${money(j.total,j.currency)}</b><br>${esc(j.note||'')}`}
    catch(e){out.innerHTML='<span class="err">'+esc(e.message)+'</span>'}
    b.disabled=false}}

/* لوحة الأسعار والاشتراكات: للمشرف فقط، والمدرب لا يرى المالية */
async function pricingTab(){
  const B=$('sBody');
  if(!isAdmin()){B.innerHTML='<div class="card"><p class="err">إعدادات الأسعار والاشتراكات للمشرف فقط.</p></div>';return}
  if(!SF.pricing){B.innerHTML='<p class="loading">جارٍ تحميل الأسعار والاشتراكات...</p>';
    try{SF.pricing=await api('pricingAdmin')}catch(e){return staffErr(e.message)}}
  const P=SF.pricing,r=P.rules||{};
  const reload=async()=>{SF.pricing=null;SF.pkgEdit=null;SF.couponEdit=null;SF.siblingEdit=null;SF.entEdit=null;await pricingTab()};
  const scopeOpts=sel=>['قدرات','تحصيلي','قدرات وتحصيلي'].map(x=>`<option ${x===sel?'selected':''}>${x}</option>`).join('');
  B.innerHTML=`
   <div class="card" style="margin-bottom:16px"><span class="bdg warn">الدفع والإلزام مقفولان</span>
    <h3 style="margin-top:8px">الأسعار والاشتراكات — تحضير فقط</h3>
    <p class="small">عدّل الباقات والأسعار والخصومات وخصم الإخوة والكوبونات والسياسات من هنا. الطالب يرى «مجاني الآن / قريباً» ولا يُقفل محتوى ولا يُطلب دفع حتى قرار تفعيل صريح بعد اعتماد الأسعار.</p></div>

   <div class="row" style="justify-content:space-between"><h3>الباقات</h3><button class="pri" id="pkgNew">باقة جديدة</button></div>
   <div id="pkgForm"></div>
   <div class="tscroll"><table class="stbl"><thead><tr><th>الباقة</th><th>النطاق</th><th>المدة</th><th>السعر</th><th>قبل الخصم</th><th>التجربة</th><th>الحالة</th><th></th></tr></thead><tbody>
   ${(P.packages||[]).map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.scope)}</td><td>${ar(p.days)} يوماً</td><td>${money(p.price,p.currency)}</td><td>${p.oldPrice?money(p.oldPrice,p.currency):'—'}</td><td>${p.trialDays?ar(p.trialDays)+' أيام':'—'}</td><td><span class="bdg ${p.status==='نشطة'?'ok':'warn'}">${esc(p.status)}</span></td>
    <td><button class="sm" data-pkg-edit="${esc(p.id)}">تعديل</button> <button class="sm" data-pkg-del="${esc(p.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>

   <form class="card ufm" id="rulesF" style="margin-top:22px"><h3>قواعد الخصم والسياسات</h3>
    <div class="form">
     <label>العملة<input id="rCurrency" value="${esc(r.currency||'ر.س')}"></label>
     <label>خصم الأخ الثاني ٪<input id="rSib2" type="number" min="0" max="100" dir="ltr" value="${esc(r.siblingSecondPercent||0)}"></label>
     <label>خصم الثالث فأكثر ٪<input id="rSib3" type="number" min="0" max="100" dir="ltr" value="${esc(r.siblingThirdPercent||0)}"></label>
     <label>أقصى خصم إخوة ٪<input id="rSibMax" type="number" min="0" max="100" dir="ltr" value="${esc(r.siblingMaxPercent||0)}"></label>
     <label>اعتماد المشرف لربط الإخوة<select id="rSibApproval"><option ${r.siblingRequiresApproval!=='لا'?'selected':''}>نعم</option><option ${r.siblingRequiresApproval==='لا'?'selected':''}>لا</option></select></label>
     <label>طريقة ربط الإخوة<input id="rSibLink" value="${esc(r.siblingLinkBy||'')}"></label>
     <label>خصم الحجز المبكر ٪<input id="rEarly" type="number" min="0" max="100" dir="ltr" value="${esc(r.earlyBirdPercent||0)}"></label>
     <label>انتهاء الحجز المبكر<input id="rEarlyEnds" type="date" dir="ltr" value="${esc(String(r.earlyBirdEndsAt||'').slice(0,10))}"></label>
     <label>خصم التجديد ٪<input id="rRenewal" type="number" min="0" max="100" dir="ltr" value="${esc(r.renewalDiscountPercent||0)}"></label>
     <label>الترقية تناسبياً<select id="rProration"><option ${r.upgradeProration!=='لا'?'selected':''}>نعم</option><option ${r.upgradeProration==='لا'?'selected':''}>لا</option></select></label>
     <label>مهلة الاسترداد (يوم)<input id="rRefundDays" type="number" min="0" max="365" dir="ltr" value="${esc(r.refundDays||0)}"></label>
     <label>جمع الكوبون مع خصومات أخرى<input id="rStacking" value="${esc(r.couponStacking||'')}"></label>
    </div>
    <label class="blab">سياسة الاسترداد<textarea id="rRefund" rows="2">${esc(r.refundPolicy||'')}</textarea></label>
    <label class="blab">تعليمات الدفع اليدوي والتفعيل<textarea id="rManual" rows="2">${esc(r.manualPaymentInstructions||'')}</textarea></label>
    <label class="blab">حدود المجاني<textarea id="rFree" rows="2">${esc(r.freeLimits||'')}</textarea></label>
    <label class="blab">سياسة التجربة<textarea id="rTrial" rows="2">${esc(r.trialPolicy||'')}</textarea></label>
    <p class="small">إلزام الدفع: <b>مقفول</b> في فترة الانتشار، ولا يُفتح من هذه الصفحة.</p>
    <p class="small err" id="rulesErr"></p>
    <button class="pri" type="submit" id="rulesSave">حفظ القواعد والسياسات</button></form>

   <div class="row" style="justify-content:space-between;margin-top:22px"><h3>كوبونات الخصم</h3><button class="pri" id="couponNew">كوبون جديد</button></div>
   <div id="couponForm"></div>
   ${(P.coupons||[]).length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الكود</th><th>الخصم</th><th>النطاق</th><th>الاستخدام</th><th>الصلاحية</th><th>الحالة</th><th></th></tr></thead><tbody>
   ${P.coupons.map(c=>`<tr><td dir="ltr">${esc(c.code)}</td><td>${c.type==='نسبة'?ar(c.value)+'٪':money(c.value,r.currency)}</td><td>${esc(c.scope)}</td><td>${ar(c.used)}${c.maxUses?' / '+ar(c.maxUses):''}</td><td>${esc(c.startsAt||'')} ← ${esc(c.endsAt||'')}</td><td><span class="bdg ${c.status==='نشط'?'ok':'warn'}">${esc(c.status)}</span></td>
    <td><button class="sm" data-coupon-edit="${esc(c.id)}">تعديل</button> <button class="sm" data-coupon-del="${esc(c.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p class="small">لا توجد كوبونات بعد.</p>'}

   <div class="row" style="justify-content:space-between;margin-top:22px"><h3>روابط الإخوة</h3><button class="pri" id="siblingNew">ربط طالب بولي أمر</button></div>
   <p class="small">يُربط الإخوة بجوال ولي الأمر نفسه، ولا يُحتسب خصم إلا للروابط المعتمدة من المشرف.</p>
   <div id="siblingForm"></div>
   ${(P.siblings||[]).length?`<div class="tscroll"><table class="stbl"><thead><tr><th>جوال ولي الأمر</th><th>الطالب</th><th>جوال الطالب</th><th>الصلة</th><th>الحالة</th><th></th></tr></thead><tbody>
   ${P.siblings.map(x=>`<tr><td dir="ltr">${esc(x.parentPhone)}</td><td>${esc(x.username||'')}</td><td dir="ltr">${esc(x.phone||'')}</td><td>${esc(x.relation)}</td><td><span class="bdg ${x.status==='معتمد'?'ok':x.status==='مرفوض'?'bad':'warn'}">${esc(x.status)}</span></td>
    <td>${x.status!=='معتمد'?`<button class="sm" data-sib-approve="${esc(x.id)}">اعتماد</button> `:''}<button class="sm" data-sib-edit="${esc(x.id)}">تعديل</button> <button class="sm" data-sib-del="${esc(x.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p class="small">لا توجد روابط إخوة بعد.</p>'}

   <div class="row" style="justify-content:space-between;margin-top:22px"><h3>تفعيل اشتراك يدوي</h3><button class="pri" id="entNew">تفعيل طالب</button></div>
   <p class="small">للتفعيل بعد سداد خارج المنصة مستقبلاً. تسجيل اشتراك الآن لا يقفل شيئاً ولا يطلب دفعاً من الطالب.</p>
   <div id="entForm"></div>
   ${(P.entitlements||[]).length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الطالب</th><th>الباقة</th><th>النطاق</th><th>البدء</th><th>الانتهاء</th><th>الحالة</th><th>مرجع السداد</th><th></th></tr></thead><tbody>
   ${P.entitlements.map(x=>`<tr><td>${esc(x.username||x.phone)}</td><td>${esc(x.plan)}</td><td>${esc(x.scope)}</td><td>${esc(x.startsAt||'')}</td><td>${esc(x.endsAt||'')}</td><td>${esc(x.status)}</td><td>${esc(x.paymentRef||'')}</td>
    <td><button class="sm" data-ent-edit="${esc(x.id)}">تعديل</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p class="small">لا توجد اشتراكات مسجلة بعد.</p>'}

   <h3 style="margin-top:22px">سجل تعديلات الأسعار</h3>
   ${(P.audit||[]).length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الوقت</th><th>المشرف</th><th>الإجراء</th><th>العنصر</th><th>التفاصيل</th></tr></thead><tbody>
   ${P.audit.map(a=>`<tr><td>${esc(String(a.time||'').slice(0,16).replace('T',' '))}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td><td>${esc(a.entity)}</td><td style="white-space:normal">${esc(a.details)}</td></tr>`).join('')}
   </tbody></table></div>`:'<p class="small">لا تعديلات مسجلة بعد.</p>'}`;

  const confirmDel=(title,body,fn)=>modal(`<h3>${title}</h3><p>${body}</p>`,[['رجوع'],['حذف','pri',async()=>{
    try{await fn();await reload()}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]]);
  $('pkgNew').onclick=()=>{SF.pkgEdit={id:'',name:'',scope:'قدرات وتحصيلي',days:90,price:0,oldPrice:0,trialDays:0,status:'قريباً',sort:(P.packages||[]).length+1,currency:r.currency||'ر.س',features:[]};packageForm(scopeOpts,reload)};
  B.querySelectorAll('[data-pkg-edit]').forEach(b=>b.onclick=()=>{SF.pkgEdit=Object.assign({},P.packages.find(p=>String(p.id)===b.dataset.pkgEdit));packageForm(scopeOpts,reload)});
  B.querySelectorAll('[data-pkg-del]').forEach(b=>b.onclick=()=>confirmDel('حذف باقة','سيُحذف إعداد الباقة من الأسعار التحضيرية.',()=>api('packageDelete',{id:b.dataset.pkgDel})));
  $('rulesF').onsubmit=async e=>{e.preventDefault();const btn=$('rulesSave');btn.disabled=true;
    try{await api('pricingRulesSave',{rules:{
      currency:$('rCurrency').value.trim(),siblingSecondPercent:$('rSib2').value,siblingThirdPercent:$('rSib3').value,
      siblingMaxPercent:$('rSibMax').value,siblingRequiresApproval:$('rSibApproval').value,siblingLinkBy:$('rSibLink').value.trim(),
      earlyBirdPercent:$('rEarly').value,earlyBirdEndsAt:$('rEarlyEnds').value,renewalDiscountPercent:$('rRenewal').value,
      upgradeProration:$('rProration').value,refundDays:$('rRefundDays').value,couponStacking:$('rStacking').value.trim(),
      refundPolicy:$('rRefund').value.trim(),manualPaymentInstructions:$('rManual').value.trim(),
      freeLimits:$('rFree').value.trim(),trialPolicy:$('rTrial').value.trim()}});
      await reload();modal('<h3>تم الحفظ</h3><p>حُفظت قواعد الخصم والسياسات، والدفع ما زال مقفولاً.</p>',[['حسناً','pri']])}
    catch(x){$('rulesErr').textContent=x.message;btn.disabled=false}};
  $('couponNew').onclick=()=>{SF.couponEdit={id:'',code:'',type:'نسبة',value:10,scope:'قدرات وتحصيلي',maxUses:0,startsAt:'',endsAt:'',status:'موقوف',note:''};couponForm(scopeOpts,reload)};
  B.querySelectorAll('[data-coupon-edit]').forEach(b=>b.onclick=()=>{SF.couponEdit=Object.assign({},P.coupons.find(c=>String(c.id)===b.dataset.couponEdit));couponForm(scopeOpts,reload)});
  B.querySelectorAll('[data-coupon-del]').forEach(b=>b.onclick=()=>confirmDel('حذف كوبون','سيُحذف الكوبون نهائياً من الإعدادات.',()=>api('couponDelete',{id:b.dataset.couponDel})));
  $('siblingNew').onclick=()=>{SF.siblingEdit={id:'',parentPhone:'',username:'',phone:'',relation:'أخ/أخت',status:'بانتظار الاعتماد',note:''};siblingForm(reload)};
  B.querySelectorAll('[data-sib-edit]').forEach(b=>b.onclick=()=>{SF.siblingEdit=Object.assign({},P.siblings.find(x=>String(x.id)===b.dataset.sibEdit));siblingForm(reload)});
  B.querySelectorAll('[data-sib-approve]').forEach(b=>b.onclick=async()=>{const x=P.siblings.find(y=>String(y.id)===b.dataset.sibApprove);b.disabled=true;
    try{await api('siblingSave',{sibling:Object.assign({},x,{status:'معتمد'})});await reload()}
    catch(e){b.disabled=false;modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}});
  B.querySelectorAll('[data-sib-del]').forEach(b=>b.onclick=()=>confirmDel('حذف ربط إخوة','سيُحذف ربط الطالب بولي الأمر.',()=>api('siblingDelete',{id:b.dataset.sibDel})));
  $('entNew').onclick=()=>{SF.entEdit={id:'',username:'',phone:'',plan:ACCESS_PLUS,scope:'قدرات وتحصيلي',startsAt:'',endsAt:'',status:'نشط',source:'تفعيل يدوي',paymentRef:'',note:''};entitlementForm(scopeOpts,reload)};
  B.querySelectorAll('[data-ent-edit]').forEach(b=>b.onclick=()=>{SF.entEdit=Object.assign({},P.entitlements.find(x=>String(x.id)===b.dataset.entEdit));entitlementForm(scopeOpts,reload)});
  if(SF.pkgEdit)packageForm(scopeOpts,reload);
  if(SF.couponEdit)couponForm(scopeOpts,reload);
  if(SF.siblingEdit)siblingForm(reload);
  if(SF.entEdit)entitlementForm(scopeOpts,reload)}
function packageForm(scopeOpts,reload){
  const v=SF.pkgEdit,box=$('pkgForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="pkgF"><h3>${v.id?'تعديل باقة':'باقة جديدة'}</h3><div class="form">
   <label>اسم الباقة<input id="pkgName" value="${esc(v.name||'')}"></label>
   <label>النطاق<select id="pkgScope">${scopeOpts(v.scope)}</select></label>
   <label>المدة (يوم)<input id="pkgDays" type="number" min="1" max="730" dir="ltr" value="${esc(v.days||90)}"></label>
   <label>السعر<input id="pkgPrice" type="number" min="0" step="0.01" dir="ltr" value="${esc(v.price||0)}"></label>
   <label>السعر قبل الخصم<input id="pkgOld" type="number" min="0" step="0.01" dir="ltr" value="${esc(v.oldPrice||0)}"></label>
   <label>أيام التجربة<input id="pkgTrial" type="number" min="0" max="90" dir="ltr" value="${esc(v.trialDays||0)}"></label>
   <label>الحالة<select id="pkgStatus">${['قريباً','نشطة','موقوفة'].map(x=>`<option ${v.status===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label>العملة<input id="pkgCurrency" value="${esc(v.currency||'ر.س')}"></label>
   <label>الترتيب<input id="pkgSort" type="number" dir="ltr" value="${esc(v.sort||0)}"></label></div>
   <label class="blab">المزايا (سطر لكل ميزة)<textarea id="pkgFeatures" rows="4">${esc((v.features||[]).join('\n'))}</textarea></label>
   <p class="small err" id="pkgErr"></p><div class="row"><button type="button" id="pkgCancel">إلغاء</button><button class="pri">حفظ الباقة</button></div></form>`;
  $('pkgCancel').onclick=()=>{SF.pkgEdit=null;box.innerHTML=''};
  $('pkgF').onsubmit=async e=>{e.preventDefault();
    try{await api('packageSave',{package:{id:v.id||'',name:$('pkgName').value.trim(),scope:$('pkgScope').value,
      days:+$('pkgDays').value,price:+$('pkgPrice').value,oldPrice:+$('pkgOld').value,trialDays:+$('pkgTrial').value,
      status:$('pkgStatus').value,currency:$('pkgCurrency').value.trim(),sort:+$('pkgSort').value,
      features:$('pkgFeatures').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)}});await reload()}
    catch(x){$('pkgErr').textContent=x.message}};
  box.scrollIntoView({block:'nearest'});$('pkgName').focus()}
function couponForm(scopeOpts,reload){
  const v=SF.couponEdit,box=$('couponForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="couponF"><h3>${v.id?'تعديل كوبون':'كوبون جديد'}</h3><div class="form">
   <label>الكود<input id="cpCode" dir="ltr" value="${esc(v.code||'')}" placeholder="WELCOME10"></label>
   <label>النوع<select id="cpType"><option ${v.type!=='مبلغ'?'selected':''}>نسبة</option><option ${v.type==='مبلغ'?'selected':''}>مبلغ</option></select></label>
   <label>القيمة<input id="cpValue" type="number" min="0" step="0.01" dir="ltr" value="${esc(v.value||0)}"></label>
   <label>النطاق<select id="cpScope">${scopeOpts(v.scope)}</select></label>
   <label>الحد الأقصى للاستخدام (٠ = بلا حد)<input id="cpMax" type="number" min="0" dir="ltr" value="${esc(v.maxUses||0)}"></label>
   <label>من تاريخ<input id="cpStarts" type="date" dir="ltr" value="${esc(String(v.startsAt||'').slice(0,10))}"></label>
   <label>إلى تاريخ<input id="cpEnds" type="date" dir="ltr" value="${esc(String(v.endsAt||'').slice(0,10))}"></label>
   <label>الحالة<select id="cpStatus"><option ${v.status==='نشط'?'selected':''}>نشط</option><option ${v.status!=='نشط'?'selected':''}>موقوف</option></select></label>
   <label>ملحوظة<input id="cpNote" value="${esc(v.note||'')}"></label></div>
   <p class="small err" id="cpErr"></p><div class="row"><button type="button" id="cpCancel">إلغاء</button><button class="pri">حفظ الكوبون</button></div></form>`;
  $('cpCancel').onclick=()=>{SF.couponEdit=null;box.innerHTML=''};
  $('couponF').onsubmit=async e=>{e.preventDefault();
    try{await api('couponSave',{coupon:{id:v.id||'',code:$('cpCode').value.trim(),type:$('cpType').value,
      value:+$('cpValue').value,scope:$('cpScope').value,maxUses:+$('cpMax').value,
      startsAt:$('cpStarts').value,endsAt:$('cpEnds').value,status:$('cpStatus').value,note:$('cpNote').value.trim()}});await reload()}
    catch(x){$('cpErr').textContent=x.message}};
  box.scrollIntoView({block:'nearest'});$('cpCode').focus()}
function siblingForm(reload){
  const v=SF.siblingEdit,box=$('siblingForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="sibF"><h3>${v.id?'تعديل ربط إخوة':'ربط طالب بولي أمر'}</h3><div class="form">
   <label>جوال ولي الأمر<input id="sbParent" dir="ltr" value="${esc(v.parentPhone||'')}" placeholder="05xxxxxxxx"></label>
   <label>اسم مستخدم الطالب<input id="sbUser" dir="ltr" value="${esc(v.username||'')}"></label>
   <label>جوال الطالب<input id="sbPhone" dir="ltr" value="${esc(v.phone||'')}" placeholder="05xxxxxxxx"></label>
   <label>صلة القرابة<input id="sbRelation" value="${esc(v.relation||'أخ/أخت')}"></label>
   <label>الحالة<select id="sbStatus">${['بانتظار الاعتماد','معتمد','مرفوض'].map(x=>`<option ${v.status===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label>ملحوظة<input id="sbNote" value="${esc(v.note||'')}"></label></div>
   <p class="small err" id="sbErr"></p><div class="row"><button type="button" id="sbCancel">إلغاء</button><button class="pri">حفظ الربط</button></div></form>`;
  $('sbCancel').onclick=()=>{SF.siblingEdit=null;box.innerHTML=''};
  $('sibF').onsubmit=async e=>{e.preventDefault();
    try{await api('siblingSave',{sibling:{id:v.id||'',parentPhone:$('sbParent').value.trim(),username:$('sbUser').value.trim(),
      phone:$('sbPhone').value.trim(),relation:$('sbRelation').value.trim(),status:$('sbStatus').value,note:$('sbNote').value.trim()}});await reload()}
    catch(x){$('sbErr').textContent=x.message}};
  box.scrollIntoView({block:'nearest'});$('sbParent').focus()}
function entitlementForm(scopeOpts,reload){
  const v=SF.entEdit,box=$('entForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="entF"><h3>${v.id?'تعديل اشتراك':'تفعيل اشتراك يدوي'}</h3><div class="form">
   <label>اسم مستخدم الطالب<input id="enUser" dir="ltr" value="${esc(v.username||'')}"></label>
   <label>جوال الطالب<input id="enPhone" dir="ltr" value="${esc(v.phone||'')}" placeholder="05xxxxxxxx"></label>
   <label>الباقة<input id="enPlan" value="${esc(v.plan||ACCESS_PLUS)}"></label>
   <label>النطاق<select id="enScope">${scopeOpts(v.scope)}</select></label>
   <label>تاريخ البدء<input id="enStarts" type="date" dir="ltr" value="${esc(String(v.startsAt||'').slice(0,10))}"></label>
   <label>تاريخ الانتهاء<input id="enEnds" type="date" dir="ltr" value="${esc(String(v.endsAt||'').slice(0,10))}"></label>
   <label>الحالة<select id="enStatus"><option ${v.status!=='موقوف'?'selected':''}>نشط</option><option ${v.status==='موقوف'?'selected':''}>موقوف</option></select></label>
   <label>المصدر<input id="enSource" value="${esc(v.source||'تفعيل يدوي')}"></label>
   <label>مرجع السداد<input id="enRef" value="${esc(v.paymentRef||'')}"></label>
   <label>ملحوظة<input id="enNote" value="${esc(v.note||'')}"></label></div>
   <p class="small err" id="enErr"></p><div class="row"><button type="button" id="enCancel">إلغاء</button><button class="pri">حفظ الاشتراك</button></div></form>`;
  $('enCancel').onclick=()=>{SF.entEdit=null;box.innerHTML=''};
  $('entF').onsubmit=async e=>{e.preventDefault();
    try{await api('entitlementSave',{entitlement:{id:v.id||'',username:$('enUser').value.trim(),phone:$('enPhone').value.trim(),
      plan:$('enPlan').value.trim(),scope:$('enScope').value,startsAt:$('enStarts').value,endsAt:$('enEnds').value,
      status:$('enStatus').value,source:$('enSource').value.trim(),paymentRef:$('enRef').value.trim(),note:$('enNote').value.trim()}});await reload()}
    catch(x){$('enErr').textContent=x.message}};
  box.scrollIntoView({block:'nearest'});$('enUser').focus()}


const STAFF_KEY='alawal-staff';
let SF={tab:'res',rows:null,users:null,edit:null,f:{track:'',test:'',q:''},stu:null,stf:{q:'',city:'',grade:'',status:'',track:'',verified:'',page:1,per:25},stuEdit:null,live:null,bcastEdit:null};
const staffS=()=>{try{const v=JSON.parse(sessionStorage.getItem(STAFF_KEY)||'null');return v&&v.token&&v.user&&v.user.name!=null?v:null}catch(e){return null}};
const staffSave=s=>s?sessionStorage.setItem(STAFF_KEY,JSON.stringify(s)):sessionStorage.removeItem(STAFF_KEY);
const isAdmin=()=>staffS()?.user?.role==='مشرف';
/* زر «دخول المشرفين والمدربين» في الأعلى للزائر غير المسجل فقط.
   بعد دخول أي مستخدم (مشرف أو مدرب أو طالب) يختفي الزر ويظهر اسمه وزر الخروج مكانه. */
function paintHeader(){
  const btn=document.querySelector('.staffTop'),chip=$('userChip');
  if(!btn||!chip)return;
  const st=staffS(),stu=!st&&studentOK();
  document.querySelectorAll('.footStaff').forEach(a=>a.hidden=!!(st||stu));
  if(!st&&!stu){btn.hidden=false;chip.hidden=true;chip.innerHTML='';return}
  btn.hidden=true;chip.hidden=false;
  if(st){
    chip.innerHTML=`<span class="uchip-name">👤 ${esc(st.user.name)} <small>(${esc(st.user.role)})</small></span><a class="uchip-link" href="#staff">لوحتي</a><button type="button" class="uchip-out" id="chipOut">خروج</button>`;
    $('chipOut').onclick=async()=>{try{await api('logout')}catch(e){}staffSave(null);paintHeader();go('login')};
  }else{
    chip.innerHTML=`<span class="uchip-name">👤 ${esc(DB.student.name)} <small>(${esc(studyTrackLabel(myTrack()))})</small></span><a class="uchip-link" href="#record">سجلي</a><a class="uchip-out" href="#logout">خروج</a>`;
  }
}
const allTrackNames=()=>TRL.map(t=>TRK[t].name);

async function api(action,data){
  if(!CFG.sheetUrl)throw new Error('رابط جدول Google غير مضبوط في الإعدادات');
  let r;const tries=(action==='gradeTest'||action==='bankGrade')?3:1;
  for(let attempt=1;;attempt++){
   try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),45000);
    r=await fetch(CFG.sheetUrl,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action,token:staffS()?.token,studentToken:DB.account&&DB.account.token,deviceId:deviceId()},data||{}))});
    clearTimeout(tm);break}
   catch(e){if(attempt>=tries)throw new Error('تعذّر الاتصال بالخادم. تأكد من الإنترنت ثم حاول مرة أخرى');
    await new Promise(res=>setTimeout(res,1500*attempt))}}
  let j;try{j=await r.json()}catch(e){throw new Error('رد غير متوقع من الخادم. تأكد من نشر النسخة الجديدة من سكربت Google')}
  if(action!=='login'&&action!=='bankImport'&&j.ok&&j.n!=null&&!j.token)throw new Error('الخادم ما زال يعمل بالنسخة القديمة من سكربت Google. انشر إصداراً جديداً من السكربت.');
  if(!j.ok){if(/انتهت الجلسة|موقوف/.test(j.error||'')&&action!=='login'&&staffS()){staffSave(null);SF.rows=SF.users=null;paintHeader()}
    const err=new Error(j.error==='طلب غير معروف'?'الخادم ما زال يعمل بالنسخة القديمة من سكربت Google. انشر إصداراً جديداً من السكربت ثم حاول مرة أخرى.':(j.error||'حدث خطأ'));
    err.data=j;throw err}
  return j}

const genPass=()=>{const a='abcdefghjkmnpqrstuvwxyz23456789';let p='';const r=crypto.getRandomValues(new Uint32Array(8));for(const x of r)p+=a[x%a.length];return p};
const staffLink=()=>location.href.split('#')[0]+'#staff';
function credMsg(u,pass,isNew){return `السلام عليكم ${u.name}\n${isNew?'تم إنشاء حسابك':'تم تغيير كلمة مرور حسابك'} في منصة الأول${u.role==='مدرب'?' (مدرب '+u.tracks.join('، ')+')':''}.\n\nرابط الدخول: ${staffLink()}\nاسم المستخدم: ${u.username}\nكلمة المرور المؤقتة: ${pass}\n\nعند أول دخول ستطلب منك المنصة كتابة كلمة مرور جديدة خاصة بك.`}
let tmpPass='';
function staffView(){const s=staffS();if(!s)return staffLogin();s.user.mustChange?forceChange():staffPanel()}
function forceChange(){const u=staffS().user;$('view').innerHTML=`<section class="login"><div class="lbox">
  <h1>كلمة مرور جديدة</h1>
  <p class="lsub">مرحباً ${esc(u.name)}. دخلت بكلمة مرور مؤقتة، فاكتب كلمة مرور خاصة بك قبل فتح لوحتك. لا تشاركها مع أحد.</p>
  <form id="fcF" class="sform" novalidate>
   ${tmpPass?'':`<label>كلمة المرور المؤقتة<input id="fcO" type="password" dir="ltr" autocomplete="current-password"></label>`}
   <label>كلمة المرور الجديدة (6 أحرف على الأقل)<input id="fcN" type="password" dir="ltr" autocomplete="new-password"></label>
   <label>أعد كتابة كلمة المرور الجديدة<input id="fcN2" type="password" dir="ltr" autocomplete="new-password"></label>
   <p class="small err" id="fcE" role="alert"></p>
   <button class="pri lgo" type="submit" id="fcS">حفظ ومتابعة</button>
  </form><p class="small"><a href="#staff" id="fcOut">خروج</a></p></div></section>`;
  $('fcOut').onclick=e=>{e.preventDefault();api('logout').catch(()=>{});staffSave(null);tmpPass='';paintHeader();staffLogin()};
  $('fcF').onsubmit=async e=>{e.preventDefault();const o=tmpPass||$('fcO').value,n=$('fcN').value,er=$('fcE'),b=$('fcS');
    if(n.length<6){er.textContent='كلمة المرور الجديدة 6 أحرف على الأقل.';return}
    if(n!==$('fcN2').value){er.textContent='كلمتا المرور غير متطابقتين.';return}
    if(n===o){er.textContent='اختر كلمة مرور غير المؤقتة.';return}
    b.disabled=true;er.textContent='';
    try{await api('password',{old:o,password:n});const s=staffS();s.user.mustChange=false;staffSave(s);tmpPass='';staffPanel()}catch(x){er.textContent=x.message;b.disabled=false}};
  $(tmpPass?'fcN':'fcO').focus()}

function staffLogin(){$('view').innerHTML=`<section class="login"><div class="lbox">
  <div class="llogos"><img src="img/logo.png" alt="شعار منصة الأول" width="72" height="72"></div>
  <h1>دخول المشرفين والمدربين</h1>
  <p class="lsub">هذه الصفحة لمشرف المنصة ومدربي المواد. يحصل كل مدرب على اسم المستخدم وكلمة المرور من مشرف المنصة.</p>
  <form id="sForm" class="sform" novalidate>
   <label>اسم المستخدم<input id="sUser" dir="ltr" autocomplete="username" autocapitalize="off" spellcheck="false"></label>
   <label>كلمة المرور<input id="sPass" type="password" dir="ltr" autocomplete="current-password"></label>
   <p class="small err" id="sErr" role="alert"></p>
   <button class="pri lgo" type="submit" id="sGo">دخول</button>
  </form>
  <p class="small"><a href="#" id="sForgot">نسيت كلمة المرور؟</a></p>
  <p class="small" id="sForgotT" hidden>المدرب: اضغط الزر لترسل طلباً إلى مشرف المنصة على واتساب، فيرسل لك كلمة مرور مؤقتة جديدة.<br><a class="btn wa" id="sForgotWa" target="_blank" rel="noopener" href="#">طلب كلمة مرور جديدة عبر واتساب</a><br>مشرف المنصة: افتح جدول Google، ومن قائمة «منصة الأول» اختر «إنشاء حساب المشرف أو تغيير كلمة مروره».</p>
  <p class="small"><a href="#login">الرجوع إلى صفحة الطالب</a></p>
 </div></section>`;
  const fwa=()=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent('السلام عليكم، أنا مدرب في منصة الأول ونسيت كلمة المرور.\nاسم المستخدم: '+($('sUser').value.trim()||'(اكتبه هنا)')+'\nأرجو إرسال كلمة مرور مؤقتة جديدة.')}`;
  $('sForgot').onclick=e=>{e.preventDefault();$('sForgotT').hidden=false;$('sForgotWa').href=fwa()};
  $('sForgotWa').onclick=()=>{$('sForgotWa').href=fwa()};
  $('sForm').onsubmit=async e=>{e.preventDefault();const u=$('sUser').value.trim(),p=$('sPass').value,er=$('sErr'),b=$('sGo');
    if(!u||!p){er.textContent='اكتب اسم المستخدم وكلمة المرور.';return}
    b.disabled=true;b.textContent='جارٍ التحقق...';er.textContent='';
    try{const j=await api('login',{username:u,password:p});if(!j.token||!j.user)throw new Error('الخادم ما زال يعمل بالنسخة القديمة من سكربت Google. في Apps Script اختر: نشر ← إدارة عمليات النشر ← القلم ← إصدار جديد ← نشر، ثم حاول مرة أخرى.');tmpPass=j.user.mustChange?p:'';staffSave({token:j.token,user:j.user});paintHeader();SF={tab:'res',rows:null,users:null,edit:null,f:{track:'',test:'',q:''},stu:null,stf:{q:'',city:'',grade:'',status:'',track:'',verified:'',page:1,per:25},stuEdit:null,live:null,bcastEdit:null};staffView()}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='دخول'}};
  $('sUser').focus()}

function staffPanel(){const s=staffS(),u=s.user,adm=isAdmin();
  $('view').innerHTML=`<section class="band staff"><div class="wrap">
   <div class="shead"><div><h1>${adm?'لوحة المشرف':'لوحة المدرب'}</h1><p class="small">${esc(u.name)} (<span dir="ltr">${esc(u.username)}</span>)${adm?' · كل المواد':' · '+esc(u.tracks.join('، '))}</p></div>
    <div class="row"><button id="sPw">تغيير كلمة المرور</button><button id="sOut">خروج</button></div></div>
   <div class="stabs" role="tablist"><button role="tab" data-tab="res" class="${SF.tab==='res'?'on':''}">نتائج الطلاب</button><button role="tab" data-tab="bank" class="${SF.tab==='bank'?'on':''}">بنك الأسئلة</button><button role="tab" data-tab="bld" class="${SF.tab==='bld'?'on':''}">بناء الاختبارات</button><button role="tab" data-tab="vid" class="${SF.tab==='vid'?'on':''}">الشروحات</button><button role="tab" data-tab="pdf" class="${SF.tab==='pdf'?'on':''}">ملفات PDF</button><button role="tab" data-tab="live" class="${SF.tab==='live'?'on':''}">🔴 البث المباشر</button><button role="tab" data-tab="stu" class="${SF.tab==='stu'?'on':''}">حسابات الطلاب${SF.stu&&SF.stu.students.some(x=>x.status==='بانتظار التفعيل')?' ('+ar(SF.stu.students.filter(x=>x.status==='بانتظار التفعيل').length)+' بانتظار التفعيل)':''}</button>${adm?`<button role="tab" data-tab="news" class="${SF.tab==='news'?'on':''}">📰 أخبار المنصة</button>`:''}${adm?`<button role="tab" data-tab="pricing" class="${SF.tab==='pricing'?'on':''}">الأسعار والاشتراكات</button>`:''}${adm?`<button role="tab" data-tab="usr" class="${SF.tab==='usr'?'on':''}">المدربون والصلاحيات</button>`:''}</div>
   <div id="sBody"></div></div></section>`;
  $('sOut').onclick=async()=>{try{await api('logout')}catch(e){}staffSave(null);paintHeader();go('login')};
  $('sPw').onclick=passForm;
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{SF.tab=b.dataset.tab;SF.edit=null;SF.bedit=null;SF.eedit=null;SF.stuEdit=null;SF.bcastEdit=null;SF.pdfEdit=null;SF.newsEdit=null;staffPanel()});
  if(adm&&SF.tab==='usr')usersTab();else if(SF.tab==='live')liveTab();else if(SF.tab==='vid')vidTab();else if(SF.tab==='pdf')pdfTab();else if(SF.tab==='news')newsTab();else if(SF.tab==='pricing')pricingTab();else if(SF.tab==='bank')bankTab();else if(SF.tab==='bld')examsTab();else if(SF.tab==='stu')studentsTab();else resultsTab()}

function staffErr(m){$('sBody').innerHTML=`<div class="card"><p class="err">${esc(m)}</p>${staffS()?'<button id="sRetry">إعادة المحاولة</button>':'<button id="sRe">تسجيل الدخول</button>'}</div>`;
  const a=$('sRetry'),b=$('sRe');if(a)a.onclick=()=>{SF.rows=SF.users=SF.stu=null;staffPanel()};if(b)b.onclick=()=>staffView()}

async function resultsTab(){const B=$('sBody');
  if(!SF.rows){B.innerHTML='<p class="loading">جارٍ تحميل النتائج...</p>';try{SF.rows=(await api('results')).rows}catch(e){return staffErr(e.message)}}
  const u=staffS().user,tracks=isAdmin()?[...new Set([...allTrackNames(),...SF.rows.map(r=>r.track)])]:u.tracks,f=SF.f;
  const inTr=SF.rows.filter(r=>!f.track||r.track===f.track),testsL=[...new Set(inTr.map(r=>r.test))];
  if(f.test&&!testsL.includes(f.test))f.test='';
  const q=f.q.trim(),rows=inTr.filter(r=>(!f.test||r.test===f.test)&&(!q||r.name.includes(q)||toEn(r.phone).includes(toEn(q))));
  const pcts=rows.map(r=>Number(r.pct)).filter(n=>!isNaN(n)),avg=pcts.length?Math.round(pcts.reduce((a,b)=>a+b,0)/pcts.length):null,stu=new Set(rows.map(r=>r.phone||r.name)).size;
  B.innerHTML=`<div id="dashBox"></div>${isAdmin()?'<div class="row" style="margin-bottom:12px"><button id="dashBackup">نسخة احتياطية (JSON)</button><span class="small">تنزيل بيانات المنصة كاملة من الخادم في ملف واحد.</span></div>':''}<div class="sfilter">
    <label>المادة<select id="fTr"><option value="">${isAdmin()?'كل المواد':'كل موادي'}</option>${tracks.map(t=>`<option ${t===f.track?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <label>الاختبار<select id="fTe"><option value="">كل الاختبارات</option>${testsL.map(t=>`<option ${t===f.test?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <label>بحث بالاسم أو الجوال<input id="fQ" value="${esc(f.q)}"></label>
    <div class="row"><button id="fRe">تحديث</button><button class="pri" id="fX" ${rows.length?'':'disabled'}>تنزيل ملف Excel</button></div></div>
   <p class="small">${rows.length?`${ar(rows.length)} نتيجة لـ ${ar(stu)} طالب${avg!=null?` · متوسط النسبة ${ar(avg)}٪`:''}`:'لا توجد نتائج مطابقة.'}</p>
   ${rows.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>التاريخ</th><th>الطالب</th><th>الجوال</th><th>الصف</th><th>المادة</th><th>الاختبار</th><th>الدرجة</th><th>النسبة</th><th>المدة</th><th>وحدات ضعيفة</th></tr></thead><tbody>
    ${rows.slice(0,500).map(r=>`<tr><td dir="ltr">${esc(r.time)}</td><td>${esc(r.name)}${/انتهى/.test(r.event)?' <small class="small">(انتهى الوقت)</small>':''}</td><td dir="ltr">${esc(r.phone)}</td><td>${esc(r.cls)}</td><td>${esc(r.track)}</td><td>${esc(r.test)}</td><td dir="ltr">${esc(r.score)}</td><td>${r.pct===''?'':esc(r.pct)+'٪'}</td><td>${esc(r.minutes)}</td><td>${esc(r.weak)}</td></tr>`).join('')}
   </tbody></table></div>${rows.length>500?'<p class="small">يظهر هنا أحدث ٥٠٠ نتيجة، والملف المنزَّل فيه كل النتائج المطابقة.</p>':''}`:''}`;
  dashSummary();
  $('fTr').onchange=e=>{f.track=e.target.value;f.test='';resultsTab()};
  $('fTe').onchange=e=>{f.test=e.target.value;resultsTab()};
  $('fQ').oninput=e=>{f.q=e.target.value;clearTimeout(SF.qt);SF.qt=setTimeout(()=>{resultsTab();const i=$('fQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
  $('fRe').onclick=()=>{SF.rows=null;resultsTab()};
  $('fX').onclick=()=>exportCSV(rows)}

function exportCSV(rows){const H=['التاريخ والوقت','الحدث','اسم الطالب','الجوال','الصف أو المدرسة','المادة','الاختبار','الدرجة','النسبة ٪','المدة (دقيقة)','وحدات ضعيفة'];
  const c=v=>{v=String(v??'');if(/^[=+\-@]/.test(v)&&isNaN(+v))v="'"+v;return /[",\n;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const L=[H,...rows.map(r=>[r.time,r.event,r.name,r.phone?'="'+r.phone.replace(/^'/,'')+'"':'',r.cls,r.track,r.test,r.score?'="'+r.score+'"':'',r.pct,r.minutes,r.weak])].map(a=>a.map((v,i)=>(i===3||i===7)&&String(v).startsWith('="')?v:c(v)).join(','));
  const blob=new Blob(['\uFEFF'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');
  const f=SF.f,d=new Date(),ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  a.href=URL.createObjectURL(blob);a.download=`نتائج ${f.track||'منصة الأول'} ${ds}.csv`.replace(/[\\/:*?"<>|،]/g,' ').replace(/\s+/g,' ');document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}

async function usersTab(){const B=$('sBody');
  if(!SF.users){B.innerHTML='<p class="loading">جارٍ تحميل المستخدمين...</p>';try{SF.users=(await api('users')).users}catch(e){return staffErr(e.message)}}
  const me=staffS().user.username.toLowerCase();
  B.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><p class="small" style="margin:0">المدرب يرى نتائج المواد المحددة له فقط، والمشرف يرى كل المواد ويدير الحسابات.</p><button class="pri" id="uNew">إضافة مدرب</button></div>
   <div id="uForm"></div>
   <div class="tscroll"><table class="stbl"><thead><tr><th>الاسم</th><th>اسم المستخدم</th><th>الجوال</th><th>الدور</th><th>المواد</th><th>الحالة</th><th>آخر دخول</th><th></th></tr></thead><tbody>
   ${SF.users.map((x,i)=>`<tr class="${x.active?'':'off'}"><td>${esc(x.name)}</td><td dir="ltr">${esc(x.username)}</td><td dir="ltr">${esc(x.phone||'')}</td><td>${esc(x.role)}${x.mustChange?' <small class="small">(لم يغيّر المؤقتة)</small>':''}</td><td>${x.role==='مشرف'?'كل المواد':esc(x.tracks.join('، '))}</td><td>${x.active?'نشط':'موقوف'}</td><td dir="ltr">${esc(x.last)}</td><td><button class="sm" data-u="${i}">تعديل</button>${x.username.toLowerCase()!==me?` <button class="sm" data-rs="${i}">كلمة مرور جديدة</button> <button class="sm" data-tg="${i}">${x.active?'إيقاف':'تفعيل'}</button> <button class="sm" data-del="${i}">حذف</button>`:''}</td></tr>`).join('')}
   </tbody></table></div>`;
  $('uNew').onclick=()=>{SF.edit={isNew:true,username:'',name:'',role:'مدرب',tracks:[],active:true};userForm()};
  B.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{SF.edit=Object.assign({isNew:false},SF.users[+b.dataset.u]);userForm()});
  B.querySelectorAll('[data-tg]').forEach(b=>b.onclick=async()=>{const x=SF.users[+b.dataset.tg];b.disabled=true;
    try{await api('saveUser',{user:Object.assign({},x,{isNew:false,active:!x.active,password:''})});SF.users=null;refreshTeam(true);usersTab()}catch(e){b.disabled=false;modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}});
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const x=SF.users[+b.dataset.del];
    modal(`<h3>حذف ${esc(x.name)}</h3><p>سيُحذف الحساب نهائياً، ويختفي اسمه من فريق المدربين في الصفحة الرئيسية. نتائج الطلاب لا تتأثر. إذا أردت منعه مؤقتاً فاستعمل «إيقاف» بدلاً من الحذف.</p>`,[['رجوع'],['حذف','pri',async()=>{try{await api('deleteUser',{username:x.username});SF.users=null;refreshTeam(true);usersTab()}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  B.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const x=SF.users[+b.dataset.rs];
    modal(`<h3>إعادة تعيين كلمة المرور</h3><p>ستُنشأ كلمة مرور مؤقتة جديدة لـ ${esc(x.name)}، وتتوقف كلمته الحالية. ترسلها له على واتساب، ويغيّرها عند دخوله.</p>`,[['رجوع'],['إعادة التعيين','pri',async()=>{
      const pass=genPass();try{const j=await api('saveUser',{user:Object.assign({},x,{isNew:false,password:pass})});SF.users=null;await usersTab();credCard(j.user,pass,false)}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  if(SF.edit)userForm()}

function userForm(){const v=SF.edit,box=$('uForm'),me=staffS().user.username.toLowerCase(),self=!v.isNew&&v.username.toLowerCase()===me;
  box.innerHTML=`<form class="card ufm" id="uF" novalidate><h3>${v.isNew?'إضافة مدرب':'تعديل حساب '+esc(v.name)}</h3>
   <div class="form">
    <label>الاسم كما يظهر<input id="uName" value="${esc(v.name)}" placeholder="أ. الاسم"></label>
    <label>اسم المستخدم (إنجليزي)<input id="uUser" dir="ltr" value="${esc(v.username)}" ${v.isNew?'':'readonly'} autocapitalize="off" spellcheck="false" placeholder="ahmed.d"></label>
    <label>جوال المدرب (لإرسال بيانات الدخول على واتساب)<input id="uPhone" type="tel" dir="ltr" value="${esc(v.phone||'')}" placeholder="05xxxxxxxx"></label>
    <label>${v.isNew?'كلمة المرور المؤقتة':'كلمة مرور مؤقتة جديدة'}<span class="row" style="flex-wrap:nowrap;gap:6px"><input id="uPass" dir="ltr" autocomplete="off" value="${v.isNew?genPass():''}" placeholder="${v.isNew?'':'اتركها فارغة لتبقى كما هي'}"><button type="button" class="sm" id="uGen">${v.isNew?'كلمة أخرى':'إنشاء'}</button></span></label>
    <label>الدور<select id="uRole" ${self?'disabled':''}><option ${v.role==='مدرب'?'selected':''}>مدرب</option><option ${v.role==='مشرف'?'selected':''}>مشرف</option></select></label>
   </div>
   <fieldset class="utr" id="uTr" ${v.role==='مشرف'?'hidden':''}><legend>المواد التي يرى نتائجها</legend>${allTrackNames().map(t=>`<label><input type="checkbox" value="${esc(t)}" ${v.tracks.includes(t)?'checked':''}> ${esc(t)}</label>`).join('')}</fieldset>
   <label class="uact"><input type="checkbox" id="uAct" ${v.active?'checked':''} ${self?'disabled':''}> الحساب نشط</label>
   <label class="uact" id="uShowL" ${v.role==='مشرف'?'hidden':''}><input type="checkbox" id="uShow" ${v.show!==false?'checked':''}> يظهر اسمه ومادته في فريق المدربين بالصفحة الرئيسية</label>
   <p class="small">بعد الحفظ يظهر زر يرسل للمدرب على واتساب رابط الدخول واسم المستخدم وكلمة المرور المؤقتة. وعند أول دخول تطلب منه المنصة كلمة مرور جديدة.</p>
   <p class="small err" id="uErr" role="alert"></p>
   <div class="row"><button type="button" id="uCancel">إلغاء</button><button class="pri" type="submit" id="uSave">حفظ</button></div></form>`;
  $('uRole').onchange=e=>{$('uTr').hidden=$('uShowL').hidden=e.target.value==='مشرف'};
  $('uGen').onclick=()=>{$('uPass').value=genPass()};
  $('uCancel').onclick=()=>{SF.edit=null;box.innerHTML=''};
  $('uF').onsubmit=async e=>{e.preventDefault();const b=$('uSave'),er=$('uErr');
    const user={isNew:v.isNew,username:$('uUser').value.trim(),name:$('uName').value.trim(),role:$('uRole').value,tracks:[...box.querySelectorAll('#uTr input:checked')].map(i=>i.value),active:$('uAct').checked,show:$('uShow').checked,password:$('uPass').value.trim(),phone:$('uPhone').value.trim()};
    if(user.phone&&!normPhone(user.phone)){er.textContent='رقم الجوال يبدأ بـ 05 ويتكون من 10 أرقام.';return}
    if(user.role==='مشرف')user.tracks=[];
    if(!user.name){er.textContent='اكتب الاسم.';return}
    if(!/^[A-Za-z0-9._-]{3,30}$/.test(user.username)){er.textContent='اسم المستخدم من 3 إلى 30 حرفاً إنجليزياً أو رقماً، بدون مسافات.';return}
    if(user.role==='مدرب'&&!user.tracks.length){er.textContent='اختر مادة واحدة على الأقل.';return}
    if(v.isNew&&!user.password){er.textContent='اكتب كلمة مرور للمدرب.';return}
    if(user.password&&user.password.length<6){er.textContent='كلمة المرور 6 أحرف على الأقل.';return}
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.textContent='';
    const self=!v.isNew&&user.username.toLowerCase()===me;
    try{const j=await api('saveUser',{user});SF.edit=null;SF.users=null;refreshTeam(true);await usersTab();if(user.password&&!self)credCard(j.user,user.password,v.isNew)}catch(x){er.textContent=x.message;b.disabled=false;b.textContent='حفظ'}};
  box.scrollIntoView({block:'nearest'});$(v.isNew?'uName':'uPass').focus()}

function credCard(u,pass,isNew){const msg=credMsg(u,pass,isNew),ph=normPhone(u.phone),wa=`https://wa.me/${ph?'966'+ph.slice(1):''}?text=${encodeURIComponent(msg)}`;
  $('uForm').innerHTML=`<div class="card ufm cred"><h3>${isNew?'تمت إضافة '+esc(u.name):'تم تغيير كلمة مرور '+esc(u.name)}</h3>
   <p>أرسل له بيانات الدخول. كلمة المرور مؤقتة، وتطلب منه المنصة تغييرها عند أول دخول. لن تظهر هذه الكلمة مرة أخرى بعد إغلاق هذه الرسالة.</p>
   <pre class="credmsg">${esc(msg)}</pre>
   <div class="row"><a class="btn wa" id="cWa" href="${wa}" target="_blank" rel="noopener">${ph?'إرسال على واتساب إلى '+ar(ph):'إرسال على واتساب'}</a><button type="button" id="cCopy">نسخ الرسالة</button><button type="button" id="cClose">إغلاق</button></div>
   ${ph?'':'<p class="small">لم يُكتب جوال للمدرب، فسيطلب منك واتساب اختيار جهة الاتصال.</p>'}</div>`;
  $('cCopy').onclick=async()=>{try{await navigator.clipboard.writeText(msg);$('cCopy').textContent='تم النسخ'}catch(e){$('cCopy').textContent='انسخ النص يدوياً'}};
  $('cClose').onclick=()=>{$('uForm').innerHTML=''};
  $('uForm').scrollIntoView({block:'nearest'})}

function passForm(){const m=$('modal');
  m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="pwT"><form class="card" id="pwF" novalidate><h3 id="pwT">تغيير كلمة المرور</h3>
   <div class="form"><label>كلمة المرور الحالية<input id="pwO" type="password" dir="ltr" autocomplete="current-password"></label><label>كلمة المرور الجديدة<input id="pwN" type="password" dir="ltr" autocomplete="new-password"></label></div>
   <p class="small err" id="pwE" role="alert"></p><div class="row"><button type="button" id="pwC">إلغاء</button><button class="pri" type="submit" id="pwS">حفظ</button></div></form></div>`;
  $('pwC').onclick=()=>m.innerHTML='';
  $('pwF').onsubmit=async e=>{e.preventDefault();const o=$('pwO').value,n=$('pwN').value,er=$('pwE'),b=$('pwS');
    if(n.length<6){er.textContent='كلمة المرور الجديدة 6 أحرف على الأقل.';return}
    b.disabled=true;try{await api('password',{old:o,password:n});m.innerHTML='';modal('<p>تم تغيير كلمة المرور.</p>',[['حسناً','pri']])}catch(x){er.textContent=x.message;b.disabled=false}};
  $('pwO').focus()}


/* حسابات الطلاب في لوحة الطاقم: قاعدة بيانات قابلة للبحث والتصفية والتصدير.
   الحساب الجديد يُفعَّل تلقائياً ويبدأ الطالب فوراً، وتوثيق الجوال اختياري بمطابقة
   رمز التحقق ورقم مرسل واتساب. المشرف يقدر يرجع للتفعيل اليدوي أو يفعّل كل المنتظرين.
   الإنشاء اليدوي وتعديل البيانات وإعادة تعيين كلمة المرور للمشرف فقط. */
const stuStatusBadge=st=>`<span class="bdg ${st==='نشط'?'ok':st==='بانتظار التفعيل'?'warn':'bad'}">${esc(st)}</span>`;
const stuVerifyBadge=x=>x.verified?'<span class="bdg ok">موثّق ✓</span>':'<span class="bdg warn">غير موثّق</span>';
async function studentsTab(){const B=$('sBody');
  if(!SF.stu){B.innerHTML='<p class="loading">جارٍ تحميل حسابات الطلاب...</p>';
    try{SF.stu=await api('studentAccounts')}catch(e){return staffErr(e.message)}}
  const adm=isAdmin(),f=SF.stf,all=SF.stu.students||[];
  const cities=[...new Set(all.map(x=>x.city).filter(Boolean))].sort();
  const q=normAr(f.q);
  const rows=all.filter(x=>(!f.city||x.city===f.city)&&(!f.grade||x.grade===f.grade)&&(!f.status||x.status===f.status)&&(!f.track||x.track===f.track)&&(!f.verified||(f.verified==='موثّق')===!!x.verified)
    &&(!q||normAr(x.name).includes(q)||x.username.includes(f.q.trim().toLowerCase())||toEn(x.phone).includes(toEn(f.q))||toEn(x.parentPhone||'').includes(toEn(f.q))||normAr(x.city||'').includes(q)));
  if(![25,50,100].includes(f.per))f.per=25;
  const pages=Math.max(1,Math.ceil(rows.length/f.per));
  if(!(f.page>=1))f.page=1; if(f.page>pages)f.page=pages;
  const pageRows=rows.slice((f.page-1)*f.per,f.page*f.per);
  const from=rows.length?(f.page-1)*f.per+1:0,to=Math.min(rows.length,f.page*f.per);
  const pager=pos=>rows.length?`<nav class="stupager" aria-label="تنقل بين صفحات الطلاب"><button class="sm" data-st-page="1" ${f.page<=1?'disabled':''}>الأولى</button><button class="sm" data-st-page="${f.page-1}" ${f.page<=1?'disabled':''}>السابق</button><span>صفحة <b>${ar(f.page)}</b> من <b>${ar(pages)}</b> — عرض ${ar(from)}–${ar(to)} من ${ar(rows.length)}</span><button class="sm" data-st-page="${f.page+1}" ${f.page>=pages?'disabled':''}>التالي</button><button class="sm" data-st-page="${pages}" ${f.page>=pages?'disabled':''}>الأخيرة</button><label class="small">في الصفحة <select id="stPer${pos}">${[25,50,100].map(n=>`<option value="${n}" ${n===f.per?'selected':''}>${ar(n)}</option>`).join('')}</select></label></nav>`:'';
  const pend=all.filter(x=>x.status==='بانتظار التفعيل').length;
  const chip=(label,n,attr,val)=>`<button type="button" class="countchip" data-chip="${attr}" data-val="${esc(val)}">${esc(label)} <b>${ar(n)}</b></button>`;
  B.innerHTML=`
   <div class="stats">
    <div class="stat"><b>${ar(all.length)}</b><span>حساب طالب</span></div>
    <div class="stat"><b>${ar(pend)}</b><span>بانتظار التفعيل</span></div>
    <div class="stat"><b>${ar(all.filter(x=>x.status==='نشط').length)}</b><span>حساب نشط</span></div>
    <div class="stat"><b>${ar(all.filter(x=>x.verified).length)}</b><span>جوال موثّق</span></div>
    <div class="stat"><b>${ar(all.filter(x=>!x.verified).length)}</b><span>غير موثّق بعد</span></div>
    <div class="stat"><b>${ar(SF.stu.legacy||0)}</b><span>طالب قديم بلا حساب بعد</span></div>
   </div>
   <div class="resume"><p>وضع تفعيل الحسابات الجديدة: <b>${SF.stu.activationMode==='manual'?'تفعيل يدوي (ينتظر الطالب حتى تفعّله)':'تفعيل تلقائي (يبدأ الطالب فوراً دون انتظار)'}</b>. التوثيق بالواتساب اختياري في الحالتين، والحساب غير الموثّق يعمل وموسوم عندك هنا.</p>
   ${adm?`<div class="row"><button class="${SF.stu.activationMode==='manual'?'':'pri'}" id="stModeAuto">تفعيل تلقائي</button><button class="${SF.stu.activationMode==='manual'?'pri':''}" id="stModeManual">تفعيل يدوي</button></div>`:''}</div>
   ${pend?`<div class="resume"><p>لديك ${ar(pend)} حساباً بانتظار التفعيل.</p><div class="row"><button class="gold" id="stPend">عرض المنتظرين فقط</button><button class="pri" id="stBulk">تفعيل كل المنتظرين</button></div></div>`:''}
   <div class="countrow"><span class="small">حسب المدينة:</span>${(SF.stu.byCity||[]).slice(0,10).map(c=>chip(c.name,c.n,'city',c.name)).join('')}</div>
   <div class="countrow"><span class="small">حسب الصف:</span>${(SF.stu.byGrade||[]).map(c=>chip(c.name,c.n,'grade',c.name)).join('')}</div>
   <div class="countrow"><span class="small">حسب المسار:</span>${(SF.stu.byTrack||[]).map(c=>chip(c.name,c.n,'track',c.name)).join('')}</div>
   <div class="sfilter">
    <label>بحث بالاسم أو اسم المستخدم أو الجوال<input id="stQ" value="${esc(f.q)}"></label>
    <label>المدينة<select id="stCity"><option value="">كل المدن</option>${cities.map(c=>`<option ${c===f.city?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
    <label>الصف<select id="stGrade"><option value="">كل الصفوف</option>${STUDENT_GRADES.map(g=>`<option ${g===f.grade?'selected':''}>${g}</option>`).join('')}</select></label>
    <label>المسار<select id="stTrack"><option value="">كل المسارات</option>${STUDY_TRACKS.map(t=>`<option ${t.label===f.track?'selected':''}>${t.label}</option>`).join('')}</select></label>
    <label>توثيق الجوال<select id="stVerified"><option value="">الكل</option>${['موثّق','غير موثّق'].map(g=>`<option ${g===f.verified?'selected':''}>${g}</option>`).join('')}</select></label>
    <label>الحالة<select id="stStatus"><option value="">كل الحالات</option>${['بانتظار التفعيل','نشط','مرفوض','موقوف'].map(g=>`<option ${g===f.status?'selected':''}>${g}</option>`).join('')}</select></label>
    <div class="row"><button id="stClear">مسح البحث والفلاتر</button><button id="stRe">تحديث</button><button class="pri" id="stX" ${rows.length?'':'disabled'}>تنزيل ملف Excel</button>${adm?'<button class="gold" id="stNew">إنشاء حساب طالب</button>':''}</div>
   </div>
   <p class="small">${rows.length?ar(rows.length)+' حساباً مطابقاً':'لا توجد حسابات مطابقة.'} أرقام الجوال والمدينة تظهر للطاقم فقط.</p>
   <div id="stForm"></div>
   ${pager('T')}
   ${rows.length?`<div class="stuwrap"><div class="stutopscroll" id="stTopScroll" tabindex="0" aria-label="شريط تمرير أفقي علوي لجدول الطلاب"><div id="stTopInner"></div></div><div class="tscroll stuscroll" id="stScroll" tabindex="0" aria-label="جدول حسابات الطلاب، مرّر أفقياً لعرض باقي الأعمدة"><table class="stbl stutbl" id="stTable"><thead><tr><th>الطالب</th><th>اسم المستخدم</th><th>الجوال</th><th>جوال ولي الأمر</th><th>الصف</th><th>المدينة</th><th>المسار</th><th>الحالة</th><th>التوثيق</th><th>رمز التحقق</th><th>التسجيل</th><th>الاختبارات</th><th>آخر نتيجة</th><th>آخر دخول</th><th>إجراءات</th></tr></thead><tbody>
    ${pageRows.map(x=>{const i=all.indexOf(x);return `<tr class="${x.status==='نشط'?'':'off'}">
     <td data-l="الطالب" class="stuname">${esc(x.name)}${x.mustChange?' <small class="small">(لم يغيّر المؤقتة)</small>':''}</td>
     <td data-l="اسم المستخدم" dir="ltr">${esc(x.username)}</td><td data-l="الجوال" dir="ltr">${esc(x.phone)}</td><td data-l="جوال ولي الأمر" dir="ltr">${esc(x.parentPhone||'—')}</td><td data-l="الصف">${esc(x.grade)}</td><td data-l="المدينة">${esc(x.city)}</td><td data-l="المسار">${esc(x.track||'قدرات وتحصيلي')}</td>
     <td data-l="الحالة">${stuStatusBadge(x.status)}${x.isNew?' <span class="bdg">جديد</span>':''}</td><td data-l="التوثيق">${stuVerifyBadge(x)}</td><td data-l="رمز التحقق" dir="ltr">${x.code?'<b>'+esc(x.code)+'</b>':'—'}</td>
     <td data-l="التسجيل" dir="ltr">${esc(x.registered)}</td><td data-l="الاختبارات">${ar(x.tests)}</td>
     <td data-l="آخر نتيجة">${x.lastPct==null?'—':ar(x.lastPct)+'٪'}${x.lastTest?'<br><small class="small">'+esc(x.lastTest)+'</small>':''}</td>
     <td data-l="آخر دخول" dir="ltr">${esc(x.lastLogin||'—')}</td>
     <td data-l="إجراءات" class="stacts">
      ${x.status!=='نشط'?`<button class="sm" data-st-act="${i}">تفعيل</button>`:''}
      ${x.status==='بانتظار التفعيل'?`<button class="sm" data-st-rej="${i}">رفض</button>`:''}
      ${x.status==='نشط'?`<button class="sm" data-st-off="${i}">إيقاف</button>`:''}
      ${!x.verified?`<button class="sm" data-st-verify="${i}">توثيق</button>`:`<button class="sm" data-st-unverify="${i}">إلغاء التوثيق</button>`}
      ${adm?`<button class="sm" data-st-del="${i}">حذف</button>`:''}
      <a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/${'966'+x.phone.slice(1)}?text=${encodeURIComponent(stuWaMsg(x))}">واتساب</a>
      ${adm?`<button class="sm" data-st-edit="${i}">تعديل</button> <button class="sm" data-st-reset="${i}">كلمة مرور جديدة</button>`:''}
     </td></tr>`}).join('')}
   </tbody></table></div></div>${pager('B')}`:''}`;
  const rerender=keepFocus=>{studentsTab().then(()=>{if(keepFocus){const i=$('stQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)}})};
  B.querySelectorAll('[data-st-page]').forEach(b=>b.onclick=()=>{f.page=Math.min(pages,Math.max(1,+b.dataset.stPage||1));rerender();const w=B.querySelector('.stuwrap');if(w)w.scrollIntoView({block:'start'})});
  ['stPerT','stPerB'].forEach(id=>{const el=$(id);if(el)el.onchange=e=>{f.per=+e.target.value;f.page=1;rerender()}});
  $('stClear').onclick=()=>{Object.assign(f,{q:'',city:'',grade:'',status:'',track:'',verified:'',page:1});rerender()};
  const sc=$('stScroll'),ts=$('stTopScroll'),ti=$('stTopInner'),tb=$('stTable');
  if(sc&&ts&&ti&&tb){const syncW=()=>{ti.style.width=tb.scrollWidth+'px';ts.scrollLeft=sc.scrollLeft};syncW();requestAnimationFrame(syncW);
    let lock=false;ts.onscroll=()=>{if(lock)return;lock=true;sc.scrollLeft=ts.scrollLeft;requestAnimationFrame(()=>lock=false)};
    sc.onscroll=()=>{if(lock)return;lock=true;ts.scrollLeft=sc.scrollLeft;requestAnimationFrame(()=>lock=false)}}
  $('stQ').oninput=e=>{f.q=e.target.value;f.page=1;clearTimeout(SF.stqt);SF.stqt=setTimeout(()=>rerender(true),300)};
  $('stCity').onchange=e=>{f.city=e.target.value;f.page=1;rerender()};
  $('stGrade').onchange=e=>{f.grade=e.target.value;f.page=1;rerender()};
  $('stStatus').onchange=e=>{f.status=e.target.value;f.page=1;rerender()};
  $('stTrack').onchange=e=>{f.track=e.target.value;f.page=1;rerender()};
  B.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{f[b.dataset.chip]=f[b.dataset.chip]===b.dataset.val?'':b.dataset.val;f.page=1;rerender()});
  const pb=$('stPend');if(pb)pb.onclick=()=>{f.status='بانتظار التفعيل';f.page=1;rerender()};
  $('stVerified').onchange=e=>{f.verified=e.target.value;f.page=1;rerender()};
  const setMode=async(mode,btn)=>{btn.disabled=true;
    try{await api('studentActivationMode',{mode});SF.stu=null;studentsTab()}
    catch(e){btn.disabled=false;modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}};
  const ma=$('stModeAuto');if(ma)ma.onclick=()=>setMode('auto',ma);
  const mm=$('stModeManual');if(mm)mm.onclick=()=>modal('<h3>التفعيل اليدوي</h3><p>كل حساب جديد سيبقى «بانتظار التفعيل» ولن يبدأ الطالب حتى تفعّله أنت أو مدرب. الحسابات الحالية لا تتأثر.</p>',[['رجوع'],['تفعيل يدوي','pri',()=>setMode('manual',mm)]]);
  const bk=$('stBulk');if(bk)bk.onclick=()=>modal(`<h3>تفعيل كل المنتظرين</h3><p>سيُفعَّل ${ar(pend)} حساباً دفعة واحدة ويبدأ أصحابها فوراً. تبقى موسومة «غير موثّق» حتى تطابق رموزها مع رسائل واتساب.</p>`,
    [['رجوع'],['تفعيل الكل','pri',async()=>{try{const j=await api('studentBulkActivate');SF.stu=null;await studentsTab();
      modal(`<p>تم تفعيل ${ar(j.activated)} حساباً.</p>`,[['حسناً','pri']])}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]]);
  $('stRe').onclick=()=>{SF.stu=null;studentsTab()};
  $('stX').onclick=()=>exportStudentsCSV(rows);
  const nb=$('stNew');if(nb)nb.onclick=()=>{SF.stuEdit={isNew:true,name:'',username:'',phone:'',grade:'',city:'',track:'both'};studentForm()};
  const setStatus=async(x,status,btn,verified)=>{btn.disabled=true;
    try{await api('studentAccountStatus',{username:x.username,status,verified});SF.stu=null;studentsTab()}
    catch(e){btn.disabled=false;modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}};
  B.querySelectorAll('[data-st-act]').forEach(b=>b.onclick=()=>setStatus(all[+b.dataset.stAct],'نشط',b));
  B.querySelectorAll('[data-st-rej]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stRej];
    modal(`<h3>رفض حساب ${esc(x.name)}</h3><p>لن يستطيع الدخول بهذا الحساب. يبقى اسمه ورقمه في القاعدة، ويمكنك تفعيله لاحقاً إن تبيّن أنه طالب حقيقي.</p>`,
      [['رجوع'],['رفض الحساب','pri',()=>setStatus(x,'مرفوض',b)]])});
  B.querySelectorAll('[data-st-off]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stOff];
    modal(`<h3>إيقاف حساب ${esc(x.name)}</h3><p>سينتهي دخوله الحالي ولن يستطيع الدخول حتى تعيد تفعيله. نتائجه محفوظة.</p>`,
      [['رجوع'],['إيقاف الحساب','pri',()=>setStatus(x,'موقوف',b)]])});
  B.querySelectorAll('[data-st-verify]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stVerify];
    modal(`<h3>توثيق جوال ${esc(x.name)}</h3><p>تأكد أن رسالة واتساب جاءت من رقم الطالب ${esc(x.phone)} وفيها رمز التحقق <b dir="ltr">${esc(x.code||'')}</b>. بعد التوثيق يظهر حسابه «موثّق»${x.status==='بانتظار التفعيل'?' ويُفعَّل في الوقت نفسه':''}.</p>`,
      [['رجوع'],['توثيق','pri',()=>setStatus(x,'نشط',b,true)]])});
  B.querySelectorAll('[data-st-unverify]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stUnverify];setStatus(x,x.status,b,false)});
  B.querySelectorAll('[data-st-del]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stDel];
    modal(`<h3>حذف حساب ${esc(x.name)}</h3><p>سيُحذف الحساب نهائياً ولن يستطيع الدخول. نتائجه في السجل تبقى، وإن سجّل من جديد برقم جواله ارتبطت به. إن أردت منعه مؤقتاً فاستعمل «إيقاف» بدلاً من الحذف.</p>`,
      [['رجوع'],['حذف نهائي','pri',async()=>{try{await api('studentAccountDelete',{username:x.username});SF.stu=null;studentsTab()}
        catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  B.querySelectorAll('[data-st-edit]').forEach(b=>b.onclick=()=>{SF.stuEdit=Object.assign({isNew:false},all[+b.dataset.stEdit]);studentForm()});
  B.querySelectorAll('[data-st-reset]').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.stReset];
    modal(`<h3>إعادة تعيين كلمة المرور</h3><p>ستُنشأ كلمة مرور مؤقتة جديدة لـ ${esc(x.name)} وتتوقف كلمته الحالية وجلساته. ترسلها له على واتساب، ويغيّرها عند دخوله.</p>`,
      [['رجوع'],['إعادة التعيين','pri',async()=>{
        try{const j=await api('studentResetPassword',{username:x.username});SF.stu=null;await studentsTab();stuCredCard(j.student,j.tempPassword,false)}
        catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  if(SF.stuEdit)studentForm();
}
function stuWaMsg(x){
  if(x.status==='بانتظار التفعيل')return `السلام عليكم ${x.name}، حسابك في منصة الأول بانتظار التفعيل. أرسل رمز التحقق ${x.code||''} من هذا الرقم إلى واتساب مشرف المنصة حتى يُفعَّل حسابك (${x.username}).`;
  if(x.status==='نشط'&&!x.verified)return `السلام عليكم ${x.name}، حسابك في منصة الأول مفعَّل وتقدر تبدأ الاختبارات فوراً. اسم المستخدم: ${x.username}. ولتوثيق رقم جوالك اختيارياً أرسل رمز التحقق ${x.code||''} من هذا الرقم إلى واتساب مشرف المنصة.`;
  if(x.status==='نشط')return `السلام عليكم ${x.name}، حسابك في منصة الأول مفعَّل وموثّق. اسم المستخدم: ${x.username}، ويمكنك الدخول به أو برقم جوالك.`;
  return `السلام عليكم ${x.name}، بخصوص حسابك في منصة الأول (${x.username})، تواصل مع مشرف المنصة.`;
}
function stuCredMsg(x,pass,isNew){return `السلام عليكم ${x.name}\n${isNew?'تم إنشاء حسابك':'تم تغيير كلمة مرور حسابك'} في منصة الأول للقدرات والتحصيلي.\n\nرابط المنصة: ${location.href.split('#')[0]}#login\nاسم المستخدم: ${x.username}\nكلمة المرور المؤقتة: ${pass}${x.code?'\nرمز التحقق: '+x.code+'\nحسابك بانتظار التفعيل، أرسل رمز التحقق من جوالك إلى واتساب مشرف المنصة حتى يُفعَّل.':''}\n\nعند أول دخول ستطلب منك المنصة كتابة كلمة مرور جديدة خاصة بك.`}
function stuCredCard(x,pass,isNew){const msg=stuCredMsg(x,pass,isNew);
  const wa=`https://wa.me/${'966'+String(x.phone).slice(1)}?text=${encodeURIComponent(msg)}`;
  $('stForm').innerHTML=`<div class="card ufm cred"><h3>${isNew?'تم إنشاء حساب '+esc(x.name):'تم تغيير كلمة مرور '+esc(x.name)}</h3>
   <p>أرسل له بيانات الدخول على واتساب. كلمة المرور مؤقتة وتُغيَّر عند أول دخول، ولن تظهر مرة أخرى بعد إغلاق هذه الرسالة.</p>
   <pre class="credmsg">${esc(msg)}</pre>
   <div class="row"><a class="btn wa" href="${wa}" target="_blank" rel="noopener">إرسال على واتساب إلى الطالب</a><button type="button" id="scCopy">نسخ الرسالة</button><button type="button" id="scClose">إغلاق</button></div></div>`;
  $('scCopy').onclick=async()=>{try{await navigator.clipboard.writeText(msg);$('scCopy').textContent='تم النسخ'}catch(e){$('scCopy').textContent='انسخ النص يدوياً'}};
  $('scClose').onclick=()=>{$('stForm').innerHTML=''};
  $('stForm').scrollIntoView({block:'nearest'})}
function studentForm(){const v=SF.stuEdit,box=$('stForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="stF" novalidate><h3>${v.isNew?'إنشاء حساب طالب':'تعديل حساب '+esc(v.name)}</h3>
   <div class="form">
    <label>اسم الطالب<input id="stName" value="${esc(v.name)}" placeholder="الاسم الأول واسم الأب أو العائلة"></label>
    <label>اسم المستخدم (إنجليزي)<input id="stUser" dir="ltr" value="${esc(v.username)}" ${v.isNew?'':'readonly'} autocapitalize="off" spellcheck="false" placeholder="ahmed.2026"></label>
    <label>رقم الجوال (واتساب)<input id="stPhone" type="tel" dir="ltr" value="${esc(v.phone||'')}" placeholder="05xxxxxxxx"></label>
    <label>جوال ولي الأمر (واتساب)<input id="stParentPhone" type="tel" dir="ltr" value="${esc(v.parentPhone||'')}" placeholder="05xxxxxxxx"></label>
    <label>الصف الدراسي<select id="stGradeF">${gradeOptions(v.grade||'')}</select></label>
    <label>المدينة${cityField('stCityF',v.city||'')}</label>
    <label>المسار الدراسي<select id="stTrackF">${STUDY_TRACKS.map(t=>`<option value="${t.code}" ${normStudyTrack(v.track||'both')===t.code?'selected':''}>${t.label}</option>`).join('')}</select></label>
    <label>${v.isNew?'كلمة المرور المؤقتة':'كلمة مرور مؤقتة جديدة'}<span class="row" style="flex-wrap:nowrap;gap:6px"><input id="stPass" dir="ltr" autocomplete="off" value="${v.isNew?genPass()+'7':''}" placeholder="${v.isNew?'':'اتركها فارغة لتبقى كما هي'}"><button type="button" class="sm" id="stGen">${v.isNew?'كلمة أخرى':'إنشاء'}</button></span></label>
   </div>
   ${v.isNew?`<label class="uact"><input type="checkbox" id="stPending"> يبدأ بانتظار التفعيل عبر واتساب (بدونها يبدأ نشطاً لأنك أنشأته بنفسك)</label>
   <p class="small">إن كان لرقم الجوال نتائج سابقة في المنصة بلا حساب، سيرتبط الحساب بها تلقائياً. بعد الحفظ يظهر زر يرسل للطالب بيانات الدخول على واتساب، ويغيّر كلمة المرور المؤقتة عند أول دخول.</p>`:''}
   <p class="small err" id="stErr" role="alert"></p>
   <div class="row"><button type="button" id="stCancel">إلغاء</button><button class="pri" type="submit" id="stSave">حفظ</button></div></form>`;
  bindCityPicker('stCityF');
  $('stGen').onclick=()=>{$('stPass').value=genPass()+'7'};
  $('stCancel').onclick=()=>{SF.stuEdit=null;box.innerHTML=''};
  $('stF').onsubmit=async e=>{e.preventDefault();
    const b=$('stSave'),er=$('stErr');
    const student={isNew:v.isNew,name:$('stName').value.trim().replace(/\s+/g,' '),
      username:$('stUser').value.trim().toLowerCase(),phone:normPhone($('stPhone').value),parentPhone:normPhone($('stParentPhone').value),
      grade:$('stGradeF').value,city:cityOf($('stCityF').value),track:$('stTrackF').value,password:$('stPass').value.trim(),
      pending:v.isNew&&$('stPending').checked};
    const fail=(m,id)=>{er.textContent=m;id&&$(id).focus()};
    if(!nameOK(student.name))return fail('اكتب اسم الطالب: الاسم الأول واسم الأب أو العائلة على الأقل.','stName');
    if(!/^[a-z0-9._-]{4,30}$/.test(student.username))return fail('اسم المستخدم من 4 إلى 30 حرفاً إنجليزياً صغيراً أو رقماً، بدون مسافات.','stUser');
    if(!student.phone)return fail('اكتب رقم جوال سعودي صحيحاً يبدأ بـ 05.','stPhone');
    if($('stParentPhone').value.trim()&&!student.parentPhone)return fail('اكتب جوال ولي الأمر السعودي صحيحاً يبدأ بـ 05.','stParentPhone');
    if(!student.grade)return fail('اختر الصف الدراسي.','stGradeF');
    if(!student.city)return fail('اختر المدينة من القائمة.','stCityF');
    if(v.isNew&&!passOKClient(student.password))return fail('كلمة المرور 8 أحرف على الأقل، وفيها حرف ورقم.','stPass');
    if(!v.isNew&&student.password&&!passOKClient(student.password))return fail('كلمة المرور 8 أحرف على الأقل، وفيها حرف ورقم.','stPass');
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.textContent='';
    try{const j=await api('studentAccountSave',{student});SF.stuEdit=null;SF.stu=null;await studentsTab();
      if(student.password)stuCredCard(j.student,student.password,v.isNew)}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='حفظ'}};
  box.scrollIntoView({block:'nearest'});$(v.isNew?'stName':'stPass').focus()}
function exportStudentsCSV(rows){
  const H=['اسم الطالب','اسم المستخدم','الجوال','جوال ولي الأمر','الصف','المدينة','المسار','الحالة','توثيق الجوال','تاريخ التسجيل','عدد الاختبارات','آخر اختبار','آخر نتيجة ٪','آخر دخول'];
  const c=v=>{v=String(v??'');if(/^[=+\-@]/.test(v)&&isNaN(+v))v="'"+v;return /[",\n;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const L=[H,...rows.map(x=>[x.name,x.username,'="'+x.phone+'"',x.parentPhone?'="'+x.parentPhone+'"':'',x.grade,x.city,x.track||'قدرات وتحصيلي',x.status,x.verified?'موثّق':'غير موثّق',x.registered,x.tests,x.lastTest,x.lastPct==null?'':x.lastPct,x.lastLogin])]
    .map(a=>a.map((v,i)=>(i===2||i===3)&&String(v).startsWith('="')?v:c(v)).join(','));
  const blob=new Blob(['\uFEFF'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');
  const d=new Date(),ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  a.href=URL.createObjectURL(blob);a.download=`حسابات طلاب منصة الأول ${ds}.csv`;
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}

/* الشروحات في لوحة المشرف والمدرب */
async function vidTab(){const B=$('sBody'),u=staffS().user,tracks=isAdmin()?allTrackNames():u.tracks;
  if(!SF.vtrack||!tracks.includes(SF.vtrack))SF.vtrack=tracks[0];
  if(!SF.les){B.innerHTML='<p class="loading">جارٍ تحميل الشروحات...</p>';try{SF.les=(await api('lessons')).lessons;LES={t:Date.now(),list:SF.les};save('alawal-lessons',LES)}catch(e){return staffErr(e.message)}}
  const L=SF.les.filter(l=>l.track===SF.vtrack);
  B.innerHTML=`<div class="sfilter"><label>المادة<select id="vTr">${tracks.map(t=>`<option ${t===SF.vtrack?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <div class="row"><button class="pri" id="vNew">إضافة درس</button></div></div>
   <p class="small">ارفع الفيديو على YouTube واختر «غير مدرج» (Unlisted)، ومن إعدادات الفيديو المتقدمة أوقف «السماح بالتضمين»؟ لا: التضمين لازم ليعمل داخل المنصة، فاتركه مفعّلاً، وأوقف التعليقات إن أردت. انسخ الرابط وضعه هنا؛ المنصة تعرضه مضمّناً فقط بلا زر فتح خارجي. تنبيه: «غير مدرج» يخفيه من البحث لكن من يصل لرابطه يستطيع مشاركته، والحماية الأقوى لاحقاً استضافة خاصة/DRM.</p>
   <div id="vForm"></div>
   ${L.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الترتيب</th><th>الوحدة أو الفصل</th><th>عنوان الدرس</th><th>الفيديو</th><th>أضافه</th><th></th></tr></thead><tbody>
    ${L.map(l=>`<tr><td>${ar(l.order)}</td><td>${esc(l.unit)}</td><td>${esc(l.title)}</td><td><span dir="ltr">YouTube · ${esc(l.video)}</span></td><td>${esc(l.by)}</td><td><button class="sm" data-le="${esc(l.id)}">تعديل</button> <button class="sm" data-ld="${esc(l.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p>لا توجد دروس في هذه المادة بعد.</p>'}`;
  $('vTr').onchange=e=>{SF.vtrack=e.target.value;SF.ledit=null;vidTab()};
  $('vNew').onclick=()=>{const last=L.length?Math.max(...L.map(l=>l.order)):0;SF.ledit={id:'',track:SF.vtrack,unit:L.length?L[L.length-1].unit:'',title:'',url:'',order:last+1};lessonForm()};
  B.querySelectorAll('[data-le]').forEach(b=>b.onclick=()=>{const l=SF.les.find(x=>x.id===b.dataset.le);SF.ledit=Object.assign({},l,{url:'https://youtu.be/'+l.video});lessonForm()});
  B.querySelectorAll('[data-ld]').forEach(b=>b.onclick=()=>{const l=SF.les.find(x=>x.id===b.dataset.ld);
    modal(`<h3>حذف الدرس</h3><p>سيُحذف «${esc(l.title)}» من صفحة الشروحات. الفيديو نفسه يبقى على YouTube.</p>`,[['رجوع'],['حذف','pri',async()=>{try{await api('deleteLesson',{id:l.id});SF.les=null;vidTab()}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  if(SF.ledit)lessonForm()}

function lessonForm(){const v=SF.ledit,box=$('vForm');
  box.innerHTML=`<form class="card ufm" id="lF" novalidate><h3>${v.id?'تعديل درس':'إضافة درس في '+esc(v.track)}</h3>
   <div class="form">
    <label>عنوان الدرس<input id="lTitle" value="${esc(v.title)}" placeholder="مثال: قوانين نيوتن"></label>
    <label>الوحدة أو الفصل (اختياري)<input id="lUnit" value="${esc(v.unit)}"></label>
    <label>رابط فيديو YouTube<input id="lUrl" dir="ltr" value="${esc(v.url)}" placeholder="https://youtu.be/..."></label>
    <label>الترتيب<input id="lOrd" type="number" min="0" dir="ltr" value="${esc(v.order)}"></label>
   </div>
   <p class="small err" id="lErr" role="alert"></p>
   <div class="row"><button type="button" id="lCancel">إلغاء</button><button class="pri" type="submit" id="lSave">حفظ</button></div></form>`;
  $('lCancel').onclick=()=>{SF.ledit=null;box.innerHTML=''};
  $('lF').onsubmit=async e=>{e.preventDefault();const b=$('lSave'),er=$('lErr');
    const lesson={id:v.id,track:v.track,title:$('lTitle').value.trim(),unit:$('lUnit').value.trim(),url:$('lUrl').value.trim(),order:+toEn($('lOrd').value)||0};
    if(!lesson.title){er.textContent='اكتب عنوان الدرس.';return}
    if(!ytId(lesson.url)){er.textContent='الرابط لا يبدو رابط فيديو من YouTube. انسخه من زر «مشاركة» تحت الفيديو.';return}
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.textContent='';
    try{await api('saveLesson',{lesson});SF.ledit=null;SF.les=null;vidTab()}catch(x){er.textContent=x.message;b.disabled=false;b.textContent='حفظ'}};
  box.scrollIntoView({block:'nearest'});$('lTitle').focus()}

/* ================= الشروحات (صفحة الطالب) ================= */
const ytId=u=>{u=String(u||'').trim();if(/^[A-Za-z0-9_-]{11}$/.test(u))return u;const m=u.match(/(?:(?:studio\.|m\.|music\.|www\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|video\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''};
let LES=load('alawal-lessons',null),curLes=null;
/* دروس أساسية ثابتة في المنصة، وتندمج مع الدروس التي يضيفها المدربون من اللوحة دون تكرار */
const BASE_LESSONS=[{id:'bio-diversity-life',track:TRK.tahsili.name,unit:'مقدمة في علم الأحياء',title:'الأحياء التحصيلي | دراسة تنوع الحياة',video:'cN2WzVOlNxQ',order:1,by:'أ. ياسر شحاتة'}];
const mergeLessons=list=>{const seen=new Set(),all=[];
  for(const l of [...BASE_LESSONS,...(Array.isArray(list)?list:[])]){const v=ytId(l.video||l.url);if(!v||seen.has(v))continue;seen.add(v);all.push({...l,video:v})}
  return all.sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0))};
async function getLessons(force){if(!force&&LES&&Date.now()-LES.t<5*60000)return mergeLessons(LES.list);
  try{const l=(await api('lessons')).lessons;LES={t:Date.now(),list:l};save('alawal-lessons',LES);return mergeLessons(l)}
  catch(e){return mergeLessons(LES?LES.list:[])}}
const watched=()=>load('alawal-watched',{});
async function lessonsView(tr){const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap">${tr?crumbs(['الشروحات','#lessons'],[TRK[tr].subj]):crumbs(['الشروحات'])}<p class="loading">جارٍ تحميل الشروحات...</p></div></section>`;
  let L;try{L=await getLessons()}catch(e){V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات'])}<div class="card"><p class="err">تعذّر تحميل الشروحات. تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.</p><button id="lsRe">إعادة المحاولة</button></div></div></section>`;$('lsRe').onclick=()=>lessonsView(tr);return}
  if(location.hash.slice(1)!==(tr?'l-'+tr:'lessons'))return;
  if(!tr){const n=t=>L.filter(l=>l.track===TRK[t].name).length;
    V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات'])}<h2>الشروحات</h2><p class="small">فيديوهات شرح يرفعها مدربو المنصة. اختر المادة.</p>
     ${rightsNote}
     <div class="card pdfbanner"><div><b>📄 مكتبة الشروحات PDF</b><span class="small">ملخصات وملفات شرح مجانية وضمن «الأول بلس»، وكلها مفتوحة الآن في فترة الانتشار.</span></div><a class="btn gold" href="#pdfs">افتح المكتبة</a></div>
     ${myGroups().map(g=>`<h3 class="lsg">${GROUPS[g].name}</h3><div class="brs">${GROUPS[g].tracks.map(t=>`<a class="tcard lscard" href="#l-${t}"><img src="${TRK[t].logo}" alt="" width="44" height="44"><b>${TRK[t].subj}</b><span class="small">${n(t)?ar(n(t))+' درس':'لا توجد دروس بعد'}</span></a>`).join('')}</div>`).join('')}
    </div></section>`;return}
  const T=TRK[tr],LL=L.filter(l=>l.track===T.name),W=watched();
  if(!curLes||!LL.some(l=>l.id===curLes))curLes=(LL.find(l=>!W[l.id])||LL[0]||{}).id;
  const cur=LL.find(l=>l.id===curLes);
  const units=[...new Set(LL.map(l=>l.unit))];
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات','#lessons'],[T.subj])}
   <div class="trhead"><img src="${T.logo}" alt="" width="56" height="56"><div><h2>شروحات ${T.subj}</h2><p class="small">${LL.length?ar(LL.length)+' درس · '+`<a href="#t-${tr}">اختبارات ${T.subj}</a>`:'لم تُضف دروس لهذه المادة بعد. تابعنا قريباً.'}</p></div></div>
   ${cur?`<div class="lsbox"><div class="lsplay"><div class="vid" id="lsF">${ytEmbed(cur.video,cur.title,false)}</div>
     <h3 id="lsT">${esc(cur.title)}</h3><p class="small">${cur.unit?esc(cur.unit)+' · ':''}${cur.by?'شرح '+esc(cur.by):''}</p>
     <div class="row"><button id="lsPrev">الدرس السابق</button><button class="pri" id="lsNext">الدرس التالي</button><span class="small">المشاهدة داخل المنصة فقط</span></div></div>
    <ol class="lslist">${units.map(u=>`${u?`<li class="lsu">${esc(u)}</li>`:''}${LL.filter(l=>l.unit===u).map(l=>`<li><button data-ls="${esc(l.id)}" class="${l.id===curLes?'on':''}">${esc(l.title)}${W[l.id]?' <small>(شاهدته)</small>':''}</button></li>`).join('')}`).join('')}</ol></div>`:''}
  </div></section>`;
  if(!cur)return;
  const W2=watched();W2[cur.id]=1;save('alawal-watched',W2);
  const order=units.flatMap(u=>LL.filter(l=>l.unit===u)),i=order.findIndex(l=>l.id===curLes);
  $('lsPrev').disabled=i<=0;$('lsNext').disabled=i>=order.length-1;
  const pick=id=>{curLes=id;lessonsView(tr);requestAnimationFrame(()=>$('lsF')?.scrollIntoView({block:'center'}))};
  $('lsPrev').onclick=()=>pick(order[i-1].id);$('lsNext').onclick=()=>pick(order[i+1].id);
  V.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>pick(b.dataset.ls))}


/* ================= البث المباشر =================
   البث على YouTube، والمنصة تعرض رابطه العام داخل مشغّل.
   مفتاح البث لا يُكتب هنا أبداً؛ يبقى عند صاحب القناة في YouTube Studio أو OBS. */
let LIVE=null,curLive=null,liveTick=null;
const LIVE_STATUS={'مجدول':'قادم','مباشر الآن':'مباشر الآن','انتهى':'انتهى'};
const subjCodeByName=name=>TRL.find(t=>TRK[t].name===name)||'';
const liveWhen=iso=>{const d=new Date(iso);if(isNaN(d))return'';
  try{return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}).format(d)+' بتوقيت الرياض'}
  catch(e){return dstr(d)}};
const riyadhDay=ts=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ts))}catch(e){return''}};
const liveCountdown=iso=>{let ms=new Date(iso)-Date.now();if(isNaN(ms))return'';
  if(ms<=0)return'يبدأ قريباً، حدّث الصفحة بعد قليل';
  const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;
  const unit=(n,one,two,few,many)=>ar(n)+' '+(n===1?one:n===2?two:n>=3&&n<=10?few:many);
  const parts=[];if(d)parts.push(unit(d,'يوم','يومان','أيام','يوماً'));
  if(h||d)parts.push(unit(h,'ساعة','ساعتان','ساعات','ساعة'));
  parts.push(unit(m,'دقيقة','دقيقتان','دقائق','دقيقة'));
  if(!d&&!h)parts.push(unit(ss,'ثانية','ثانيتان','ثوانٍ','ثانية'));
  return'يبدأ بعد '+parts.join(' و')};
async function getBroadcasts(force){
  if(!force&&LIVE&&Date.now()-LIVE.t<60000)return LIVE.list;
  const list=(await api('listBroadcasts')).broadcasts||[];
  LIVE={t:Date.now(),list};return list}
const rightsNote='<p class="small rightsnote">© 2026 منصة الأول للقدرات والتحصيلي — جميع الحقوق محفوظة. الشروحات وتسجيلات البث المباشر والمواد العلمية ملك للمنصة ومدربيها، ولا يجوز نسخها أو إعادة نشرها أو رفعها في مكان آخر دون إذن كتابي.</p>';
const liveBadge=b=>b.status==='مباشر الآن'?'<span class="bdg livebdg"><i class="livedot"></i>مباشر الآن</span>'
  :b.status==='انتهى'?'<span class="bdg">انتهى</span>':'<span class="bdg warn">قادم</span>';
const liveMeta=b=>`${esc(b.subjectName||(TRK[b.subject]||{}).name||'')} · ${esc(b.track||'')} · ${esc(b.teacher||'')}<br>${esc(liveWhen(b.scheduledAt))}`;
function liveCard(b,featured){
  const vid=b.status==='انتهى'?(b.recordingVideo||b.video):b.video;
  return `<article class="card livecard ${b.status==='مباشر الآن'?'islive':''}">
   <div class="row" style="justify-content:space-between">${liveBadge(b)}<span class="small">${esc((TRK[b.subject]||{}).subj||'')}</span></div>
   <h3>${esc(b.title)}</h3>
   <p class="small">${liveMeta(b)}</p>
   ${b.description?`<p>${esc(b.description)}</p>`:''}
   ${b.status==='مجدول'?`<p class="livecount" data-count="${esc(b.scheduledAt)}">${esc(liveCountdown(b.scheduledAt))}</p>`:''}
   ${featured&&vid?`<div class="vid ytfacade" data-yt="${esc(vid)}" data-title="${esc(b.title)}" style="background-image:url(https://i.ytimg.com/vi/${esc(vid)}/hqdefault.jpg)"><button type="button" class="ytplay" aria-label="تشغيل ${esc(b.title)}"><span>▶</span>${b.status==='مباشر الآن'?'شاهد البث الآن':b.status==='انتهى'?'شاهد التسجيل':'تشغيل'}</button></div>`:''}
   <div class="row" style="margin-top:12px">
    ${featured?'':`<button class="pri" data-livepick="${esc(b.id)}">${b.status==='انتهى'?'مشاهدة التسجيل':b.status==='مباشر الآن'?'ادخل البث':'عرض التفاصيل'}</button>`}
    <span class="small">المشاهدة داخل المنصة فقط</span>
    ${b.status==='انتهى'&&TRK[b.subject]?`<a class="btn" href="#l-${esc(b.subject)}">دروس ${esc(TRK[b.subject].subj)}</a>`:''}
   </div>
   ${b.status!=='انتهى'?liveInteraction(b):''}
  </article>`}
const liveInteraction=b=>{
  const mode=b.interaction||'دردشة كتابية';
  if(mode==='مشاهدة فقط')return '<p class="small"><b>طريقة التفاعل: مشاهدة فقط.</b> الميكروفون والدردشة مغلقان في هذا البث، تابع الشرح ودوّن أسئلتك لما بعد الحصة.</p>';
  const room=b.meetingUrl?`<a class="btn gold" href="${esc(b.meetingUrl)}" target="_blank" rel="noopener">${mode==='صوت بطلب إذن'?'دخول الغرفة التفاعلية':'دخول غرفة النقاش'}</a>`:'';
  if(mode==='صوت بطلب إذن')return `<div class="liveinter"><p><b>طريقة التفاعل: صوت بطلب إذن.</b> ${esc(b.voiceNote||'ارفع يدك في غرفة الاجتماع وانتظر إذن المدرب قبل فتح الميكروفون.')}</p>
    <p class="small">ادخل الغرفة باسمك الحقيقي وميكروفونك مغلق، والمدرب وحده يسمح لك بالكلام أو يغلق ميكروفونك.${b.chatEnabled?' ويمكنك أيضاً كتابة سؤالك في دردشة الغرفة أو YouTube.':''}</p>
    <div class="row">${room}</div></div>`;
  return `<div class="liveinter"><p><b>طريقة التفاعل: دردشة كتابية.</b> ${b.chatEnabled?'اكتب سؤالك في دردشة YouTube'+(b.meetingUrl?' أو غرفة النقاش':'')+' وسيرد عليك المدرب أثناء الحصة.':'الدردشة مغلقة في هذا البث.'}</p>
   ${room?`<div class="row">${room}</div>`:''}</div>`};
async function liveView(){
  const V=$('view'),staffPreview=!!staffS()&&!studentOK();
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['البث المباشر'])}<h2>🔴 البث المباشر</h2><p class="loading">جارٍ تحميل البثوث...</p></div></section>`;
  let L;try{L=await getBroadcasts(true)}catch(e){
    V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['البث المباشر'])}<h2>🔴 البث المباشر</h2><div class="card"><p class="err">${esc(e.message)}</p><button id="lvRe">إعادة المحاولة</button></div></div></section>`;
    $('lvRe').onclick=liveView;return}
  if(location.hash.slice(1)!=='live')return;
  const now=L.filter(b=>b.status==='مباشر الآن'),up=L.filter(b=>b.status==='مجدول'),past=L.filter(b=>b.status==='انتهى');
  const all=[...now,...up,...past];
  if(!curLive||!all.some(b=>b.id===curLive))curLive=(now[0]||up[0]||past[0]||{}).id;
  const feat=all.find(b=>b.id===curLive);
  const sec=(title,list)=>list.length?`<h3 class="lsg">${title}</h3><div class="livegrid">${list.map(b=>liveCard(b,b.id===curLive)).join('')}</div>`:'';
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['البث المباشر'])}
   <h2>🔴 البث المباشر</h2>
   <p class="small">حصص مباشرة مع مدربي المنصة عبر YouTube، بمشاركة شاشة وشرح تفاعلي. المواعيد بتوقيت الرياض، وبعد انتهاء البث يبقى التسجيل هنا وفي دروس المادة.</p>
   ${staffPreview?'<div class="resume"><p>أنت في معاينة الطاقم: ترى بثوث موادك كما يراها الطالب.</p><a class="btn" href="#staff">الرجوع إلى لوحتي</a></div>':''}
   ${feat?`<div class="livefeat">${liveCard(feat,true)}</div>`:''}
   ${sec('مباشر الآن',now.filter(b=>b.id!==curLive))}
   ${sec('البثوث القادمة',up.filter(b=>b.id!==curLive))}
   ${sec('تسجيلات سابقة',past.filter(b=>b.id!==curLive))}
   ${rightsNote}
   ${!all.length?'<div class="card"><h3>لا توجد بثوث مجدولة بعد</h3><p>تابعنا قريباً، وستظهر مواعيد الحصص المباشرة هنا وفي الصفحة الرئيسية.</p><p><a class="btn" href="#lessons">شروحات الفيديو</a></p></div>':''}
  </div></section>`;
  V.querySelectorAll('.ytfacade').forEach(f=>{const play=()=>{f.classList.remove('ytfacade');f.removeAttribute('style');
    f.innerHTML=ytEmbed(f.dataset.yt,f.dataset.title,true)};
    f.onclick=play});
  V.querySelectorAll('[data-livepick]').forEach(b=>b.onclick=()=>{curLive=b.dataset.livepick;liveView();requestAnimationFrame(()=>scrollTo(0,0))});
  clearInterval(liveTick);
  if(up.length)liveTick=setInterval(()=>{if(location.hash.slice(1)!=='live'){clearInterval(liveTick);return}
    V.querySelectorAll('[data-count]').forEach(el=>el.textContent=liveCountdown(el.dataset.count))},1000);
}
/* شريط الرئيسية: يظهر عند بث جارٍ أو بث اليوم */
async function fillLiveBanner(){
  const box=$('liveBanner');if(!box)return;
  try{const L=await getBroadcasts();
    const now=L.find(b=>b.status==='مباشر الآن');
    const today=L.find(b=>b.status==='مجدول'&&riyadhDay(b.scheduledAt)===riyadhDay(Date.now()));
    const b=now||today;
    const st=$('liveCardState');
    if(st)st.textContent=now?'مباشر الآن: '+now.title:today?'اليوم: '+today.title+' · '+liveWhen(today.scheduledAt):'حصص مباشرة مع المدربين ومواعيدها وتسجيلاتها';
    if(!b){box.innerHTML='';return}
    box.innerHTML=`<div class="livebanner ${now?'islive':''}"><span>${now?'<i class="livedot"></i><b>مباشر الآن</b>':'<b>بث اليوم</b>'}</span>
     <span>${esc(b.title)} · ${esc(b.subjectName||'')} · ${esc(b.teacher||'')}${now?'':' · '+esc(liveWhen(b.scheduledAt))}</span>
     <a class="btn gold" href="#live">${now?'ادخل البث الآن':'التفاصيل والعدّاد'}</a></div>`;
  }catch(e){box.innerHTML=''}
}

/* البث المباشر في لوحة المشرف والمدرب */
const liveInputVal=iso=>{const d=new Date(iso);if(isNaN(d))return'';
  const p={};try{new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
    .formatToParts(d).forEach(x=>p[x.type]=x.value)}catch(e){return''}
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`};
async function liveTab(){
  const B=$('sBody'),u=staffS().user;
  const codes=isAdmin()?TRL:u.tracks.map(subjCodeByName).filter(Boolean);
  if(!SF.live){B.innerHTML='<p class="loading">جارٍ تحميل البثوث...</p>';
    try{SF.live=(await api('listBroadcasts')).broadcasts||[]}catch(e){return staffErr(e.message)}}
  const L=SF.live;
  B.innerHTML=`<div class="sfilter"><div><h3 style="margin:0">🔴 البث المباشر</h3>
    <p class="small" style="margin:4px 0 0">أنشئ البث أولاً في YouTube Studio وانسخ رابطه العام، ثم ضعه هنا ليظهر للطلاب في صفحة «البث المباشر».</p></div>
    <div class="row"><a class="btn" href="#live">معاينة صفحة الطالب</a><button class="pri" id="lvNew">إضافة بث</button></div></div>
   <div class="card livewarn"><b>تنبيه مهم:</b> لا تضع مفتاح البث (Stream Key) في المنصة أو ترسله لأحد أبداً. المفتاح يبقى في YouTube Studio أو OBS عند صاحب القناة فقط، والمنصة تحتاج رابط البث العام أو معرف الفيديو فقط.</div>
   <div class="card livecheck"><h3>قائمة تحكم المدرب قبل البث</h3>
    <ul>
     <li>في YouTube: فعّل الدردشة الكتابية أو أغلقها من إعدادات البث حسب طريقة التفاعل المختارة هنا، فصوت الطالب لا يعمل في YouTube.</li>
     <li>في Zoom أو Meet أو Jitsi: فعّل غرفة الانتظار وكلمة مرور الاجتماع، واكتم صوت الجميع عند الدخول.</li>
     <li>امنع المشاركين من فتح الميكروفون بأنفسهم، واسمح بالكلام لمن يرفع يده فقط، ثم أعد كتمه بعد سؤاله.</li>
     <li>اسمح بالدردشة الكتابية أو أغلقها من إعدادات الاجتماع، واحذف أي مشارك يسيء أو يزعج الحصة.</li>
     <li>لا تشارك مفتاح البث أو كلمة مرور الاجتماع علناً؛ رابط الغرفة هنا لا يظهر إلا للطالب المسجل في المسار المناسب.</li>
     <li>لحفظ التسجيل على YouTube: من YouTube Studio ← الإعدادات ← البث، فعّل «تفعيل DVR» وأرشفة البث قبل البدء، ولا تحذف البث بعد انتهائه؛ يبقى التسجيل بنفس الرابط بعد معالجته.</li>
     <li>بعد الانتهاء انتظر اكتمال معالجة التسجيل في YouTube، واختر خصوصيته: «عام» للانتشار أو «غير مدرج» لطلاب المنصة فقط، ثم غيّر الحالة هنا إلى «انتهى» واضغط «إضافة إلى الشروحات».</li>
    </ul></div>
   <div id="lvForm"></div>
   ${L.length?`<div class="tscroll"><table class="stbl livestbl"><thead><tr><th>الحالة</th><th>عنوان البث</th><th>المادة</th><th>المسار</th><th>المدرب</th><th>الموعد</th><th>الرابط</th><th></th></tr></thead><tbody>
    ${L.map(b=>`<tr><td>${liveBadge(b)}</td><td>${esc(b.title)}</td><td>${esc(b.subjectName)}</td><td>${esc(b.track)}</td><td>${esc(b.teacher)}</td>
     <td>${esc(liveWhen(b.scheduledAt))}</td><td><span dir="ltr">YouTube · ${esc(b.video)}</span></td>
     <td>${b.status==='انتهى'?`<button class="sm" data-lvlesson="${esc(b.id)}">إضافة إلى الشروحات</button> `:''}<button class="sm" data-lve="${esc(b.id)}">تعديل</button> <button class="sm" data-lvd="${esc(b.id)}">حذف</button></td></tr>`).join('')}
   </tbody></table></div>`:'<p>لا توجد بثوث بعد. اضغط «إضافة بث» لجدولة أول حصة مباشرة.</p>'}`;
  $('lvNew').onclick=()=>{const d=new Date(Date.now()+86400000);
    SF.bcastEdit={id:'',title:'',subject:codes[0]||'tahsili',track:'قدرات وتحصيلي',teacher:u.name,url:'',
      scheduledAt:d.toISOString(),description:'',status:'مجدول',recordingUrl:'',interaction:'دردشة كتابية',meetingUrl:'',chatEnabled:true,voiceNote:''};liveForm(codes)};
  B.querySelectorAll('[data-lve]').forEach(b=>b.onclick=()=>{const x=L.find(y=>y.id===b.dataset.lve);
    SF.bcastEdit=Object.assign({},x);liveForm(codes)});
  B.querySelectorAll('[data-lvd]').forEach(b=>b.onclick=()=>{const x=L.find(y=>y.id===b.dataset.lvd);
    modal(`<h3>حذف البث</h3><p>سيُحذف «${esc(x.title)}» من صفحة البث المباشر. الفيديو نفسه يبقى على YouTube.</p>`,
      [['رجوع'],['حذف','pri',async()=>{try{await api('deleteBroadcast',{id:x.id});SF.live=null;LIVE=null;liveTab()}
        catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  B.querySelectorAll('[data-lvlesson]').forEach(b=>b.onclick=async()=>{const x=L.find(y=>y.id===b.dataset.lvlesson);
    b.disabled=true;b.textContent='جارٍ الإضافة...';
    try{const j=await api('saveLesson',{lesson:{id:'',track:x.subjectName,unit:'تسجيلات البث المباشر',title:x.title,url:x.recordingUrl||x.url,order:999}});
      SF.les=null;modal(`<h3>${j.duplicate?'التسجيل موجود أصلاً':'تمت الإضافة إلى الشروحات'}</h3><p>${j.duplicate?'هذا التسجيل مضاف من قبل إلى شروحات المادة، فلن يتكرر.':'أُضيف تسجيل «'+esc(x.title)+'» إلى شروحات '+esc(x.subjectName)+' في وحدة «تسجيلات البث المباشر»، ويشاهده الطلاب من صفحة الشروحات.'}</p>`,[['حسناً','pri']])}
    catch(e){b.disabled=false;b.textContent='إضافة إلى الشروحات';modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}});
  if(SF.bcastEdit)liveForm(codes);
}
function liveForm(codes){
  const v=SF.bcastEdit,box=$('lvForm');if(!box)return;
  box.innerHTML=`<form class="card ufm" id="lvF" novalidate><h3>${v.id?'تعديل بث':'إضافة بث مباشر'}</h3>
   <div class="form">
    <label>عنوان البث<input id="lvTitle" value="${esc(v.title)}" placeholder="مثال: مراجعة ليلة الاختبار، الأحياء"></label>
    <label>المادة<select id="lvSub">${codes.map(c=>`<option value="${c}" ${c===v.subject?'selected':''}>${esc(TRK[c].name)}</option>`).join('')}</select></label>
    <label>المسار<select id="lvTrack">${['قدرات','تحصيلي','قدرات وتحصيلي'].map(t=>`<option ${t===v.track?'selected':''}>${t}</option>`).join('')}</select></label>
    <label>المدرب<input id="lvTeacher" value="${esc(v.teacher)}"></label>
    <label>رابط البث العام أو معرف الفيديو<input id="lvUrl" dir="ltr" value="${esc(v.url||'')}" placeholder="https://youtube.com/live/..."></label>
    <label>تاريخ البث ووقته (بتوقيت الرياض)<input id="lvWhen" type="datetime-local" dir="ltr" value="${esc(liveInputVal(v.scheduledAt))}"></label>
    <label>الحالة<select id="lvStatus">${Object.keys(LIVE_STATUS).map(s=>`<option value="${s}" ${s===v.status?'selected':''}>${LIVE_STATUS[s]}</option>`).join('')}</select></label>
    <label>رابط التسجيل بعد الانتهاء (اختياري)<input id="lvRec" dir="ltr" value="${esc(v.recordingUrl||'')}" placeholder="اتركه فارغاً فيُستخدم رابط البث نفسه تسجيلاً"></label>
    <label>طريقة التفاعل<select id="lvInter">${['مشاهدة فقط','دردشة كتابية','صوت بطلب إذن'].map(m=>`<option ${m===(v.interaction||'دردشة كتابية')?'selected':''}>${m}</option>`).join('')}</select></label>
    <label>رابط الاجتماع التفاعلي (Zoom أو Meet أو Jitsi)<input id="lvMeet" dir="ltr" value="${esc(v.meetingUrl||'')}" placeholder="https://zoom.us/j/..."></label>
    <label class="uact" style="align-self:end"><input type="checkbox" id="lvChat" ${v.chatEnabled===false?'':'checked'}> الدردشة الكتابية مفعّلة</label>
    <label style="grid-column:1/-1">تعليمات طلب الصوت للطالب<textarea id="lvVoice" rows="2" placeholder="ارفع يدك في غرفة الاجتماع وانتظر إذن المدرب قبل فتح الميكروفون.">${esc(v.voiceNote||'')}</textarea></label>
    <label style="grid-column:1/-1">وصف البث (اختياري)<textarea id="lvDesc" rows="3" placeholder="محاور الحصة وما يحتاجه الطالب قبلها">${esc(v.description||'')}</textarea></label>
   </div>
   <p class="small">عند بدء البث على YouTube غيّر الحالة هنا إلى «مباشر الآن»، وبعد انتهائه إلى «انتهى» فيبقى التسجيل للطلاب. المنصة تتحكم في ظهور رابط الغرفة للطالب، أما كتم الميكروفون وفتحه والدردشة فعلياً فيُضبط من YouTube وتطبيق الاجتماع. لا تضع مفتاح البث هنا أبداً.</p>
   <div class="err lvbigerr" id="lvErr" role="alert" hidden></div>
   <div class="row"><button type="button" id="lvCancel">إلغاء</button><button class="pri" type="submit" id="lvSave">حفظ</button></div></form>`;
  $('lvCancel').onclick=()=>{SF.bcastEdit=null;box.innerHTML=''};
  $('lvSub').onchange=e=>{const g=grpOf(e.target.value);
    if($('lvTrack').value!=='قدرات وتحصيلي')$('lvTrack').value=g==='qudrat'?'قدرات':'تحصيلي'};
  $('lvF').onsubmit=async e=>{e.preventDefault();const b=$('lvSave'),er=$('lvErr');
    const fail=msg=>{er.hidden=false;er.textContent='⚠ لم يُحفظ البث: '+msg;b.disabled=false;b.textContent='حفظ';
      er.scrollIntoView({block:'center',behavior:'smooth'});
      modal(`<h3>⚠ لم يُحفظ البث</h3><p class="err" style="font-size:1.05rem">${esc(msg)}</p>`,[['حسناً، سأصححها','pri']])};
    try{
    const when=$('lvWhen').value;
    const whenIso=when?new Date(when.length===16?when+':00+03:00':when+'+03:00').toISOString():'';
    const broadcast={id:v.id,title:$('lvTitle').value.trim(),subject:$('lvSub').value,track:$('lvTrack').value,
      teacher:$('lvTeacher').value.trim(),url:$('lvUrl').value.trim(),
      scheduledAt:whenIso,
      description:$('lvDesc').value.trim(),status:$('lvStatus').value,recordingUrl:$('lvRec').value.trim(),
      interaction:$('lvInter').value,meetingUrl:$('lvMeet').value.trim(),chatEnabled:$('lvChat').checked,
      voiceNote:$('lvVoice').value.trim()};
    if(!broadcast.title)return fail('اكتب عنوان البث.');
    if(/rtmp|stream[\s_-]*key|مفتاح البث/i.test(broadcast.url+' '+broadcast.recordingUrl))
      return fail('الذي وضعته عنوان RTMP أو مفتاح بث، وهذا لا يوضع في المنصة أبداً. ضع رابط البث العام من زر «مشاركة» في YouTube، وشكله youtube.com/live/... أو youtu.be/...');
    if(!ytId(broadcast.url))return fail('رابط البث لا يبدو رابط YouTube صحيحاً. انسخ الرابط العام من زر «مشاركة» في YouTube Studio، ولا تنسخ عنوان RTMP ولا مفتاح البث.');
    if(broadcast.recordingUrl&&!ytId(broadcast.recordingUrl))return fail('رابط التسجيل لا يبدو رابط YouTube صحيحاً.');
    if(!when)return fail('حدد تاريخ البث ووقته بتوقيت الرياض.');
    if(broadcast.interaction==='صوت بطلب إذن'&&!broadcast.meetingUrl)
      return fail('وضع «صوت بطلب إذن» يحتاج رابط اجتماع Zoom أو Google Meet أو Jitsi، لأن صوت الطالب لا يعمل في YouTube.');
    if(broadcast.meetingUrl&&!/^https:\/\/(?:[A-Za-z0-9-]+\.)*(?:zoom\.us|jit\.si)\//.test(broadcast.meetingUrl)&&!/^https:\/\/meet\.google\.com\//.test(broadcast.meetingUrl))
      return fail('رابط الاجتماع يجب أن يكون رابطاً آمناً (https) من Zoom أو Google Meet أو Jitsi.');
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.hidden=true;er.textContent='';
    await api('saveBroadcast',{broadcast});SF.bcastEdit=null;SF.live=null;LIVE=null;await liveTab();
    modal(`<h3>✅ تم حفظ البث</h3><p>حُفظ «${esc(broadcast.title)}» وسيظهر للطلاب في صفحة البث المباشر حسب حالته وموعدِه.</p>`,[['حسناً','pri']]);
    }catch(x){fail(x.message||'حدث خطأ غير متوقع أثناء الحفظ.')}};
  box.scrollIntoView({block:'nearest'});$('lvTitle').focus();
}


/* ================= بنك الأسئلة ================= */
/* أسئلة البنك واختباراته في جدول Google، ولا تصل الإجابة الصحيحة إلى جهاز الطالب إلا بعد التسليم.
   ترتيب الخيارات ثابت أ ب ج د كما في مصدر السؤال، فلا يختلف حرف الدائرة عن نص الخيار. */
const subjName=c=>TRK[c]?TRK[c].name:(c||'');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10);
/* خلط ثابت ببذرة رقم المحاولة، فلا يتغير ترتيب الخيارات إن أُعيد تجهيز الاختبار نفسه */
function seedRand(seed){let h=2166136261;const s=String(seed);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}let a=h>>>0;
  return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const perm=(n,rand)=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* خلط الأسئلة بالمجموعات: أسئلة النص الواحد تبقى متتابعة وبترتيبها */
const groupedPerm=(qs,rand)=>{const blocks=[];qs.forEach((q,i)=>{const g=q.group||(q.passage?'p:'+q.passage.title+'|'+q.passage.text:'');const last=blocks[blocks.length-1];if(g&&last&&last.g===g)last.items.push(i);else blocks.push({g,items:[i]})});return perm(blocks.length,rand).flatMap(i=>blocks[i].items)};
const stuPayload=()=>({name:DB.student.name,phone:normPhone(DB.student.phone)||DB.student.phone,cls:DB.student.cls,city:DB.student.city||'',username:DB.student.username||''});
const bankQ=q=>({type:q.skill||'بنك الأسئلة',skill:q.skill||'',text:q.text,choices:q.choices,figure:q.img?{img:q.img}:null,difficulty:q.difficulty||''});
function registerBankTest(t){const i=TESTS.findIndex(x=>x.id===t.id);if(i>=0)TESTS[i]=t;else TESTS.push(t);return t}
/* بعد تحديث الصفحة يضيع الاختبار المركّب من الذاكرة، فيُعاد تركيبه من نسخة الأسئلة المحفوظة مع X (بلا إجابات) */
function restoreBankX(){if(X&&X.bank&&Array.isArray(X.bank.qs)&&X.bank.qs.length)
  registerBankTest({id:X.tid,title:X.bank.title,track:X.bank.subject,minutes:X.bank.minutes,n:X.bank.qs.length,bank:'اختبار من بنك الأسئلة',questions:X.bank.qs})}

/* ---- اختبارات البنك المفتوحة للطلاب ---- */
let PUBEX=load('alawal-public-exams',null);   /* نسخة محفوظة لخمس دقائق حتى لا نضرب الخادم مع كل صفحة */
async function getPublicExams(force){if(!force&&PUBEX&&Date.now()-PUBEX.t<5*60000)return PUBEX.list;
  try{const l=(await api('publicExams')).exams||[];PUBEX={t:Date.now(),list:l};save('alawal-public-exams',PUBEX);return l}
  catch(e){if(PUBEX)return PUBEX.list;throw e}}
function bankExamCard(e){const b=bestOf('bank:'+e.id);
  return `<div class="tcard ${esc(e.subject)} bankcard"><span class="trb">${esc(TRK[e.subject]?TRK[e.subject].short:subjName(e.subject))} · اختبار من بنك الأسئلة</span><h3>${esc(e.title)}</h3>
  <span class="meta">${ar(e.count)} سؤالاً · ${ar(e.minutes)} دقيقة${e.attempts?` · المحاولات المسموحة ${ar(e.attempts)}`:''}${e.review?'':' · دون مراجعة إجابات'}</span>
  <div class="row accessrow">${accessBadge(e.access)}${accessOpenNote(e.access)}</div>
  <span class="best ${b==null?'b-new':pctCls(b)}">${b==null?'جديد':'أفضل نتيجة '+ar(b)+'٪'}</span>
  <button class="${b==null?'pri':''}" data-bank-exam="${esc(e.id)}">${b==null?'ابدأ الاختبار':'أعد الاختبار'}</button></div>`}
const practiceCard=tr=>`<a class="tcard ${tr} practicecard" href="#bank-${tr}"><span class="trb">${TRK[tr].short}</span><h3>تدريب بنك الأسئلة</h3><span class="meta">أسئلة تدريبية من بنك ${TRK[tr].subj} مع تصحيح وشرح فوري لكل سؤال</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">ابدأ التدريب</span></a>`;
async function fillBankCards(){const boxes=[...document.querySelectorAll('[data-bank-cards]')];if(!boxes.length)return;
  let list;try{list=await getPublicExams()}catch(e){boxes.forEach(b=>b.innerHTML='');return}
  boxes.forEach(b=>{const tr=b.dataset.bankCards,L=list.filter(e=>(!tr||e.subject===tr)&&inMyTrack(e.subject));
    b.innerHTML=L.length?`<h3 class="bankh">اختبارات من بنك الأسئلة</h3><div class="grid">${L.map(bankExamCard).join('')}</div>`:''});
  document.querySelectorAll('[data-bank-exam]').forEach(btn=>btn.onclick=()=>startBankExam(btn.dataset.bankExam))}

function startBankExam(examId){const e=(PUBEX&&PUBEX.list||[]).find(x=>String(x.id)===String(examId));
  if(e&&studentOK()&&!inMyTrack(e.subject))return modal('<h3>خارج مسارك</h3><p>هذا الاختبار من مادة خارج مسارك الحالي «'+studyTrackLabel(myTrack())+'». لو عاوز تغيّر مسارك، غيّره من صفحة سجلك.</p>',[['رجوع','pri'],['سجلي','',()=>go('record')]]);
  if(!studentOK())return askStudent(()=>startBankExam(examId));
  if(X&&X.tid==='bank:'+examId)return go('exam');
  const begin=async()=>{const attemptId=uid();
    modal('<h3>جارٍ تجهيز الاختبار...</h3><p>تُسحب أسئلتك من بنك الأسئلة الآن.</p>',[]);
    let j;try{j=await api('startBankExam',{examId,attemptId,student:stuPayload()})}
    catch(err){return modal('<h3>تعذّر بدء الاختبار</h3><p class="err">'+esc(err.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},qs0=j.questions||[];
    if(!qs0.length)return modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة في هذا الاختبار حالياً.</p>',[['رجوع','pri']]);
    const optMap=qs0.map(q=>(q.choices||[]).map((_,i)=>i));
    const qs=qs0.map((q,i)=>{const m=bankQ(q);m.choices=optMap[i].map(o=>q.choices[o]);return m});
    const title=ex.title||(e&&e.title)||'اختبار بنك الأسئلة',subject=ex.subject||(e&&e.subject)||'qudrat',minutes=+ex.minutes||(e&&e.minutes)||qs.length;
    registerBankTest({id:'bank:'+examId,title,track:subject,minutes,n:qs.length,bank:'اختبار من بنك الأسئلة',questions:qs});
    toSheet('بدء اختبار',{track:subjName(subject),test:title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
       bank:{examId,attemptId,qids:qs0.map(q=>q.id),optMap,review:ex.review,qs,subject,title,minutes},fixedOpts:1};
    saveX();go('exam')};
  if(X)return modal(`<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت هذا الاختبار فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>`,[['رجوع'],['ابدأ الاختبار الجديد','pri',begin]]);
  modal(`<h3>${esc(e?e.title:'اختبار بنك الأسئلة')}</h3><p>${e?`${ar(e.count)} سؤالاً في ${ar(e.minutes)} دقيقة. `:''}اختبار من بنك الأسئلة، وترتيب الخيارات ثابت أ ب ج د. يمكنك التنقل بين الأسئلة وتمييز ما تريد مراجعته، وينتهي الاختبار تلقائياً عند انتهاء الوقت.${e&&e.attempts?` المحاولات المسموحة: ${ar(e.attempts)}.` :''}${e&&!e.review?' مراجعة الإجابات معطّلة في هذا الاختبار.':''}</p>`,[['رجوع'],['ابدأ الآن','pri',begin]])}

const gradeBank=(meta,answersOriginal,sec,timeout)=>meta.math
  ?api('gradeMathBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :meta.phys
  ?api('gradePhysBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :meta.chem
  ?api('gradeChemBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :meta.bio
  ?api('gradeBioBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :meta.verbal
  ?api('gradeVerbalBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :meta.quant
  ?api('gradeQuantBankExam',{attemptId:meta.attemptId,bankId:meta.bankId||'',topic:meta.topic||'',qids:meta.qids,answers:answersOriginal,
    minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)})
  :api('gradeBankExam',{examId:meta.examId,attemptId:meta.attemptId,qids:meta.qids,answers:answersOriginal,
    student:stuPayload(),minutes:Math.round(sec/60),timeout:!!timeout,device:navigator.userAgent.slice(0,120)});
function bankAttempt(g,meta,qs,ansDisp,optMap,sec,ts){
  const items=qs.map((q,i)=>({t:q.type,k:q.skill||q.type,c:0,ok:g.okFlags&&g.okFlags[i]?1:0,a:ansDisp[i]??null}));
  const review=g.review?g.review.map((r,i)=>r?{answer:optMap[i].indexOf(r.answer),explain:r.explain||''}:null):null;
  return{tid:'bank:'+meta.examId,tr:meta.subject,title:meta.title,ts:ts||Date.now(),score:g.score,total:g.total,pct:g.pct,sec,items,review,qs,bank:true,examId:meta.examId,reviewLocked:!g.review,mistakesAdded:g.mistakesAdded||0,pointsAwarded:g.pointsAwarded||0}}

/* ---- تدريب بنك الأسئلة: سؤال بسؤال، والتصحيح في الخادم فلا حاجة لحارس النسخ ---- */
let PR=null;
async function bankPracticeView(tr){const V=$('view'),T=TRK[tr];
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs([T.name,'#t-'+tr],['تدريب بنك الأسئلة'])}<p class="loading">جارٍ تحميل أسئلة التدريب...</p></div></section>`;
  let j;try{j=await api('bankPractice',{subject:tr})}catch(e){
    if(location.hash.slice(1)!=='bank-'+tr)return;
    V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs([T.name,'#t-'+tr],['تدريب بنك الأسئلة'])}<div class="card"><p class="err">تعذّر تحميل التدريب. ${esc(e.message)}</p><button id="prRe">إعادة المحاولة</button></div></div></section>`;
    $('prRe').onclick=()=>bankPracticeView(tr);return}
  if(location.hash.slice(1)!=='bank-'+tr)return;
  if(j.locked){PR=null;V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs([T.name,'#t-'+tr],['تدريب بنك الأسئلة'])}
    <div class="card"><h2>${esc(pTitle)}</h2><p>التدريب مقفل حالياً${j.examTitle?` أثناء فتح «${esc(j.examTitle)}»`:''} حتى لا تظهر أسئلة الاختبار قبل أدائه. جرّب لاحقاً بعد إغلاق الاختبار.</p>
    <p><a class="btn" href="#t-${tr}">اختبارات ${T.subj}</a></p></div></div></section>`;return}
  const qs=(j.questions||[]).map(q=>Object.assign(bankQ(q),{qid:q.id}));
  if(!qs.length){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs([T.name,'#t-'+tr],['تدريب بنك الأسئلة'])}<div class="card"><h2>تدريب بنك الأسئلة، ${T.subj}</h2><p>لا توجد أسئلة تدريبية متاحة في هذه المادة بعد.</p></div></div></section>`;return}
  PR={tr,all:qs,qs:perm(qs.length,Math.random).map(i=>qs[i]),cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice()}
function paintPractice(){if(!PR)return;const T=TRK[PR.tr],V=$('view'),pTitle=(PR.quant||PR.verbal||PR.bio||PR.math||PR.chem||PR.phys)?PR.title:'تدريب بنك الأسئلة',pCrumb=PR.quant?[['الكمي','#t-qudrat'],['تدريب الكمي بالموضوعات','#qtopics']]:PR.verbal?[['اللفظي','#t-qverbal'],['تدريب اللفظي بالموضوعات','#vtopics']]:PR.bio?[['الأحياء','#t-tahsili'],['تدريب الأحياء بالموضوعات','#btopics']]:PR.chem?[['الكيمياء','#t-tchem'],['تدريب الكيمياء بالموضوعات','#ctopics']]:PR.phys?[['الفيزياء','#t-tphys'],['تدريب الفيزياء بالموضوعات','#ptopics']]:PR.math?[['الرياضيات','#t-tmath'],['تدريب الرياضيات بالموضوعات','#mtopics']]:[[T.name,'#t-'+PR.tr],['تدريب بنك الأسئلة']];
  if(PR.cur>=PR.qs.length){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(...pCrumb)}
    <div class="card" style="text-align:center"><h2>انتهى التدريب</h2><p>أجبت إجابة صحيحة عن ${ar(PR.ok)} من ${ar(PR.done)} سؤالاً (${ar(PR.done?Math.round(PR.ok/PR.done*100):0)}٪).</p>
    <div class="row" style="justify-content:center"><button class="pri" id="prAgain">${(PR.quant||PR.verbal||PR.bio||PR.math||PR.chem||PR.phys)?'أسئلة جديدة من الاختيار نفسه':'تدريب جديد بخلط الأسئلة'}</button>${PR.quant?'<a class="btn gold" href="#qtopics">موضوع آخر</a>':PR.verbal?'<a class="btn gold" href="#vtopics">موضوع آخر</a>':PR.bio?'<a class="btn gold" href="#btopics">موضوع آخر</a>':PR.chem?'<a class="btn gold" href="#ctopics">موضوع آخر</a>':PR.phys?'<a class="btn gold" href="#ptopics">موضوع آخر</a>':PR.math?'<a class="btn gold" href="#mtopics">موضوع آخر</a>':''}<a class="btn" href="#t-${PR.tr}">اختبارات ${T.subj}</a></div></div></div></section>`;
    $('prAgain').onclick=()=>{if(PR.quant)return startQuantPractice(PR.bankId,PR.topic,PR.count);if(PR.verbal)return startVerbalPractice(PR.bankId,PR.topic,PR.count);if(PR.bio)return startBioPractice(PR.bankId,PR.topic,PR.count);if(PR.chem)return startChemPractice(PR.bankId,PR.topic,PR.count);if(PR.phys)return startPhysPractice(PR.bankId,PR.topic,PR.count);if(PR.math)return startMathPractice(PR.bankId,PR.topic,PR.count);PR.qs=perm(PR.all.length,Math.random).map(i=>PR.all[i]);PR.cur=0;PR.ok=0;PR.done=0;PR.sel=null;PR.res=null;paintPractice()};return}
  const q=PR.qs[PR.cur],res=PR.res;
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(...pCrumb)}
   <div class="row" style="justify-content:space-between"><h2 class="prtitle"><img src="img/mascot.svg" alt="فطين" width="40" height="40">${esc(pTitle)}</h2><span class="tag">صحيح ${ar(PR.ok)} من ${ar(PR.done)}</span></div>
   <div class="prprog"><i style="width:${Math.round(PR.cur/PR.qs.length*100)}%"></i></div>
   <p class="small">السؤال ${ar(PR.cur+1)} من ${ar(PR.qs.length)}${q.skill?' · '+esc(q.skill):''}${q.qskill?' · '+esc(q.qskill):''}${q.difficulty?' · '+esc(q.difficulty):''}</p>
   <div class="card">${qText(q)}
    <div class="prch">${q.choices.map((c,i)=>{let cls='';if(res){if(i===res.answer)cls='ok';else if(i===PR.sel)cls='no'}else if(i===PR.sel)cls='on';
      return `<button data-pr="${i}" class="${cls}" ${res||PR.busy?'disabled':''}><span class="l">${LET[i]}</span><span>${md(c)}</span></button>`}).join('')}</div>
    ${res?`<div class="prres ${res.correct?'ok':'no'}"><b>${res.correct?'إجابة صحيحة':'إجابة خاطئة، والصحيحة '+LET[res.answer]}</b>${res.explain?`<p>${md(res.explain)}</p>`:''}${res.correct?(res.pointsAwarded?`<p class="small">+${ar(res.pointsAwarded)} نقطة في <a href="#challenge">تحدي الأسبوع</a></p>`:''):`<p class="small">دخل هذا السؤال <a href="#mistakes">دفتر أخطائك</a> ويرجع لك بكرة للمراجعة.</p>`}</div>`:''}
    <div class="row" style="margin-top:14px">${res?`<button class="pri" id="prNext">${PR.cur<PR.qs.length-1?'السؤال التالي':'إنهاء التدريب'}</button>`:''}
    <span style="flex:1"></span><button id="prShuffle">خلط وإعادة البدء</button></div>
   </div></div></section>`;
  V.querySelectorAll('[data-pr]').forEach(b=>b.onclick=async()=>{if(PR.res||PR.busy)return;PR.busy=true;PR.sel=+b.dataset.pr;paintPractice();
    try{const r=await api(PR.math?'checkMathAnswer':PR.phys?'checkPhysAnswer':PR.chem?'checkChemAnswer':PR.bio?'checkBioAnswer':PR.verbal?'checkVerbalAnswer':PR.quant?'checkQuantAnswer':'checkBankAnswer',{qid:q.qid,choice:PR.sel});PR.res=r;PR.done++;if(r.correct)PR.ok++;getGrowth(true)}
    catch(e){PR.sel=null;modal('<h3>تعذّر التحقق</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']])}
    PR.busy=false;paintPractice()});
  const nx=$('prNext');if(nx)nx.onclick=()=>{PR.cur++;PR.sel=null;PR.res=null;paintPractice();scrollTo(0,0)};
  $('prShuffle').onclick=()=>{if(PR.quant)return startQuantPractice(PR.bankId,PR.topic,PR.count);if(PR.verbal)return startVerbalPractice(PR.bankId,PR.topic,PR.count);if(PR.bio)return startBioPractice(PR.bankId,PR.topic,PR.count);if(PR.chem)return startChemPractice(PR.bankId,PR.topic,PR.count);if(PR.phys)return startPhysPractice(PR.bankId,PR.topic,PR.count);if(PR.math)return startMathPractice(PR.bankId,PR.topic,PR.count);PR.qs=perm(PR.all.length,Math.random).map(i=>PR.all[i]);PR.cur=0;PR.ok=0;PR.done=0;PR.sel=null;PR.res=null;paintPractice()};
  bindZoom()}

/* ================= بنوك الكمي بالموضوعات v19 =================
   أسئلة كتاب «الأول في القدرات: بنوك الأسئلة، القسم الكمي» بصورها الأصلية
   كما هي في الكتاب، مقسمة ستة بنوك ومصنفة بموضوعات كتاب الدروس.
   الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة في خادم Apps Script فقط،
   والتصحيح فوري من الخادم في التدريب وبعد التسليم في اختبار البنك. */
const QB=()=>window.QBANK_INDEX||{banks:[],topics:[],total:0};
const qTopic=code=>QB().topics.find(t=>t.code===code)||null;
const qTopicByName=name=>QB().topics.find(t=>t.name===name)||null;
const qBank=id=>QB().banks.find(b=>b.id===id)||null;
async function loadQuantBank(id){
  if(window.QBANKS&&window.QBANKS[id])return window.QBANKS[id];
  const b=qBank(id);if(!b)throw new Error('بنك الكمي غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261228-191');
  if(!window.QBANKS||!window.QBANKS[id])throw new Error('تعذّر تحميل بنك الكمي');
  return window.QBANKS[id];
}
const quantQ=(q,bankId)=>{const t=qTopic(q.topic),b=qBank(bankId);
  return{type:'قدرات كمي',skill:t?t.name:'تدريب كمي',qskill:q.skill||'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك الكمي')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function quantQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadQuantBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك الكمي، حدّث الصفحة وحاول مرة أخرى');
    return quantQ(q,m.bankId)});
}
const qLessonHref=t=>t?'#pdfs-'+t.code:'#pdfs';
let QT={bank:'',topic:'',count:10};
function quantHubCard(){
  const total=QB().total||1056;
  return `<a class="tcard qudrat practicecard qhubcard" href="#qtopics"><span class="trb">القدرات (كمي) · بنوك الكتاب</span><h3>تدريب الكمي بالموضوعات</h3><span class="meta">${ar(total)} سؤالاً من كتاب بنوك الأسئلة في ستة بنوك مستقلة، مصنفة بموضوعات الدروس، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function quantTopicsView(presetTopic){
  if(presetTopic&&qTopic(presetTopic))QT.topic=presetTopic;
  const V=$('view'),banks=QB().banks,topics=QB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(QT.bank&&b.id!==QT.bank)return;
    n+=QT.topic?(b.topics[QT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(QT.count,Math.max(1,pool));
    const selBank=qBank(QT.bank),selTopic=qTopic(QT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم القدرات','#g-qudrat'],['الكمي','#t-qudrat'],['تدريب الكمي بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🎯 تدريب الكمي بالموضوعات</h2>
     <p>${ar(QB().total)} سؤالاً من كتاب «الأول في القدرات: بنوك الأسئلة، القسم الكمي» بصورها وتنسيقها الأصلي، في ستة بنوك مستقلة ومصنفة بموضوعات كتاب الدروس. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار القدرات، لقياس مستواك العام. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها الدقيق.</p><a class="btn" href="#t-qudrat">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في موضوع واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="qtBank"><option value="">كل البنوك الستة</option>${banks.map(b=>`<option value="${b.id}" ${QT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="qtTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${QT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="qtCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${QT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(selTopic.lesson)}</b> في مكتبة PDF، يظهر بعد رفع أجزاء كتاب الدروس. <a href="${qLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="qtPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="qtExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك الستة المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard qudrat"><span class="trb">بنك مستقل من كتاب بنوك الأسئلة</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-qbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-qbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">الموضوعات حسب كتاب الدروس</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard qudrat"><span class="trb">${esc(t.unit)}</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(t.lesson)}</span><div class="row"><button type="button" class="pri" data-qtopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-qtopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${qLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك والاختبارات المحاكية تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه. و«خطتي» تفتح تدريب أضعف موضوعاتك الكمية مباشرة.</p>
    </div></section>`;
    $('qtBank').onchange=e=>{QT.bank=e.target.value;paint()};
    $('qtTopic').onchange=e=>{QT.topic=e.target.value;paint()};
    $('qtCount').onchange=e=>{QT.count=+e.target.value;paint()};
    $('qtPractice').onclick=()=>startQuantPractice(QT.bank,QT.topic,count);
    $('qtExam').onclick=()=>startQuantExam(QT.bank,QT.topic,count);
    V.querySelectorAll('[data-qbank-practice]').forEach(b=>b.onclick=()=>startQuantPractice(b.dataset.qbankPractice,'',10));
    V.querySelectorAll('[data-qbank-exam]').forEach(b=>b.onclick=()=>startQuantExam(b.dataset.qbankExam,'',20));
    V.querySelectorAll('[data-qtopic-practice]').forEach(b=>b.onclick=()=>startQuantPractice('',b.dataset.qtopicPractice,10));
    V.querySelectorAll('[data-qtopic-exam]').forEach(b=>b.onclick=()=>startQuantExam('',b.dataset.qtopicExam,20));
  };
  paint();
}
async function startQuantPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startQuantPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الكمي','#t-qudrat'],['تدريب الكمي بالموضوعات','#qtopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('quantPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الكمي','#t-qudrat'],['تدريب الكمي بالموضوعات','#qtopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v19 من المشرف أولاً.</p><a class="btn pri" href="#qtopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await quantQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=qTopic(topic),b=qBank(bankId);
  PR={tr:'qudrat',quant:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب الكمي بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startQuantExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startQuantExam(bankId,topic,count));
  const t=qTopic(topic),b=qBank(bankId);
  const title='اختبار بنك الكمي'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب الكمي الآن.</p>',[]);
    let j;try{j=await api('quantExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v19 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await quantQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('qbank-'+(bankId||topic||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'qudrat',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في القدرات، القسم الكمي',questions:qs});
    toSheet('بدء اختبار',{track:TRK.qudrat.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{quant:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'qudrat',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب الكمي، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ================= بنوك اللفظي بالموضوعات v20 =================
   أسئلة كتاب «الأول في القدرات: بنوك أسئلة اللفظي» بصورها الأصلية كما هي
   في الكتاب، خمسة بنوك هي موضوعات اللفظي الخمسة، وأسئلة استيعاب المقروء
   يظهر نصها بصورته فوق السؤال وأسئلة النص الواحد متتابعة دائماً.
   الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة في خادم Apps Script فقط،
   والتصحيح فوري من الخادم في التدريب وبعد التسليم في اختبار البنك. */
const VB=()=>window.VBANK_INDEX||{banks:[],topics:[],total:0};
const vTopic=code=>VB().topics.find(t=>t.code===code)||null;
const vTopicByName=name=>VB().topics.find(t=>t.name===name)||null;
const vBank=id=>VB().banks.find(b=>b.id===id)||null;
const VLESSON={a:'اللفظي – الباب ١: التناظر اللفظي',b:'اللفظي – الباب ٢: إكمال الجمل',
  c:'اللفظي – الباب ٣: الخطأ السياقي',d:'اللفظي – الباب ٤: المفردة الشاذة',
  e:'اللفظي – الباب ٥: استيعاب المقروء'};
async function loadVerbalBank(id){
  if(window.VBANKS&&window.VBANKS[id])return window.VBANKS[id];
  const b=vBank(id);if(!b)throw new Error('بنك اللفظي غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261230-240');
  if(!window.VBANKS||!window.VBANKS[id])throw new Error('تعذّر تحميل بنك اللفظي');
  return window.VBANKS[id];
}
const verbalQ=(q,bankId)=>{const t=vTopic(q.topic),b=vBank(bankId);
  const bank=window.VBANKS&&window.VBANKS[bankId];
  const p=q.passage&&bank?(bank.passages||[]).find(x=>x.id===q.passage):null;
  return{type:'قدرات لفظي',skill:t?t.name:'تدريب لفظي',qskill:q.skill||'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    group:p?'vpass:'+p.id:'',
    passage:p?{title:'نص «'+p.title+'» — الأسئلة '+ar(p.qFirst)+' إلى '+ar(p.qLast)+' على هذا النص',text:''}:null,
    passageFig:p?{img:p.img,alt:'نص استيعاب المقروء: '+p.title,q:1}:null,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك اللفظي')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function verbalQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadVerbalBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك اللفظي، حدّث الصفحة وحاول مرة أخرى');
    return verbalQ(q,m.bankId)});
}
/* البحث في مكتبة PDF باسم الموضوع نفسه، فتظهر أجزاء دروس اللفظي المرفوعة
   بعناوين «اللفظي – الباب …: <اسم الموضوع>» مهما كان تقسيم الأجزاء */
const vLessonHref=t=>t?'#pdfs-v'+t.code:'#pdfs';
let VT={bank:'',topic:'',count:10};
function verbalHubCard(){
  const total=VB().total||1028;
  return `<a class="tcard qverbal practicecard qhubcard" href="#vtopics"><span class="trb">القدرات (لفظي) · بنوك الكتاب</span><h3>تدريب اللفظي بالموضوعات</h3><span class="meta">${ar(total)} سؤالاً من كتاب بنوك أسئلة اللفظي في خمسة بنوك مستقلة، مصنفة بموضوعات اللفظي الخمسة، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function verbalTopicsView(presetTopic){
  if(presetTopic&&vTopic(presetTopic))VT.topic=presetTopic;
  const V=$('view'),banks=VB().banks,topics=VB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(VT.bank&&b.id!==VT.bank)return;
    n+=VT.topic?(b.topics[VT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(VT.count,Math.max(1,pool));
    const selBank=vBank(VT.bank),selTopic=vTopic(VT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم القدرات','#g-qudrat'],['اللفظي','#t-qverbal'],['تدريب اللفظي بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🎯 تدريب اللفظي بالموضوعات</h2>
     <p>${ar(VB().total)} سؤالاً من كتاب «الأول في القدرات: بنوك أسئلة اللفظي» بصورها وتنسيقها الأصلي، في خمسة بنوك مستقلة هي موضوعات اللفظي الخمسة، وفيها ${ar(50)} نص استيعاب مقروء تظهر صورته فوق أسئلته المتتابعة. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار القدرات، لقياس مستواك العام في القسم اللفظي. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها.</p><a class="btn" href="#t-qverbal">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في موضوع واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="vtBank"><option value="">كل البنوك الخمسة</option>${banks.map(b=>`<option value="${b.id}" ${VT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="vtTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${VT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="vtCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${VT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب، وأسئلة نص استيعاب المقروء الواحد متتابعة ونصها فوقها.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(VLESSON[selTopic.code])}</b> في مكتبة PDF، يظهر بعد رفع أجزاء كتاب دروس اللفظي. <a href="${vLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="vtPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="vtExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك الخمسة المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard qverbal"><span class="trb">بنك مستقل من كتاب بنوك أسئلة اللفظي</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً${b.passages?' · '+ar(b.passages)+' نصاً':''}</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-vbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-vbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">الموضوعات الخمسة</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard qverbal"><span class="trb">القدرات، القسم اللفظي</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(VLESSON[t.code])}</span><div class="row"><button type="button" class="pri" data-vtopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-vtopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${vLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه ودرس الموضوع PDF. و«خطتي» تفتح تدريب أضعف موضوعاتك اللفظية مباشرة.</p>
    </div></section>`;
    $('vtBank').onchange=e=>{VT.bank=e.target.value;paint()};
    $('vtTopic').onchange=e=>{VT.topic=e.target.value;paint()};
    $('vtCount').onchange=e=>{VT.count=+e.target.value;paint()};
    $('vtPractice').onclick=()=>startVerbalPractice(VT.bank,VT.topic,count);
    $('vtExam').onclick=()=>startVerbalExam(VT.bank,VT.topic,count);
    V.querySelectorAll('[data-vbank-practice]').forEach(b=>b.onclick=()=>startVerbalPractice(b.dataset.vbankPractice,'',10));
    V.querySelectorAll('[data-vbank-exam]').forEach(b=>b.onclick=()=>startVerbalExam(b.dataset.vbankExam,'',20));
    V.querySelectorAll('[data-vtopic-practice]').forEach(b=>b.onclick=()=>startVerbalPractice('',b.dataset.vtopicPractice,10));
    V.querySelectorAll('[data-vtopic-exam]').forEach(b=>b.onclick=()=>startVerbalExam('',b.dataset.vtopicExam,20));
  };
  paint();
}
async function startVerbalPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startVerbalPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['اللفظي','#t-qverbal'],['تدريب اللفظي بالموضوعات','#vtopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('verbalPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['اللفظي','#t-qverbal'],['تدريب اللفظي بالموضوعات','#vtopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v20 من المشرف أولاً.</p><a class="btn pri" href="#vtopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await verbalQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=vTopic(topic),b=vBank(bankId);
  PR={tr:'qverbal',verbal:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب اللفظي بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startVerbalExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startVerbalExam(bankId,topic,count));
  const t=vTopic(topic),b=vBank(bankId);
  const title='اختبار بنك اللفظي'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب اللفظي الآن.</p>',[]);
    let j;try{j=await api('verbalExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v20 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await verbalQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('vbank-'+(bankId||topic||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'qverbal',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في القدرات، القسم اللفظي',questions:qs});
    toSheet('بدء اختبار',{track:TRK.qverbal.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{verbal:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'qverbal',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب اللفظي، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب، وأسئلة نص استيعاب المقروء الواحد متتابعة ونصها فوقها. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ================= بنوك الأحياء بالموضوعات v21 =================
   أسئلة كتاب بنوك أسئلة الأحياء (التحصيلي) بصورها الأصلية كما هي
   في الكتاب، تسعة بنوك هي موضوعات الأحياء التسعة (٧٦٨ سؤالاً).
   الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة في خادم Apps Script فقط،
   والتصحيح فوري من الخادم في التدريب وبعد التسليم في اختبار البنك.
   type وskill معاً = اسم موضوع الأحياء، حتى تتجمع نتيجة اختبار البنك
   مع اختبارات الأحياء المحاكية في «النتيجة حسب الوحدة» والخطة. */
const BB=()=>window.BBANK_INDEX||{banks:[],topics:[],total:0};
const bTopic=code=>BB().topics.find(t=>t.code===code)||null;
const bTopicByName=name=>BB().topics.find(t=>t.name===name)||null;
const bBank=id=>BB().banks.find(b=>b.id===id)||null;
const BLESSON={a:'الأحياء – الوحدة 1: مقدمة في علم الأحياء',
  b:'الأحياء – الوحدة 2: التصنيف الحديث والوحدة 3: الطلائعيات والفطريات',
  c:'الأحياء – الوحدة 4: المملكة الحيوانية: اللافقاريات',
  d:'الأحياء – الوحدة 5: المملكة الحيوانية: الفقاريات',
  e:'الأحياء – الوحدة 7: المملكة النباتية',
  f:'الأحياء – الوحدة 6: أجهزة جسم الإنسان',
  g:'الأحياء – الوحدة 8: الخلية',
  h:'الأحياء – الوحدة 9: الوراثة',
  i:'الأحياء – الوحدة 10: علم البيئة والوحدة 11: التنوع الحيوي وسلوك الحيوان'};
/* كلمة البحث في مكتبة PDF كما تظهر في عناوين دروس الأحياء
   «الأحياء – الوحدة N: …»، فاسم وحدة الدرس قد يختلف عن اسم موضوع
   البنك (مثلاً موضوع «الخلية وكيمياؤها» درسه «الوحدة 8: الخلية») */
const BSEARCH={a:'مقدمة في علم الأحياء',b:'البكتيريا',c:'اللافقاريات',d:'الفقاريات',e:'المملكة النباتية',f:'أجهزة جسم الإنسان',g:'الخلية',h:'الوراثة',i:'علم البيئة'};
async function loadBioBank(id){
  if(window.BBANKS&&window.BBANKS[id])return window.BBANKS[id];
  const b=bBank(id);if(!b)throw new Error('بنك الأحياء غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261230-240');
  if(!window.BBANKS||!window.BBANKS[id])throw new Error('تعذّر تحميل بنك الأحياء');
  return window.BBANKS[id];
}
const bioQ=(q,bankId)=>{const t=bTopic(q.topic),b=bBank(bankId);
  const name=t?t.name:'تدريب أحياء';
  return{type:name,skill:name,qskill:q.skill&&q.skill!==name?q.skill:'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك الأحياء')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function bioQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadBioBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك الأحياء، حدّث الصفحة وحاول مرة أخرى');
    return bioQ(q,m.bankId)});
}
const bLessonHref=t=>t?'#pdfs-b'+t.code:'#pdfs';
let BT={bank:'',topic:'',count:10};
function bioHubCard(){
  const total=BB().total||768;
  return `<a class="tcard tahsili practicecard qhubcard" href="#btopics"><span class="trb">التحصيلي (أحياء) · بنوك الكتاب</span><h3>تدريب الأحياء بالموضوعات</h3><span class="meta">${ar(total)} سؤالاً من كتاب بنوك أسئلة الأحياء في تسعة بنوك مستقلة، مصنفة بموضوعات الأحياء التسعة، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function bioTopicsView(presetTopic){
  if(presetTopic&&bTopic(presetTopic))BT.topic=presetTopic;
  const V=$('view'),banks=BB().banks,topics=BB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(BT.bank&&b.id!==BT.bank)return;
    n+=BT.topic?(b.topics[BT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(BT.count,Math.max(1,pool));
    const selBank=bBank(BT.bank),selTopic=bTopic(BT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم التحصيلي','#g-tahsili'],['الأحياء','#t-tahsili'],['تدريب الأحياء بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🧬 تدريب الأحياء بالموضوعات</h2>
     <p>${ar(BB().total)} سؤالاً من كتاب بنوك أسئلة الأحياء بصورها وتنسيقها الأصلي، في تسعة بنوك مستقلة هي موضوعات الأحياء التسعة. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار التحصيلي، لقياس مستواك العام في الأحياء. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها.</p><a class="btn" href="#t-tahsili">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في موضوع واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="btBank"><option value="">كل البنوك التسعة</option>${banks.map(b=>`<option value="${b.id}" ${BT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="btTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${BT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="btCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${BT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(BLESSON[selTopic.code])}</b> في مكتبة PDF. <a href="${bLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="btPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="btExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك التسعة المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard tahsili"><span class="trb">بنك مستقل من كتاب بنوك أسئلة الأحياء</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-bbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-bbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">الموضوعات التسعة</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard tahsili"><span class="trb">التحصيلي، الأحياء</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(BLESSON[t.code])}</span><div class="row"><button type="button" class="pri" data-btopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-btopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${bLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه ودرس الموضوع PDF. و«خطتي» تفتح تدريب أضعف موضوعاتك في الأحياء مباشرة.</p>
    </div></section>`;
    $('btBank').onchange=e=>{BT.bank=e.target.value;paint()};
    $('btTopic').onchange=e=>{BT.topic=e.target.value;paint()};
    $('btCount').onchange=e=>{BT.count=+e.target.value;paint()};
    $('btPractice').onclick=()=>startBioPractice(BT.bank,BT.topic,count);
    $('btExam').onclick=()=>startBioExam(BT.bank,BT.topic,count);
    V.querySelectorAll('[data-bbank-practice]').forEach(b=>b.onclick=()=>startBioPractice(b.dataset.bbankPractice,'',10));
    V.querySelectorAll('[data-bbank-exam]').forEach(b=>b.onclick=()=>startBioExam(b.dataset.bbankExam,'',20));
    V.querySelectorAll('[data-btopic-practice]').forEach(b=>b.onclick=()=>startBioPractice('',b.dataset.btopicPractice,10));
    V.querySelectorAll('[data-btopic-exam]').forEach(b=>b.onclick=()=>startBioExam('',b.dataset.btopicExam,20));
  };
  paint();
}
async function startBioPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startBioPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الأحياء','#t-tahsili'],['تدريب الأحياء بالموضوعات','#btopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('bioPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الأحياء','#t-tahsili'],['تدريب الأحياء بالموضوعات','#btopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v21 من المشرف أولاً.</p><a class="btn pri" href="#btopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await bioQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=bTopic(topic),b=bBank(bankId);
  PR={tr:'tahsili',bio:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب الأحياء بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startBioExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startBioExam(bankId,topic,count));
  const t=bTopic(topic),b=bBank(bankId);
  const title='اختبار بنك الأحياء'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب الأحياء الآن.</p>',[]);
    let j;try{j=await api('bioExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v21 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await bioQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('bbank-'+(topic?'topic-'+topic:bankId||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'tahsili',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في التحصيلي، الأحياء',questions:qs});
    toSheet('بدء اختبار',{track:TRK.tahsili.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{bio:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'tahsili',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب الأحياء، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ================= بنوك الكيمياء بالموضوعات v23 =================
   أسئلة كتاب بنوك أسئلة الكيمياء (التحصيلي) بصورها الأصلية كما هي
   في الكتاب، أحد عشر بنكاً هي وحدات الكيمياء (٣٤٩ سؤالاً).
   الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة في خادم Apps Script فقط،
   والتصحيح فوري من الخادم في التدريب وبعد التسليم في اختبار البنك.
   type وskill معاً = اسم موضوع الكيمياء، حتى تتجمع نتيجة اختبار البنك
   مع اختبارات الكيمياء المحاكية في «النتيجة حسب الوحدة» والخطة. */
const CB=()=>window.CBANK_INDEX||{banks:[],topics:[],total:0};
const cTopic=code=>CB().topics.find(t=>t.code===code)||null;
const cTopicByName=name=>CB().topics.find(t=>t.name===name)||null;
const cBank=id=>CB().banks.find(b=>b.id===id)||null;
const CLESSON={cbk1:'الكيمياء – الوحدة 1: مقدمة في علم الكيمياء',cbk2:'الكيمياء – الوحدة 2: نظريات الذرة والجدول الدوري',cbk3:'الكيمياء – الوحدة 3: الروابط وقوى التجاذب',cbk4:'الكيمياء – الوحدة 4: الحساب الكيميائي والغازات والطاقة',cbk5:'الكيمياء – الوحدة 5: سرعة التفاعل والاتزان',cbk6:'الكيمياء – الوحدة 6: المخاليط والمحاليل',cbk7:'الكيمياء – الوحدة 7: الأحماض والقواعد',cbk8:'الكيمياء – الوحدة 8: الكيمياء الكهربائية',cbk9:'الكيمياء – الوحدة 9: الهيدروكربونات',cbk10:'الكيمياء – الوحدة 10: مشتقات الهيدروكربونات',cbk11:'الكيمياء – الوحدة 11: المركبات العضوية الحيوية'};
const CSEARCH={};
async function loadChemBank(id){
  if(window.CBANKS&&window.CBANKS[id])return window.CBANKS[id];
  const b=cBank(id);if(!b)throw new Error('بنك الكيمياء غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261230-240');
  if(!window.CBANKS||!window.CBANKS[id])throw new Error('تعذّر تحميل بنك الكيمياء');
  return window.CBANKS[id];
}
const chemQ=(q,bankId)=>{const t=cTopic(q.topic),b=cBank(bankId);
  const name=t?t.name:'تدريب كيمياء';
  return{type:name,skill:name,qskill:q.skill&&q.skill!==name?q.skill:'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك الكيمياء')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function chemQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadChemBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك الكيمياء، حدّث الصفحة وحاول مرة أخرى');
    return chemQ(q,m.bankId)});
}
const cLessonHref=t=>t?'#pdfs-'+t.code:'#pdfs';
let CT={bank:'',topic:'',count:10};
function chemHubCard(){
  const total=CB().total||349;
  return `<a class="tcard tchem practicecard qhubcard" href="#ctopics"><span class="trb">التحصيلي (كيمياء) · بنوك الكتاب</span><h3>تدريب الكيمياء بالموضوعات</h3><span class="meta">${ar(total)} سؤالاً من كتاب بنوك أسئلة الكيمياء في أحد عشر بنكاً مستقلاً، مصنفة بوحدات الكيمياء، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function chemTopicsView(presetTopic){
  if(presetTopic&&cTopic(presetTopic))CT.topic=presetTopic;
  const V=$('view'),banks=CB().banks,topics=CB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(CT.bank&&b.id!==CT.bank)return;
    n+=CT.topic?(b.topics[CT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(CT.count,Math.max(1,pool));
    const selBank=cBank(CT.bank),selTopic=cTopic(CT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم التحصيلي','#g-tahsili'],['الكيمياء','#t-tchem'],['تدريب الكيمياء بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>🧬 تدريب الكيمياء بالموضوعات</h2>
     <p>${ar(CB().total)} سؤالاً من كتاب بنوك أسئلة الكيمياء بصورها وتنسيقها الأصلي، في أحد عشر بنكاً مستقلاً هي وحدات الكيمياء. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار التحصيلي، لقياس مستواك العام في الكيمياء. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها.</p><a class="btn" href="#t-tahsili">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في موضوع واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="ctBank"><option value="">كل البنوك التسعة</option>${banks.map(b=>`<option value="${b.id}" ${CT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="ctTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${CT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="ctCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${CT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(CLESSON[selTopic.code])}</b> في مكتبة PDF. <a href="${cLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="ctPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="ctExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك التسعة المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard tchem"><span class="trb">بنك مستقل من كتاب بنوك أسئلة الكيمياء</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-cbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-cbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">الموضوعات التسعة</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard tchem"><span class="trb">التحصيلي، الكيمياء</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(CLESSON[t.code])}</span><div class="row"><button type="button" class="pri" data-ctopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-ctopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${cLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه ودرس الموضوع PDF. و«خطتي» تفتح تدريب أضعف موضوعاتك في الكيمياء مباشرة.</p>
    </div></section>`;
    $('ctBank').onchange=e=>{CT.bank=e.target.value;paint()};
    $('ctTopic').onchange=e=>{CT.topic=e.target.value;paint()};
    $('ctCount').onchange=e=>{CT.count=+e.target.value;paint()};
    $('ctPractice').onclick=()=>startChemPractice(CT.bank,CT.topic,count);
    $('ctExam').onclick=()=>startChemExam(CT.bank,CT.topic,count);
    V.querySelectorAll('[data-cbank-practice]').forEach(b=>b.onclick=()=>startChemPractice(b.dataset.cbankPractice,'',10));
    V.querySelectorAll('[data-cbank-exam]').forEach(b=>b.onclick=()=>startChemExam(b.dataset.cbankExam,'',20));
    V.querySelectorAll('[data-ctopic-practice]').forEach(b=>b.onclick=()=>startChemPractice('',b.dataset.ctopicPractice,10));
    V.querySelectorAll('[data-ctopic-exam]').forEach(b=>b.onclick=()=>startChemExam('',b.dataset.ctopicExam,20));
  };
  paint();
}
async function startChemPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startChemPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الكيمياء','#t-tchem'],['تدريب الكيمياء بالموضوعات','#ctopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('chemPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الكيمياء','#t-tchem'],['تدريب الكيمياء بالموضوعات','#ctopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v23 من المشرف أولاً.</p><a class="btn pri" href="#ctopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await chemQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=cTopic(topic),b=cBank(bankId);
  PR={tr:'tchem',chem:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب الكيمياء بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startChemExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startChemExam(bankId,topic,count));
  const t=cTopic(topic),b=cBank(bankId);
  const title='اختبار بنك الكيمياء'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب الكيمياء الآن.</p>',[]);
    let j;try{j=await api('chemExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v23 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await chemQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('cbank-'+(topic?'topic-'+topic:bankId||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'tchem',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في التحصيلي، الكيمياء',questions:qs});
    toSheet('بدء اختبار',{track:TRK.tchem.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{chem:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'tchem',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب الكيمياء، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ================= بنوك الفيزياء بالموضوعات v24 =================
   أسئلة كتاب بنوك أسئلة الفيزياء (التحصيلي) بصورها الأصلية كما هي
   في الكتاب، أحد عشر بنكاً هي وحدات الفيزياء (٥١٩ سؤالاً).
   الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة في خادم Apps Script فقط،
   والتصحيح فوري من الخادم في التدريب وبعد التسليم في اختبار البنك.
   type وskill معاً = اسم موضوع الفيزياء، حتى تتجمع نتيجة اختبار البنك
   مع اختبارات الفيزياء المحاكية في «النتيجة حسب الوحدة» والخطة. */
const PB=()=>window.PBANK_INDEX||{banks:[],topics:[],total:0};
const pTopic=code=>PB().topics.find(t=>t.code===code)||null;
const pTopicByName=name=>PB().topics.find(t=>t.name===name)||null;
const pBank=id=>PB().banks.find(b=>b.id===id)||null;
const PLESSON={pbk1:'الفيزياء – الوحدة 1: القياس والمتجهات',pbk2:'الفيزياء – الوحدة 2: الحركة في خط مستقيم',pbk3:'الفيزياء – الوحدة 3: القوى وقوانين نيوتن',pbk4:'الفيزياء – الوحدة 4: الحركة في بعدين والجاذبية',pbk5:'الفيزياء – الوحدة 5: الزخم والشغل والطاقة',pbk6:'الفيزياء – الوحدة 6: الحرارة وحالات المادة',pbk7:'الفيزياء – الوحدة 7: الموجات والصوت',pbk8:'الفيزياء – الوحدة 8: الضوء والبصريات',pbk9:'الفيزياء – الوحدة 9: الكهرباء',pbk10:'الفيزياء – الوحدة 10: المغناطيسية والحث',pbk11:'الفيزياء – الوحدة 11: الفيزياء الحديثة'};
const PSEARCH={};
async function loadPhysBank(id){
  if(window.PBANKS&&window.PBANKS[id])return window.PBANKS[id];
  const b=pBank(id);if(!b)throw new Error('بنك الفيزياء غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261230-240');
  if(!window.PBANKS||!window.PBANKS[id])throw new Error('تعذّر تحميل بنك الفيزياء');
  return window.PBANKS[id];
}
const physQ=(q,bankId)=>{const t=pTopic(q.topic),b=pBank(bankId);
  const name=t?t.name:'تدريب فيزياء';
  return{type:name,skill:name,qskill:q.skill&&q.skill!==name?q.skill:'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك الفيزياء')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function physQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadPhysBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك الفيزياء، حدّث الصفحة وحاول مرة أخرى');
    return physQ(q,m.bankId)});
}
const pLessonHref=t=>t?'#pdfs-'+t.code:'#pdfs';
let PT={bank:'',topic:'',count:10};
function physHubCard(){
  const total=PB().total||519;
  return `<a class="tcard tphys practicecard qhubcard" href="#ptopics"><span class="trb">التحصيلي (فيزياء) · بنوك الكتاب</span><h3>تدريب الفيزياء بالموضوعات</h3><span class="meta">${ar(total)} سؤالاً من كتاب بنوك أسئلة الفيزياء في أحد عشر بنكاً مستقلاً، مصنفة بوحدات الفيزياء، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function physTopicsView(presetTopic){
  if(presetTopic&&pTopic(presetTopic))PT.topic=presetTopic;
  const V=$('view'),banks=PB().banks,topics=PB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(PT.bank&&b.id!==PT.bank)return;
    n+=PT.topic?(b.topics[PT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(PT.count,Math.max(1,pool));
    const selBank=pBank(PT.bank),selTopic=pTopic(PT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم التحصيلي','#g-tahsili'],['الفيزياء','#t-tphys'],['تدريب الفيزياء بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>⚛️ تدريب الفيزياء بالموضوعات</h2>
     <p>${ar(PB().total)} سؤالاً من كتاب بنوك أسئلة الفيزياء بصورها وتنسيقها الأصلي، في أحد عشر بنكاً مستقلاً هي وحدات الفيزياء. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار التحصيلي، لقياس مستواك العام في الفيزياء. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها.</p><a class="btn" href="#t-tphys">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في موضوع واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="ptBank"><option value="">كل البنوك الأحد عشر</option>${banks.map(b=>`<option value="${b.id}" ${PT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="ptTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${PT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="ptCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${PT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(PLESSON[selTopic.code])}</b> في مكتبة PDF. <a href="${pLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="ptPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="ptExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك الأحد عشر المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard tphys"><span class="trb">بنك مستقل من كتاب بنوك أسئلة الفيزياء</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-pbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-pbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">الموضوعات الأحد عشر</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard tphys"><span class="trb">التحصيلي، الفيزياء</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(PLESSON[t.code])}</span><div class="row"><button type="button" class="pri" data-ptopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-ptopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${pLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه ودرس الموضوع PDF. و«خطتي» تفتح تدريب أضعف موضوعاتك في الفيزياء مباشرة.</p>
    </div></section>`;
    $('ptBank').onchange=e=>{PT.bank=e.target.value;paint()};
    $('ptTopic').onchange=e=>{PT.topic=e.target.value;paint()};
    $('ptCount').onchange=e=>{PT.count=+e.target.value;paint()};
    $('ptPractice').onclick=()=>startPhysPractice(PT.bank,PT.topic,count);
    $('ptExam').onclick=()=>startPhysExam(PT.bank,PT.topic,count);
    V.querySelectorAll('[data-pbank-practice]').forEach(b=>b.onclick=()=>startPhysPractice(b.dataset.pbankPractice,'',10));
    V.querySelectorAll('[data-pbank-exam]').forEach(b=>b.onclick=()=>startPhysExam(b.dataset.pbankExam,'',20));
    V.querySelectorAll('[data-ptopic-practice]').forEach(b=>b.onclick=()=>startPhysPractice('',b.dataset.ptopicPractice,10));
    V.querySelectorAll('[data-ptopic-exam]').forEach(b=>b.onclick=()=>startPhysExam('',b.dataset.ptopicExam,20));
  };
  paint();
}
async function startPhysPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startPhysPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الفيزياء','#t-tphys'],['تدريب الفيزياء بالموضوعات','#ptopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('physPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الفيزياء','#t-tphys'],['تدريب الفيزياء بالموضوعات','#ptopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v24 من المشرف أولاً.</p><a class="btn pri" href="#ptopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await physQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=pTopic(topic),b=pBank(bankId);
  PR={tr:'tphys',phys:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب الفيزياء بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startPhysExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startPhysExam(bankId,topic,count));
  const t=pTopic(topic),b=pBank(bankId);
  const title='اختبار بنك الفيزياء'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب الفيزياء الآن.</p>',[]);
    let j;try{j=await api('physExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v24 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await physQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('pbank-'+(topic?'topic-'+topic:bankId||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'tphys',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في التحصيلي، الفيزياء',questions:qs});
    toSheet('بدء اختبار',{track:TRK.tphys.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{phys:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'tphys',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب الفيزياء، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ================= بنوك الرياضيات بالموضوعات v22 =================
   أسئلة كتاب بنوك أسئلة الرياضيات (التحصيلي) بصورها الأصلية كما هي
   في الكتاب، مصنفة بأبواب الرياضيات الثلاثين (أكواد الموضوعات t01..t30
   بترتيب أبواب الكتاب، والرابط #mtrain-t07 مثلاً). الصور وحدها في ملفات الموقع؛ مفاتيح الإجابة
   في خادم Apps Script فقط، والتصحيح فوري من الخادم في التدريب وبعد
   التسليم في اختبار البنك.
   type وskill معاً = اسم باب الرياضيات، حتى تتجمع نتيجة اختبار البنك
   مع اختبارات الرياضيات المحاكية في «النتيجة حسب الوحدة» والخطة.
   أسماء الأبواب والدروس والأعداد في data/mbank/index.js من مصدر
   استخراج البنوك نفسه الذي ولّد MBANK_DATA في الخادم (1795 سؤالاً). */
const MB=()=>window.MBANK_INDEX||{banks:[],topics:[],total:0};
const mTopic=code=>MB().topics.find(t=>t.code===code)||null;
const mTopicByName=name=>MB().topics.find(t=>t.name===name)||null;
const mBank=id=>MB().banks.find(b=>b.id===id)||null;
const mLesson=t=>t?(t.lesson||('الرياضيات – '+t.name)):'';
async function loadMathBank(id){
  if(window.MBANKS&&window.MBANKS[id])return window.MBANKS[id];
  const b=mBank(id);if(!b)throw new Error('بنك الرياضيات غير معروف');
  for(const f of (b.files||[b.file]))await loadScript(f+'?v=20261230-240');
  if(!window.MBANKS||!window.MBANKS[id])throw new Error('تعذّر تحميل بنك الرياضيات');
  return window.MBANKS[id];
}
const mathQ=(q,bankId)=>{const t=mTopic(q.topic),b=mBank(bankId);
  const name=t?t.name:'تدريب رياضيات';
  return{type:name,skill:name,qskill:q.skill&&q.skill!==name?q.skill:'',topic:q.topic,bankId:bankId,qid:q.id,n:q.n,
    text:'',figure:{img:q.img,alt:'سؤال '+(b?b.title:'بنك الرياضيات')+' رقم '+q.n,q:1},
    choices:['الخيار (أ)','الخيار (ب)','الخيار (ج)','الخيار (د)']}};
async function mathQuestions(meta){
  const ids=[...new Set(meta.map(q=>q.bankId))];
  const banks={};await Promise.all(ids.map(async id=>{banks[id]=await loadMathBank(id)}));
  return meta.map(m=>{const q=banks[m.bankId].questions[m.n-1];
    if(!q||q.id!==m.id)throw new Error('تعذّر تجهيز سؤال من بنك الرياضيات، حدّث الصفحة وحاول مرة أخرى');
    return mathQ(q,m.bankId)});
}
const mLessonHref=t=>t?'#pdfs-m'+t.code:'#pdfs';
let MT={bank:'',topic:'',count:10};
function mathHubCard(){
  const total=MB().total||0;
  return `<a class="tcard tmath practicecard qhubcard" href="#mtopics"><span class="trb">التحصيلي (رياضيات) · بنوك الكتاب</span><h3>تدريب الرياضيات بالموضوعات</h3><span class="meta">${total?ar(total)+' سؤالاً':'أسئلة'} من كتاب بنوك أسئلة الرياضيات، مصنفة بأبواب الرياضيات الثلاثين، بتصحيح فوري وربط بخطتك ودفتر أخطائك</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><span class="btn gold">اختر الموضوع وتدرّب</span></a>`;
}
function mathTopicsView(presetTopic){
  if(presetTopic&&mTopic(presetTopic))MT.topic=presetTopic;
  const V=$('view'),banks=MB().banks,topics=MB().topics;
  const poolCount=()=>{let n=0;banks.forEach(b=>{if(MT.bank&&b.id!==MT.bank)return;
    n+=MT.topic?(b.topics[MT.topic]||0):b.n});return n};
  const paint=()=>{
    const pool=poolCount(),count=Math.min(MT.count,Math.max(1,pool));
    const selBank=mBank(MT.bank),selTopic=mTopic(MT.topic);
    V.innerHTML=`<section class="band"><div class="wrap">
     ${crumbs(['قسم التحصيلي','#g-tahsili'],['الرياضيات','#t-tmath'],['تدريب الرياضيات بالموضوعات'])}
     <div class="newshero"><img src="img/mascot.svg" alt="فطين"><div><h2>📐 تدريب الرياضيات بالموضوعات</h2>
     <p>${ar(MB().total)} سؤالاً من كتاب بنوك أسئلة الرياضيات بصورها وتنسيقها الأصلي، في ${ar(banks.length)} بنكاً مصنفة بأبواب الرياضيات ${ar(topics.length)}. اختر بنكاً أو موضوعاً وعدد الأسئلة، وابدأ تدريباً بتصحيح فوري أو اختبار بنك بوقت.</p></div></div>
     <div class="qexplain">
       <div class="card"><h3>اختبار محاكي</h3><p class="small">اختبار كامل بوقت يحاكي اختبار التحصيلي، لقياس مستواك العام في الرياضيات. أسئلته من كتاب الاختبارات المحاكية، وأخطاؤه تدخل دفترك بموضوعها.</p><a class="btn" href="#t-tmath">الاختبارات المحاكية</a></div>
       <div class="card"><h3>تدريب موضوع</h3><p class="small">أسئلة من بنوك الكتاب في باب واحد تختاره، مع تصحيح فوري بعد كل سؤال. مناسب لعلاج نقطة ضعف من خطتك أو دفتر أخطائك.</p></div>
       <div class="card"><h3>اختبار بنك</h3><p class="small">اختبار مستقل بوقت من بنك واحد أو موضوع واحد، دون تصحيح أثناء الحل، ونتيجته ومراجعته بعد التسليم. أسئلته من بنوك الكتاب، لا من الاختبارات المحاكية.</p></div>
     </div>
     <div class="card qstart">
       <h3>ابدأ من هنا</h3>
       <div class="form">
         <label>البنك<select id="mtBank"><option value="">كل البنوك</option>${banks.map(b=>`<option value="${b.id}" ${MT.bank===b.id?'selected':''}>${esc(b.title)} (${ar(b.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>الموضوع<select id="mtTopic"><option value="">كل الموضوعات</option>${topics.map(t=>`<option value="${t.code}" ${MT.topic===t.code?'selected':''}>${esc(t.name)} (${ar(t.n)} سؤالاً)</option>`).join('')}</select></label>
         <label>عدد الأسئلة<select id="mtCount">${[5,10,15,20,30,40,55].map(n=>`<option value="${n}" ${MT.count===n?'selected':''}>${ar(n)} سؤالاً</option>`).join('')}</select></label>
       </div>
       <p class="small">${pool?`المتاح في اختيارك ${ar(pool)} سؤالاً${selBank?' من «'+esc(selBank.title)+'»':''}${selTopic?' في موضوع «'+esc(selTopic.name)+'»':''}. ستبدأ بـ${ar(count)} سؤالاً مخلوطة، والخيارات ثابتة أ ب ج د كما في الكتاب.`:'لا توجد أسئلة بهذا الجمع بين البنك والموضوع، غيّر أحدهما.'}</p>
       ${selTopic?`<p class="small">درس الموضوع: <b>${esc(mLesson(selTopic))}</b> في مكتبة PDF. <a href="${mLessonHref(selTopic)}">افتح مكتبة PDF على هذا الدرس</a></p>`:''}
       <div class="row"><button type="button" class="pri" id="mtPractice" ${pool?'':'disabled'}>ابدأ تدريباً بتصحيح فوري</button>
       <button type="button" class="gold" id="mtExam" ${pool?'':'disabled'}>ابدأ اختبار بنك (${ar(count)} سؤالاً في ${ar(count)} دقيقة)</button></div>
     </div>
     <h3 class="bankh">البنوك المستقلة</h3>
     <div class="grid">${banks.map(b=>`<div class="tcard tmath"><span class="trb">بنك مستقل من كتاب بنوك أسئلة الرياضيات</span><h3>${esc(b.title)}</h3><span class="meta">${esc(b.desc||'')} · ${ar(b.n)} سؤالاً</span><div class="row accessrow">${accessBadge(ACCESS_FREE)}</div><div class="row"><button type="button" class="pri" data-mbank-practice="${b.id}">تدرّب من البنك</button><button type="button" data-mbank-exam="${b.id}">اختبار من البنك</button></div></div>`).join('')}</div>
     <h3 class="bankh">أبواب الرياضيات</h3>
     <div class="grid">${topics.map(t=>`<div class="tcard tmath"><span class="trb">التحصيلي، الرياضيات${t.grade?' · '+esc(t.grade):''}</span><h3>${esc(t.name)}</h3><span class="meta">${ar(t.n)} سؤالاً في بنوك الكتاب · الدرس: ${esc(mLesson(t))}</span><div class="row"><button type="button" class="pri" data-mtopic-practice="${t.code}">تدرّب ${ar(Math.min(10,t.n))} أسئلة</button><button type="button" data-mtopic-exam="${t.code}">اختبار موضوع</button><a class="btn" href="${mLessonHref(t)}">الدرس PDF</a></div></div>`).join('')}</div>
     <p class="small">أخطاء التدريب واختبار البنك تدخل «دفتر أخطائي» بموضوعها، ومن كل خطأ تقدر تفتح أسئلة مشابهة من الموضوع نفسه ودرس الموضوع PDF. و«خطتي» تفتح تدريب أضعف موضوعاتك في الرياضيات مباشرة.</p>
    </div></section>`;
    $('mtBank').onchange=e=>{MT.bank=e.target.value;paint()};
    $('mtTopic').onchange=e=>{MT.topic=e.target.value;paint()};
    $('mtCount').onchange=e=>{MT.count=+e.target.value;paint()};
    $('mtPractice').onclick=()=>startMathPractice(MT.bank,MT.topic,count);
    $('mtExam').onclick=()=>startMathExam(MT.bank,MT.topic,count);
    V.querySelectorAll('[data-mbank-practice]').forEach(b=>b.onclick=()=>startMathPractice(b.dataset.mbankPractice,'',10));
    V.querySelectorAll('[data-mbank-exam]').forEach(b=>b.onclick=()=>startMathExam(b.dataset.mbankExam,'',20));
    V.querySelectorAll('[data-mtopic-practice]').forEach(b=>b.onclick=()=>startMathPractice('',b.dataset.mtopicPractice,10));
    V.querySelectorAll('[data-mtopic-exam]').forEach(b=>b.onclick=()=>startMathExam('',b.dataset.mtopicExam,20));
  };
  paint();
}
async function startMathPractice(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startMathPractice(bankId,topic,count));
  const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الرياضيات','#t-tmath'],['تدريب الرياضيات بالموضوعات','#mtopics'])}<p class="loading">جارٍ تجهيز أسئلة التدريب من بنوك الكتاب...</p></div></section>`;
  let j;try{j=await api('mathPractice',{bankId:bankId||'',topic:topic||'',count:count||10})}
  catch(e){V.innerHTML=`<section class="band"><div class="wrap" style="max-width:860px">${crumbs(['الرياضيات','#t-tmath'],['تدريب الرياضيات بالموضوعات','#mtopics'])}<div class="card"><p class="err">تعذّر بدء التدريب. ${esc(e.message)}</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فالتدريب يحتاج نشر سكربت الخادم v22 من المشرف أولاً.</p><a class="btn pri" href="#mtopics">رجوع لاختيار الموضوع</a></div></div></section>`;return}
  let qs;try{qs=await mathQuestions(j.questions||[])}catch(e){modal('<h3>تعذّر تجهيز التدريب</h3><p class="err">'+esc(e.message)+'</p>',[['حسناً','pri']]);return}
  if(!qs.length){modal('<h3>لا توجد أسئلة</h3><p>لا توجد أسئلة متاحة بهذا الاختيار حالياً.</p>',[['حسناً','pri']]);return}
  const t=mTopic(topic),b=mBank(bankId);
  PR={tr:'tmath',math:true,bankId:bankId||'',topic:topic||'',count:qs.length,
    title:'تدريب الرياضيات بالموضوعات'+(t?' · '+t.name:b?' · '+b.title:''),
    all:qs,qs:qs,cur:0,ok:0,done:0,sel:null,res:null,busy:false};
  paintPractice();
}
function startMathExam(bankId,topic,count){
  if(!studentOK())return askStudent(()=>startMathExam(bankId,topic,count));
  const t=mTopic(topic),b=mBank(bankId);
  const title='اختبار بنك الرياضيات'+(t?' · '+t.name:b?' · '+b.title:'');
  const begin=async()=>{
    const attemptId=uid();
    modal('<h3>جارٍ تجهيز اختبار البنك...</h3><p>تُسحب أسئلتك من بنوك كتاب الرياضيات الآن.</p>',[]);
    let j;try{j=await api('mathExamStart',{bankId:bankId||'',topic:topic||'',count:count||20,attemptId:attemptId})}
    catch(e){return modal('<h3>تعذّر بدء اختبار البنك</h3><p class="err">'+esc(e.message)+'</p><p class="small">لو ظهرت رسالة عن عملية غير معروفة، فاختبار البنك يحتاج نشر سكربت الخادم v22 من المشرف أولاً.</p>',[['رجوع','pri']])}
    let qs;try{qs=await mathQuestions(j.questions||[])}catch(e){return modal('<h3>تعذّر تجهيز الأسئلة</h3><p class="err">'+esc(e.message)+'</p>',[['رجوع','pri']])}
    $('modal').innerHTML='';
    const ex=j.exam||{},minutes=+ex.minutes||qs.length,examId=ex.id||('mbank-'+(topic?'topic-'+topic:bankId||'all'));
    registerBankTest({id:'bank:'+examId,title:ex.title||title,track:'tmath',minutes:minutes,n:qs.length,bank:'بنوك أسئلة كتاب الأول في التحصيلي، الرياضيات',questions:qs});
    toSheet('بدء اختبار',{track:TRK.tmath.name,test:ex.title||title});
    X={tid:'bank:'+examId,cur:0,ans:{},flag:{},endAt:Date.now()+minutes*60000,screen:'exam',filter:'all',
      bank:{math:true,examId:examId,attemptId:attemptId,bankId:bankId||'',topic:topic||'',
        qids:qs.map(q=>q.qid),optMap:qs.map(q=>q.choices.map((_,i)=>i)),review:true,qs:qs,
        subject:'tmath',title:ex.title||title,minutes:minutes},fixedOpts:1};
    saveX();go('exam');
  };
  if(X)return modal('<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت اختبار البنك فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>',[['رجوع'],['ابدأ اختبار البنك','pri',begin]]);
  modal(`<h3>${esc(title)}</h3><p>${ar(count||20)} سؤالاً في ${ar(count||20)} دقيقة من بنوك كتاب الرياضيات، وترتيب الخيارات ثابت أ ب ج د كما في الكتاب. لا تصحيح أثناء الحل؛ النتيجة ومراجعة الإجابات بعد التسليم، وأخطاؤك تدخل دفترك بموضوعها.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]]);
}

/* ---- بنك الأسئلة في لوحة المدرب: يرى أسئلة زملائه في مادته ولا يعدّل إلا أسئلته ---- */
async function ensureBank(force){if(force||!SF.bank)SF.bank=await api('bankList');return SF.bank}
const bankSkills=(subject)=>[...new Set((SF.bank?SF.bank.questions:[]).filter(q=>!subject||q.subject===subject).map(q=>q.skill).filter(Boolean))].sort();
const canEditQ=q=>!!(q.mine||isAdmin());
async function bankTab(){const B=$('sBody');
  if(!SF.bank){B.innerHTML='<p class="loading">جارٍ تحميل بنك الأسئلة...</p>';try{await ensureBank()}catch(e){return staffErr(e.message)}}
  SF.bf=SF.bf||{subject:'',q:''};const f=SF.bf,subs=SF.bank.subjects||[];
  if(f.subject&&!subs.includes(f.subject))f.subject='';
  const q=f.q.trim(),L=SF.bank.questions.filter(x=>(!f.subject||x.subject===f.subject)&&(!q||(x.text+' '+(x.skill||'')+' '+(x.choices||[]).join(' ')).includes(q)));
  B.innerHTML=`<div class="sfilter">
    <label>المادة<select id="bkSub"><option value="">كل موادي</option>${subs.map(s=>`<option value="${esc(s)}" ${s===f.subject?'selected':''}>${esc(subjName(s))}</option>`).join('')}</select></label>
    <label>بحث في الأسئلة<input id="bkQ" value="${esc(f.q)}" placeholder="نص السؤال أو المهارة"></label>
    <div class="row"><button id="bkRe">تحديث</button><button class="pri" id="bkNew" ${subs.length?'':'disabled'}>إضافة سؤال</button></div></div>
   <div id="bkForm"></div>
   <details class="card bkimp"><summary><b>استيراد أسئلة من ملف CSV</b></summary>
    <p class="small">الأعمدة بالترتيب: المهارة، السؤال، أ، ب، ج، د، الإجابة (أ/ب/ج/د أو 1-4)، الشرح، الصورة (رابط)، الصعوبة (سهل/متوسط/صعب). نزّل القالب واملأه في Excel ثم احفظه CSV بصيغة UTF-8.</p>
    <div class="sfilter"><label>مادة الاستيراد<select id="bkImpSub">${subs.map(s=>`<option value="${esc(s)}" ${s===(f.subject||subs[0])?'selected':''}>${esc(subjName(s))}</option>`).join('')}</select></label>
    <label>ملف CSV<input type="file" id="bkImpFile" accept=".csv,text/csv"></label>
    <div class="row"><button id="bkTpl">تنزيل القالب</button><button class="pri" id="bkImpGo">استيراد</button></div></div>
    <div id="bkImpRes"></div></details>
   <p class="small">${ar(L.length)} سؤالاً${f.subject?' في '+esc(subjName(f.subject)):''}. أسئلة زملائك في مادتك ظاهرة للاطلاع فقط، وتعدّل أسئلتك أنت${isAdmin()?' (والمشرف يعدّل الكل)':''}. السؤال المخفي لا يدخل الاختبارات ولا التدريب.</p>
   <div class="bqlist">${L.slice(0,300).map(x=>`<div class="bq ${x.hidden?'off':''}">
     <div class="bqhead"><span class="bdg">${esc(subjName(x.subject))}</span>${x.skill?`<span class="bdg">${esc(x.skill)}</span>`:''}${x.difficulty?`<span class="bdg warn">${esc(x.difficulty)}</span>`:''}${x.hidden?'<span class="bdg bad">مخفي</span>':''}${x.mine?'<span class="bdg ok">سؤالي</span>':`<span class="bdg">${esc(x.byName||'زميل')}</span>`}
     <span style="flex:1"></span>${canEditQ(x)?`<button class="sm" data-bke="${esc(x.id)}">تعديل</button> <button class="sm" data-bkd="${esc(x.id)}">حذف</button>`:''}</div>
     <div class="bqtext">${md(x.text)}</div>
     ${x.img?`<div class="fig"><img src="${esc(x.img)}" alt="صورة السؤال" data-zoom="1"></div>`:''}
     <ol class="bqch">${(x.choices||[]).map((c,i)=>`<li class="${i===x.answer?'ok':''}">${LET[i]}) ${md(c)}${i===x.answer?' ✓':''}</li>`).join('')}</ol>
     ${x.explain?`<p class="small">الشرح: ${md(x.explain)}</p>`:''}</div>`).join('')||'<p>لا توجد أسئلة مطابقة.</p>'}</div>
   ${L.length>300?'<p class="small">يظهر هنا أول ٣٠٠ سؤال، فاستعمل البحث أو تصفية المادة.</p>':''}`;
  $('bkSub').onchange=e=>{f.subject=e.target.value;SF.bedit=null;bankTab()};
  $('bkQ').oninput=e=>{f.q=e.target.value;clearTimeout(SF.bqt);SF.bqt=setTimeout(()=>{bankTab();const i=$('bkQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
  $('bkRe').onclick=async()=>{SF.bank=null;bankTab()};
  $('bkNew').onclick=()=>{SF.bedit={id:'',subject:f.subject||subs[0],skill:'',text:'',choices:['','','',''],answer:0,explain:'',img:'',difficulty:'',hidden:false};bankForm()};
  B.querySelectorAll('[data-bke]').forEach(b=>b.onclick=()=>{const x=SF.bank.questions.find(y=>String(y.id)===b.dataset.bke);SF.bedit=Object.assign({},x,{choices:(x.choices||[]).slice()});bankForm()});
  B.querySelectorAll('[data-bkd]').forEach(b=>b.onclick=()=>{const x=SF.bank.questions.find(y=>String(y.id)===b.dataset.bkd);
    modal(`<h3>حذف السؤال</h3><p>سيُحذف هذا السؤال من البنك نهائياً، ولن يظهر في أي اختبار من البنك بعد الآن.</p><p class="small">${esc(String(x.text).slice(0,160))}</p>`,[['رجوع'],['حذف','pri',async()=>{try{await api('bankDelete',{id:x.id});SF.bank=null;SF.bedit=null;bankTab()}catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}}]])});
  $('bkTpl').onclick=downloadBankTemplate;
  $('bkImpGo').onclick=importBankCSV;
  if(SF.bedit)bankForm();
  bindZoom()}

function bankForm(){const v=SF.bedit,box=$('bkForm');if(!box)return;const subs=SF.bank.subjects||[];
  box.innerHTML=`<form class="card ufm" id="bkF" novalidate><h3>${v.id?'تعديل سؤال':'إضافة سؤال إلى البنك'}</h3>
   <div class="form">
    <label>المادة<select id="bkFSub">${subs.map(s=>`<option value="${esc(s)}" ${s===v.subject?'selected':''}>${esc(subjName(s))}</option>`).join('')}</select></label>
    <label>المهارة أو الوحدة<input id="bkFSkill" list="bkSkills" value="${esc(v.skill||'')}" placeholder="مثال: النسبة المئوية"><datalist id="bkSkills">${bankSkills(v.subject).map(s=>`<option value="${esc(s)}">`).join('')}</datalist></label>
    <label>الصعوبة<select id="bkFDif">${['','سهل','متوسط','صعب'].map(d=>`<option value="${d}" ${d===(v.difficulty||'')?'selected':''}>${d||'غير محددة'}</option>`).join('')}</select></label>
   </div>
   <label class="blab">نص السؤال<textarea id="bkFText" rows="3">${esc(v.text||'')}</textarea></label>
   <div class="bkchoices">${[0,1,2,3].map(i=>`<label class="bkch"><input type="radio" name="bkAns" value="${i}" ${v.answer===i?'checked':''}><span>${LET[i]}</span><input id="bkFC${i}" value="${esc((v.choices||[])[i]||'')}" placeholder="الخيار ${LET[i]}"></label>`).join('')}</div>
   <p class="small">اختر الدائرة بجانب الخيار الصحيح.</p>
   <label class="blab">شرح الإجابة (يظهر للطالب في المراجعة والتدريب)<textarea id="bkFExp" rows="2">${esc(v.explain||'')}</textarea></label>
   <div class="form">
    <label>صورة السؤال: ارفع ملفاً<input type="file" id="bkFFile" accept="image/*"></label>
    <label>أو الصق رابط صورة<input id="bkFImg" dir="ltr" value="${esc(v.img||'')}" placeholder="https://..."></label>
   </div>
   <p class="small" id="bkImgMsg"></p><div id="bkImgPrev">${v.img?`<div class="fig"><img src="${esc(v.img)}" alt="معاينة صورة السؤال"></div>`:''}</div>
   <label class="uact"><input type="checkbox" id="bkFHide" ${v.hidden?'checked':''}> مخفي (لا يدخل الاختبارات ولا التدريب)</label>
   <p class="small err" id="bkFErr" role="alert"></p>
   <div class="row"><button type="button" id="bkFCancel">إلغاء</button><button class="pri" type="submit" id="bkFSave">حفظ السؤال</button></div></form>`;
  $('bkFSub').onchange=e=>{$('bkSkills').innerHTML=bankSkills(e.target.value).map(s=>`<option value="${esc(s)}">`).join('')};
  $('bkFImg').oninput=e=>{v.img=e.target.value.trim();$('bkImgPrev').innerHTML=v.img?`<div class="fig"><img src="${esc(v.img)}" alt="معاينة صورة السؤال"></div>`:''};
  $('bkFFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;const msg=$('bkImgMsg');msg.textContent='جارٍ تصغير الصورة ورفعها...';
    try{const data=await shrinkImage(file,1100);const j=await api('uploadImage',{data});v.img=j.url;$('bkFImg').value=j.url;
      $('bkImgPrev').innerHTML=`<div class="fig"><img src="${esc(j.url)}" alt="معاينة صورة السؤال"></div>`;msg.textContent='رُفعت الصورة.'}
    catch(err){msg.textContent='تعذّر رفع الصورة: '+err.message}};
  $('bkFCancel').onclick=()=>{SF.bedit=null;box.innerHTML=''};
  $('bkF').onsubmit=async e=>{e.preventDefault();const b=$('bkFSave'),er=$('bkFErr');
    const question={subject:$('bkFSub').value,skill:$('bkFSkill').value.trim(),text:$('bkFText').value.trim(),
      choices:[0,1,2,3].map(i=>$('bkFC'+i).value.trim()),answer:+((box.querySelector('input[name=bkAns]:checked')||{}).value||0),
      explain:$('bkFExp').value.trim(),img:$('bkFImg').value.trim(),difficulty:$('bkFDif').value,hidden:$('bkFHide').checked};
    if(v.id)question.id=v.id;
    if(!question.text){er.textContent='اكتب نص السؤال.';return}
    if(question.choices.some(c=>!c)){er.textContent='اكتب الخيارات الأربعة كلها.';return}
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.textContent='';
    try{await api('bankSave',{question});SF.bedit=null;SF.bank=null;SF.bf.subject=question.subject;await bankTab()}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='حفظ السؤال'}};
  box.scrollIntoView({block:'nearest'});$('bkFText').focus()}

/* الصورة تُصغّر قبل الرفع حتى لا تثقل ورقة الجدول ولا تبطئ تحميل السؤال على الطالب */
function shrinkImage(file,max){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{URL.revokeObjectURL(url);const sc=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));
    const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.naturalWidth*sc));cv.height=Math.max(1,Math.round(im.naturalHeight*sc));
    const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);
    res(cv.toDataURL('image/jpeg',.85))};
  im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('الملف لا يبدو صورة صالحة'))};im.src=url})}

/* Excel بالعربية يحفظ CSV بفاصلة منقوطة غالباً، فنكتشف الفاصل من أول سطر */
function parseCSV(text){text=String(text||'').replace(/^\uFEFF/,'');
  const first=text.split(/\r?\n/)[0]||'',delim=(first.split(';').length>first.split(',').length)?';':(first.includes('\t')?'\t':',');
  const rows=[];let row=[],cell='',inQ=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(inQ){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else inQ=false}else cell+=c}
    else if(c==='"')inQ=true;
    else if(c===delim){row.push(cell);cell=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);cell='';if(row.some(x=>x.trim()!==''))rows.push(row);row=[]}
    else cell+=c}
  row.push(cell);if(row.some(x=>x.trim()!==''))rows.push(row);return rows}
const csvAnswer=v=>{v=toEn(String(v||'').trim());const m={'أ':0,'ا':0,'ب':1,'ج':2,'د':3,'a':0,'b':1,'c':2,'d':3,'A':0,'B':1,'C':2,'D':3};
  if(v in m)return m[v];const n=parseInt(v,10);return n>=1&&n<=4?n-1:-1};
function downloadBankTemplate(){const H=['المهارة','السؤال','أ','ب','ج','د','الإجابة','الشرح','الصورة','الصعوبة'];
  const ex=['النسبة المئوية','ما ٢٠٪ من ٥٠؟','٥','١٠','١٥','٢٠','ب','٢٠٪ × ٥٠ = ١٠','','سهل'];
  const blob=new Blob(['\uFEFF'+[H,ex].map(r=>r.map(c=>/[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='قالب بنك الأسئلة.csv';document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
async function importBankCSV(){const file=$('bkImpFile').files[0],res=$('bkImpRes'),subject=$('bkImpSub').value;
  if(!file){res.innerHTML='<p class="err">اختر ملف CSV أولاً.</p>';return}
  res.innerHTML='<p class="small">جارٍ قراءة الملف واستيراده...</p>';
  let rows;try{rows=parseCSV(await file.text())}catch(e){res.innerHTML='<p class="err">تعذّرت قراءة الملف.</p>';return}
  if(!rows.length){res.innerHTML='<p class="err">الملف فارغ.</p>';return}
  const H=rows[0].map(h=>h.trim()),isHeader=H.some(h=>['المهارة','السؤال','الإجابة','الشرح'].includes(h));
  const ix=name=>{const i=H.indexOf(name);return i};
  const col=isHeader?{skill:ix('المهارة'),text:ix('السؤال'),c:[ix('أ'),ix('ب'),ix('ج'),ix('د')],answer:ix('الإجابة'),explain:ix('الشرح'),img:ix('الصورة'),difficulty:ix('الصعوبة')}
                     :{skill:0,text:1,c:[2,3,4,5],answer:6,explain:7,img:8,difficulty:9};
  const data=(isHeader?rows.slice(1):rows).map(r=>({skill:(r[col.skill]||'').trim(),text:(r[col.text]||'').trim(),
    choices:col.c.map(i=>(r[i]||'').trim()),answer:csvAnswer(r[col.answer]),explain:(r[col.explain]||'').trim(),
    img:(r[col.img]||'').trim(),difficulty:(r[col.difficulty]||'').trim()})).filter(r=>r.text||r.choices.some(Boolean));
  if(!data.length){res.innerHTML='<p class="err">لا توجد صفوف أسئلة في الملف.</p>';return}
  try{const j=await api('bankImport',{subject,rows:data});SF.bank=null;
    res.innerHTML=`<p><b>استُورد ${ar(j.n||0)} سؤالاً</b> إلى ${esc(subjName(subject))}.</p>${j.errors&&j.errors.length?`<p class="err">صفوف لم تُستورد:</p><ul class="small">${j.errors.map(e=>`<li>${esc(typeof e==='string'?e:JSON.stringify(e))}</li>`).join('')}</ul>`:''}
    <p><button id="bkImpDone">عرض الأسئلة المستوردة</button></p>`;
    $('bkImpDone').onclick=()=>{SF.bf.subject=subject;bankTab()}}
  catch(e){res.innerHTML='<p class="err">'+esc(e.message)+'</p>'}}

/* ---- بناء اختبارات البنك وتحليل بنودها ---- */
const availCount=(subject,skills)=>(SF.bank?SF.bank.questions:[]).filter(q=>q.subject===subject&&!q.hidden&&(!skills||!skills.length||skills.includes(q.skill))).length;
async function examsTab(){const B=$('sBody');
  if(!SF.bank||!SF.exams){B.innerHTML='<p class="loading">جارٍ تحميل اختبارات البنك...</p>';
    try{const[bank,ex]=await Promise.all([SF.bank?Promise.resolve(SF.bank):api('bankList'),SF.exams?Promise.resolve({exams:SF.exams}):api('examListStaff')]);
      SF.bank=bank;SF.exams=ex.exams||[]}catch(e){return staffErr(e.message)}}
  const L=SF.exams;
  const ready=TESTS.filter(t=>!String(t.id).startsWith('bank:'));
  B.innerHTML=`<div class="card" style="margin-bottom:14px"><h3>الاختبارات الجاهزة في المنصة: ${ar(ready.length)} اختباراً</h3><p class="small">هذه الصفحة لإنشاء اختبارات إضافية مولّدة من بنك الأسئلة فقط، وليست قائمة الاختبارات الجاهزة. الاختبارات الجاهزة تظهر للطالب من صفحة «الاختبارات» ثم اختيار المادة.</p><a class="btn pri" href="#tests">عرض الاختبارات الجاهزة</a></div>
   <div class="row" style="justify-content:space-between;margin-bottom:12px"><p class="small" style="margin:0">تُسحب أسئلة الاختبار من البنك عند بدء كل طالب، وترتيب الخيارات ثابت أ ب ج د. الاختبار المفتوح يظهر للطلاب في صفحة الاختبارات وصفحة المادة.</p>
    <button class="pri" id="exNew">اختبار جديد</button></div>
   <div id="exForm"></div>
   ${L.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>العنوان</th><th>المادة</th><th>الأسئلة</th><th>المهارات</th><th>المدة</th><th>المحاولات</th><th>الوصول</th><th>الحالة</th><th>المتاح في البنك</th><th>أنشأه</th><th></th></tr></thead><tbody>
    ${L.map(e=>`<tr class="${e.open?'':'off'}"><td>${esc(e.title)}</td><td>${esc(subjName(e.subject))}</td><td>${ar(e.count)}</td>
     <td style="white-space:normal">${e.skills&&e.skills.length?esc(e.skills.join('، ')):'كل المهارات'}</td><td>${ar(e.minutes)} دقيقة</td><td>${e.attempts?ar(e.attempts):'بلا حد'}</td>
     <td>${accessBadge(e.access)}</td><td>${e.open?'<span class="bdg ok">مفتوح</span>':'<span class="bdg">مغلق</span>'}${e.review?'':' <span class="bdg warn">دون مراجعة</span>'}</td><td>${ar(e.available!=null?e.available:availCount(e.subject,e.skills))}</td>
     <td>${e.mine?'أنا':esc(e.byName||e.by||'زميل')}</td>
     <td>${(e.mine||isAdmin())?`<button class="sm" data-exe="${esc(e.id)}">تعديل</button> <button class="sm" data-ext="${esc(e.id)}">${e.open?'إغلاق':'فتح'}</button> <button class="sm" data-exd="${esc(e.id)}">حذف</button>`:''}</td></tr>`).join('')}
    </tbody></table></div>`:'<p>لا توجد اختبارات مولّدة من البنك بعد. هذا لا يؤثر على الاختبارات الجاهزة الظاهرة للطلاب، ويمكنك إنشاء اختبار بنك إضافي من زر «اختبار جديد».</p>'}
   <div class="card" style="margin-top:18px"><h3>تحليل بنود الاختبار وإتقان المهارات</h3>
    <div class="sfilter"><label>الاختبار<select id="repExam"><option value="">كل اختبارات البنك</option>${L.map(e=>`<option value="${esc(e.id)}" ${String(SF.repExam||'')===String(e.id)?'selected':''}>${esc(e.title)} (${esc(subjName(e.subject))})</option>`).join('')}</select></label>
    <div class="row"><button class="pri" id="repGo">عرض التقرير</button><button id="repPrint" ${SF.report?'':'disabled'}>طباعة التقرير</button></div></div>
    <div id="bankReport" class="report-print">${SF.report?reportHTML(SF.report):'<p class="small">اختر اختباراً واضغط «عرض التقرير» لترى نسبة الصواب لكل سؤال وأكثر خيار خاطئ اختاره الطلاب وإتقان كل مهارة.</p>'}</div></div>`;
  $('exNew').onclick=()=>{const subs=SF.bank.subjects||[];SF.eedit={id:'',title:'',subject:subs[0]||'',count:20,skills:[],minutes:20,attempts:0,open:false,review:true,access:ACCESS_FREE};examForm()};
  B.querySelectorAll('[data-exe]').forEach(b=>b.onclick=()=>{const e=L.find(x=>String(x.id)===b.dataset.exe);SF.eedit=Object.assign({},e,{skills:(e.skills||[]).slice()});examForm()});
  B.querySelectorAll('[data-ext]').forEach(b=>b.onclick=async()=>{const e=L.find(x=>String(x.id)===b.dataset.ext);
    if(!e.open){const av=e.available!=null?e.available:availCount(e.subject,e.skills);
      if(e.count>av)return modal(`<h3>لا يمكن فتح الاختبار</h3><p>عدد الأسئلة المطلوب ${ar(e.count)} والمتاح المنشور في البنك ${ar(av)} فقط. أضف أسئلة أو قلّل العدد من «تعديل».</p>`,[['حسناً','pri']])}
    b.disabled=true;try{await api('examSave',{exam:{id:e.id,title:e.title,subject:e.subject,count:e.count,skills:e.skills||[],minutes:e.minutes,attempts:e.attempts||0,open:!e.open,review:e.review!==false,access:accessOf(e.access)}});
      SF.exams=null;PUBEX=null;save('alawal-public-exams',null);examsTab()}catch(err){b.disabled=false;modal(`<p class="err">${esc(err.message)}</p>`,[['حسناً','pri']])}});
  B.querySelectorAll('[data-exd]').forEach(b=>b.onclick=()=>{const e=L.find(x=>String(x.id)===b.dataset.exd);
    modal(`<h3>حذف «${esc(e.title)}»</h3><p>سيُحذف الاختبار ولن يظهر للطلاب. نتائج من أدّوه محفوظة في نتائج الطلاب، وأسئلة البنك لا تتأثر.</p>`,[['رجوع'],['حذف','pri',async()=>{try{await api('examDelete',{id:e.id});SF.exams=null;SF.eedit=null;PUBEX=null;save('alawal-public-exams',null);examsTab()}catch(err){modal(`<p class="err">${esc(err.message)}</p>`,[['حسناً','pri']])}}]])});
  $('repGo').onclick=async()=>{const id=$('repExam').value;SF.repExam=id;$('bankReport').innerHTML='<p class="loading">جارٍ إعداد التقرير...</p>';
    try{SF.report=await api('bankReport',id?{examId:id}:{});SF.reportTitle=id?(L.find(e=>String(e.id)===id)||{}).title:'كل اختبارات البنك';
      $('bankReport').innerHTML=reportHTML(SF.report);$('repPrint').disabled=false}
    catch(e){$('bankReport').innerHTML='<p class="err">'+esc(e.message)+'</p>'}};
  $('repPrint').onclick=()=>{document.body.classList.add('printrep');const done=()=>{document.body.classList.remove('printrep');removeEventListener('afterprint',done)};
    addEventListener('afterprint',done);window.print();setTimeout(done,1000)};
  if(SF.eedit)examForm()}

function reportHTML(r){const qs=r.questions||[],sk=r.skills||[],ex=r.exams||[];
  const mw=v=>v==null||v===''?'—':(typeof v==='number'?LET[v]||ar(v):esc(v));
  return `<h3>تقرير تحليل البنود${SF.reportTitle?'، '+esc(SF.reportTitle):''}</h3><p class="small">${dstr(Date.now())}</p>
   ${ex.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الاختبار</th><th>المادة</th><th>المحاولات</th><th>متوسط النسبة</th></tr></thead><tbody>
    ${ex.map(e=>`<tr><td>${esc(e.title)}</td><td>${esc(subjName(e.subject))}</td><td>${ar(e.attempts)}</td><td>${e.avgPct==null?'—':ar(Math.round(e.avgPct))+'٪'}</td></tr>`).join('')}</tbody></table></div>`:''}
   <h4>إتقان المهارات</h4>${sk.length?`<div class="bars">${sk.map(s=>bar(esc(s.skill||'بدون مهارة'),s.correct||0,s.n||0)).join('')}</div>`:'<p class="small">لا توجد إجابات مسجلة بعد.</p>'}
   <h4>تحليل الأسئلة</h4>${qs.length?`<div class="tscroll"><table class="stbl reptbl"><thead><tr><th>السؤال</th><th>المهارة</th><th>عدد الإجابات</th><th>نسبة الصواب</th><th>أكثر خيار خاطئ</th></tr></thead><tbody>
    ${qs.map(q=>{const p=q.pct==null?(q.n?Math.round((q.correct||0)/q.n*100):0):Math.round(q.pct);
      return `<tr><td style="white-space:normal;min-width:220px">${md(q.text)}</td><td>${esc(q.skill||'')}</td><td>${ar(q.n||0)}</td>
      <td><span class="bdg ${p>=80?'ok':p>=60?'warn':'bad'}">${ar(p)}٪</span></td><td>${mw(q.mostWrong)}</td></tr>`}).join('')}
    </tbody></table></div><p class="small">السؤال ذو نسبة الصواب المنخفضة يحتاج مراجعة: قد يكون صعباً أو صياغته ملتبسة أو شرحه ناقصاً في البنك.</p>`:'<p class="small">لا توجد إجابات مسجلة على أسئلة هذا الاختبار بعد.</p>'}`}

function examForm(){const v=SF.eedit,box=$('exForm');if(!box)return;const subs=SF.bank.subjects||[];
  const skillsHTML=()=>{const sk=bankSkills(v.subject),all=!v.skills.length;
    return `<label><input type="checkbox" id="exAll" ${all?'checked':''}> كل المهارات</label>`+
      sk.map(s=>`<label><input type="checkbox" class="exSkill" value="${esc(s)}" ${v.skills.includes(s)?'checked':''} ${all?'disabled':''}> ${esc(s)} <small class="small">(${ar(availCount(v.subject,[s]))})</small></label>`).join('')};
  box.innerHTML=`<form class="card ufm" id="exF" novalidate><h3>${v.id?'تعديل الاختبار':'اختبار جديد من بنك الأسئلة'}</h3>
   <div class="form">
    <label>عنوان الاختبار<input id="exTitle" value="${esc(v.title)}" placeholder="مثال: اختبار النسبة والتناسب"></label>
    <label>المادة<select id="exSub">${subs.map(s=>`<option value="${esc(s)}" ${s===v.subject?'selected':''}>${esc(subjName(s))}</option>`).join('')}</select></label>
    <label>عدد الأسئلة<input id="exCount" type="number" min="1" dir="ltr" value="${esc(v.count)}"></label>
    <label>المدة (دقيقة)<input id="exMin" type="number" min="1" dir="ltr" value="${esc(v.minutes)}"></label>
    <label>المحاولات المسموحة لكل طالب (٠ = بلا حد)<input id="exAtt" type="number" min="0" dir="ltr" value="${esc(v.attempts||0)}"></label>
    <label>نوع الوصول<select id="exAccess"><option ${accessOf(v.access)===ACCESS_FREE?'selected':''}>${ACCESS_FREE}</option><option ${accessOf(v.access)===ACCESS_PLUS?'selected':''}>${ACCESS_PLUS}</option></select><small class="small">التصنيف للتصميم والتحضير فقط؛ الإلزام مقفول وكل اختبار مفتوح الآن.</small></label>
   </div>
   <fieldset class="utr" id="exSkills"><legend>المهارات التي تُسحب منها الأسئلة</legend>${skillsHTML()}</fieldset>
   <p class="small" id="exAvail"></p>
   <label class="uact"><input type="checkbox" id="exOpen" ${v.open?'checked':''}> الاختبار مفتوح للطلاب</label>
   <label class="uact"><input type="checkbox" id="exReview" ${v.review!==false?'checked':''}> إظهار مراجعة الإجابات والشرح بعد التسليم</label>
   <p class="small err" id="exErr" role="alert"></p>
   <div class="row"><button type="button" id="exCancel">إلغاء</button><button class="pri" type="submit" id="exSave">حفظ الاختبار</button></div></form>`;
  const chosen=()=>$('exAll').checked?[]:[...box.querySelectorAll('.exSkill:checked')].map(i=>i.value);
  const upd=()=>{const av=availCount($('exSub').value,chosen()),n=+toEn($('exCount').value)||0;
    $('exAvail').innerHTML=`الأسئلة المنشورة المتاحة لهذا الاختيار: <b>${ar(av)}</b>${n>av?` <span class="err">أقل من العدد المطلوب (${ar(n)})، فلا يمكن فتح الاختبار حتى تضيف أسئلة أو تقلّل العدد.</span>`:''}`};
  const bindSkills=()=>{const all=$('exAll');all.onchange=()=>{box.querySelectorAll('.exSkill').forEach(i=>{i.disabled=all.checked;if(all.checked)i.checked=false});upd()};
    box.querySelectorAll('.exSkill').forEach(i=>i.onchange=upd);upd()};
  $('exSub').onchange=e=>{v.subject=e.target.value;v.skills=[];$('exSkills').innerHTML='<legend>المهارات التي تُسحب منها الأسئلة</legend>'+skillsHTML();bindSkills()};
  $('exCount').oninput=upd;bindSkills();
  $('exCancel').onclick=()=>{SF.eedit=null;box.innerHTML=''};
  $('exF').onsubmit=async e=>{e.preventDefault();const b=$('exSave'),er=$('exErr');
    const exam={title:$('exTitle').value.trim(),subject:$('exSub').value,count:+toEn($('exCount').value)||0,skills:chosen(),
      minutes:+toEn($('exMin').value)||0,attempts:+toEn($('exAtt').value)||0,open:$('exOpen').checked,review:$('exReview').checked,access:$('exAccess').value};
    if(v.id)exam.id=v.id;
    if(!exam.title){er.textContent='اكتب عنوان الاختبار.';return}
    if(exam.count<1){er.textContent='عدد الأسئلة واحد على الأقل.';return}
    if(exam.minutes<1){er.textContent='اكتب مدة الاختبار بالدقائق.';return}
    if(!exam.skills.length&&!$('exAll').checked){er.textContent='اختر مهارة واحدة على الأقل أو «كل المهارات».';return}
    const av=availCount(exam.subject,exam.skills);
    if(exam.open&&exam.count>av){er.textContent=`لا يمكن فتح الاختبار: المطلوب ${ar(exam.count)} سؤالاً والمتاح المنشور ${ar(av)} فقط.`;return}
    b.disabled=true;b.textContent='جارٍ الحفظ...';er.textContent='';
    try{await api('examSave',{exam});SF.eedit=null;SF.exams=null;PUBEX=null;save('alawal-public-exams',null);await examsTab()}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='حفظ الاختبار'}};
  box.scrollIntoView({block:'nearest'});$('exTitle').focus()}

/* ---- ملخص النشاط أعلى نتائج الطلاب، وزر النسخة الاحتياطية للمشرف ---- */
async function dashSummary(){const box=$('dashBox');if(!box)return;
  const bk=$('dashBackup');if(bk&&!bk.onclick)bk.onclick=async()=>{bk.disabled=true;bk.textContent='جارٍ تجهيز النسخة...';
    try{const j=await api('exportData');const blob=new Blob([JSON.stringify(j,null,2)],{type:'application/json;charset=utf-8'});
      const a=document.createElement('a'),dt=new Date();a.href=URL.createObjectURL(blob);
      a.download=`نسخة احتياطية منصة الأول ${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}.json`;
      document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
    catch(e){modal(`<p class="err">${esc(e.message)}</p>`,[['حسناً','pri']])}
    bk.disabled=false;bk.textContent='نسخة احتياطية (JSON)'};
  let d=SF.dashData;
  if(!d||Date.now()-(SF.dashAt||0)>5*60000){try{d=await api('dashboard');SF.dashData=d;SF.dashAt=Date.now()}catch(e){d=null}}
  if(!$('dashBox'))return;
  /* الخادم يرسل الأرقام متداخلة (students/results/completion)، وكانت اللوحة
     تقرأ حقولاً مسطحة فتظهر أصفاراً. نقرأ الشكلين، وإن تعذّر الخادم نحسب
     ما نستطيع من النتائج المحمّلة أصلاً حتى لا تبقى اللوحة فارغة. */
  const rows=SF.rows||[],now=Date.now(),cut7=now-7*86400000,cut30=now-30*86400000;
  const rowMs=r=>{const t=Date.parse(String(r.time||'').replace(' ','T'));return isNaN(t)?0:t};
  const local={r7:rows.filter(r=>rowMs(r)>=cut7).length,r30:rows.filter(r=>rowMs(r)>=cut30).length,
    s7:new Set(rows.filter(r=>rowMs(r)>=cut7).map(r=>r.phone||r.name)).size,
    s30:new Set(rows.filter(r=>rowMs(r)>=cut30).map(r=>r.phone||r.name)).size};
  const st=(d&&d.students)||{},rs=(d&&d.results)||{},cp=(d&&d.completion)||{};
  const total=st.total??null,act30=st.d30??d?.students30??local.s30,act7=st.d7??d?.students7??local.s7;
  const res30=rs.d30??d?.results30??local.r30,res7=rs.d7??d?.results7??local.r7;
  const started=cp.started??d?.started??null,finished=cp.finished??d?.finished??null;
  const rate=cp.rate??(started?Math.round(finished/started*100):null);
  const pctOf=(a,b)=>b?Math.round(a/b*100):null;
  const card=(n,l)=>`<div class="stat"><b>${n==null?'—':ar(n)}</b><span>${l}</span></div>`;
  const funnel=[['طلاب مسجلون',total],['نشطون في آخر ٣٠ يوماً',act30],['نشطون في آخر ٧ أيام',act7],
    ['اختبارات بُدئت (٣٠ يوماً)',started],['اختبارات اكتملت (٣٠ يوماً)',finished]]
    .filter(([,n])=>n!=null);
  const fmax=Math.max(1,...funnel.map(([,n])=>n));
  $('dashBox').innerHTML=`<h3 class="bankh">نشاط المنصة وقمع الاستخدام</h3>
   <p class="small" style="margin-top:0">من التسجيل إلى إكمال الاختبار، لتعرف أين يقف الطلاب. ${d?'':'تعذّر جلب ملخص الخادم، والأرقام التالية محسوبة من النتائج المحمّلة في هذه الصفحة.'}</p>
   <div class="stats">${card(total,'طالب مسجل')}${card(act30,'طالب نشط في آخر ٣٠ يوماً')}${card(act7,'طالب نشط في آخر ٧ أيام')}
   ${card(res30,'نتيجة في آخر ٣٠ يوماً')}${card(res7,'نتيجة في آخر ٧ أيام')}
   ${card(rate==null?null:rate+'٪','نسبة إكمال الاختبارات المبدوءة')}</div>
   <div class="card" style="margin-bottom:14px"><h4 style="margin-top:0">القمع</h4>
   ${funnel.map(([l,n],i)=>`<div class="r"><span>${l}</span><div class="tr"><i style="width:${Math.max(2,Math.round(n/fmax*100))}%;background:var(--acc)"></i></div><span>${ar(n)}${i&&funnel[i-1][1]?` <small class="small">(${ar(pctOf(n,funnel[i-1][1]))}٪ من السابق)</small>`:''}</span></div>`).join('')}
   <p class="small" style="margin-bottom:0">قراءة سريعة: نشطون أقل بكثير من المسجلين يعني حاجة لتذكير وترويج، ومبدوءة أعلى بكثير من المكتملة يعني اختبارات طويلة أو صعبة على الطلاب.</p></div>
   ${(d&&d.byTrack||[]).length?`<div class="tscroll" style="margin-bottom:14px"><table class="stbl"><thead><tr><th>المادة</th><th>النتائج (٣٠ يوماً)</th><th>الطلاب</th><th>متوسط النسبة</th></tr></thead><tbody>
    ${d.byTrack.map(t=>`<tr><td>${esc(t.track)}</td><td>${ar(t.results)}</td><td>${ar(t.students)}</td><td>${t.avgPct==null?'—':ar(Math.round(t.avgPct))+'٪'}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${(d&&d.topTests||[]).length?`<div class="tscroll" style="margin-bottom:14px"><table class="stbl"><thead><tr><th>أكثر الاختبارات أداءً (٣٠ يوماً)</th><th>المادة</th><th>النتائج</th><th>متوسط النسبة</th></tr></thead><tbody>
    ${d.topTests.map(t=>`<tr><td>${esc(t.test)}</td><td>${esc(t.track)}</td><td>${ar(t.results)}</td><td>${t.avgPct==null?'—':ar(Math.round(t.avgPct))+'٪'}</td></tr>`).join('')}</tbody></table></div>`:''}`}

/* ---- تكبير خط الأسئلة وتصغيره داخل الاختبار، ويُحفظ اختيار الطالب ---- */
let qFont=+load('alawal-qfs',20)||20;
function applyQFont(){qFont=Math.min(28,Math.max(16,qFont));document.documentElement.style.setProperty('--qfs',qFont+'px');save('alawal-qfs',qFont)}
const fontBtns=()=>`<span class="fbtns" role="group" aria-label="حجم خط الأسئلة"><button type="button" id="fMinus" aria-label="تصغير الخط">A-</button><button type="button" id="fPlus" aria-label="تكبير الخط">A+</button></span>`;
function bindFontBtns(){const a=$('fMinus'),b=$('fPlus');if(a)a.onclick=()=>{qFont-=2;applyQFont()};if(b)b.onclick=()=>{qFont+=2;applyQFont()}}


/* ================= حسابات الطلاب =================
   التسجيل باسم مستخدم وكلمة مرور وجوال وصف ومدينة ومسار، والحساب يُفعَّل تلقائياً
   فيبدأ الطالب الاختبارات فوراً دون انتظار المشرف (والمشرف يقدر يرجع للتفعيل اليدوي
   من لوحته). إثبات ملكية الجوال برمز يصل إلى الطالب يحتاج خدمة رسائل أو WhatsApp
   Business API المدفوعة، فالتوثيق اختياري: يرسل الطالب رمز التحقق من جواله إلى
   واتساب مشرف المنصة فيعلّمه الطاقم «موثّق»، وحسابه يعمل قبل ذلك وموسوم «غير موثّق». */
const STUDENT_GRADES=['أول ثانوي','ثاني ثانوي','ثالث ثانوي','خريج ثانوي','طالب جامعي','أخرى'];
const SA_CITIES=('الرياض، جدة، مكة المكرمة، المدينة المنورة، الدمام، الخبر، الظهران، الطائف، تبوك، بريدة، خميس مشيط، أبها، حائل، نجران، الجبيل، الجبيل الصناعية، ينبع، الخرج، عرعر، سكاكا، جازان، القريات، الباحة، القطيف، الهفوف، المبرز، حفر الباطن، رفحاء، طريف، العويقيلة، دومة الجندل، طبرجل، عنيزة، الرس، المذنب، البكيرية، البدائع، الشماسية، رياض الخبراء، عيون الجواء، الأسياح، النبهانية، ضريه، عقلة الصقور، وادي الدواسر، السليل، ليلى، حوطة بني تميم، الحريق، المزاحمية، ضرما، شقراء، مرات، ثادق، حريملاء، رماح، الدرعية، القويعية، عفيف، الدوادمي، المجمعة، الزلفي، الغاط، تمير، جلاجل، حوطة سدير، روضة سدير، الأرطاوية، الدلم، رابغ، خليص، الكامل، الجموم، بحرة، الليث، القنفذة، العرضيات، المويه، الخرمة، تربة، رنية، ميسان، أضم، العلا، بدر، الحناكية، مهد الذهب، خيبر، العيص، وادي الفرع، رأس تنورة، بقيق، النعيرية، قرية العليا، الخفجي، صفوى، سيهات، تاروت، عنك، العوامية، العيون، الجفر، العمران، الطرف، محايل عسير، النماص، تنومة، سبت العلاية، بيشة، تثليث، سراة عبيدة، ظهران الجنوب، أحد رفيدة، رجال ألمع، المجاردة، بارق، طريب، الحرجة، الفرشة، الأمواه، الوجه، ضباء، تيماء، أملج، حقل، البدع، بقعاء، الغزالة، الشنان، الحائط، موقق، سميراء، الشملي، السليمي، صبيا، أبو عريش، صامطة، بيش، الدرب، العارضة، أحد المسارحة، ضمد، فيفا، الريث، هروب، العيدابي، فرسان، الطوال، الحرث، الدائر، شرورة، حبونا، بدر الجنوب، يدمة، ثار، خباش، الخرخير، بلجرشي، المندق، المخواة، قلوة، العقيق، القرى، الحجرة، غامد الزناد، مدينة أخرى').split('، ');
const normAr=v=>String(v||'').replace(/[\u064B-\u0652]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ؤئ]/g,'ء').trim().toLowerCase();
const cityOf=v=>SA_CITIES.find(c=>c===String(v||'').trim())||SA_CITIES.find(c=>normAr(c)===normAr(v))||'';
const gradeOptions=sel=>`<option value="">اختر الصف</option>${STUDENT_GRADES.map(g=>`<option ${g===sel?'selected':''}>${g}</option>`).join('')}`;
/* قائمة مدن قابلة للبحث: يكتب الطالب أول حروف مدينته فيجدها، على الجوال والكمبيوتر */
const cityField=(id,val)=>`<span class="citypick"><input id="${id}" autocomplete="off" placeholder="اكتب اسم مدينتك للبحث، مثل: المدينة" value="${esc(val||'')}" role="combobox" aria-expanded="false" aria-controls="${id}List"><span class="citylist" id="${id}List" role="listbox" hidden></span></span>`;
function bindCityPicker(id){
  const inp=$(id),list=$(id+'List');if(!inp||!list)return;
  const paint=()=>{const q=normAr(inp.value);
    const L=(q?SA_CITIES.filter(c=>normAr(c).includes(q)):SA_CITIES).slice(0,40);
    list.innerHTML=L.length?L.map(c=>`<button type="button" role="option" data-city="${esc(c)}">${esc(c)}</button>`).join('')
      :'<span class="small" style="padding:8px 12px;display:block">لا مدينة بهذا الاسم، جرّب كتابة أخرى أو اختر «مدينة أخرى»</span>';
    list.hidden=false;inp.setAttribute('aria-expanded','true');
    list.querySelectorAll('[data-city]').forEach(b=>b.onmousedown=e=>{e.preventDefault();inp.value=b.dataset.city;list.hidden=true;inp.focus()})};
  inp.onfocus=paint;inp.oninput=paint;
  inp.onblur=()=>setTimeout(()=>{list.hidden=true;inp.setAttribute('aria-expanded','false');
    const c=cityOf(inp.value);if(c)inp.value=c},150);
  inp.onkeydown=e=>{if(e.key==='Enter'){const first=list.querySelector('[data-city]');
    if(!list.hidden&&first&&!cityOf(inp.value)){e.preventDefault();inp.value=first.dataset.city;list.hidden=true}}}};
const passField=(id,label,auto)=>`<label>${label}<span class="passwrap"><input id="${id}" type="password" dir="ltr" autocomplete="${auto||'current-password'}"><button type="button" class="eye" data-eye="${id}" aria-label="إظهار كلمة المرور">إظهار</button></span></label>`;
function bindEyes(scope){(scope||document).querySelectorAll('[data-eye]').forEach(b=>b.onclick=()=>{
  const i=$(b.dataset.eye);const show=i.type==='password';i.type=show?'text':'password';
  b.textContent=show?'إخفاء':'إظهار';b.setAttribute('aria-label',show?'إخفاء كلمة المرور':'إظهار كلمة المرور');i.focus()})}
const trackCards=(name,sel)=>`<div class="trackcards" role="radiogroup" aria-label="المسار الدراسي">${STUDY_TRACKS.map(t=>`<label class="trackcard"><input type="radio" name="${name}" value="${t.code}" ${sel===t.code?'checked':''}><span class="tc-icon" aria-hidden="true">${t.icon}</span><b>${t.label}</b><small>${t.desc}</small></label>`).join('')}</div>`;
const passOKClient=p=>String(p||'').length>=8&&/[A-Za-z]/.test(p)&&/\d/.test(p);
const verifyWaLink=info=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(
  'السلام عليكم، أنا '+info.name+'، سجلت حساباً في منصة الأول للقدرات والتحصيلي وأطلب توثيق رقم جوالي.\n'+
  'اسم المستخدم: '+info.username+'\nرقم جوالي: '+info.phone+'\nرمز التحقق: '+info.code)}`;
/* سؤال تحقق حسابي من الخادم ضد التسجيل الآلي، يُجدَّد عند كل محاولة */
let regCaptcha=null;
async function loadCaptcha(){
  const box=$('rCaptchaQ');if(!box)return;
  box.textContent='جارٍ تجهيز سؤال التحقق...';
  try{regCaptcha=await api('registerCaptcha');
    box.innerHTML=`سؤال تحقق: كم حاصل <b dir="ltr">${ar(regCaptcha.a)} + ${ar(regCaptcha.b)}</b> ؟`;
  }catch(e){regCaptcha=null;box.textContent='تعذّر تجهيز سؤال التحقق، حدّث الصفحة وحاول مرة أخرى.'}
}
let authTab='login';
let pendingInfo=load('alawal-pending-account',null);
function pendingBox(info){return `<div class="pendingbox">
  <h3>حسابك بانتظار التفعيل</h3>
  <p>أهلاً ${esc(info.name||'')}، تم إنشاء حسابك باسم المستخدم <b dir="ltr">${esc(info.username)}</b>${info.track?' في مسار <b>'+esc(info.track)+'</b>':''}${info.linked?`، ورُبطت به نتائجك السابقة في المنصة${info.previousTests?' ('+ar(info.previousTests)+' اختباراً)':''}`:''}.</p>
  <p>لإثبات أن رقم الجوال رقمك، أرسل رمز التحقق من جوالك إلى واتساب مشرف المنصة بالزر التالي؛ الرسالة جاهزة وفيها اسم المستخدم والرمز:</p>
  <p class="vcode" dir="ltr">${esc(info.code||'')}</p>
  <a class="btn wa lgo" href="${verifyWaLink(info)}" target="_blank" rel="noopener">إرسال رمز التحقق عبر واتساب</a>
  <p class="small">بعد أن يفعّل المشرف أو أحد المدربين حسابك، سجّل الدخول باسم المستخدم أو رقم الجوال وكلمة المرور التي اخترتها.</p>
  <button type="button" class="pri" id="pendLogin">تم التفعيل؟ سجّل الدخول</button></div>`}
function applyStudentLogin(j){
  const st=j.student,prevOwner=DB.owner||'';
  const legacyMine=!prevOwner&&normPhone(DB.student.phone)===normPhone(st.phone);
  if(prevOwner&&prevOwner!==st.username||(!prevOwner&&DB.attempts.length&&!legacyMine)){
    // جهاز كان لطالب آخر: نتائجه المحلية لا تنتقل إلى حساب هذا الطالب
    DB.attempts=[];X=null;saveX();lastResult=null;save('alawal-pending-grade',null);
  }
  DB.owner=st.username;
  DB.account={token:j.token,username:st.username,mustChange:!!st.mustChange};
  DB.student={name:st.name,phone:st.phone,parentPhone:st.parentPhone||'',cls:st.grade,city:st.city||'',username:st.username,track:st.track||''};
  DB.history=j.history||DB.history||[];
  pendingInfo=null;save('alawal-pending-account',null);
  saveDB();retryPendingGrades();
  go(st.mustChange?'spass':'home');
}
async function refreshStudentSession(){
  if(!studentOK())return;
  try{const j=await api('studentMe');
    DB.student={name:j.student.name,phone:j.student.phone,parentPhone:j.student.parentPhone||'',cls:j.student.grade,city:j.student.city||'',username:j.student.username,track:j.student.track||''};
    DB.account.mustChange=!!j.student.mustChange;DB.history=j.history||[];saveDB();
    if(DB.account.mustChange&&location.hash!=='#spass')go('spass');
  }catch(e){
    if(/انتهت جلسة|موقوف|مرفوض|بانتظار/.test(e.message)){DB.account=null;saveDB();paintHeader();if(location.hash!=='#staff')go('login')}
  }
}
function studentPassView(){
  const forced=DB.account&&DB.account.mustChange;
  $('view').innerHTML=`<section class="login"><div class="lbox">
   <h1>${forced?'كلمة مرور جديدة':'تغيير كلمة المرور'}</h1>
   <p class="lsub">${forced?'دخلت بكلمة مرور مؤقتة أرسلها لك مشرف المنصة، فاكتب كلمة مرور خاصة بك قبل متابعة استخدام المنصة.':'اكتب كلمة المرور الحالية ثم الجديدة.'} لا تشاركها مع أحد.</p>
   <form id="spF" class="sform" novalidate>
    ${passField('spO','كلمة المرور الحالية','current-password')}
    ${passField('spN','كلمة المرور الجديدة (8 أحرف على الأقل، وفيها حرف ورقم)','new-password')}
    ${passField('spN2','أعد كتابة كلمة المرور الجديدة','new-password')}
    <p class="small err" id="spE" role="alert"></p>
    <button class="pri lgo" type="submit" id="spS">حفظ ومتابعة</button>
   </form>${forced?'':'<p class="small"><a href="#record">الرجوع إلى سجلي</a></p>'}</div></section>`;
  bindEyes();
  $('spF').onsubmit=async e=>{e.preventDefault();
    const o=$('spO').value,n=$('spN').value,er=$('spE'),b=$('spS');
    if(!passOKClient(n)){er.textContent='كلمة المرور الجديدة 8 أحرف على الأقل، وفيها حرف إنجليزي ورقم على الأقل.';return}
    if(n!==$('spN2').value){er.textContent='كلمتا المرور غير متطابقتين.';return}
    if(n===o){er.textContent='اختر كلمة مرور غير الحالية.';return}
    b.disabled=true;er.textContent='';
    try{const j=await api('studentPassword',{old:o,password:n});
      DB.account.token=j.token;DB.account.mustChange=false;saveDB();go('home')}
    catch(x){er.textContent=x.message;b.disabled=false}};
  $('spO').focus();
}

/* ================= التوجيه ================= */
const VIEWS={staff:staffView,live:liveView,lessons:lessonsView,login:loginView,logout:logoutView,spass:studentPassView,home,tests,record,tools,plan:planView,pdfs:pdfsView,news:newsView,mistakes:mistakesView,challenge:challengeView,subscription:subscriptionView,exam:examView,result:resultView,group:groupView,track:trackView,bank:bankPracticeView,qtopics:()=>quantTopicsView(),qtrain:code=>startQuantPractice('',code,10),vtopics:()=>verbalTopicsView(),vtrain:code=>startVerbalPractice('',code,10),btopics:()=>bioTopicsView(),btrain:code=>startBioPractice('',code,10),mtopics:()=>mathTopicsView(),mtrain:code=>startMathPractice('',code,10),ctopics:()=>chemTopicsView(),ctrain:code=>startChemPractice('',code,10),ptopics:()=>physTopicsView(),ptrain:code=>startPhysPractice('',code,10)};
const TOOLSEC=['bio-review','formulas','algebra','squares','convert','compare-tips','scratch'];
/* أدوات كل مسار: مراجعة الأحياء للتحصيلي، والقوانين والجبر والمقارنة للقدرات، والمسودة للكل */
const toolAllowed=h=>h==='scratch'||(h==='bio-review'?myGroups().includes('tahsili'):myGroups().includes('qudrat'));
function route(){paintHeader();let h=location.hash.slice(1)||'home';
  const publicPreview=['tests','live','lessons','pdfs','news','subscription','tools','qtopics','vtopics','btopics','mtopics','ctopics','ptopics'].includes(h)||/^(g|t|l)-\w+$/.test(h)||/^qtrain-[a-o]$/.test(h)||/^pdfs-[a-o]$/.test(h)||/^vtrain-[a-e]$/.test(h)||/^pdfs-v[a-e]$/.test(h)||/^btrain-[a-i]$/.test(h)||/^pdfs-b[a-i]$/.test(h)||/^mtrain-t\d{2}$/.test(h)||/^pdfs-mt\d{2}$/.test(h)||/^ctrain-cbk\d+$/.test(h)||/^pdfs-cbk\d+$/.test(h)||/^ptrain-pbk\d+$/.test(h)||/^pdfs-pbk\d+$/.test(h);
  if(h==='staff'||publicPreview){}else if(!studentOK()&&h!=='login'){if(location.hash!=='#login'){history.replaceState(null,'','#login')}h='login'}
  else if(studentOK()&&DB.account.mustChange&&h!=='spass'&&h!=='logout'){if(location.hash!=='#spass'){history.replaceState(null,'','#spass')}h='spass'}
  else if(studentOK()&&h==='login')h='home';
  if(h==='exam'&&!X)h='home';if(h==='result'&&!lastResult&&!DB.attempts.length)h='home';
  const sec=TOOLSEC.includes(h)&&toolAllowed(h)?h:null;if(TOOLSEC.includes(h))h='tools';
  let arg=null;const gm=h.match(/^(g|t|l|bank)-(\w+)$/);if(gm&&(gm[1]==='g'?GROUPS[gm[2]]:TRK[gm[2]])){arg=gm[2];h={g:'group',t:'track',l:'lessons',bank:'bank'}[gm[1]]}
  const qm=h.match(/^qtrain-([a-o])$/);if(qm){arg=qm[1];h='qtrain'}
  const pm=h.match(/^pdfs-([a-o])$/);if(pm){const t=qTopic(pm[1]);if(t){pdfFilter={subject:'qudrat',access:'',q:t.name}}h='pdfs'}
  const vm=h.match(/^vtrain-([a-e])$/);if(vm){arg=vm[1];h='vtrain'}
  const vpm=h.match(/^pdfs-v([a-e])$/);if(vpm){const t=vTopic(vpm[1]);if(t){pdfFilter={subject:'qverbal',access:'',q:t.name}}h='pdfs'}
  const bm=h.match(/^btrain-([a-i])$/);if(bm){arg=bm[1];h='btrain'}
  const bpm=h.match(/^pdfs-b([a-i])$/);if(bpm){const t=bTopic(bpm[1]);if(t){pdfFilter={subject:'tahsili',access:'',q:t.search||BSEARCH[t.code]||t.name}}h='pdfs'}
  const cm=h.match(/^ctrain-(cbk\d+)$/);if(cm){arg=cm[1];h='ctrain'}
  const phm=h.match(/^ptrain-(pbk\d+)$/);if(phm){arg=phm[1];h='ptrain'}
  const cpm=h.match(/^pdfs-(cbk\d+)$/);if(cpm){const t=cTopic(cpm[1]);if(t){pdfFilter={subject:'tchem',access:'',q:'الكيمياء – '+t.name}}h='pdfs'}
  const ppm=h.match(/^pdfs-(pbk\d+)$/);if(ppm){const t=pTopic(ppm[1]);if(t){pdfFilter={subject:'tphys',access:'',q:'الفيزياء – '+t.name}}h='pdfs'}
  const mm=h.match(/^mtrain-(t\d{2})$/);if(mm){arg=mm[1];h='mtrain'}
  const mpm=h.match(/^pdfs-m(t\d{2})$/);if(mpm){const t=mTopic(mpm[1]);if(t){pdfFilter={subject:'tmath',access:'',q:t.search||t.name}}h='pdfs'}
  if(studentOK()&&!staffS()&&((h==='group'&&!myGroups().includes(arg))||((h==='track'||h==='bank'||h==='lessons')&&arg&&!inMyTrack(arg))||((h==='qtopics'||h==='qtrain')&&!inMyTrack('qudrat'))||((h==='vtopics'||h==='vtrain')&&!inMyTrack('qverbal'))||((h==='btopics'||h==='btrain')&&!inMyTrack('tahsili'))||((h==='mtopics'||h==='mtrain')&&!inMyTrack('tmath'))||((h==='ctopics'||h==='ctrain')&&!inMyTrack('tchem'))||((h==='ptopics'||h==='ptrain')&&!inMyTrack('tphys')))){h='tests';arg=null}
  if(!VIEWS[h])h='home';
  document.body.classList.toggle('inexam',h==='exam');document.body.classList.toggle('intrain',h==='bank'||h==='qtrain'||h==='vtrain'||h==='btrain'||h==='mtrain'||h==='ctrain'||h==='ptrain');if(h!=='exam')examGuard(false);contentGuard(['lessons','live','pdfs','exam','bank','tests','track','group','mistakes','qtopics','qtrain','vtopics','vtrain','btopics','btrain','mtopics','mtrain','ctopics','ctrain','ptopics','ptrain'].includes(h)&&!staffS());document.body.classList.toggle('inlogin',h==='login'||h==='staff');document.body.classList.toggle('instaff',h==='staff');
  $('nav').hidden=h==='exam'||h==='spass';$('xbar').hidden=h!=='exam';
  document.querySelectorAll('#nav a').forEach(a=>{const r=a.dataset.r;a.hidden=!studentOK()&&['record','plan','mistakes','challenge','logout'].includes(r)});
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===(h==='group'||h==='track'||h==='bank'||h==='qtopics'||h==='qtrain'||h==='vtopics'||h==='vtrain'||h==='btopics'||h==='btrain'||h==='mtopics'||h==='mtrain'||h==='ctopics'||h==='ctrain'||h==='ptopics'||h==='ptrain'?'tests':h)));
  const fab=$('fab');if(fab)fab.href=waContact(h==='track'?arg:null);
  clearInterval(tick);clearInterval(liveTick);VIEWS[h](arg);
  const navOn=document.querySelector('#nav a.on');if(navOn&&$('nav').scrollWidth>$('nav').clientWidth)navOn.scrollIntoView({block:'nearest',inline:'center'});
  if(sec)requestAnimationFrame(()=>$(sec+'-s')?.scrollIntoView());else if(h!=='exam')scrollTo(0,0)}
addEventListener('hashchange',route);
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};

/* ================= صفحة الدخول ================= */
function loginView(){const totalTests=TESTS.filter(t=>!String(t.id).startsWith('bank:')).length,totalQ=TESTS.filter(t=>!String(t.id).startsWith('bank:')).reduce((a,t)=>a+(t.n||0),0);
  const legacy=DB.student||{};
  const authCard=pendingInfo?pendingBox(pendingInfo):`
   <div class="authtabs" role="tablist">
    <button type="button" role="tab" data-auth="login" class="${authTab==='login'?'on':''}">تسجيل الدخول</button>
    <button type="button" role="tab" data-auth="register" class="${authTab==='register'?'on':''}">إنشاء حساب جديد</button>
   </div>
   ${authTab==='login'?`<form id="lForm" novalidate>
     <label>اسم المستخدم أو رقم الجوال<input id="lUser" dir="ltr" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(legacy.username||legacy.phone||'')}" placeholder="username أو 05xxxxxxxx"></label>
     ${passField('lPass','كلمة المرور','current-password')}
     <p class="small err" id="lErr" role="alert"></p>
     <button class="pri lgo" type="submit" id="lGo">دخول إلى المنصة</button>
     <p class="small">ليس لديك حساب؟ <a href="#" id="lToReg">أنشئ حساباً جديداً</a> · نسيت كلمة المرور؟ <a href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent('السلام عليكم، أنا طالب في منصة الأول ونسيت كلمة مرور حسابي، أرجو إعادة تعيينها.')}" target="_blank" rel="noopener">تواصل مع مشرف المنصة عبر واتساب</a></p>
    </form>`:`<form id="rForm" novalidate>
     <label>اسم الطالب (إلزامي)<input id="rName" autocomplete="name" value="${esc(legacy.name||'')}" placeholder="الاسم الأول واسم الأب أو العائلة"></label>
     <label>اسم المستخدم (إنجليزي، إلزامي)<input id="rUser" dir="ltr" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="مثال: ahmed.2026"></label>
     ${passField('rPass','كلمة المرور (8 أحرف على الأقل، وفيها حرف ورقم)','new-password')}
     ${passField('rPass2','أعد كتابة كلمة المرور','new-password')}
     <label>رقم جوال الطالب (إلزامي، واتساب)<input id="rPhone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" value="${esc(legacy.phone||'')}" placeholder="05xxxxxxxx"></label>
     <label>رقم جوال ولي الأمر (إلزامي، واتساب)<input id="rParentPhone" type="tel" inputmode="tel" dir="ltr" value="${esc(legacy.parentPhone||'')}" placeholder="05xxxxxxxx"></label>
     <p class="small">يُحفظ جوال ولي الأمر في حسابك لإرسال تقارير المتابعة له عبر واتساب، ولا يظهر إلا للمشرف والمدربين.</p>
     <label>الصف الدراسي (إلزامي)<select id="rGrade">${gradeOptions(STUDENT_GRADES.includes(legacy.cls)?legacy.cls:'')}</select></label>
     <label>المدينة (إلزامية)${cityField('rCity',legacy.city||'')}</label>
     <fieldset class="trackpick"><legend>مسارك الدراسي (إلزامي)</legend>
      <p class="small" style="margin:0 0 8px">فطين هيجهّز لك المنصة على قدّ مسارك، فتظهر لك موادك بس. وتقدر تغيّر مسارك بعدين من صفحة سجلك.</p>
      ${trackCards('rTrack',normStudyTrack(legacy.track))}
     </fieldset>
     <label><span id="rCaptchaQ">جارٍ تجهيز سؤال التحقق...</span><input id="rCaptcha" inputmode="numeric" dir="ltr" autocomplete="off" placeholder="اكتب الناتج"></label>
     <input id="rWebsite" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
     <label class="uact"><input type="checkbox" id="rAgree"> أوافق على حفظ بياناتي ونتائجي لدى إدارة منصة الأول لمتابعة مستواي، ولا تظهر إلا للمشرف والمدربين.</label>
     <p class="small">حسابك يُفعَّل فوراً وتبدأ الاختبارات مباشرة دون انتظار أحد. وبعد التسجيل تقدر اختيارياً توثّق رقم جوالك بإرسال رمز تحقق من جوالك إلى واتساب مشرف المنصة. إن كان لك نتائج سابقة في المنصة برقم الجوال نفسه فستُربط بحسابك.</p>
     <p class="small err" id="rErr" role="alert"></p>
     <button class="pri lgo" type="submit" id="rGo">إنشاء الحساب</button>
    </form>`}`;
  $('view').innerHTML=`<section class="hero landing"><div class="wrap">
   <div>
    <span class="chip">مجانية الآن للطلاب · بدون بطاقة دفع وبدون اشتراك</span>
    <h1>منصة الأول للقدرات والتحصيلي</h1>
    <p class="lead">اختبارات محاكية بوقت حقيقي وشاشة تحاكي الاختبار المحوسب، مع شرح لكل سؤال وبث مباشر مع المدربين وتسجيلات محفوظة وتقرير بنقاط قوتك وضعفك بعد كل اختبار.</p>
    <div class="landing-stats"><div><b>${ar(totalTests)}</b><span>اختباراً محاكياً</span></div><div><b>${ar(totalQ)}</b><span>سؤالاً بالشرح</span></div><div><b>${ar(6)}</b><span>مواد: كمي ولفظي ورياضيات وأحياء وكيمياء وفيزياء</span></div></div>
    <p class="small" style="margin-top:10px">وإلى جانب الاختبارات المحاكية: <b>${ar(QB().total||1056)} سؤالاً</b> في بنوك الكمي الستة، للتدريب بالموضوعات واختبارات بنك مستقلة، لا تُحسب ضمن أسئلة الاختبارات المحاكية بالأعلى.</p><div class="grps">${GL.map(g=>grpCard(g).replace('href="#g-'+g+'"','href="#startForm"')).join('')}</div>
    <ul class="landing-points"><li>تصحيح فوري من الخادم ومراجعة إجابات بالشرح</li><li>سجل وتحليل أداء حسب المهارة والوحدة</li><li>شروحات فيديو وبث مباشر تفاعلي مع المدربين، وتسجيلات الحصص محفوظة للمراجعة</li><li>خطة مذاكرة أسبوعية وهدف وتذكير يومي داخل المنصة، وملخص جاهز لولي الأمر</li><li>أدوات: قوانين ومسودة ومراجعة ليلة الاختبار</li></ul>
   </div>
   <figure class="mascot"><img class="m" src="img/mascot.svg" alt="فطين، تميمة منصة الأول"><figcaption class="name">فطين</figcaption></figure>
  </div></section>
  <section class="band"><div class="wrap landing-grid">
   <div class="card" id="startForm"><h2>حساب الطالب</h2><p class="small">الدخول إلى الاختبارات والتدريب بحساب طالب يُفعَّل فوراً عند إنشائه. تُحفظ بياناتك (الاسم والجوال والصف والمدينة) ونتائجك لدى إدارة منصة الأول لغرض واحد: متابعة مستواك وإرسال تقريرك لمدرب المادة، ولا تُشارك مع جهات خارجية ولا تظهر إلا للمشرف والمدربين. للاستفسار أو طلب حذف بياناتك تواصل مع <a href="${waContact()}" target="_blank" rel="noopener">مشرف المنصة عبر واتساب</a>.</p>
   ${authCard}</div>
   <div>${teamBox(false)}${contactBox()}
   <details class="faq"><summary>هل المنصة مجانية؟</summary><p>نعم، كل الاختبارات والشروحات والبث المباشر والأدوات وخطة المذاكرة متاحة مجاناً الآن للطلاب، بدون بطاقة دفع وبدون اشتراك وبدون أي رسوم عند التسجيل. التسجيل نفسه كما هو: حساب يُفعَّل فوراً وتبدأ مباشرة.</p></details>
   <details class="faq"><summary>لماذا أحتاج حساباً؟ وهل أنتظر التفعيل؟</summary><p>حتى تُحفظ نتائجك باسمك أنت، ولا يستطيع طالب آخر الحل باسمك أو استهلاك محاولاتك. حسابك يُفعَّل فوراً وتبدأ مباشرة، وتوثيق جوالك عبر واتساب خطوة اختيارية بعد التسجيل.</p></details>
   <details class="faq"><summary>كيف أعرف نقاط ضعفي؟</summary><p>بعد كل اختبار يظهر تقرير بالمهارات والوحدات التي تحتاج مراجعة، ويتراكم في «سجلي وتحليلي».</p></details>
   <details class="faq"><summary>هل أستطيع التدرب من الجوال؟</summary><p>نعم، المنصة مصممة للجوال والكمبيوتر، وإجاباتك محفوظة على جهازك إذا انقطع الاتصال.</p></details>
   <p class="small slink"><a href="#staff">دخول المشرفين والمدربين</a></p></div>
  </div></section>`;
  document.querySelectorAll('[data-auth]').forEach(b=>b.onclick=()=>{authTab=b.dataset.auth;loginView();
    const f=$(authTab==='login'?'lUser':'rName');f&&f.focus()});
  bindEyes();bindCityPicker('rCity');if(authTab==='register'&&!pendingInfo)loadCaptcha();
  const pendBtn=$('pendLogin');
  if(pendBtn)pendBtn.onclick=()=>{pendingInfo=null;save('alawal-pending-account',null);authTab='login';loginView();$('lUser')&&$('lUser').focus()};
  const toReg=$('lToReg');if(toReg)toReg.onclick=e=>{e.preventDefault();authTab='register';loginView();$('rName').focus()};
  const lf=$('lForm');
  if(lf)lf.onsubmit=async e=>{e.preventDefault();
    const u=$('lUser').value.trim(),pw=$('lPass').value,er=$('lErr'),b=$('lGo');
    if(!u||!pw){er.textContent='اكتب اسم المستخدم أو الجوال وكلمة المرور.';return}
    b.disabled=true;b.textContent='جارٍ التحقق...';er.textContent='';
    try{const j=await api('studentLogin',{username:u,password:pw});applyStudentLogin(j)}
    catch(x){
      if(x.data&&x.data.pending){pendingInfo={name:x.data.name,username:x.data.username,phone:x.data.phone,code:x.data.code};
        save('alawal-pending-account',pendingInfo);loginView();return}
      er.textContent=x.message;b.disabled=false;b.textContent='دخول إلى المنصة'}};
  const rf=$('rForm');
  if(rf)rf.onsubmit=async e=>{e.preventDefault();
    const er=$('rErr'),b=$('rGo');
    const name=$('rName').value.trim().replace(/\s+/g,' '),username=$('rUser').value.trim().toLowerCase(),
      pw=$('rPass').value,phone=normPhone($('rPhone').value),parentPhone=normPhone($('rParentPhone').value),grade=$('rGrade').value,city=cityOf($('rCity').value),track=(document.querySelector('input[name=rTrack]:checked')||{}).value||'';
    const fail=(m,id)=>{er.textContent=m;id&&$(id).focus()};
    if(!nameOK(name))return fail('اكتب اسم الطالب: الاسم الأول واسم الأب أو العائلة على الأقل.','rName');
    if(!/^[a-z0-9._-]{4,30}$/.test(username))return fail('اسم المستخدم من 4 إلى 30 حرفاً إنجليزياً صغيراً أو رقماً، ويمكن فيه النقطة والشرطة، بدون مسافات.','rUser');
    if(!passOKClient(pw))return fail('كلمة المرور 8 أحرف على الأقل، وفيها حرف إنجليزي ورقم على الأقل.','rPass');
    if(pw!==$('rPass2').value)return fail('كلمتا المرور غير متطابقتين.','rPass2');
    if(!phone)return fail('اكتب رقم جوال سعودي صحيحاً يبدأ بـ 05 ويتكون من 10 أرقام.','rPhone');
    if(!parentPhone)return fail('اكتب رقم جوال ولي الأمر السعودي صحيحاً يبدأ بـ 05 ويتكون من 10 أرقام.','rParentPhone');
    if(!grade)return fail('اختر الصف الدراسي.','rGrade');
    if(!city)return fail('اختر المدينة من القائمة: اكتب أول حروفها ثم اخترها.','rCity');
    if(!track)return fail('اختر مسارك الدراسي: قدرات أو تحصيلي أو الاتنين مع بعض.');
    if(!$('rAgree').checked)return fail('وافق على حفظ بياناتك لدى إدارة المنصة لإنشاء الحساب.','rAgree');
    if(!regCaptcha||!$('rCaptcha').value.trim())return fail('أجب عن سؤال التحقق الحسابي.','rCaptcha');
    b.disabled=true;b.textContent='جارٍ إنشاء الحساب...';er.textContent='';
    try{const j=await api('studentRegister',{student:{name,username,password:pw,phone,parentPhone,grade,city,track},
        captchaId:regCaptcha.id,captchaAnswer:$('rCaptcha').value.trim(),website:$('rWebsite').value});
      if(j.pending){
        pendingInfo={name:j.name,username:j.username,phone:j.phone,code:j.code,linked:j.linked,previousTests:j.previousTests,track:j.track||studyTrackLabel(track)};
        save('alawal-pending-account',pendingInfo);
        DB.student={name:j.name,phone:j.phone,cls:j.grade,city:j.city,username:j.username,track:j.track||studyTrackLabel(track)};saveDB();
        loginView();scrollTo(0,0);return}
      /* تفعيل تلقائي: يدخل الطالب فوراً، وشاشة ترحيب فيها بدء الاختبارات وتوثيق اختياري */
      applyStudentLogin(j);
      modal(`<h3>أهلاً بك في منصة الأول يا ${esc(j.name)} 🎉</h3>
       <p>تم إنشاء حسابك وتفعيله فوراً${j.linked?' ورُبطت به نتائجك السابقة'+(j.previousTests?' ('+ar(j.previousTests)+' اختباراً)':''):''}. تقدر تبدأ الاختبارات الآن دون انتظار أحد.</p>
       <p class="small">خطوة اختيارية لتوثيق رقم جوالك: أرسل رمز التحقق <b dir="ltr">${esc(j.code||'')}</b> من جوالك إلى واتساب مشرف المنصة، فيظهر حسابك «موثّق». حسابك يعمل من الآن سواء وثّقته أم لا.</p>
       <div class="row"><a class="btn wa" href="${verifyWaLink(j)}" target="_blank" rel="noopener">توثيق الجوال عبر واتساب (اختياري)</a></div>`,
       [['ابدأ الاختبارات الآن','pri',()=>go('tests')]])}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='إنشاء الحساب';loadCaptcha()}};
}
function logoutView(){modal(`<h3>تسجيل الخروج</h3><p>ستنتهي جلسة حسابك ويُحذف اسمك ونتائجك المحلية من هذا الجهاز ليتمكن طالب آخر من الدخول. حسابك ونتائجك المرسلة محفوظة لدى إدارة المنصة، وستجد سجل نتائجك عند دخولك من جديد.</p>`,[['رجوع','',()=>history.back()],['تسجيل الخروج','pri',()=>{toSheet('تسجيل خروج');api('studentLogout').catch(()=>{});DB={student:{name:'',cls:'',phone:'',parentPhone:'',city:'',username:'',track:''},attempts:[],account:null,history:[],owner:''};saveDB();X=null;saveX();lastResult=null;recTr=null;save('alawal-pending-grade',null);go('login')}]]);if(!$('view').innerHTML.trim()||document.body.classList.contains('inlogin'))home()}

/* ================= الرئيسية ================= */
const SEC={
 tahsili:{h:'اختبارات التحصيلي المحاكية، الأحياء',d:L=>`${nTests(L.length)} محاكياً في الأحياء، منها ${ar(15)} اختباراً جديداً من ${ar(25)} سؤالاً في ${ar(30)} دقيقة، إضافة إلى اختبارات الكتاب وبنك أسئلته. المادة العلمية: ${CFG.bioAuthor}.`},
 tmath:{h:'اختبارات التحصيلي المحاكية، الرياضيات',d:L=>`${nTests(L.length)} محاكياً، ${ar(30)} سؤالاً لكل اختبار في ${ar(40)} دقيقة، وهي الاختبارات المحاكية في كتاب «الأول في التحصيلي، الرياضيات»، وتغطي الصفوف الثلاثة للمرحلة الثانوية. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tchem:{h:'اختبارات التحصيلي، الكيمياء',d:L=>`${nTests(L.length)} في الكيمياء، منها ${ar(15)} اختباراً محاكياً جديداً من ${ar(25)} سؤالاً في ${ar(30)} دقيقة، إضافة إلى اختبارات أبواب المذكرة، وفيها ${ar(L.reduce((a,[t])=>a+(t.n||0),0))} سؤالاً. المادة العلمية: ${CFG.chemAuthor}.`},
 qudrat:{h:'اختبارات القدرات، القسم الكمي',d:L=>`${nTests(L.length)} محاكية من بنوك أسئلة سلسلة الأول، مع لوحة القوانين الهندسية طوال الاختبار. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tphys:{h:'اختبارات التحصيلي، الفيزياء',d:L=>`${nTests(L.length)} في الفيزياء، منها ${ar(15)} اختباراً محاكياً جديداً من ${ar(25)} سؤالاً في ${ar(30)} دقيقة، إضافة إلى اختبارات سابقة، وفيها ${ar(L.reduce((a,[t])=>a+(t.n||0),0))} سؤالاً. المادة العلمية: ${CFG.physAuthor}. خذ تسارع الجاذبية <span dir="ltr">g = ${ar(10)} m/s²</span> ما لم يذكر السؤال غير ذلك.`},
 qverbal:{h:'اختبارات القدرات، القسم اللفظي',d:L=>`${nTests(L.length)} في استيعاب المقروء والتناظر اللفظي والخطأ السياقي وإكمال الجمل والمفردة الشاذة، وفيها ${ar(L.reduce((a,[t])=>a+(t.n||0),0))} سؤالاً. المادة العلمية: ${CFG.verbalAuthor}.`}};
function trackSection(tr,alt,top=''){const L=inTrack(tr),T=TRK[tr];if(!L.length)return '';
  return `<section class="band ${alt?'alt':''}" id="sec-${tr}" style="padding-top:clamp(28px,4vw,48px)"><div class="wrap">${top}
 <div class="trhead"><img src="${T.logo}" alt="" width="64" height="64"><div><h2>${SEC[tr].h}</h2>
 <p class="small">${SEC[tr].d(L)}</p></div></div>
 <div class="grid">${L.map(([t,i])=>testCard(t,i)).join('')}</div>
</div></section>`}
const qCount=tr=>inTrack(tr).reduce((a,[t])=>a+(t.n||0),0);
function grpCard(g){const G=GROUPS[g];
  return `<a class="grp" href="#g-${g}"><img src="${G.logo}" alt="" width="72" height="72"><span><b>قسم ${G.name}</b><small>${G.desc}</small><em>${G.tracks.map(tr=>TRK[tr].subj).join('، ')}</em></span><i aria-hidden="true">‹</i></a>`}
function brCard(tr){const T=TRK[tr],L=inTrack(tr),done=L.filter(([t])=>DB.attempts.some(a=>a.tid===t.id)).length;
  return `<a class="br ${tr}" href="#t-${tr}"><img src="${T.logo}" alt="" width="56" height="56"><span><b>${T.name}</b><small>${CFG[AUTH[tr]]||'اختبارات محاكية شاملة'}</small><em>${nTests(L.length)}، ${ar(qCount(tr))} سؤالاً${done?`، أنجزت ${ar(done)}`:''}</em></span><i aria-hidden="true">‹</i></a>`}
function home(){const s=stats(),nm=DB.student.name;
  $('view').innerHTML=`
<section class="hero">
 <div class="wrap">
  <div>
   <h1>منصة الأول للقدرات والتحصيلي</h1>
   <p class="lead">اختر القسم، ثم المادة، ثم ابدأ الاختبار. الشاشة تحاكي الاختبار المحوسب في «قياس»، وفي النهاية تقرير بنتيجتك ونقاط ضعفك ترسله عبر واتساب.</p>
   <div class="grps">${myGroups().map(grpCard).join('')}</div>
   <div class="row">
    ${X?`<button class="gold" id="hResume">أكمل اختبارك الجاري</button>`:''}
    <a class="btn" href="#record" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">سجل نتائجي</a>
   </div>
   ${teamBox(true)}
   <div class="row" style="margin-top:12px"><a class="btn wa" href="${waContact()}" target="_blank" rel="noopener">تواصل مع مشرف المنصة عبر واتساب</a><a class="btn" href="tel:+${CFG.whatsapp}" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">اتصال هاتفي</a></div>
  </div>
  <figure class="mascot"><img class="m" src="img/mascot.svg" alt="فطين، تميمة منصة الأول"><figcaption class="name">فطين</figcaption></figure>
 </div>
</section>
<section class="band"><div class="wrap">
 <div id="newsBanner" aria-live="polite"></div>
 <div id="liveBanner"></div>
 <a class="livehomecard" href="#live"><span class="livehomecard-ic">🔴</span><span><b>البث المباشر</b><small id="liveCardState">حصص مباشرة مع المدربين ومواعيدها وتسجيلاتها</small></span><span class="btn gold">صفحة البث</span></a>
 <div class="row" style="justify-content:space-between"><h2>أهلاً ${esc(nm)}</h2><span class="small"><span dir="ltr">${esc(DB.student.username||'')}</span> · ${esc(DB.student.cls||'')}${DB.student.city?' · '+esc(DB.student.city):''} · <a href="#logout">ليس أنت؟ تسجيل الخروج</a></span></div>
 ${planMini()}
 ${s?`<div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div><div class="stat"><b style="font-size:20px">${s.weak[0]?esc(s.weak[0].k):'لا يوجد بعد'}</b><span>أضعف مهارة أو وحدة حالياً</span></div></div>`:'<p>ابدأ باختيار القسم من الأعلى.</p>'}
</div></section>
<section class="band alt"><div class="wrap">
 <h2>أدوات الطالب</h2>
 <div class="tools">${[['ح','مراجعة ليلة الاختبار، الأحياء','أهم الحقائق والمقارنات في وحدات الأحياء','bio-review'],['ق','القوانين الهندسية','المساحات والمحيطات والزوايا والدائرة والمجسمات','formulas'],['ج','قوانين جبرية وإحصائية','الأسس والمتطابقات والنسبة والمتوسط','algebra'],['²','المربعات والمكعبات','جدول سريع من ١ إلى ٢٠ والجذور الشائعة','squares'],['٪','تحويل الكسور','كسر عادي، عشري، ونسبة مئوية','convert'],['؟','استراتيجية المقارنة','كيف تحسم أسئلة القيمتين','compare-tips'],['✎','المسودة','ارسم واحسب بإصبعك أو بالفأرة','scratch'],['خ','خطة مذاكرتي','هدف أسبوعي ومهام من نقاط ضعفك وتذكير يومي','plan'],['س','سجلي وتحليلي','نتائجك ونقاط ضعفك والتقرير','record'],['📄','مكتبة ملفات PDF','ملخصات شرح مجانية وبلس، مفتوحة الآن','pdfs'],['⭐','اشتراكي','مجاني الآن وباقات الأول بلس قريباً','subscription'],['📰','أخبار المنصة','آخر التحديثات والعروض ومواعيد البث','news'],['🎯','تدريب الكمي بالموضوعات','١٠٥٦ سؤالاً من بنوك الكتاب مصنفة بالموضوعات','qtopics'],['✍️','تدريب اللفظي بالموضوعات','١٠٢٨ سؤالاً من بنوك كتاب اللفظي مصنفة بالموضوعات','vtopics'],['🧬','تدريب الأحياء بالموضوعات','٧٦٨ سؤالاً من بنوك كتاب التحصيلي مصنفة بالموضوعات','btopics'],['⚗️','تدريب الكيمياء بالموضوعات','٣٤٩ سؤالاً من بنوك كتاب التحصيلي مصنفة بالوحدات','ctopics'],['⚛️','تدريب الفيزياء بالموضوعات','٥١٩ سؤالاً من بنوك كتاب التحصيلي مصنفة بالوحدات','ptopics'],['📐','تدريب الرياضيات بالموضوعات','١٧٩٥ سؤالاً من بنوك كتاب التحصيلي مصنفة بأبواب الرياضيات الثلاثين','mtopics'],['📓','دفتر أخطائي الذكي','أخطاؤك بمراجعة متباعدة حتى تتقنها','mistakes'],['🏆','تحدي الأسبوع','نقاط التحسن والاستمرارية ولوحة الترتيب','challenge']].filter(([, , ,h])=>h==='record'||h==='plan'||h==='qtopics'||h==='vtopics'||(h==='btopics'&&inMyTrack('tahsili'))||(h==='mtopics'&&inMyTrack('tmath'))||(h==='ctopics'&&inMyTrack('tchem'))||(h==='ptopics'&&inMyTrack('tphys'))||h==='pdfs'||h==='subscription'||h==='news'||h==='mistakes'||h==='challenge'||toolAllowed(h)).map(([i,t,d,h])=>`<a class="tool" href="#${h}"><i>${i}</i><div><b>${t}</b><span>${d}</span></div></a>`).join('')}</div>
</div></section>`;
  $('hResume')&&($('hResume').onclick=()=>go('exam'));fillNewsBanner();fillLiveBanner();bindPlan(home);fillGrowthCards();
}
const crumbs=(...p)=>`<nav class="crumbs"><a href="#home">الرئيسية</a>${p.map(([t,h])=>` <span aria-hidden="true">‹</span> ${h?`<a href="${h}">${t}</a>`:`<span>${t}</span>`}`).join('')}</nav>`;
function groupView(g){const G=GROUPS[g];
  $('view').innerHTML=`<section class="band"><div class="wrap">${crumbs(['قسم '+G.name])}
 <div class="trhead"><img src="${G.logo}" alt="" width="64" height="64"><div><h2>اختر المادة</h2><p class="small">${G.desc}.</p></div></div>
 <div class="brs">${G.tracks.map(brCard).join('')}</div>
</div></section>`}
function trackView(tr){const G=GROUPS[grpOf(tr)];
  $('view').innerHTML=`${trackSection(tr,false,crumbs(['قسم '+G.name,'#g-'+grpOf(tr)],[TRK[tr].subj]))}
 <section class="band alt"><div class="wrap"><div data-bank-cards="${tr}"></div>${tr==='qudrat'?`<h3 class="bankh">بنوك الكمي بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك الأسئلة: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت.</p><div class="grid">${quantHubCard()}</div>`:tr==='qverbal'?`<h3 class="bankh">بنوك اللفظي بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك أسئلة اللفظي: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت، وأسئلة استيعاب المقروء بنصها فوقها.</p><div class="grid">${verbalHubCard()}</div>`:tr==='tahsili'?`<h3 class="bankh">بنوك الأحياء بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك أسئلة الأحياء: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت.</p><div class="grid">${bioHubCard()}</div>`:tr==='tchem'?`<h3 class="bankh">بنوك الكيمياء بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك أسئلة الكيمياء: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت.</p><div class="grid">${chemHubCard()}</div>`:tr==='tphys'?`<h3 class="bankh">بنوك الفيزياء بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك أسئلة الفيزياء: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت.</p><div class="grid">${physHubCard()}</div>`:tr==='tmath'?`<h3 class="bankh">بنوك الرياضيات بالموضوعات</h3><p class="small">الاختبارات بالأعلى محاكية بوقت من كتاب الاختبارات المحاكية. أما هنا فأسئلة كتاب بنوك أسئلة الرياضيات: تدريب موضوع بتصحيح فوري، أو اختبار بنك مستقل بوقت.</p><div class="grid">${mathHubCard()}</div>`:''}<h3 class="bankh">تدريب بنك الأسئلة</h3><div class="grid">${practiceCard(tr)}</div>${tr==='qudrat'?'<p class="small">أسئلة المقارنة خياراتها ثابتة: (أ) القيمة الأولى أكبر، (ب) القيمة الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</p>':''}<p class="row"><a class="btn" href="#l-${tr}">شروحات ${TRK[tr].subj} بالفيديو</a><a class="btn gold" href="#pdfs">ملفات PDF</a></p>${contactBox(tr)}</div></section>`;
  bindTestCards();fillBankCards()}
function confetti(){let s='',c=['#f2b705','#ffffff','#8fb0ff','#f7d774'];for(let i=0;i<46;i++){const x=(i*263)%1200,y=(i*137)%500,r=(i%3)+2;s+=i%2?`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[i%4]}" opacity=".55"/>`:`<rect x="${x}" y="${y}" width="${r*2.4}" height="${r}" fill="${c[i%4]}" opacity=".5" transform="rotate(${i*23} ${x} ${y})"/>`}return s}
function testCard(t,i){const b=bestOf(t.id),n=t.n||0,k=inTrack(trOf(t)).findIndex(([x])=>x===t);
  return `<div class="tcard ${trOf(t)}"><span class="num">${ar(k+1)}</span><span class="trb">${TRK[trOf(t)].short}</span><h3>${testName(i)}</h3><span class="meta">${esc(t.bank)} · ${ar(n)} سؤالاً · ${ar(t.minutes)} دقيقة</span>
  <div class="row accessrow">${accessBadge(t.access)}</div>
  <span class="best ${b==null?'b-new':pctCls(b)}">${b==null?'جديد':'أفضل نتيجة '+ar(b)+'٪'}</span>
  <button class="${b==null?'pri':''}" data-t="${i}">${b==null?'ابدأ الاختبار':'أعد الاختبار'}</button></div>`}
function bindTestCards(){document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startTest(+b.dataset.t))}

/* ================= صفحة الاختبارات ================= */
function tests(){$('view').innerHTML=`${staffS()?`<section class="band"><div class="wrap"><div class="resume"><p><b>معاينة المشرف:</b> ترى كل الاختبارات الجاهزة في كل المواد والمسارات كما تظهر للطالب، ولا تُحفظ أي نتيجة باسمك. لبدء اختبار فعلي سجّل دخولك كطالب.</p><a class="btn" href="#staff">الرجوع إلى لوحة المشرف</a></div></div></section>`:''}${X?`<section class="band"><div class="wrap"><div class="resume"><p>لديك ${esc(fullName(TESTS.find(t=>t.id===X.tid)||{title:'اختبار'}))} لم يكتمل بعد.</p><button class="gold" id="tResume">أكمل الاختبار</button></div></div></section>`:''}
 ${(staffS()?GL:myGroups()).map((g,k)=>`<section class="band ${k%2?'alt':''}"><div class="wrap"><div class="trhead"><img src="${GROUPS[g].logo}" alt="" width="64" height="64"><div><h2>${GROUPS[g].desc}</h2></div></div><div class="brs">${GROUPS[g].tracks.map(brCard).join('')}</div></div></section>`).join('')}
 <section class="band alt"><div class="wrap"><div data-bank-cards=""></div><h3 class="bankh">تدريب بنك الأسئلة</h3><p class="small">تدريب سؤالاً بسؤال مع تصحيح وشرح فوري، من بنك أسئلة كل مادة.</p><div class="grid">${inMyTrack('qudrat')?quantHubCard():''}${inMyTrack('qverbal')?verbalHubCard():''}${inMyTrack('tahsili')?bioHubCard():''}${inMyTrack('tmath')?mathHubCard():''}${mySubjects().map(practiceCard).join('')}</div></div></section>`;
  $('tResume')&&($('tResume').onclick=()=>go('exam'));fillBankCards()}

/* ================= الاختبار ================= */
let guardOn=false;
function examGuard(on){if(on===guardOn)return;guardOn=on;const block=e=>e.preventDefault();
  const keys=e=>{const k=String(e.key||'').toLowerCase();if(k==='f12'||k==='printscreen'||((e.ctrlKey||e.metaKey)&&['s','p','u'].includes(k))||((e.ctrlKey||e.metaKey)&&e.shiftKey&&['i','j','c','s'].includes(k))){e.preventDefault();e.stopPropagation()}};
  const before=e=>{if(X){e.preventDefault();e.returnValue=''}};
  if(on){['contextmenu','copy','cut','selectstart','dragstart'].forEach(ev=>document.addEventListener(ev,block,true));document.addEventListener('keydown',keys,true);addEventListener('beforeunload',before);examGuard._h={block,keys,before}}
  else if(examGuard._h){['contextmenu','copy','cut','selectstart','dragstart'].forEach(ev=>document.removeEventListener(ev,examGuard._h.block,true));document.removeEventListener('keydown',examGuard._h.keys,true);removeEventListener('beforeunload',examGuard._h.before);examGuard._h=null}}
let tick=null;
async function startTest(i){const t=TESTS[i];if(!t)return;
  if(staffS())return modal('<h3>معاينة المشرف</h3><p>أنت ترى الاختبارات الجاهزة للمراجعة فقط، ولن تُحفظ نتيجة باسم المشرف. لتجربة بدء الاختبار والتصحيح سجّل دخولك بحساب طالب.</p>',[['رجوع','pri'],['لوحة المشرف','',()=>go('staff')]]);
  if(studentOK()&&!inMyTrack(trOf(t)))return modal('<h3>خارج مسارك</h3><p>هذا الاختبار من قسم '+GROUPS[grpOf(trOf(t))].name+'، ومسارك الحالي «'+studyTrackLabel(myTrack())+'». لو عاوز تغيّر مسارك، غيّره من صفحة سجلك.</p>',[['رجوع','pri'],['سجلي', '',()=>go('record')]]);try{await loadTest(t)}catch(e){return modal('<h3>تعذّر تحميل الاختبار</h3><p>'+esc(e.message)+'</p>',[['رجوع']])}
  if(!studentOK())return askStudent(()=>startTest(i));
  const begin=()=>{toSheet('بدء اختبار',{track:TRK[trOf(t)].name,test:t.title});
    const seed=uid(),rand=seedRand(seed),qOrder=groupedPerm(t.questions,rand),
      optMap=t.questions.map(q=>(q.choices||[]).map((_,i)=>i));
    X={tid:t.id,cur:0,ans:{},flag:{},endAt:Date.now()+t.minutes*60000,screen:'exam',filter:'all',seed,qOrder,optMap,fixedOpts:1};saveX();go('exam')};
  if(X&&X.tid!==t.id)return modal(`<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت ${esc(fullName(t))} فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>`,[['رجوع'],['ابدأ الاختبار الجديد','pri',begin]]);
  if(X)return go('exam');
  const bio=byUnit(trOf(t));
  modal(`<h3>${esc(fullName(t))}</h3><p>${ar(t.n||0)} سؤالاً في ${ar(t.minutes)} دقيقة. يمكنك التنقل بين الأسئلة وتمييز ما تريد مراجعته، وينتهي الاختبار تلقائياً عند انتهاء الوقت.</p><p class="small">${trOf(t)==='qverbal'?'أسئلة من القسم اللفظي في اختبار القدرات العامة، لكل سؤال أربعة خيارات، وأسئلة استيعاب المقروء يظهر نصها فوق السؤال.':bio?`اختبار محاكٍ لقسم ${TRK[trOf(t)].subj} في الاختبار التحصيلي، من نوع الاختيار من متعدد بأربعة خيارات.${trOf(t)==='tphys'?` خذ <span dir="ltr">g = ${ar(10)} m/s²</span> ما لم يذكر السؤال غير ذلك.`:''}`:'لوحة القوانين الهندسية ظاهرة بجانب الأسئلة طوال الاختبار.'}</p>`,[['رجوع'],['ابدأ الآن','pri',begin]])}
const curT=()=>{let t=TESTS.find(t=>t.id===X.tid);if(!t&&X.bank){restoreBankX();t=TESTS.find(t=>t.id===X.tid)}return t};
const left=()=>(X.endAt-Date.now())/1000;
const status=i=>X.flag[i]?'f':X.ans[i]!=null?'a':'u';
function clock(){const l=left(),f=fmt(l),x=$('xTime'),xc=$('xClock');if(x)x.textContent=f;if(xc)xc.classList.toggle('low',l<300);const p=$('pTime'),pt=$('pT');if(p)p.textContent=f;if(pt)pt.classList.toggle('low',l<300)}
function startTick(){clearInterval(tick);tick=setInterval(()=>{if(!X)return clearInterval(tick);if(left()<=0)return finish(true);clock()},1000)}
function examView(){const t=curT();if(!t){X=null;saveX();return go('home')}
  examGuard(true);
  if(!t.questions){$('view').innerHTML='<p class="loading">جارٍ تحميل الاختبار...</p>';loadTest(t).then(()=>{if(location.hash==='#exam')examView()}).catch(e=>{$('view').innerHTML='<section class="band"><div class="wrap"><div class="card"><p class="err">'+esc(e.message)+'</p><button onclick="location.reload()">إعادة المحاولة</button></div></div></section>'});return}
  if(left()<=0)return finish(true);
  $('xTitle').textContent=fullName(t);clock();startTick();
  if(X.screen==='review')return reviewView(t);
  const N=t.questions.length,origQi=X.qOrder?X.qOrder[X.cur]:X.cur,q=t.questions[origQi],
    cs=q.compare?COMPARE:(X.optMap&&X.optMap[origQi]?X.optMap[origQi].map(o=>q.choices[o]):q.choices),wide=innerWidth>=1200;
  const nav=`<div class="nv"><div class="timer" id="pT"><small>الوقت المتبقي</small><b id="pTime">${fmt(left())}</b></div>
   <div class="legend"><span><i class="a-c"></i>تمت الإجابة</span><span><i class="u-c"></i>لم تتم الإجابة</span><span><i class="f-c"></i>مميز للمراجعة</span></div>
   <div class="qg">${t.questions.map((_,i)=>`<button data-q="${i}" class="${status(i)}-c ${i===X.cur?'cur':''}" aria-label="${'السؤال '+ar(i+1)}">${ar(i+1)}</button>`).join('')}</div>
   <div class="acts"><button class="g" id="bRev">المراجعة</button><button class="r" id="bEnd">إنهاء الاختبار</button><button class="w" id="bPad">المسودة</button></div></div>`;
  const bio=byUnit(trOf(t));
  $('view').innerHTML=`<div class="exam ${bio?'bio':''}"><section class="qa">
   <div class="qhead"><span>${'السؤال '+ar(X.cur+1)+' من '+ar(N)}</span><span class="tag">${q.compare?'مقارنة · ':''}${esc(q.type)}</span>${fontBtns()}</div>
   ${X.flag[X.cur]?'<p class="fl">مميز للمراجعة</p>':''}
   ${qText(q)}
   <fieldset class="ch" role="radiogroup" aria-label="الخيارات">${cs.map((c,i)=>`<label class="${X.ans[X.cur]===i?'on':''}"><input type="radio" name="c" id="c${i}" value="${i}" ${X.ans[X.cur]===i?'checked':''}><span class="l">${LET[i]}</span><span>${md(c)}</span></label>`).join('')}</fieldset>
   <div class="qnav"><button class="pri" id="bNext">${X.cur<N-1?'التالي':'إلى المراجعة'}</button><button id="bPrev" ${X.cur?'':'disabled'}>السابق</button><span class="sp"></span><button id="bFlag">${X.flag[X.cur]?'إلغاء التمييز':'تمييز للمراجعة'}</button></div>
  </section>${bio?`<div class="side">${nav}</div>`:wide?fxAside()+`<div class="side">${nav}</div>`:`<div class="side">${nav}${fxAside()}</div>`}</div>`;
  const v=$('view');
  v.querySelectorAll('input[name=c]').forEach(x=>x.onchange=()=>{X.ans[X.cur]=+x.value;saveX();v.querySelectorAll('.ch label').forEach((l,i)=>l.classList.toggle('on',i===+x.value));const g=v.querySelector(`[data-q="${X.cur}"]`);if(!X.flag[X.cur])g.className='a-c cur'});
  v.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{X.cur=+b.dataset.q;saveX();examView();scrollTo(0,0)});
  $('bPrev').onclick=()=>{X.cur--;saveX();examView();scrollTo(0,0)};
  $('bNext').onclick=()=>{X.cur<N-1?X.cur++:X.screen='review';saveX();examView();scrollTo(0,0)};
  $('bFlag').onclick=()=>{X.flag[X.cur]?delete X.flag[X.cur]:X.flag[X.cur]=1;saveX();examView()};
  bindFontBtns();
  $('bRev').onclick=()=>{X.screen='review';saveX();examView();scrollTo(0,0)};
  $('bEnd').onclick=confirmEnd;$('bPad').onclick=()=>padModal();
  bindZoom()}
function reviewView(t){const N=t.questions.length,all=[...Array(N).keys()];
  const cnt={all:N,a:all.filter(i=>X.ans[i]!=null).length,u:all.filter(i=>X.ans[i]==null).length,f:all.filter(i=>X.flag[i]).length};
  const ids=all.filter(i=>X.filter==='all'||(X.filter==='a'&&X.ans[i]!=null)||(X.filter==='u'&&X.ans[i]==null)||(X.filter==='f'&&X.flag[i]));
  $('view').innerHTML=`<section class="band"><div class="wrap" style="max-width:900px">
   <div class="row" style="justify-content:space-between"><h2>شاشة المراجعة</h2><span class="clock" id="pT" style="background:var(--navy);color:#fff;display:flex"><small>الوقت المتبقي</small><b id="pTime">${fmt(left())}</b></span></div>
   <p class="small">اضغط على أي سؤال للانتقال إليه. بعد إنهاء الاختبار لا يمكن تعديل الإجابات.</p>
   <div class="tabs">${[['all','الكل'],['a','تمت الإجابة'],['u','لم تتم الإجابة'],['f','المميزة']].map(([k,l])=>`<button data-f="${k}" class="${X.filter===k?'on':''}">${l} (${ar(cnt[k])})</button>`).join('')}</div>
   <div class="scroll"><table class="rv"><tr><th>السؤال</th><th>المجال</th><th>الحالة</th></tr>${ids.map(i=>`<tr class="go" data-i="${i}" tabindex="0"><td>${'السؤال '+ar(i+1)}</td><td>${esc(t.questions[X.qOrder?X.qOrder[i]:i].type)}</td><td><span class="st ${X.ans[i]!=null?'a':'u'}">${X.ans[i]!=null?'تمت الإجابة':'لم تتم الإجابة'}</span> ${X.flag[i]?'<span class="st f">مميز</span>':''}</td></tr>`).join('')||'<tr><td colspan="3">لا توجد أسئلة في هذا التصنيف.</td></tr>'}</table></div>
   <div class="row" style="margin-top:18px"><button id="bBack">العودة إلى الأسئلة</button><span style="flex:1"></span><button class="r pri" id="bEnd" style="background:#c0392b;border-color:#c0392b">إنهاء الاختبار</button></div>
  </div></section>`;
  document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{X.filter=b.dataset.f;saveX();examView()});
  document.querySelectorAll('tr.go').forEach(r=>{const g=()=>{X.cur=+r.dataset.i;X.screen='exam';saveX();examView();scrollTo(0,0)};r.onclick=g;r.onkeydown=e=>e.key==='Enter'&&g()});
  $('bBack').onclick=()=>{X.screen='exam';saveX();examView();scrollTo(0,0)};$('bEnd').onclick=confirmEnd}
function confirmEnd(){const t=curT(),u=t.questions.length-Object.keys(X.ans).length;
  modal(`<h3>إنهاء الاختبار؟</h3><p>${u?`لديك ${ar(u)} ${u>10?'سؤالاً':'أسئلة'} بلا إجابة. `:''}بعد الإنهاء لن تتمكن من تعديل إجاباتك.</p>`,[['رجوع'],['إنهاء الاختبار','pri',()=>finish(false)]])}
async function gradeOnServer(t,ans,sec,timeout){
  return api('gradeTest',{tid:t.id,answers:t.questions.map((_,i)=>ans[i]??null),
    meta:t.questions.map(q=>({skill:q.skill||q.type||'',type:q.type||''})),
    student:{name:DB.student.name,phone:normPhone(DB.student.phone)||DB.student.phone,cls:DB.student.cls},
    track:TRK[trOf(t)].name,test:t.title,minutes:Math.round(sec/60),timeout:!!timeout,
    device:navigator.userAgent.slice(0,120)});
}
async function finish(timeout){clearInterval(tick);examGuard(false);const t=curT();if(!t){X=null;saveX();return go('home')}
  const sec=Math.round(Math.min(t.minutes*60,t.minutes*60-left())),ansDisp=Object.assign({},X.ans),bankMeta=X.bank||null;
  if(bankMeta){X=null;saveX();$('view').innerHTML='<p class="loading">جارٍ تصحيح اختبارك في الخادم...</p>';
    const answersOriginal=bankMeta.qids.map((_,i)=>ansDisp[i]==null?null:bankMeta.optMap[i][ansDisp[i]]);
    let g=null;try{g=await gradeBank(bankMeta,answersOriginal,sec,timeout)}catch(e){}
    if(g&&g.ok){DB.attempts.push(bankAttempt(g,bankMeta,bankMeta.qs,ansDisp,bankMeta.optMap,sec));saveDB();lastResult=DB.attempts.length-1;getGrowth(true);
      if(timeout)modal('<h3>انتهى الوقت</h3><p>انتهى وقت الاختبار وصُحّحت إجاباتك في الخادم.</p>',[['عرض النتيجة','pri']]);
      return go('result')}
    const pend=load('alawal-pending-grade',[]);
    pend.push({bank:true,examId:bankMeta.examId,attemptId:bankMeta.attemptId,qids:bankMeta.qids,answersOriginal,qs:bankMeta.qs,sec,timeout:!!timeout,ts:Date.now(),title:bankMeta.title,subject:bankMeta.subject,optMap:bankMeta.optMap,ans:ansDisp,minutes:bankMeta.minutes,quant:!!bankMeta.quant,verbal:!!bankMeta.verbal,bio:!!bankMeta.bio,math:!!bankMeta.math,chem:!!bankMeta.chem,phys:!!bankMeta.phys,bankId:bankMeta.bankId||'',topic:bankMeta.topic||''});
    save('alawal-pending-grade',pend);
    modal('<h3>حُفظت إجاباتك</h3><p>تعذّر الاتصال بخادم التصحيح الآن، فحُفظت إجاباتك على جهازك وستُصحح تلقائياً عند عودة الإنترنت، وستظهر نتيجتك في سجلك.</p>',[['حسناً','pri']]);
    return go('home')}
  const ans={};Object.entries(ansDisp).forEach(([i,v])=>{const oi=X.qOrder?X.qOrder[+i]:+i;ans[oi]=X.optMap&&X.optMap[oi]?X.optMap[oi][v]:v});
  X=null;saveX();
  $('view').innerHTML='<p class="loading">جارٍ تصحيح اختبارك في الخادم...</p>';
  let g=null,gradeErr='';
  try{g=await gradeOnServer(t,ans,sec,timeout)}catch(e){gradeErr=e.message||''}
  if(g&&g.ok){
    const items=t.questions.map((q,i)=>({t:q.type,k:q.skill||q.type,c:(q.compare||q.cmp)?1:0,ok:g.okFlags[i]?1:0,a:ans[i]??null}));
    const at={tid:t.id,tr:trOf(t),title:t.title,ts:Date.now(),score:g.score,total:g.total,pct:g.pct,sec,items,review:g.review,mistakesAdded:g.mistakesAdded||0,pointsAwarded:g.pointsAwarded||0};getGrowth(true);
    DB.attempts.push(at);saveDB();lastResult=DB.attempts.length-1;
    if(timeout)modal('<h3>انتهى الوقت</h3><p>انتهى وقت الاختبار وصُحّحت إجاباتك في الخادم.</p>',[['عرض النتيجة','pri']]);
    return go('result');
  }
  // لا اتصال: تُحفظ الإجابات دون درجة وتُصحح عند عودة الإنترنت
  const pend=load('alawal-pending-grade',[]);
  pend.push({tid:t.id,ans,sec,timeout:!!timeout,ts:Date.now()});save('alawal-pending-grade',pend);
  const sessionErr=/سجّل دخول|انتهت جلسة|انتهت الجلسة/.test(gradeErr);
  modal('<h3>حُفظت إجاباتك</h3><p>'+(sessionErr?'انتهت جلسة حسابك قبل وصول التصحيح، فحُفظت إجاباتك على جهازك. سجّل الدخول من جديد وستُصحح تلقائياً وتظهر نتيجتك في سجلك.':'تعذّر الاتصال بخادم التصحيح الآن، فحُفظت إجاباتك على جهازك وستُصحح تلقائياً عند عودة الإنترنت، وستظهر نتيجتك في سجلك.')+'</p>',sessionErr?[['تسجيل الدخول','pri',()=>go('login')],['حسناً']]:[['حسناً','pri']]);
  go(sessionErr?'login':'home');
}
async function retryPendingGrades(){
  const pend=load('alawal-pending-grade',[]);if(!pend.length||!studentOK())return;
  const rest=[];
  for(const p of pend){
    if(p.bank){try{const g=await gradeBank(p,p.answersOriginal,p.sec,p.timeout);
        if(g&&g.ok){DB.attempts.push(bankAttempt(g,p,p.qs,p.ans||{},p.optMap,p.sec,p.ts));saveDB();continue}}catch(e){}
      rest.push(p);continue}
    const t=TESTS.find(x=>x.id===p.tid);if(!t)continue;
    try{await loadTest(t);const g=await gradeOnServer(t,p.ans,p.sec,p.timeout);
      if(g&&g.ok){const items=t.questions.map((q,i)=>({t:q.type,k:q.skill||q.type,c:(q.compare||q.cmp)?1:0,ok:g.okFlags[i]?1:0,a:p.ans[i]??null}));
        DB.attempts.push({tid:t.id,tr:trOf(t),title:t.title,ts:p.ts,score:g.score,total:g.total,pct:g.pct,sec:p.sec,items,review:g.review,mistakesAdded:g.mistakesAdded||0,pointsAwarded:g.pointsAwarded||0});saveDB();continue}
    }catch(e){}
    rest.push(p);
  }
  save('alawal-pending-grade',rest.length?rest:null);
  if(rest.length<pend.length&&/^(home|record)$/.test(location.hash.slice(1)))route();
}
addEventListener('online',retryPendingGrades);

/* ================= النتيجة ================= */
function resultView(){const idx=lastResult??DB.attempts.length-1,a=DB.attempts[idx];if(!a)return go('home');
  const t=a.bank?null:TESTS.find(x=>x.id===a.tid),ti=t?TESTS.indexOf(t):-1,nx=ti>=0?nextInTrack(ti):-1,bio=byUnit(atTr(a)),uw=unitW(atTr(a));
  const qs=a.qs||(t&&t.questions)||[];
  if(t&&!t.questions&&!a.qs){$('view').innerHTML='<p class="loading">جارٍ تحميل مراجعة الإجابات...</p>';loadTest(t).then(()=>resultView()).catch(()=>{});return}
  const grp=key=>{const m={};a.items.forEach(it=>{const k=key(it);if(!k)return;(m[k]??=[0,0]);m[k][1]++;if(it.ok)m[k][0]++});return Object.entries(m)};
  const types=grp(it=>it.t).concat(grp(it=>it.c?'أسئلة المقارنة':null)),skills=grp(it=>it.k).map(([k,[c,n]])=>({k,c,n,p:Math.round(c/n*100)})).filter(s=>s.p<100).sort((x,y)=>x.p-y.p);
  const msg=a.pct>=90?'أداء ممتاز':a.pct>=75?'أداء جيد جداً':a.pct>=60?'أداء جيد، وتستطيع أفضل':'تحتاج إلى مزيد من التدريب';
  $('view').innerHTML=`<section class="band alt"><div class="wrap" style="max-width:1000px">
  <div class="card"><div class="score"><div class="ring" style="background:conic-gradient(${barColor(a.pct)} ${a.pct}%,var(--pane) 0)"><span>${ar(a.pct)}٪</span></div>
   <div style="flex:1;min-width:220px"><p class="small" style="margin:0">${esc(t?fullName(t):(TRK[atTr(a)]?TRK[atTr(a)].short+' · ':'')+a.title)}${DB.student.name?' · '+esc(DB.student.name):''}</p><h2 style="font-size:clamp(28px,4vw,40px)">${msg}</h2>
   <p>${`أجبت إجابة صحيحة عن ${ar(a.score)} من ${ar(a.total)} سؤالاً، في ${fmt(a.sec)} دقيقة.`}</p>
   <div class="row"><a class="btn wa" href="${waLink(atTr(a))}" target="_blank" rel="noopener">إرسال التقرير للمدرب واتساب</a>${normPhone(DB.student.parentPhone)?`<a class="btn wa" href="${parentWaLink()}" target="_blank" rel="noopener">إرسال الملخص لولي الأمر</a>`:''}${normPhone(DB.student.phone)?`<a class="btn wa" href="${studentWaLink()}" target="_blank" rel="noopener">إرسال الملخص لجوالك</a>`:''}<a class="btn" href="#record">سجلي وتحليلي</a><a class="btn gold" href="#plan">خطتي القادمة</a>${ti>=0?`<button id="rAgain">إعادة الاختبار</button>`:''}${nx>=0?`<button class="pri" id="rNext">${testName(nx)}</button>`:''}</div><p class="sendnote">يمكنك إرسال نتيجتك إلى مدرب ${TRK[atTr(a)].subj}${CFG[AUTH[atTr(a)]]?` (${CFG[AUTH[atTr(a)]]})`:''} ليراجعها معك. اضغط «إرسال التقرير عبر واتساب»، فيُفتح واتساب برسالة جاهزة إلى مدرب المادة، ثم اضغط إرسال.</p></div></div>
   ${(a.mistakesAdded||a.pointsAwarded)?`<div class="growthresult">
     ${a.mistakesAdded?`<span>📓 في <b>دفتر أخطائك</b> الآن ${ar(a.mistakesAdded)} ${a.mistakesAdded===1?'سؤال':'أسئلة'} من هذا الاختبار، وترجع لك بكرة للمراجعة. <a href="#mistakes">صنّف سبب كل خطأ</a></span>`:''}
     ${a.pointsAwarded?`<span>🏆 +<b>${ar(a.pointsAwarded)}</b> نقطة في <a href="#challenge">تحدي الأسبوع</a></span>`:''}
   </div>`:''}
   <div class="split" style="margin-top:22px"><div><h3>${uw?'النتيجة حسب الوحدة':'النتيجة حسب المجال'}</h3><div class="bars">${types.map(([k,[c,n]])=>bar(k,c,n)).join('')}</div></div>
   <div><h3>${uw?'وحدات تحتاج مراجعة في هذا الاختبار':'مهارات تحتاج مراجعة في هذا الاختبار'}</h3>${skills.length?`<div class="weak">${skills.slice(0,5).map(s=>`<div class="w ${s.p>=50?'m':''}"><b>${esc(s.k)}</b>أجبت صحيحاً عن ${ar(s.c)} من ${ar(s.n)}<div class="tip">${md(tipOf(s.k))}</div>${atTr(a)==='qudrat'&&qTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#qtrain-${qTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:atTr(a)==='qverbal'&&vTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#vtrain-${vTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:atTr(a)==='tahsili'&&bTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#btrain-${bTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:atTr(a)==='tmath'&&mTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#mtrain-${mTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:atTr(a)==='tchem'&&cTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#ctrain-${cTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:atTr(a)==='tphys'&&pTopicByName(s.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#ptrain-${pTopicByName(s.k).code}">تدرّب على ${esc(s.k)}</a></p>`:''}</div>`).join('')}</div>`:'<p>أجبت عن جميع الأسئلة إجابة صحيحة.</p>'}</div></div>
  </div>
  <h2 style="margin-top:28px">مراجعة الإجابات</h2>
  ${a.review?`<div class="tabs"><button class="on" data-rf="all">الكل</button><button data-rf="no">الخاطئة وغير المجاب عنها</button></div>
  <div id="ansList">${qs.map((q,i)=>{const it=a.items[i]||{},cs=choicesOf(q),u=it.a,rv=a.review[i]||{};return `<div class="ans ${it.ok?'ok':'no'}" data-ok="${it.ok?1:0}"><p><b>${'السؤال '+ar(i+1)}</b> <span class="small">· ${esc(q.type)} · ${esc(q.skill||'')}</span></p>${qText(q)}
   <p>إجابتك: ${u==null?'<span class="st u">لم تُجب</span>':`<span class="st ${it.ok?'a':'u' }">${LET[u]}) ${md(cs[u])}</span>`} · الإجابة الصحيحة: ${rv.answer==null?'—':`<b>${LET[rv.answer]}) ${md(cs[rv.answer])}</b>`}</p><p class="small">${bio?'':'الحل: '}${md(rv.explain||'')}</p></div>`}).join('')}</div>`
  :(a.bank||a.reviewLocked?'<div class="card"><p>مراجعة الإجابات معطّلة من المدرب في هذا الاختبار، فتظهر درجتك فقط. تواصل مع مدرب المادة إن أردت مناقشة إجاباتك.</p></div>'
  :'<div class="card"><p>مراجعة إجابات هذه المحاولة القديمة غير محفوظة على الجهاز. أعد الاختبار لتظهر المراجعة كاملة بعد التصحيح.</p></div>')}
  </div></section>`;
  $('rAgain')&&($('rAgain').onclick=()=>startTest(ti));$('rNext')&&($('rNext').onclick=()=>startTest(nx));
  document.querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-rf]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#ansList .ans').forEach(e=>e.hidden=b.dataset.rf==='no'&&e.dataset.ok==='1')});
  bindZoom()}

/* ================= السجل ================= */
let recTr=null;
function record(){if(!recTr||!inMyTrack(recTr)){const l=[...DB.attempts].reverse().find(a=>inMyTrack(atTr(a)));recTr=l?atTr(l):mySubjects()[0]}const s=stats(recTr),st=DB.student,TL=inTrack(recTr),bio=unitW(recTr),U=bio?'الوحدة':'المهارة';
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>سجلي وتحليل أدائي</h2>${contactBox(recTr)}<p class="small">نتائجك مرتبطة بحسابك برقم جوالك، وتحليل المهارات هنا من محاولات هذا الجهاز. بيانات حسابك لا تُشارك مع جهات خارجية، ولا تظهر إلا للمشرف والمدربين.</p>
  <div class="card alt"><div class="form"><label>اسم الطالب<input id="sName" value="${esc(st.name)}" readonly></label><label>اسم المستخدم<input value="${esc(st.username||'')}" dir="ltr" readonly></label><label>رقم الجوال<input id="sPhone" type="tel" dir="ltr" value="${esc(st.phone||'')}" readonly></label><label>جوال ولي الأمر (واتساب)<span class="row" style="flex-wrap:nowrap;gap:6px"><input id="sParentPhone" type="tel" dir="ltr" value="${esc(st.parentPhone||'')}" placeholder="05xxxxxxxx"><button type="button" class="sm pri" id="parentSave">حفظ</button></span></label><label>الصف الدراسي<input id="sCls" value="${esc(st.cls)}" readonly></label><label>المدينة<input value="${esc(st.city||'')}" readonly></label><label>المسار الدراسي<input value="${esc(studyTrackLabel(myTrack()))}" readonly></label></div>
   <fieldset class="trackpick" style="margin-top:14px"><legend>مسارك الدراسي</legend>
    <p class="small" style="margin:0 0 8px">المنصة تعرض لك مواد مسارك بس. غيّره هنا لو احتجت، ونتائجك القديمة محفوظة زي ما هي.</p>
    ${trackCards('myTrack',myTrack())}
    <div class="row" style="margin-top:10px"><button type="button" class="pri" id="trackSave">حفظ المسار</button><span class="small" id="trackMsg"></span></div>
   </fieldset>
   ${normPhone(st.parentPhone)?'':'<p class="small err" style="margin:8px 0 0">أضف رقم جوال ولي الأمر حتى تصله تقارير متابعتك عبر واتساب.</p>'}
   <p class="small" style="margin:8px 0 0">لتعديل الاسم أو الجوال أو الصف أو المدينة تواصل مع مشرف المنصة. <a href="#spass">تغيير كلمة المرور</a></p>
   <div class="row" style="margin-top:12px"><a class="btn wa" id="sWa" href="${waLink(recTr)}" target="_blank" rel="noopener">إرسال التقرير عبر واتساب</a><button id="sCopy">نسخ التقرير</button><span class="small" id="sMsg"></span></div>
   <p class="small" style="margin:8px 0 0">يُفتح واتساب برسالة جاهزة فيها نتائجك في ${TRK[recTr].name} إلى مدرب المادة، وتضغط أنت زر الإرسال. لإرسال مادة أخرى اخترها من الأزرار بالأسفل.</p></div>
  <div style="margin-top:18px">${reminderBanner()}${planBox()}</div>
  <div class="tabs" style="margin-top:18px">${mySubjects().map(k=>`<button data-tr="${k}" class="${recTr===k?'on':''}">${TRK[k].name}</button>`).join('')}</div>
  ${!s?`<div class="card" style="margin-top:18px;text-align:center"><h3>لا توجد نتائج بعد في ${TRK[recTr].name}</h3><p>ابدأ أول اختبار، وسيظهر هنا تحليل أدائك ونقاط ضعفك.</p><a class="btn pri" href="#tests">اذهب إلى الاختبارات</a></div>`:`
  <div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.done)} / ${ar(TL.length)}</b><span>اختبارات مختلفة</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div></div>
  <div class="split"><div class="card"><h3>تطور النتائج</h3><div class="prog">${s.at.slice(-12).map(a=>`<div title="${esc(a.title)}"><b>${ar(a.pct)}٪</b><i style="height:${Math.max(4,a.pct)}%;background:${barColor(a.pct)}"></i><span>${ar(TL.findIndex(([t])=>t.id===a.tid)+1)}</span></div>`).join('')}</div><p class="small">رقم الاختبار أسفل كل عمود، لآخر ${ar(Math.min(12,s.n))} محاولات.</p></div>
   <div class="card"><h3>${bio?'الأداء حسب الوحدة':'الأداء حسب المجال'}</h3><div class="bars">${s.types.concat(s.cmp).map(x=>bar(x.k,x.c,x.n)).join('')}</div></div></div>
  <div class="split" style="margin-top:20px"><div class="card"><h3>نقاط الضعف: ${bio?'وحدات':'مهارات'} تحتاج إلى دعم</h3>${s.weak.length||s.mid.length?`<div class="weak">${s.weak.map(x=>`<div class="w"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ (${ar(x.c)} من ${ar(x.n)})<div class="tip">${md(tipOf(x.k))}</div>${recTr==='qudrat'&&qTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#qtrain-${qTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:recTr==='qverbal'&&vTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#vtrain-${vTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:recTr==='tahsili'&&bTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#btrain-${bTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:recTr==='tmath'&&mTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#mtrain-${mTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:recTr==='tchem'&&cTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#ctrain-${cTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:recTr==='tphys'&&pTopicByName(x.k)?`<p style="margin:8px 0 0"><a class="btn pri" href="#ptrain-${pTopicByName(x.k).code}">تدرّب على الموضوع</a></p>`:''}</div>`).join('')}${s.mid.map(x=>`<div class="w m"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ تحتاج تثبيتاً<div class="tip">${md(tipOf(x.k))}</div></div>`).join('')}</div>`:'<p>لا توجد نقاط ضعف واضحة حتى الآن.</p>'}</div>
   <div class="card"><h3>نقاط القوة</h3>${s.strong.length?`<div class="row">${s.strong.map(x=>`<span class="st a">${esc(x.k)} ${ar(x.p)}٪</span>`).join('')}</div>`:'<p class="small">تظهر هنا المهارات التي تتقنها (٨٠٪ فأكثر في سؤالين على الأقل).</p>'}</div></div>
  <div class="card" style="margin-top:20px"><h3>${bio?'جميع الوحدات':'جميع المهارات'}</h3><div class="scroll"><table class="skills"><tr><th>${U}</th><th>الصحيح</th><th>النسبة</th><th>الحالة</th></tr>${s.skills.map(x=>`<tr><td>${esc(x.k)}</td><td>${ar(x.c)} من ${ar(x.n)}</td><td>${ar(x.p)}٪</td><td><span class="st ${x.n<2?'f':x.p>=80?'a':x.p>=60?'f':'u'}">${x.n<2?'بيانات قليلة':x.p>=80?'متقنة':x.p>=60?'تحتاج تثبيتاً':'تحتاج دعماً'}</span></td></tr>`).join('')}</table></div></div>
  <div class="card" style="margin-top:20px"><h3>سجل المحاولات</h3><div class="scroll"><table class="rv"><tr><th>الاختبار</th><th>التاريخ</th><th>النتيجة</th><th>الوقت</th><th></th></tr>${DB.attempts.map((a,i)=>atTr(a)!==recTr?'':`<tr><td>${esc(a.title)}</td><td>${dstr(a.ts)}</td><td><span class="st ${a.pct>=80?'a':a.pct>=60?'f':'u'}">${ar(a.pct)}٪</span> <span class="small">(${ar(a.score)}/${ar(a.total)})</span></td><td>${fmt(a.sec)}</td><td><button data-v="${i}" style="min-height:38px;padding:4px 12px">التفاصيل</button></td></tr>`).reverse().join('')}</table></div>
   <div class="row" style="margin-top:14px"><button id="sClear" style="color:var(--bad)">مسح السجل</button></div></div>`}
  </div></section>`;
  $('sWa').href=waLink(recTr);
  $('parentSave').onclick=async()=>{const v=normPhone($('sParentPhone').value),m=$('sMsg');
    if(!v){m.textContent='اكتب جوال ولي الأمر السعودي صحيحاً يبدأ بـ 05.';$('sParentPhone').focus();return}
    $('parentSave').disabled=true;
    try{const j=await api('studentParentPhone',{parentPhone:v});DB.student.parentPhone=(j.student&&j.student.parentPhone)||v;saveDB();record();
      const mm=$('sMsg');if(mm)mm.textContent='تم حفظ جوال ولي الأمر.'}
    catch(x){$('parentSave').disabled=false;m.textContent=x.message}};
  $('trackSave').onclick=()=>{const sel=(document.querySelector('input[name=myTrack]:checked')||{}).value||'';
    if(!sel||sel===myTrack()){$('trackMsg').textContent=sel?'ده مسارك الحالي أصلاً.':'اختر مساراً أولاً.';return}
    modal('<h3>تغيير المسار</h3><p>مسارك الحالي «'+studyTrackLabel(myTrack())+'»، وهتغيّره إلى «'+studyTrackLabel(sel)+'». بعد الحفظ هتظهر لك مواد المسار الجديد بس، ونتائجك السابقة محفوظة.</p>',
     [['رجوع'],['حفظ المسار الجديد','pri',async()=>{
       const b=$('trackSave');b.disabled=true;b.textContent='جارٍ الحفظ...';
       try{const j=await api('studentTrack',{track:sel});
         DB.student.track=(j.student&&j.student.track)||studyTrackLabel(sel);saveDB();
         recTr=null;paintHeader();record();
         const m=$('trackMsg');if(m)m.textContent='تم حفظ مسارك الجديد: '+studyTrackLabel(sel)+'.';
       }catch(x){b.disabled=false;b.textContent='حفظ المسار';$('trackMsg').textContent=x.message}}]])};
  $('sCopy').onclick=async()=>{try{await navigator.clipboard.writeText(reportText(recTr));$('sMsg').textContent='نُسخ التقرير.'}catch(e){modal(`<h3>نص التقرير</h3><textarea style="width:100%;height:280px;font:inherit" readonly>${esc(reportText())}</textarea>`,[['إغلاق']])}};
  if(DB.history&&DB.history.some(h=>mySubjects().some(k=>TRK[k].name===h.track))){const wrapEl=document.querySelector('#view .wrap');
    if(wrapEl)wrapEl.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:20px"><h3>نتائجي المحفوظة في المنصة</h3><p class="small">كل نتائجك المرسلة بحسابك، حتى من أجهزة أخرى أو قبل إنشاء الحساب برقم الجوال نفسه.</p><div class="scroll"><table class="rv"><tr><th>التاريخ</th><th>المادة</th><th>الاختبار</th><th>الدرجة</th><th>النسبة</th></tr>${DB.history.filter(h=>mySubjects().some(k=>TRK[k].name===h.track)).map(h=>`<tr><td dir="ltr">${esc(h.time)}</td><td>${esc(h.track)}</td><td>${esc(h.test)}</td><td dir="ltr">${esc(h.score)}</td><td>${h.pct==null?'—':ar(h.pct)+'٪'}</td></tr>`).join('')}</table></div></div>`)}
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{lastResult=+b.dataset.v;go('result')});
  document.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{recTr=b.dataset.tr;record()});
  bindPlan(record);
  $('sClear')&&($('sClear').onclick=()=>modal('<h3>مسح السجل؟</h3><p>ستُحذف جميع نتائجك المحفوظة على هذا الجهاز نهائياً.</p>',[['رجوع'],['مسح السجل','pri',()=>{DB.attempts=[];saveDB();lastResult=null;record()}]]))}

/* ================= الأدوات ================= */
function tools(){if(!window.BIO_REVIEW){$('view').innerHTML='<p class="loading">جارٍ تحميل الأدوات...</p>';loadScript('data/bio-review.js').then(()=>tools()).catch(()=>{window.BIO_REVIEW=[];tools()});return}const sq=[...Array(20)].map((_,i)=>i+1),cu=[...Array(10)].map((_,i)=>i+1);
  const conv=[['1/2','0.5','50'],['1/3','0.333...','33.3'],['2/3','0.666...','66.7'],['1/4','0.25','25'],['3/4','0.75','75'],['1/5','0.2','20'],['2/5','0.4','40'],['1/6','0.1666...','16.7'],['1/8','0.125','12.5'],['3/8','0.375','37.5'],['5/8','0.625','62.5'],['1/9','0.111...','11.1'],['1/10','0.1','10'],['1/20','0.05','5'],['1/25','0.04','4'],['1/50','0.02','2']];
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>أدوات الطالب</h2>
  <div class="row" style="margin-bottom:18px">${[['bio-review','مراجعة الأحياء'],['formulas','القوانين الهندسية'],['algebra','الجبر والإحصاء'],['squares','المربعات والمكعبات'],['convert','تحويل الكسور'],['compare-tips','استراتيجية المقارنة'],['scratch','المسودة']].filter(([h])=>toolAllowed(h)).map(([h,t])=>`<a class="btn" href="#${h}">${t}</a>`).join('')}</div>
  ${myGroups().includes('tahsili')?`<div class="card" id="bio-review-s"><h3>مراجعة ليلة الاختبار، الأحياء (التحصيلي)</h3><p class="small">من كتاب «الأول في التحصيلي، الأحياء»، إعداد ${CFG.bioAuthor}.</p><div class="bio-rv">${(window.BIO_REVIEW||[]).map(([n,t,blocks])=>`<details><summary><i>${ar(n)}</i>${t}</summary>${blocks.map(b=>b[0]==='facts'?`<ul>${b[1].map(x=>`<li>${x}</li>`).join('')}</ul>`:b[0]==='table'?`<div class="scroll"><table class="ftab"><tr>${b[1].map(h=>`<th>${h}</th>`).join('')}</tr>${b[2].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`:`<p class="tipb">${b[1]}</p>`).join('')}</details>`).join('')}</div></div>`:''}
  ${myGroups().includes('qudrat')?`<div class="card" id="formulas-s" style="margin-top:18px"><h3>القوانين الهندسية</h3><div class="split">${FORMULAS.map(([h,l])=>`<div><h3 style="font-size:17px;color:var(--acc)">${h}</h3><table class="ftab">${l.map(([a,b])=>`<tr><td>${md(a)}</td><td>${md(b)}</td></tr>`).join('')}</table></div>`).join('')}</div></div>`:''}
  ${myGroups().includes('qudrat')?`<div class="card" id="algebra-s" style="margin-top:18px"><h3>قوانين جبرية وحسابية وإحصائية</h3><table class="ftab">${ALG.map(([a,b])=>`<tr><td>${a}</td><td>${md(b)}</td></tr>`).join('')}</table></div>`:''}
  ${myGroups().includes('qudrat')?`<div class="card" id="squares-s" style="margin-top:18px"><h3>مربعات الأعداد من ١ إلى ٢٠</h3><div class="sq">${sq.map(n=>`<div>${ar(n)}²<b>${ar(n*n)}</b></div>`).join('')}</div>
   <h3 style="margin-top:16px">مكعبات الأعداد من ١ إلى ١٠</h3><div class="sq">${cu.map(n=>`<div>${ar(n)}³<b>${ar(n**3)}</b></div>`).join('')}</div>
   <h3 style="margin-top:16px">جذور شائعة</h3><div class="sq">${[['√2','1.414'],['√3','1.732'],['√5','2.236'],['√6','2.449'],['√7','2.646'],['√10','3.162']].map(([a,b])=>`<div>${ar(a)}<b>${ar(b)}</b></div>`).join('')}</div></div>`:''}
  ${myGroups().includes('qudrat')?`<div class="card" id="convert-s" style="margin-top:18px"><h3>تحويل الكسور</h3><div class="scroll"><table class="ftab"><tr><th>كسر عادي</th><th>كسر عشري</th><th>نسبة مئوية</th></tr>${conv.map(([a,b,c])=>`<tr><td>${md('['+a+']')}</td><td>${ar(b)}</td><td>${ar(c)}٪</td></tr>`).join('')}</table></div></div>`:''}
  ${myGroups().includes('qudrat')?`<div class="card" id="compare-tips-s" style="margin-top:18px"><h3>استراتيجية أسئلة المقارنة</h3><ol>
   <li>الخيارات ثابتة دائماً: (أ) الأولى أكبر، (ب) الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</li>
   <li>إذا كانت القيمتان أعداداً معلومة فقط، فالإجابة لا يمكن أن تكون (د).</li>
   <li>مع المتغيرات جرّب: عدداً موجباً، وسالباً، والصفر، والواحد، وكسراً بين الصفر والواحد.</li>
   <li>إذا تغيّر اتجاه المقارنة مع تغيّر العدد، فالإجابة (د).</li>
   <li>يمكنك إضافة العدد نفسه للقيمتين أو طرحه منهما، أو الضرب في عدد موجب، دون أن تتغير المقارنة.</li></ol></div>`:''}
  <div class="card" id="scratch-s" style="margin-top:18px"><div class="row" style="justify-content:space-between"><h3>المسودة</h3><div class="row"><button id="pPen" class="pri">قلم</button><button id="pEr">ممحاة</button><button id="pClr">مسح الكل</button></div></div><canvas class="pad" id="pad"></canvas></div>
  </div></section>`;
  pad($('pad'),$('pPen'),$('pEr'),$('pClr'))}
function pad(cv,pen,er,clr){const ctx=cv.getContext('2d');let mode='pen',drawing=false;
  const fit=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1,img=cv.width?ctx.getImageData(0,0,cv.width,cv.height):null;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);if(img)ctx.putImageData(img,0,0)};fit();
  const ro=new ResizeObserver(()=>fit());ro.observe(cv);
  const p=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.onpointerdown=e=>{drawing=true;cv.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...p(e))};
  cv.onpointermove=e=>{if(!drawing)return;ctx.lineCap='round';ctx.lineJoin='round';ctx.globalCompositeOperation=mode==='pen'?'source-over':'destination-out';ctx.lineWidth=mode==='pen'?2.5:22;ctx.strokeStyle='#16285f';ctx.lineTo(...p(e));ctx.stroke()};
  cv.onpointerup=cv.onpointercancel=()=>drawing=false;
  pen.onclick=()=>{mode='pen';pen.classList.add('pri');er.classList.remove('pri')};er.onclick=()=>{mode='er';er.classList.add('pri');pen.classList.remove('pri')};
  clr.onclick=()=>ctx.clearRect(0,0,cv.width,cv.height)}
function padModal(){modal(`<div class="row" style="justify-content:space-between"><h3>المسودة</h3><div class="row"><button id="mPen" class="pri">قلم</button><button id="mEr">ممحاة</button><button id="mClr">مسح</button></div></div><canvas class="pad" id="mPad" style="height:min(420px,60vh)"></canvas>`,[['إغلاق','pri']],true);pad($('mPad'),$('mPen'),$('mEr'),$('mClr'))}

/* ================= نافذة منبثقة ================= */
function modal(html,btns,wide){const m=$('modal');m.innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="card ${wide?'wide':''}">${html}<div class="row">${btns.map((b,i)=>`<button class="${b[1]||''}" data-m="${i}">${b[0]}</button>`).join('')}</div></div></div>`;
  m.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const f=btns[+b.dataset.m][2];m.innerHTML='';f&&f()});
  const last=m.querySelector('[data-m]:last-child');last&&last.focus()}
function bindZoom(){document.querySelectorAll('img[data-zoom]').forEach(im=>im.onclick=()=>modal(`<img src="${im.src}" alt="" style="width:100%;background:#fff;border-radius:8px">`,[['إغلاق','pri']],true))}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('modal').innerHTML){$('modal').innerHTML='';return}
  if(location.hash!=='#exam'||!X||X.screen!=='exam'||$('modal').innerHTML||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&document.activeElement.type!=='radio')return;
  const N=curT().questions.length;if(e.key==='ArrowLeft'&&X.cur<N-1){X.cur++;saveX();examView()}else if(e.key==='ArrowRight'&&X.cur>0){X.cur--;saveX();examView()}});
let lastWide=innerWidth>=1200;addEventListener('resize',()=>{const w=innerWidth>=1200;if(w!==lastWide&&location.hash==='#exam'&&X&&X.screen==='exam')examView();lastWide=w});

TEAM=load('alawal-team',null);
restoreBankX();applyQFont();
flushSheet();retryPendingGrades();refreshStudentSession();
paintNewsTicker(null);route();paintTeam();refreshTeam();getNews();getGrowth();
}
