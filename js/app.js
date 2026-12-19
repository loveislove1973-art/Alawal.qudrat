/* منصة سلسلة الأول: القدرات والتحصيلي، منطق التطبيق */
{
/* ================= إعدادات ================= */
const CFG={sheetUrl:'https://script.google.com/macros/s/AKfycbwgIGdOcNeD1RtTaAiK6UKmN9WLf9vuu7BNCGcwOAoNDebQxm3LIPsHbkgoorZms-_B/exec',whatsapp:'966566379404',author:'أ. السعيد محمد عبدالعزيز البيلي',authorRole:'مشرف القدرات والتحصيل الدراسي بمدارس أجيال الحديثة، المدينة المنورة',authorTitle:'مؤسس المنصة ومشرفها العام',bioAuthor:'أ. ياسر شحاتة',chemAuthor:'أ. أحمد الدكروري',verbalAuthor:'د. عصام قرني',physAuthor:'أ. أحمد الدكروري',mathDir:'rtl',dev:'م. فاتن السعيد البيلي',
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
const byUnit=tr=>tr!=='qudrat';
/* اللفظي بلا لوحة قوانين مثل التحصيلي، لكن تحليله بالمهارة لا بالوحدة */
const unitW=tr=>byUnit(tr)&&tr!=='qverbal';
const nTests=n=>ar(n)+(n>=3&&n<=10?' اختبارات':' اختباراً');
const trOf=t=>(t&&t.track)||'qudrat';
const atTr=a=>a.tr||trOf(TESTS.find(t=>t.id===a.tid));
const waContact=tr=>`https://wa.me/${ph(tr)}?text=${encodeURIComponent((tr?'السلام عليكم، أنا ':'السلام عليكم أستاذ السعيد، أنا ')+(DB.student.name||'طالب')+' من منصة الأول، وعندي استفسار'+(tr?' في '+TRK[tr].name:'')+': ')}`;
const phTxt=tr=>'0'+ph(tr).slice(3);
const phoneTxt='0'+CFG.whatsapp.slice(3);
const contactBox=tr=>`<div class="contact"><b>${tr?'للتواصل في '+TRK[tr].name:'للتواصل مع مشرف المنصة'}</b><div class="row"><a class="btn wa" href="${waContact(tr)}" target="_blank" rel="noopener">مراسلة عبر واتساب</a><a class="btn" href="tel:+${ph(tr)}">اتصال</a></div><span class="small" dir="ltr">${ar(phTxt(tr))}</span></div>`;
/* فريق المدربين: يُقرأ من ورقة «المستخدمون» في جدول Google. الأسماء التالية تظهر فقط إذا تعذّر الوصول إلى الجدول */
const TEAM_STATIC=[{name:'أ. ياسر شحاتة',tracks:['التحصيلي، الأحياء']},{name:'د. عصام قرني',tracks:['القدرات، القسم اللفظي']},{name:'أ. أحمد الدكروري',tracks:['التحصيلي، الكيمياء','التحصيلي، الفيزياء']}];
const trLabel=tracks=>{const g={};tracks.forEach(t=>{const [a,b]=t.split('، ');(g[a]??=[]).push(b||'')});return Object.entries(g).map(([a,b])=>b.filter(Boolean).length?a+'، '+b.filter(Boolean).join(' و'):a).join('؛ ')};
const titled=n=>String(n||'').replace(/^أ\.\s*/,'الأستاذ ').replace(/^د\.\s*/,'الدكتور ').replace(/^م\.\s*/,'المهندس ');
const teamList=()=>{const L=TEAM&&Array.isArray(TEAM.list)?TEAM.list:TEAM_STATIC,ix=t=>Math.min(...t.tracks.map(x=>{const i=TRL.findIndex(k=>TRK[k].name===x);return i<0?99:i}),99);return L.slice().sort((a,b)=>ix(a)-ix(b))};
const teamBox=dark=>`<div class="team ${dark?'dk':''}" data-team="${dark?1:0}"><div><span>${CFG.authorTitle}</span><b>${CFG.author}</b><small>${CFG.authorRole}</small><em>إعداد المادة العلمية والاختبارات: القدرات (الكمي) والتحصيلي (الرياضيات)</em></div>${teamList().map(c=>`<div><span>${esc(trLabel(c.tracks))}</span><b>${esc(titled(c.name))}</b><small>${c.tracks.length>1?'مدرب المواد':'مدرب المادة'}</small></div>`).join('')}<div class="dev"><span>برمجة المنصة</span><b>${CFG.dev.replace('م. ','المهندسة ')}</b></div></div>`;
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
const inTrack=tr=>TESTS.map((t,i)=>[t,i]).filter(([t])=>trOf(t)===tr);
const nextInTrack=i=>{const tr=trOf(TESTS[i]);for(let j=i+1;j<TESTS.length;j++)if(trOf(TESTS[j])===tr)return j;return -1};

/* ================= التخزين على جهاز الطالب ================= */
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const save=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let DB=Object.assign({student:{name:'',cls:'',phone:''},attempts:[]},load(LS,{}));
/* بيانات الطالب إلزامية قبل أي اختبار: الاسم (اسمان على الأقل) ورقم الجوال */
const toEn=v=>String(v||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const normPhone=v=>{let d=toEn(v).replace(/\D/g,'');if(d.startsWith('00966'))d=d.slice(5);else if(d.startsWith('966'))d=d.slice(3);if(/^5\d{8}$/.test(d))d='0'+d;return /^05\d{8}$/.test(d)?d:''};
const nameOK=n=>String(n||'').trim().split(/\s+/).filter(Boolean).length>=2;
const studentOK=()=>nameOK(DB.student.name)&&!!normPhone(DB.student.phone);
const stuFields=(pre,st)=>`<div class="form"><label>اسم الطالب (إلزامي)<input id="${pre}Name" autocomplete="name" required value="${esc(st.name||'')}" placeholder="الاسم الأول واسم الأب أو العائلة"></label><label>رقم جوال الطالب (إلزامي)<input id="${pre}Phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required value="${esc(st.phone||'')}" placeholder="05xxxxxxxx"></label><label>الصف أو المدرسة (اختياري)<input id="${pre}Cls" value="${esc(st.cls||'')}"></label></div><p class="small" style="margin:8px 0 0">تُحفظ بياناتك ونتائج اختباراتك لدى إدارة منصة الأول لمتابعة مستواك.</p><p class="small err" id="${pre}Err" role="alert"></p>`;
/* إرسال بيانات الطالب ونتائجه إلى جدول Google (رابط Apps Script في CFG.sheetUrl) */
function toSheet(ev,extra){if(!CFG.sheetUrl)return;const st=DB.student;
  const row=Object.assign({event:ev,time:new Date().toLocaleString('en-GB',{hour12:false}),name:st.name||'',phone:normPhone(st.phone)||st.phone||'',cls:st.cls||'',device:navigator.userAgent.slice(0,120)},extra||{});
  let q=load('alawal-outbox',[]);q.push(row);q=q.slice(-50);save('alawal-outbox',q);flushSheet()}
function flushSheet(){if(!CFG.sheetUrl)return;const q=load('alawal-outbox',[]);if(!q.length)return;
  fetch(CFG.sheetUrl,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({rows:q})}).then(()=>save('alawal-outbox',[])).catch(()=>{})}
function readStudent(pre){const n=$(pre+'Name').value.trim().replace(/\s+/g,' '),ph=normPhone($(pre+'Phone').value),c=$(pre+'Cls').value.trim(),e=$(pre+'Err');
  if(!nameOK(n)){e.textContent='اكتب اسم الطالب: الاسم الأول واسم الأب أو العائلة على الأقل.';$(pre+'Name').focus();return false}
  if(!ph){e.textContent='اكتب رقم جوال صحيحاً يبدأ بـ 05 ويتكون من 10 أرقام.';$(pre+'Phone').focus();return false}
  DB.student={name:n,cls:c,phone:ph};saveDB();toSheet('تسجيل الطالب');return true}
function askStudent(after){const m=$('modal');m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="qsT"><div class="card"><h3 id="qsT">بيانات الطالب</h3><p>اكتب اسمك ورقم جوالك قبل بدء الاختبار؛ يظهران في تقرير نتيجتك.</p>${stuFields('q',DB.student)}<div class="row"><button id="qsBack">رجوع</button><button class="pri" id="qsGo">حفظ ومتابعة</button></div></div></div>`;
  $('qsBack').onclick=()=>m.innerHTML='';$('qsGo').onclick=()=>{if(readStudent('q')){m.innerHTML='';after()}};
  m.querySelectorAll('input').forEach(x=>x.onkeydown=e=>{if(e.key==='Enter')$('qsGo').click()});$('qName').focus()}
let X=load(LX,null);   // اختبار جارٍ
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
const tipOf=k=>TIPS[k]||'راجع أمثلة هذه المهارة في الكتاب وحلّ عليها تدريبات إضافية.';

/* ================= عرض السؤال ================= */
function fig(f){if(!f)return'';
  if(f.table){const rows=f.table;return `<div class="fig"><div class="scroll"><table>${rows.map((r,i)=>'<tr>'+r.map(c=>(i||f.noHead)?`<td>${md(c)}</td>`:`<th>${md(c)}</th>`).join('')+'</tr>').join('')}</table></div></div>`}
  if(f.img)return `<div class="fig${f.q?' qimg':''}"><img src="${esc(f.img)}" alt="${esc(f.alt||'شكل السؤال')}" data-zoom="1"></div>`;
  const g=window.FIGS&&FIGS[f];return g?`<div class="fig">${g()}</div>`:''}
const choicesOf=q=>q.compare?COMPARE:q.choices;
const qText=q=>`${q.passage?`<div class="passage">${q.passage.title?`<b>${esc(q.passage.title)}</b>`:''}${md(q.passage.text)}</div>`:''}<p class="stem">${md(q.text)}</p>${q.compare?`<div class="cmp"><div><b>القيمة الأولى</b>${md(q.compare[0])}</div><div><b>القيمة الثانية</b>${md(q.compare[1])}</div></div>`:''}${fig(q.figure)}`;

/* ================= التحليل ================= */
function stats(tr){const at=tr?DB.attempts.filter(a=>atTr(a)===tr):DB.attempts;if(!at.length)return null;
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
  for(const tr of (only?[only]:TRL)){const s=stats(tr);if(!s)continue;any=true;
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

/* ================= المشرف والمدربون ================= */
/* دخول المشرف والمدربين. التحقق من كلمة المرور يتم في سكربت Google (google-sheet/Code.gs)، ولا تُحفظ كلمات المرور في ملفات المنصة. */
const STAFF_KEY='alawal-staff';
let SF={tab:'res',rows:null,users:null,edit:null,f:{track:'',test:'',q:''}};
const staffS=()=>{try{const v=JSON.parse(sessionStorage.getItem(STAFF_KEY)||'null');return v&&v.token&&v.user&&v.user.name!=null?v:null}catch(e){return null}};
const staffSave=s=>s?sessionStorage.setItem(STAFF_KEY,JSON.stringify(s)):sessionStorage.removeItem(STAFF_KEY);
const isAdmin=()=>staffS()?.user?.role==='مشرف';
const allTrackNames=()=>TRL.map(t=>TRK[t].name);

async function api(action,data){
  if(!CFG.sheetUrl)throw new Error('رابط جدول Google غير مضبوط في الإعدادات');
  let r;
  try{r=await fetch(CFG.sheetUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action,token:staffS()?.token},data||{}))})}
  catch(e){throw new Error('تعذّر الاتصال بالخادم. تأكد من الإنترنت ثم حاول مرة أخرى')}
  let j;try{j=await r.json()}catch(e){throw new Error('رد غير متوقع من الخادم. تأكد من نشر النسخة الجديدة من سكربت Google')}
  if(action!=='login'&&j.ok&&j.n!=null&&!j.token)throw new Error('الخادم ما زال يعمل بالنسخة القديمة من سكربت Google. انشر إصداراً جديداً من السكربت.');
  if(!j.ok){if(/انتهت الجلسة|موقوف/.test(j.error||'')&&action!=='login'){staffSave(null);SF.rows=SF.users=null}throw new Error(j.error||'حدث خطأ')}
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
  $('fcOut').onclick=e=>{e.preventDefault();api('logout').catch(()=>{});staffSave(null);tmpPass='';staffLogin()};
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
    try{const j=await api('login',{username:u,password:p});if(!j.token||!j.user)throw new Error('الخادم ما زال يعمل بالنسخة القديمة من سكربت Google. في Apps Script اختر: نشر ← إدارة عمليات النشر ← القلم ← إصدار جديد ← نشر، ثم حاول مرة أخرى.');tmpPass=j.user.mustChange?p:'';staffSave({token:j.token,user:j.user});SF={tab:'res',rows:null,users:null,edit:null,f:{track:'',test:'',q:''}};staffView()}
    catch(x){er.textContent=x.message;b.disabled=false;b.textContent='دخول'}};
  $('sUser').focus()}

function staffPanel(){const s=staffS(),u=s.user,adm=isAdmin();
  $('view').innerHTML=`<section class="band staff"><div class="wrap">
   <div class="shead"><div><h1>${adm?'لوحة المشرف':'لوحة المدرب'}</h1><p class="small">${esc(u.name)} (<span dir="ltr">${esc(u.username)}</span>)${adm?' · كل المواد':' · '+esc(u.tracks.join('، '))}</p></div>
    <div class="row"><button id="sPw">تغيير كلمة المرور</button><button id="sOut">خروج</button></div></div>
   <div class="stabs" role="tablist"><button role="tab" data-tab="res" class="${SF.tab==='res'?'on':''}">نتائج الطلاب</button><button role="tab" data-tab="vid" class="${SF.tab==='vid'?'on':''}">الشروحات</button>${adm?`<button role="tab" data-tab="usr" class="${SF.tab==='usr'?'on':''}">المدربون والصلاحيات</button>`:''}</div>
   <div id="sBody"></div></div></section>`;
  $('sOut').onclick=async()=>{try{await api('logout')}catch(e){}staffSave(null);go('login')};
  $('sPw').onclick=passForm;
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{SF.tab=b.dataset.tab;SF.edit=null;staffPanel()});
  if(adm&&SF.tab==='usr')usersTab();else if(SF.tab==='vid')vidTab();else resultsTab()}

function staffErr(m){$('sBody').innerHTML=`<div class="card"><p class="err">${esc(m)}</p>${staffS()?'<button id="sRetry">إعادة المحاولة</button>':'<button id="sRe">تسجيل الدخول</button>'}</div>`;
  const a=$('sRetry'),b=$('sRe');if(a)a.onclick=()=>{SF.rows=SF.users=null;staffPanel()};if(b)b.onclick=()=>staffView()}

async function resultsTab(){const B=$('sBody');
  if(!SF.rows){B.innerHTML='<p class="loading">جارٍ تحميل النتائج...</p>';try{SF.rows=(await api('results')).rows}catch(e){return staffErr(e.message)}}
  const u=staffS().user,tracks=isAdmin()?[...new Set([...allTrackNames(),...SF.rows.map(r=>r.track)])]:u.tracks,f=SF.f;
  const inTr=SF.rows.filter(r=>!f.track||r.track===f.track),testsL=[...new Set(inTr.map(r=>r.test))];
  if(f.test&&!testsL.includes(f.test))f.test='';
  const q=f.q.trim(),rows=inTr.filter(r=>(!f.test||r.test===f.test)&&(!q||r.name.includes(q)||toEn(r.phone).includes(toEn(q))));
  const pcts=rows.map(r=>Number(r.pct)).filter(n=>!isNaN(n)),avg=pcts.length?Math.round(pcts.reduce((a,b)=>a+b,0)/pcts.length):null,stu=new Set(rows.map(r=>r.phone||r.name)).size;
  B.innerHTML=`<div class="sfilter">
    <label>المادة<select id="fTr"><option value="">${isAdmin()?'كل المواد':'كل موادي'}</option>${tracks.map(t=>`<option ${t===f.track?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <label>الاختبار<select id="fTe"><option value="">كل الاختبارات</option>${testsL.map(t=>`<option ${t===f.test?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <label>بحث بالاسم أو الجوال<input id="fQ" value="${esc(f.q)}"></label>
    <div class="row"><button id="fRe">تحديث</button><button class="pri" id="fX" ${rows.length?'':'disabled'}>تنزيل ملف Excel</button></div></div>
   <p class="small">${rows.length?`${ar(rows.length)} نتيجة لـ ${ar(stu)} طالب${avg!=null?` · متوسط النسبة ${ar(avg)}٪`:''}`:'لا توجد نتائج مطابقة.'}</p>
   ${rows.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>التاريخ</th><th>الطالب</th><th>الجوال</th><th>الصف</th><th>المادة</th><th>الاختبار</th><th>الدرجة</th><th>النسبة</th><th>المدة</th><th>وحدات ضعيفة</th></tr></thead><tbody>
    ${rows.slice(0,500).map(r=>`<tr><td dir="ltr">${esc(r.time)}</td><td>${esc(r.name)}${/انتهى/.test(r.event)?' <small class="small">(انتهى الوقت)</small>':''}</td><td dir="ltr">${esc(r.phone)}</td><td>${esc(r.cls)}</td><td>${esc(r.track)}</td><td>${esc(r.test)}</td><td dir="ltr">${esc(r.score)}</td><td>${r.pct===''?'':esc(r.pct)+'٪'}</td><td>${esc(r.minutes)}</td><td>${esc(r.weak)}</td></tr>`).join('')}
   </tbody></table></div>${rows.length>500?'<p class="small">يظهر هنا أحدث ٥٠٠ نتيجة، والملف المنزَّل فيه كل النتائج المطابقة.</p>':''}`:''}`;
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

/* الشروحات في لوحة المشرف والمدرب */
async function vidTab(){const B=$('sBody'),u=staffS().user,tracks=isAdmin()?allTrackNames():u.tracks;
  if(!SF.vtrack||!tracks.includes(SF.vtrack))SF.vtrack=tracks[0];
  if(!SF.les){B.innerHTML='<p class="loading">جارٍ تحميل الشروحات...</p>';try{SF.les=(await api('lessons')).lessons;LES={t:Date.now(),list:SF.les};save('alawal-lessons',LES)}catch(e){return staffErr(e.message)}}
  const L=SF.les.filter(l=>l.track===SF.vtrack);
  B.innerHTML=`<div class="sfilter"><label>المادة<select id="vTr">${tracks.map(t=>`<option ${t===SF.vtrack?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <div class="row"><button class="pri" id="vNew">إضافة درس</button></div></div>
   <p class="small">ارفع الفيديو على YouTube واختر «غير مدرج» (Unlisted) حتى لا يظهر في البحث، ثم انسخ رابطه من زر «مشاركة» وضعه هنا. الدروس تظهر للطلاب في صفحة «الشروحات» مرتبة حسب رقم الترتيب.</p>
   <div id="vForm"></div>
   ${L.length?`<div class="tscroll"><table class="stbl"><thead><tr><th>الترتيب</th><th>الوحدة أو الفصل</th><th>عنوان الدرس</th><th>الفيديو</th><th>أضافه</th><th></th></tr></thead><tbody>
    ${L.map(l=>`<tr><td>${ar(l.order)}</td><td>${esc(l.unit)}</td><td>${esc(l.title)}</td><td><a href="https://youtu.be/${esc(l.video)}" target="_blank" rel="noopener" dir="ltr">youtu.be/${esc(l.video)}</a></td><td>${esc(l.by)}</td><td><button class="sm" data-le="${esc(l.id)}">تعديل</button> <button class="sm" data-ld="${esc(l.id)}">حذف</button></td></tr>`).join('')}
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
const ytId=u=>{u=String(u||'').trim();if(/^[A-Za-z0-9_-]{11}$/.test(u))return u;const m=u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''};
let LES=load('alawal-lessons',null),curLes=null;
async function getLessons(force){if(!force&&LES&&Date.now()-LES.t<5*60000)return LES.list;
  try{const l=(await api('lessons')).lessons;LES={t:Date.now(),list:l};save('alawal-lessons',LES);return l}
  catch(e){if(LES)return LES.list;throw e}}
const watched=()=>load('alawal-watched',{});
async function lessonsView(tr){const V=$('view');
  V.innerHTML=`<section class="band"><div class="wrap">${tr?crumbs(['الشروحات','#lessons'],[TRK[tr].subj]):crumbs(['الشروحات'])}<p class="loading">جارٍ تحميل الشروحات...</p></div></section>`;
  let L;try{L=await getLessons()}catch(e){V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات'])}<div class="card"><p class="err">تعذّر تحميل الشروحات. تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.</p><button id="lsRe">إعادة المحاولة</button></div></div></section>`;$('lsRe').onclick=()=>lessonsView(tr);return}
  if(location.hash.slice(1)!==(tr?'l-'+tr:'lessons'))return;
  if(!tr){const n=t=>L.filter(l=>l.track===TRK[t].name).length;
    V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات'])}<h2>الشروحات</h2><p class="small">فيديوهات شرح يرفعها مدربو المنصة. اختر المادة.</p>
     ${Object.keys(GROUPS).map(g=>`<h3 class="lsg">${GROUPS[g].name}</h3><div class="brs">${GROUPS[g].tracks.map(t=>`<a class="tcard lscard" href="#l-${t}"><img src="${TRK[t].logo}" alt="" width="44" height="44"><b>${TRK[t].subj}</b><span class="small">${n(t)?ar(n(t))+' درس':'لا توجد دروس بعد'}</span></a>`).join('')}</div>`).join('')}
    </div></section>`;return}
  const T=TRK[tr],LL=L.filter(l=>l.track===T.name),W=watched();
  if(!curLes||!LL.some(l=>l.id===curLes))curLes=(LL.find(l=>!W[l.id])||LL[0]||{}).id;
  const cur=LL.find(l=>l.id===curLes);
  const units=[...new Set(LL.map(l=>l.unit))];
  V.innerHTML=`<section class="band"><div class="wrap">${crumbs(['الشروحات','#lessons'],[T.subj])}
   <div class="trhead"><img src="${T.logo}" alt="" width="56" height="56"><div><h2>شروحات ${T.subj}</h2><p class="small">${LL.length?ar(LL.length)+' درس · '+`<a href="#t-${tr}">اختبارات ${T.subj}</a>`:'لم تُضف دروس لهذه المادة بعد. تابعنا قريباً.'}</p></div></div>
   ${cur?`<div class="lsbox"><div class="lsplay"><div class="vid"><iframe id="lsF" src="https://www.youtube-nocookie.com/embed/${esc(cur.video)}?rel=0&modestbranding=1&playsinline=1" title="${esc(cur.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
     <h3 id="lsT">${esc(cur.title)}</h3><p class="small">${cur.unit?esc(cur.unit)+' · ':''}${cur.by?'شرح '+esc(cur.by):''}</p>
     <div class="row"><button id="lsPrev">الدرس السابق</button><button class="pri" id="lsNext">الدرس التالي</button></div></div>
    <ol class="lslist">${units.map(u=>`${u?`<li class="lsu">${esc(u)}</li>`:''}${LL.filter(l=>l.unit===u).map(l=>`<li><button data-ls="${esc(l.id)}" class="${l.id===curLes?'on':''}">${esc(l.title)}${W[l.id]?' <small>(شاهدته)</small>':''}</button></li>`).join('')}`).join('')}</ol></div>`:''}
  </div></section>`;
  if(!cur)return;
  const W2=watched();W2[cur.id]=1;save('alawal-watched',W2);
  const order=units.flatMap(u=>LL.filter(l=>l.unit===u)),i=order.findIndex(l=>l.id===curLes);
  $('lsPrev').disabled=i<=0;$('lsNext').disabled=i>=order.length-1;
  const pick=id=>{curLes=id;lessonsView(tr);requestAnimationFrame(()=>$('lsF')?.scrollIntoView({block:'center'}))};
  $('lsPrev').onclick=()=>pick(order[i-1].id);$('lsNext').onclick=()=>pick(order[i+1].id);
  V.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>pick(b.dataset.ls))}

/* ================= التوجيه ================= */
const VIEWS={staff:staffView,lessons:lessonsView,login:loginView,logout:logoutView,home,tests,record,tools,exam:examView,result:resultView,group:groupView,track:trackView};
const TOOLSEC=['bio-review','formulas','algebra','squares','convert','compare-tips','scratch'];
function route(){let h=location.hash.slice(1)||'home';
  if(h==='staff'){}else if(!studentOK()&&h!=='login'){if(location.hash!=='#login'){history.replaceState(null,'','#login')}h='login'}else if(studentOK()&&h==='login')h='home';
  if(h==='exam'&&!X)h='home';if(h==='result'&&!lastResult&&!DB.attempts.length)h='home';
  const sec=TOOLSEC.includes(h)?h:null;if(sec)h='tools';
  let arg=null;const gm=h.match(/^(g|t|l)-(\w+)$/);if(gm&&(gm[1]==='g'?GROUPS[gm[2]]:TRK[gm[2]])){arg=gm[2];h={g:'group',t:'track',l:'lessons'}[gm[1]]}
  if(!VIEWS[h])h='home';
  document.body.classList.toggle('inexam',h==='exam');document.body.classList.toggle('inlogin',h==='login'||h==='staff');document.body.classList.toggle('instaff',h==='staff');
  $('nav').hidden=h==='login'||h==='staff';$('xbar').hidden=h!=='exam';
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===(h==='group'||h==='track'?'tests':h)));
  const fab=$('fab');if(fab)fab.href=waContact(h==='track'?arg:null);
  clearInterval(tick);VIEWS[h](arg);
  if(sec)requestAnimationFrame(()=>$(sec+'-s')?.scrollIntoView());else if(h!=='exam')scrollTo(0,0)}
addEventListener('hashchange',route);
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};

/* ================= صفحة الدخول ================= */
function loginView(){$('view').innerHTML=`<section class="login">
 <div class="lbox">
  <div class="llogos"><img src="img/logo-tahsili.svg" alt="شعار الأول في التحصيلي" width="84" height="84"><img src="img/logo.png" alt="شعار الأول في القدرات" width="84" height="84"></div>
  <h1>منصة الأول للقدرات والتحصيلي</h1>
  <p class="lsub">اختبارات محاكية للتحصيلي (الأحياء والرياضيات والكيمياء والفيزياء) والقدرات (الكمي واللفظي)</p>
  <form id="lForm" novalidate><h2>تسجيل دخول الطالب</h2>${stuFields('l',DB.student)}<button class="pri lgo" type="submit">دخول إلى المنصة</button></form>
  ${teamBox(false)}${contactBox()}
  <p class="small slink"><a href="#staff">دخول المشرفين والمدربين</a></p>
 </div></section>`;
  $('lForm').onsubmit=e=>{e.preventDefault();if(readStudent('l'))go('home')};$('lName').focus()}
function logoutView(){modal(`<h3>تسجيل الخروج</h3><p>سيُحذف اسم الطالب ونتائجه من هذا الجهاز ليتمكن طالب آخر من الدخول. نتائجه المرسلة محفوظة لدى إدارة المنصة.</p>`,[['رجوع','',()=>history.back()],['تسجيل الخروج','pri',()=>{toSheet('تسجيل خروج');DB={student:{name:'',cls:'',phone:''},attempts:[]};saveDB();X=null;saveX();lastResult=null;recTr=null;go('login')}]]);if(!$('view').innerHTML.trim()||document.body.classList.contains('inlogin'))home()}

/* ================= الرئيسية ================= */
const SEC={
 tahsili:{h:'اختبارات التحصيلي المحاكية، الأحياء',d:L=>`${nTests(L.length)} محاكياً، ${ar(30)} سؤالاً لكل اختبار في ${ar(30)} دقيقة، مأخوذة من كتاب «الأول في التحصيلي، الأحياء»: الاختبارات المحاكية العشرة، وخمسة اختبارات من بنك أسئلة الكتاب. المادة العلمية: ${CFG.bioAuthor}.`},
 tmath:{h:'اختبارات التحصيلي المحاكية، الرياضيات',d:L=>`${nTests(L.length)} محاكياً، ${ar(30)} سؤالاً لكل اختبار في ${ar(40)} دقيقة، وهي الاختبارات المحاكية في كتاب «الأول في التحصيلي، الرياضيات»، وتغطي الصفوف الثلاثة للمرحلة الثانوية. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tchem:{h:'اختبارات التحصيلي، الكيمياء',d:L=>`${nTests(L.length)} على أبواب مذكرة التحصيلي في الكيمياء، من مقدمة علم الكيمياء إلى المركبات العضوية الحيوية، وفيها ${ar(L.reduce((a,[t])=>a+t.questions.length,0))} سؤالاً. لكل سؤال دقيقة واحدة. المادة العلمية: ${CFG.chemAuthor}.`},
 qudrat:{h:'اختبارات القدرات، القسم الكمي',d:L=>`${nTests(L.length)} محاكية من بنوك أسئلة سلسلة الأول، مع لوحة القوانين الهندسية طوال الاختبار. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tphys:{h:'اختبارات التحصيلي، الفيزياء',d:L=>`${nTests(L.length)}، في كل اختبار ${ar(25)} سؤالاً و${ar(25)} دقيقة، من كتب الفيزياء الثلاثة في المرحلة الثانوية: الحركة والقوى والطاقة، والحرارة والموجات والضوء، والكهرباء والمغناطيسية والفيزياء الحديثة. ${coachOf('tphys')?'مدرب المادة: '+coachOf('tphys')+'.':''} خذ تسارع الجاذبية <span dir="ltr">g = ${ar(10)} m/s²</span> ما لم يذكر السؤال غير ذلك.`},
 qverbal:{h:'اختبارات القدرات، القسم اللفظي',d:L=>`${nTests(L.length)} في استيعاب المقروء والتناظر اللفظي والخطأ السياقي وإكمال الجمل والمفردة الشاذة، وفيها ${ar(L.reduce((a,[t])=>a+t.questions.length,0))} سؤالاً. المادة العلمية: ${CFG.verbalAuthor}.`}};
function trackSection(tr,alt,top=''){const L=inTrack(tr),T=TRK[tr];if(!L.length)return '';
  return `<section class="band ${alt?'alt':''}" id="sec-${tr}" style="padding-top:clamp(28px,4vw,48px)"><div class="wrap">${top}
 <div class="trhead"><img src="${T.logo}" alt="" width="64" height="64"><div><h2>${SEC[tr].h}</h2>
 <p class="small">${SEC[tr].d(L)}</p></div></div>
 <div class="grid">${L.map(([t,i])=>testCard(t,i)).join('')}</div>
</div></section>`}
const qCount=tr=>inTrack(tr).reduce((a,[t])=>a+t.questions.length,0);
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
   <div class="grps">${GL.map(grpCard).join('')}</div>
   <div class="row">
    ${X?`<button class="gold" id="hResume">أكمل اختبارك الجاري</button>`:''}
    <a class="btn" href="#record" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">سجل نتائجي</a>
   </div>
   ${teamBox(true)}
   <div class="row" style="margin-top:12px"><a class="btn wa" href="${waContact()}" target="_blank" rel="noopener">تواصل مع مشرف المنصة عبر واتساب</a><a class="btn" href="tel:+${CFG.whatsapp}" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">اتصال: <span dir="ltr">${ar(phoneTxt)}</span></a></div>
  </div>
 </div>
</section>
<section class="band"><div class="wrap">
 <div class="row" style="justify-content:space-between"><h2>أهلاً ${esc(nm)}</h2><span class="small">${esc(normPhone(DB.student.phone))} · <a href="#logout">ليس أنت؟ تسجيل الخروج</a></span></div>
 ${s?`<div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div><div class="stat"><b style="font-size:20px">${s.weak[0]?esc(s.weak[0].k):'لا يوجد بعد'}</b><span>أضعف مهارة أو وحدة حالياً</span></div></div>`:'<p>ابدأ باختيار القسم من الأعلى.</p>'}
</div></section>
<section class="band alt"><div class="wrap">
 <h2>أدوات الطالب</h2>
 <div class="tools">${[['ح','مراجعة ليلة الاختبار، الأحياء','أهم الحقائق والمقارنات في وحدات الأحياء','bio-review'],['ق','القوانين الهندسية','المساحات والمحيطات والزوايا والدائرة والمجسمات','formulas'],['ج','قوانين جبرية وإحصائية','الأسس والمتطابقات والنسبة والمتوسط','algebra'],['²','المربعات والمكعبات','جدول سريع من ١ إلى ٢٠ والجذور الشائعة','squares'],['٪','تحويل الكسور','كسر عادي، عشري، ونسبة مئوية','convert'],['؟','استراتيجية المقارنة','كيف تحسم أسئلة القيمتين','compare-tips'],['✎','المسودة','ارسم واحسب بإصبعك أو بالفأرة','scratch'],['س','سجلي وتحليلي','نتائجك ونقاط ضعفك والتقرير','record']].map(([i,t,d,h])=>`<a class="tool" href="#${h}"><i>${i}</i><div><b>${t}</b><span>${d}</span></div></a>`).join('')}</div>
</div></section>`;
  $('hResume')&&($('hResume').onclick=()=>go('exam'));
}
const crumbs=(...p)=>`<nav class="crumbs"><a href="#home">الرئيسية</a>${p.map(([t,h])=>` <span aria-hidden="true">‹</span> ${h?`<a href="${h}">${t}</a>`:`<span>${t}</span>`}`).join('')}</nav>`;
function groupView(g){const G=GROUPS[g];
  $('view').innerHTML=`<section class="band"><div class="wrap">${crumbs(['قسم '+G.name])}
 <div class="trhead"><img src="${G.logo}" alt="" width="64" height="64"><div><h2>اختر المادة</h2><p class="small">${G.desc}.</p></div></div>
 <div class="brs">${G.tracks.map(brCard).join('')}</div>
</div></section>`}
function trackView(tr){const G=GROUPS[grpOf(tr)];
  $('view').innerHTML=`${trackSection(tr,false,crumbs(['قسم '+G.name,'#g-'+grpOf(tr)],[TRK[tr].subj]))}
 <section class="band alt"><div class="wrap">${tr==='qudrat'?'<p class="small">أسئلة المقارنة خياراتها ثابتة: (أ) القيمة الأولى أكبر، (ب) القيمة الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</p>':''}<p><a class="btn" href="#l-${tr}">شروحات ${TRK[tr].subj} بالفيديو</a></p>${contactBox(tr)}</div></section>`;
  bindTestCards()}
function confetti(){let s='',c=['#f2b705','#ffffff','#8fb0ff','#f7d774'];for(let i=0;i<46;i++){const x=(i*263)%1200,y=(i*137)%500,r=(i%3)+2;s+=i%2?`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[i%4]}" opacity=".55"/>`:`<rect x="${x}" y="${y}" width="${r*2.4}" height="${r}" fill="${c[i%4]}" opacity=".5" transform="rotate(${i*23} ${x} ${y})"/>`}return s}
function testCard(t,i){const b=bestOf(t.id),n=t.questions.length,k=inTrack(trOf(t)).findIndex(([x])=>x===t);
  return `<div class="tcard ${trOf(t)}"><span class="num">${ar(k+1)}</span><span class="trb">${TRK[trOf(t)].short}</span><h3>${testName(i)}</h3><span class="meta">${esc(t.bank)} · ${ar(n)} سؤالاً · ${ar(t.minutes)} دقيقة</span>
  <span class="best ${b==null?'b-new':pctCls(b)}">${b==null?'جديد':'أفضل نتيجة '+ar(b)+'٪'}</span>
  <button class="${b==null?'pri':''}" data-t="${i}">${b==null?'ابدأ الاختبار':'أعد الاختبار'}</button></div>`}
function bindTestCards(){document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startTest(+b.dataset.t))}

/* ================= صفحة الاختبارات ================= */
function tests(){$('view').innerHTML=`${X?`<section class="band"><div class="wrap"><div class="resume"><p>لديك ${esc(fullName(TESTS.find(t=>t.id===X.tid)||{title:'اختبار'}))} لم يكتمل بعد.</p><button class="gold" id="tResume">أكمل الاختبار</button></div></div></section>`:''}
 ${GL.map((g,k)=>`<section class="band ${k%2?'alt':''}"><div class="wrap"><div class="trhead"><img src="${GROUPS[g].logo}" alt="" width="64" height="64"><div><h2>${GROUPS[g].desc}</h2></div></div><div class="brs">${GROUPS[g].tracks.map(brCard).join('')}</div></div></section>`).join('')}`;
  $('tResume')&&($('tResume').onclick=()=>go('exam'))}

/* ================= الاختبار ================= */
let tick=null;
function startTest(i){const t=TESTS[i];if(!t)return;
  if(!studentOK())return askStudent(()=>startTest(i));
  const begin=()=>{toSheet('بدء اختبار',{track:TRK[trOf(t)].name,test:t.title});X={tid:t.id,cur:0,ans:{},flag:{},endAt:Date.now()+t.minutes*60000,screen:'exam',filter:'all'};saveX();go('exam')};
  if(X&&X.tid!==t.id)return modal(`<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت ${esc(fullName(t))} فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>`,[['رجوع'],['ابدأ الاختبار الجديد','pri',begin]]);
  if(X)return go('exam');
  const bio=byUnit(trOf(t));
  modal(`<h3>${esc(fullName(t))}</h3><p>${ar(t.questions.length)} سؤالاً في ${ar(t.minutes)} دقيقة. يمكنك التنقل بين الأسئلة وتمييز ما تريد مراجعته، وينتهي الاختبار تلقائياً عند انتهاء الوقت.</p><p class="small">${trOf(t)==='qverbal'?'أسئلة من القسم اللفظي في اختبار القدرات العامة، لكل سؤال أربعة خيارات، وأسئلة استيعاب المقروء يظهر نصها فوق السؤال.':bio?`اختبار محاكٍ لقسم ${TRK[trOf(t)].subj} في الاختبار التحصيلي، من نوع الاختيار من متعدد بأربعة خيارات.${trOf(t)==='tphys'?` خذ <span dir="ltr">g = ${ar(10)} m/s²</span> ما لم يذكر السؤال غير ذلك.`:''}`:'لوحة القوانين الهندسية ظاهرة بجانب الأسئلة طوال الاختبار.'}</p>`,[['رجوع'],['ابدأ الآن','pri',begin]])}
const curT=()=>TESTS.find(t=>t.id===X.tid);
const left=()=>(X.endAt-Date.now())/1000;
const status=i=>X.flag[i]?'f':X.ans[i]!=null?'a':'u';
function clock(){const l=left(),f=fmt(l);$('xTime').textContent=f;$('xClock').classList.toggle('low',l<300);const p=$('pTime');if(p){p.textContent=f;$('pT').classList.toggle('low',l<300)}}
function startTick(){clearInterval(tick);tick=setInterval(()=>{if(!X)return clearInterval(tick);if(left()<=0)return finish(true);clock()},1000)}
function examView(){const t=curT();if(!t){X=null;saveX();return go('home')}
  if(left()<=0)return finish(true);
  $('xTitle').textContent=fullName(t);clock();startTick();
  if(X.screen==='review')return reviewView(t);
  const N=t.questions.length,q=t.questions[X.cur],cs=choicesOf(q),wide=innerWidth>=1200;
  const nav=`<div class="nv"><div class="timer" id="pT"><small>الوقت المتبقي</small><b id="pTime">${fmt(left())}</b></div>
   <div class="legend"><span><i class="a-c"></i>تمت الإجابة</span><span><i class="u-c"></i>لم تتم الإجابة</span><span><i class="f-c"></i>مميز للمراجعة</span></div>
   <div class="qg">${t.questions.map((_,i)=>`<button data-q="${i}" class="${status(i)}-c ${i===X.cur?'cur':''}" aria-label="${'السؤال '+ar(i+1)}">${ar(i+1)}</button>`).join('')}</div>
   <div class="acts"><button class="g" id="bRev">المراجعة</button><button class="r" id="bEnd">إنهاء الاختبار</button><button class="w" id="bPad">المسودة</button></div></div>`;
  const bio=byUnit(trOf(t));
  $('view').innerHTML=`<div class="exam ${bio?'bio':''}"><section class="qa">
   <div class="qhead"><span>${'السؤال '+ar(X.cur+1)+' من '+ar(N)}</span><span class="tag">${q.compare?'مقارنة · ':''}${esc(q.type)}</span></div>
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
  $('bRev').onclick=()=>{X.screen='review';saveX();examView();scrollTo(0,0)};
  $('bEnd').onclick=confirmEnd;$('bPad').onclick=()=>padModal();
  bindZoom()}
function reviewView(t){const N=t.questions.length,all=[...Array(N).keys()];
  const cnt={all:N,a:all.filter(i=>X.ans[i]!=null).length,u:all.filter(i=>X.ans[i]==null).length,f:all.filter(i=>X.flag[i]).length};
  const ids=all.filter(i=>X.filter==='all'||(X.filter==='a'&&X.ans[i]!=null)||(X.filter==='u'&&X.ans[i]==null)||(X.filter==='f'&&X.flag[i]));
  $('view').innerHTML=`<section class="band"><div class="wrap" style="max-width:900px">
   <div class="row" style="justify-content:space-between"><h2>شاشة المراجعة</h2><span class="clock" style="background:var(--navy);color:#fff;display:flex"><small>الوقت المتبقي</small><b id="pTime">${fmt(left())}</b></span></div>
   <p class="small">اضغط على أي سؤال للانتقال إليه. بعد إنهاء الاختبار لا يمكن تعديل الإجابات.</p>
   <div class="tabs">${[['all','الكل'],['a','تمت الإجابة'],['u','لم تتم الإجابة'],['f','المميزة']].map(([k,l])=>`<button data-f="${k}" class="${X.filter===k?'on':''}">${l} (${ar(cnt[k])})</button>`).join('')}</div>
   <div class="scroll"><table class="rv"><tr><th>السؤال</th><th>المجال</th><th>الحالة</th></tr>${ids.map(i=>`<tr class="go" data-i="${i}" tabindex="0"><td>${'السؤال '+ar(i+1)}</td><td>${esc(t.questions[i].type)}</td><td><span class="st ${X.ans[i]!=null?'a':'u'}">${X.ans[i]!=null?'تمت الإجابة':'لم تتم الإجابة'}</span> ${X.flag[i]?'<span class="st f">مميز</span>':''}</td></tr>`).join('')||'<tr><td colspan="3">لا توجد أسئلة في هذا التصنيف.</td></tr>'}</table></div>
   <div class="row" style="margin-top:18px"><button id="bBack">العودة إلى الأسئلة</button><span style="flex:1"></span><button class="r pri" id="bEnd" style="background:#c0392b;border-color:#c0392b">إنهاء الاختبار</button></div>
  </div></section>`;
  document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{X.filter=b.dataset.f;saveX();examView()});
  document.querySelectorAll('tr.go').forEach(r=>{const g=()=>{X.cur=+r.dataset.i;X.screen='exam';saveX();examView();scrollTo(0,0)};r.onclick=g;r.onkeydown=e=>e.key==='Enter'&&g()});
  $('bBack').onclick=()=>{X.screen='exam';saveX();examView()};$('bEnd').onclick=confirmEnd}
function confirmEnd(){const t=curT(),u=t.questions.length-Object.keys(X.ans).length;
  modal(`<h3>إنهاء الاختبار؟</h3><p>${u?`لديك ${ar(u)} ${u>10?'سؤالاً':'أسئلة'} بلا إجابة. `:''}بعد الإنهاء لن تتمكن من تعديل إجاباتك.</p>`,[['رجوع'],['إنهاء الاختبار','pri',()=>finish(false)]])}
function finish(timeout){clearInterval(tick);const t=curT();if(!t){X=null;saveX();return go('home')}
  const items=t.questions.map((q,i)=>({t:q.type,k:q.skill||q.type,c:q.compare?1:0,ok:X.ans[i]===q.answer?1:0,a:X.ans[i]??null}));
  const score=items.filter(x=>x.ok).length,total=items.length,sec=Math.min(t.minutes*60,t.minutes*60-left());
  const at={tid:t.id,tr:trOf(t),title:t.title,ts:Date.now(),score,total,pct:Math.round(score/total*100),sec:Math.round(sec),items};
  DB.attempts.push(at);saveDB();{const wk=Object.entries(items.reduce((m,it)=>{(m[it.k]??=[0,0]);m[it.k][1]++;if(it.ok)m[it.k][0]++;return m},{})).filter(([k,[c,n]])=>c/n<0.6).map(([k])=>k).join('، ');toSheet(timeout?'نتيجة (انتهى الوقت)':'نتيجة',{track:TRK[trOf(t)].name,test:t.title,score:score+'/'+total,pct:at.pct,minutes:Math.round(at.sec/60),weak:wk})}lastResult=DB.attempts.length-1;X=null;saveX();
  if(timeout)modal('<h3>انتهى الوقت</h3><p>انتهى وقت الاختبار وحُفظت إجاباتك تلقائياً.</p>',[['عرض النتيجة','pri']]);
  go('result')}

/* ================= النتيجة ================= */
function resultView(){const idx=lastResult??DB.attempts.length-1,a=DB.attempts[idx];if(!a)return go('home');
  const t=TESTS.find(x=>x.id===a.tid),ti=TESTS.indexOf(t),nx=ti>=0?nextInTrack(ti):-1,bio=byUnit(atTr(a)),uw=unitW(atTr(a));
  const grp=key=>{const m={};a.items.forEach(it=>{const k=key(it);if(!k)return;(m[k]??=[0,0]);m[k][1]++;if(it.ok)m[k][0]++});return Object.entries(m)};
  const types=grp(it=>it.t).concat(grp(it=>it.c?'أسئلة المقارنة':null)),skills=grp(it=>it.k).map(([k,[c,n]])=>({k,c,n,p:Math.round(c/n*100)})).filter(s=>s.p<100).sort((x,y)=>x.p-y.p);
  const msg=a.pct>=90?'أداء ممتاز':a.pct>=75?'أداء جيد جداً':a.pct>=60?'أداء جيد، وتستطيع أفضل':'تحتاج إلى مزيد من التدريب';
  $('view').innerHTML=`<section class="band alt"><div class="wrap" style="max-width:1000px">
  <div class="card"><div class="score"><div class="ring" style="background:conic-gradient(${barColor(a.pct)} ${a.pct}%,var(--pane) 0)"><span>${ar(a.pct)}٪</span></div>
   <div style="flex:1;min-width:220px"><p class="small" style="margin:0">${esc(t?fullName(t):a.title)}${DB.student.name?' · '+esc(DB.student.name):''}</p><h2 style="font-size:clamp(28px,4vw,40px)">${msg}</h2>
   <p>${`أجبت إجابة صحيحة عن ${ar(a.score)} من ${ar(a.total)} سؤالاً، في ${fmt(a.sec)} دقيقة.`}</p>
   <div class="row"><a class="btn wa" href="${waLink(atTr(a))}" target="_blank" rel="noopener">إرسال التقرير عبر واتساب</a><a class="btn" href="#record">سجلي وتحليلي</a>${ti>=0?`<button id="rAgain">إعادة الاختبار</button>`:''}${nx>=0?`<button class="pri" id="rNext">${testName(nx)}</button>`:''}</div><p class="sendnote">يمكنك إرسال نتيجتك إلى مدرب ${TRK[atTr(a)].subj}${CFG[AUTH[atTr(a)]]?` (${CFG[AUTH[atTr(a)]]})`:''} ليراجعها معك. اضغط «إرسال التقرير عبر واتساب»، فيُفتح واتساب برسالة جاهزة إلى الرقم ${ar(phTxt(atTr(a)))}، ثم اضغط إرسال.</p></div></div>
   <div class="split" style="margin-top:22px"><div><h3>${uw?'النتيجة حسب الوحدة':'النتيجة حسب المجال'}</h3><div class="bars">${types.map(([k,[c,n]])=>bar(k,c,n)).join('')}</div></div>
   <div><h3>${uw?'وحدات تحتاج مراجعة في هذا الاختبار':'مهارات تحتاج مراجعة في هذا الاختبار'}</h3>${skills.length?`<div class="weak">${skills.slice(0,5).map(s=>`<div class="w ${s.p>=50?'m':''}"><b>${esc(s.k)}</b>أجبت صحيحاً عن ${ar(s.c)} من ${ar(s.n)}<div class="tip">${md(tipOf(s.k))}</div></div>`).join('')}</div>`:'<p>أجبت عن جميع الأسئلة إجابة صحيحة.</p>'}</div></div>
  </div>
  <h2 style="margin-top:28px">مراجعة الإجابات</h2>
  <div class="tabs"><button class="on" data-rf="all">الكل</button><button data-rf="no">الخاطئة وغير المجاب عنها</button></div>
  <div id="ansList">${t?t.questions.map((q,i)=>{const it=a.items[i]||{},cs=choicesOf(q),u=it.a;return `<div class="ans ${it.ok?'ok':'no'}" data-ok="${it.ok?1:0}"><p><b>${'السؤال '+ar(i+1)}</b> <span class="small">· ${esc(q.type)} · ${esc(q.skill||'')}</span></p>${qText(q)}
   <p>إجابتك: ${u==null?'<span class="st u">لم تُجب</span>':`<span class="st ${it.ok?'a':'u'}">${LET[u]}) ${md(cs[u])}</span>`} · الإجابة الصحيحة: <b>${LET[q.answer]}) ${md(cs[q.answer])}</b></p><p class="small">${bio?'':'الحل: '}${md(q.explain||'')}</p></div>`}).join(''):''}</div>
  </div></section>`;
  $('rAgain')&&($('rAgain').onclick=()=>startTest(ti));$('rNext')&&($('rNext').onclick=()=>startTest(nx));
  document.querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-rf]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#ansList .ans').forEach(e=>e.hidden=b.dataset.rf==='no'&&e.dataset.ok==='1')});
  bindZoom()}

/* ================= السجل ================= */
let recTr=null;
function record(){if(!recTr){const l=DB.attempts[DB.attempts.length-1];recTr=l?atTr(l):'tahsili'}const s=stats(recTr),st=DB.student,TL=inTrack(recTr),bio=unitW(recTr),U=bio?'الوحدة':'المهارة';
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>سجلي وتحليل أدائي</h2>${contactBox(recTr)}<p class="small">يُحفظ هذا السجل على هذا الجهاز وهذا المتصفح فقط، ولا يُرسل إلى أي جهة إلا إذا أرسلت التقرير بنفسك.</p>
  <div class="card alt"><div class="form"><label>اسم الطالب (إلزامي)<input id="sName" value="${esc(st.name)}" autocomplete="name"></label><label>رقم جوال الطالب (إلزامي)<input id="sPhone" type="tel" inputmode="tel" dir="ltr" value="${esc(st.phone||'')}" placeholder="05xxxxxxxx"></label><label>الصف أو المدرسة (اختياري)<input id="sCls" value="${esc(st.cls)}"></label></div>
   <div class="row" style="margin-top:12px"><a class="btn wa" id="sWa" href="${waLink(recTr)}" target="_blank" rel="noopener">إرسال التقرير عبر واتساب</a><button id="sCopy">نسخ التقرير</button><span class="small" id="sMsg"></span></div>
   <p class="small" style="margin:8px 0 0">يُفتح واتساب برسالة جاهزة فيها نتائجك في ${TRK[recTr].name} إلى الرقم ${ar(phTxt(recTr))}، وتضغط أنت زر الإرسال. لإرسال مادة أخرى اخترها من الأزرار بالأسفل.</p></div>
  <div class="tabs" style="margin-top:18px">${TRL.map(k=>`<button data-tr="${k}" class="${recTr===k?'on':''}">${TRK[k].name}</button>`).join('')}</div>
  ${!s?`<div class="card" style="margin-top:18px;text-align:center"><h3>لا توجد نتائج بعد في ${TRK[recTr].name}</h3><p>ابدأ أول اختبار، وسيظهر هنا تحليل أدائك ونقاط ضعفك.</p><a class="btn pri" href="#tests">اذهب إلى الاختبارات</a></div>`:`
  <div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.done)} / ${ar(TL.length)}</b><span>اختبارات مختلفة</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div></div>
  <div class="split"><div class="card"><h3>تطور النتائج</h3><div class="prog">${s.at.slice(-12).map(a=>`<div title="${esc(a.title)}"><b>${ar(a.pct)}٪</b><i style="height:${Math.max(4,a.pct)}%;background:${barColor(a.pct)}"></i><span>${ar(TL.findIndex(([t])=>t.id===a.tid)+1)}</span></div>`).join('')}</div><p class="small">رقم الاختبار أسفل كل عمود، لآخر ${ar(Math.min(12,s.n))} محاولات.</p></div>
   <div class="card"><h3>${bio?'الأداء حسب الوحدة':'الأداء حسب المجال'}</h3><div class="bars">${s.types.concat(s.cmp).map(x=>bar(x.k,x.c,x.n)).join('')}</div></div></div>
  <div class="split" style="margin-top:20px"><div class="card"><h3>نقاط الضعف: ${bio?'وحدات':'مهارات'} تحتاج إلى دعم</h3>${s.weak.length||s.mid.length?`<div class="weak">${s.weak.map(x=>`<div class="w"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ (${ar(x.c)} من ${ar(x.n)})<div class="tip">${md(tipOf(x.k))}</div></div>`).join('')}${s.mid.map(x=>`<div class="w m"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ تحتاج تثبيتاً<div class="tip">${md(tipOf(x.k))}</div></div>`).join('')}</div>`:'<p>لا توجد نقاط ضعف واضحة حتى الآن.</p>'}</div>
   <div class="card"><h3>نقاط القوة</h3>${s.strong.length?`<div class="row">${s.strong.map(x=>`<span class="st a">${esc(x.k)} ${ar(x.p)}٪</span>`).join('')}</div>`:'<p class="small">تظهر هنا المهارات التي تتقنها (٨٠٪ فأكثر في سؤالين على الأقل).</p>'}</div></div>
  <div class="card" style="margin-top:20px"><h3>${bio?'جميع الوحدات':'جميع المهارات'}</h3><div class="scroll"><table class="skills"><tr><th>${U}</th><th>الصحيح</th><th>النسبة</th><th>الحالة</th></tr>${s.skills.map(x=>`<tr><td>${esc(x.k)}</td><td>${ar(x.c)} من ${ar(x.n)}</td><td>${ar(x.p)}٪</td><td><span class="st ${x.n<2?'f':x.p>=80?'a':x.p>=60?'f':'u'}">${x.n<2?'بيانات قليلة':x.p>=80?'متقنة':x.p>=60?'تحتاج تثبيتاً':'تحتاج دعماً'}</span></td></tr>`).join('')}</table></div></div>
  <div class="card" style="margin-top:20px"><h3>سجل المحاولات</h3><div class="scroll"><table class="rv"><tr><th>الاختبار</th><th>التاريخ</th><th>النتيجة</th><th>الوقت</th><th></th></tr>${DB.attempts.map((a,i)=>atTr(a)!==recTr?'':`<tr><td>${esc(a.title)}</td><td>${dstr(a.ts)}</td><td><span class="st ${a.pct>=80?'a':a.pct>=60?'f':'u'}">${ar(a.pct)}٪</span> <span class="small">(${ar(a.score)}/${ar(a.total)})</span></td><td>${fmt(a.sec)}</td><td><button data-v="${i}" style="min-height:38px;padding:4px 12px">التفاصيل</button></td></tr>`).reverse().join('')}</table></div>
   <div class="row" style="margin-top:14px"><button id="sClear" style="color:var(--bad)">مسح السجل</button></div></div>`}
  </div></section>`;
  const upd=()=>{DB.student={name:$('sName').value.trim().replace(/\s+/g,' '),cls:$('sCls').value.trim(),phone:normPhone($('sPhone').value)||$('sPhone').value.trim()};saveDB();$('sWa').href=waLink(recTr)};
  $('sName').oninput=upd;$('sCls').oninput=upd;$('sPhone').oninput=upd;
  $('sWa').onclick=e=>{if(!nameOK(DB.student.name)){e.preventDefault();$('sMsg').textContent='اكتب اسمك (اسمين على الأقل) أولاً ليظهر في التقرير.';$('sName').focus()}else if(!normPhone(DB.student.phone)){e.preventDefault();$('sMsg').textContent='اكتب رقم جوال صحيحاً يبدأ بـ 05.';$('sPhone').focus()}};
  $('sCopy').onclick=async()=>{try{await navigator.clipboard.writeText(reportText(recTr));$('sMsg').textContent='نُسخ التقرير.'}catch(e){modal(`<h3>نص التقرير</h3><textarea style="width:100%;height:280px;font:inherit" readonly>${esc(reportText())}</textarea>`,[['إغلاق']])}};
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{lastResult=+b.dataset.v;go('result')});
  document.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{recTr=b.dataset.tr;record()});
  $('sClear')&&($('sClear').onclick=()=>modal('<h3>مسح السجل؟</h3><p>ستُحذف جميع نتائجك المحفوظة على هذا الجهاز نهائياً.</p>',[['رجوع'],['مسح السجل','pri',()=>{DB.attempts=[];saveDB();lastResult=null;record()}]]))}

/* ================= الأدوات ================= */
function tools(){const sq=[...Array(20)].map((_,i)=>i+1),cu=[...Array(10)].map((_,i)=>i+1);
  const conv=[['1/2','0.5','50'],['1/3','0.333...','33.3'],['2/3','0.666...','66.7'],['1/4','0.25','25'],['3/4','0.75','75'],['1/5','0.2','20'],['2/5','0.4','40'],['1/6','0.1666...','16.7'],['1/8','0.125','12.5'],['3/8','0.375','37.5'],['5/8','0.625','62.5'],['1/9','0.111...','11.1'],['1/10','0.1','10'],['1/20','0.05','5'],['1/25','0.04','4'],['1/50','0.02','2']];
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>أدوات الطالب</h2>
  <div class="row" style="margin-bottom:18px">${[['bio-review','مراجعة الأحياء'],['formulas','القوانين الهندسية'],['algebra','الجبر والإحصاء'],['squares','المربعات والمكعبات'],['convert','تحويل الكسور'],['compare-tips','استراتيجية المقارنة'],['scratch','المسودة']].map(([h,t])=>`<a class="btn" href="#${h}">${t}</a>`).join('')}</div>
  <div class="card" id="bio-review-s"><h3>مراجعة ليلة الاختبار، الأحياء (التحصيلي)</h3><p class="small">من كتاب «الأول في التحصيلي، الأحياء»، إعداد ${CFG.bioAuthor}.</p><div class="bio-rv">${(window.BIO_REVIEW||[]).map(([n,t,blocks])=>`<details><summary><i>${ar(n)}</i>${t}</summary>${blocks.map(b=>b[0]==='facts'?`<ul>${b[1].map(x=>`<li>${x}</li>`).join('')}</ul>`:b[0]==='table'?`<div class="scroll"><table class="ftab"><tr>${b[1].map(h=>`<th>${h}</th>`).join('')}</tr>${b[2].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`:`<p class="tipb">${b[1]}</p>`).join('')}</details>`).join('')}</div></div>
  <div class="card" id="formulas-s" style="margin-top:18px"><h3>القوانين الهندسية</h3><div class="split">${FORMULAS.map(([h,l])=>`<div><h3 style="font-size:17px;color:var(--acc)">${h}</h3><table class="ftab">${l.map(([a,b])=>`<tr><td>${md(a)}</td><td>${md(b)}</td></tr>`).join('')}</table></div>`).join('')}</div></div>
  <div class="card" id="algebra-s" style="margin-top:18px"><h3>قوانين جبرية وحسابية وإحصائية</h3><table class="ftab">${ALG.map(([a,b])=>`<tr><td>${a}</td><td>${md(b)}</td></tr>`).join('')}</table></div>
  <div class="card" id="squares-s" style="margin-top:18px"><h3>مربعات الأعداد من ١ إلى ٢٠</h3><div class="sq">${sq.map(n=>`<div>${ar(n)}²<b>${ar(n*n)}</b></div>`).join('')}</div>
   <h3 style="margin-top:16px">مكعبات الأعداد من ١ إلى ١٠</h3><div class="sq">${cu.map(n=>`<div>${ar(n)}³<b>${ar(n**3)}</b></div>`).join('')}</div>
   <h3 style="margin-top:16px">جذور شائعة</h3><div class="sq">${[['√2','1.414'],['√3','1.732'],['√5','2.236'],['√6','2.449'],['√7','2.646'],['√10','3.162']].map(([a,b])=>`<div>${ar(a)}<b>${ar(b)}</b></div>`).join('')}</div></div>
  <div class="card" id="convert-s" style="margin-top:18px"><h3>تحويل الكسور</h3><div class="scroll"><table class="ftab"><tr><th>كسر عادي</th><th>كسر عشري</th><th>نسبة مئوية</th></tr>${conv.map(([a,b,c])=>`<tr><td>${md('['+a+']')}</td><td>${ar(b)}</td><td>${ar(c)}٪</td></tr>`).join('')}</table></div></div>
  <div class="card" id="compare-tips-s" style="margin-top:18px"><h3>استراتيجية أسئلة المقارنة</h3><ol>
   <li>الخيارات ثابتة دائماً: (أ) الأولى أكبر، (ب) الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</li>
   <li>إذا كانت القيمتان أعداداً معلومة فقط، فالإجابة لا يمكن أن تكون (د).</li>
   <li>مع المتغيرات جرّب: عدداً موجباً، وسالباً، والصفر، والواحد، وكسراً بين الصفر والواحد.</li>
   <li>إذا تغيّر اتجاه المقارنة مع تغيّر العدد، فالإجابة (د).</li>
   <li>يمكنك إضافة العدد نفسه للقيمتين أو طرحه منهما، أو الضرب في عدد موجب، دون أن تتغير المقارنة.</li></ol></div>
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
flushSheet();
route();paintTeam();refreshTeam();
}
