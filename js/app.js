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
const teamBox=dark=>`<div class="team ${dark?'dk':''}"><div><span>${CFG.authorTitle}</span><b>${CFG.author}</b><small>${CFG.authorRole}</small><em>إعداد المادة العلمية والاختبارات: القدرات (الكمي) والتحصيلي (الرياضيات)</em></div><div><span>فريق عمل الأحياء</span><b>${CFG.bioAuthor.replace('أ. ','الأستاذ ')}</b><small>المادة العلمية لاختبارات الأحياء</small></div><div><span>القدرات، القسم اللفظي</span><b>${CFG.verbalAuthor.replace('د. ','الدكتور ')}</b><small>المادة العلمية لاختبارات اللفظي</small></div><div><span>التحصيلي، الكيمياء والفيزياء</span><b>${CFG.chemAuthor.replace('أ. ','الأستاذ ')}</b><small>المادة العلمية لاختبارات الكيمياء، ومتابعة تقارير الفيزياء</small></div><div class="dev"><span>برمجة المنصة</span><b>${CFG.dev.replace('م. ','المهندسة ')}</b></div></div>`;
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

/* ================= التوجيه ================= */
const VIEWS={login:loginView,logout:logoutView,home,tests,record,tools,exam:examView,result:resultView,group:groupView,track:trackView};
const TOOLSEC=['bio-review','formulas','algebra','squares','convert','compare-tips','scratch'];
function route(){let h=location.hash.slice(1)||'home';
  if(!studentOK()&&h!=='login'){if(location.hash!=='#login'){history.replaceState(null,'','#login')}h='login'}else if(studentOK()&&h==='login')h='home';
  if(h==='exam'&&!X)h='home';if(h==='result'&&!lastResult&&!DB.attempts.length)h='home';
  const sec=TOOLSEC.includes(h)?h:null;if(sec)h='tools';
  let arg=null;const gm=h.match(/^(g|t)-(\w+)$/);if(gm&&(gm[1]==='g'?GROUPS[gm[2]]:TRK[gm[2]])){arg=gm[2];h=gm[1]==='g'?'group':'track'}
  if(!VIEWS[h])h='home';
  document.body.classList.toggle('inexam',h==='exam');document.body.classList.toggle('inlogin',h==='login');
  $('nav').hidden=h==='login';$('xbar').hidden=h!=='exam';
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
 </div></section>`;
  $('lForm').onsubmit=e=>{e.preventDefault();if(readStudent('l'))go('home')};$('lName').focus()}
function logoutView(){modal(`<h3>تسجيل الخروج</h3><p>سيُحذف اسم الطالب ونتائجه من هذا الجهاز ليتمكن طالب آخر من الدخول. نتائجه المرسلة محفوظة لدى إدارة المنصة.</p>`,[['رجوع','',()=>history.back()],['تسجيل الخروج','pri',()=>{toSheet('تسجيل خروج');DB={student:{name:'',cls:'',phone:''},attempts:[]};saveDB();X=null;saveX();lastResult=null;recTr=null;go('login')}]]);if(!$('view').innerHTML.trim()||document.body.classList.contains('inlogin'))home()}

/* ================= الرئيسية ================= */
const SEC={
 tahsili:{h:'اختبارات التحصيلي المحاكية، الأحياء',d:L=>`${nTests(L.length)} محاكياً، ${ar(30)} سؤالاً لكل اختبار في ${ar(30)} دقيقة، مأخوذة من كتاب «الأول في التحصيلي، الأحياء»: الاختبارات المحاكية العشرة، وخمسة اختبارات من بنك أسئلة الكتاب. المادة العلمية: ${CFG.bioAuthor}.`},
 tmath:{h:'اختبارات التحصيلي المحاكية، الرياضيات',d:L=>`${nTests(L.length)} محاكياً، ${ar(30)} سؤالاً لكل اختبار في ${ar(40)} دقيقة، وهي الاختبارات المحاكية في كتاب «الأول في التحصيلي، الرياضيات»، وتغطي الصفوف الثلاثة للمرحلة الثانوية. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tchem:{h:'اختبارات التحصيلي، الكيمياء',d:L=>`${nTests(L.length)} على أبواب مذكرة التحصيلي في الكيمياء، من مقدمة علم الكيمياء إلى المركبات العضوية الحيوية، وفيها ${ar(L.reduce((a,[t])=>a+t.questions.length,0))} سؤالاً. لكل سؤال دقيقة واحدة. المادة العلمية: ${CFG.chemAuthor}.`},
 qudrat:{h:'اختبارات القدرات، القسم الكمي',d:L=>`${nTests(L.length)} محاكية من بنوك أسئلة سلسلة الأول، مع لوحة القوانين الهندسية طوال الاختبار. إعداد المادة العلمية والاختبارات: ${CFG.author}.`},
 tphys:{h:'اختبارات التحصيلي، الفيزياء',d:L=>`${nTests(L.length)}، في كل اختبار ${ar(25)} سؤالاً و${ar(25)} دقيقة، من كتب الفيزياء الثلاثة في المرحلة الثانوية: الحركة والقوى والطاقة، والحرارة والموجات والضوء، والكهرباء والمغناطيسية والفيزياء الحديثة. مدرب المادة: ${CFG.physAuthor}. خذ تسارع الجاذبية <span dir="ltr">g = ${ar(10)} m/s²</span> ما لم يذكر السؤال غير ذلك.`},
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
 <section class="band alt"><div class="wrap">${tr==='qudrat'?'<p class="small">أسئلة المقارنة خياراتها ثابتة: (أ) القيمة الأولى أكبر، (ب) القيمة الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</p>':''}${contactBox(tr)}</div></section>`;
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

flushSheet();
route();
}
