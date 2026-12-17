/* منصة الأول في القدرات، القسم الكمي — منطق التطبيق */
{
/* ================= إعدادات ================= */
const CFG={whatsapp:'966566379404',author:'أ. السعيد محمد عبدالعزيز البيلي',authorRole:'مشرف القدرات والتحصيل الدراسي'};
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
const md=s=>ar(frac(s));
const pctCls=p=>p>=80?'b-ok':p>=60?'b-mid':'b-low';
const barColor=p=>p>=80?'var(--ok)':p>=60?'var(--warn)':'var(--bad)';
const fmt=s=>{s=Math.max(0,Math.round(s));return ar(String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'))};
const dstr=ts=>{try{return new Date(ts).toLocaleDateString('ar-SA-u-ca-gregory-nu-arab',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ar(new Date(ts).toLocaleDateString())}};
const testName=i=>'الاختبار '+(NUMW[i]||ar(i+1));

/* ================= التخزين على جهاز الطالب ================= */
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const save=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let DB=Object.assign({student:{name:'',cls:''},attempts:[]},load(LS,{}));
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
const tipOf=k=>TIPS[k]||'راجع أمثلة هذه المهارة في الكتاب وحلّ عليها تدريبات إضافية.';

/* ================= عرض السؤال ================= */
function fig(f){if(!f)return'';
  if(f.table){const rows=f.table;return `<div class="fig"><div class="scroll"><table>${rows.map((r,i)=>'<tr>'+r.map(c=>(i||f.noHead)?`<td>${md(c)}</td>`:`<th>${md(c)}</th>`).join('')+'</tr>').join('')}</table></div></div>`}
  if(f.img)return `<div class="fig"><img src="${esc(f.img)}" alt="${esc(f.alt||'شكل السؤال')}" data-zoom="1"></div>`;
  const g=window.FIGS&&FIGS[f];return g?`<div class="fig">${g()}</div>`:''}
const choicesOf=q=>q.compare?COMPARE:q.choices;
const qText=q=>`<p class="stem">${md(q.text)}</p>${q.compare?`<div class="cmp"><div><b>القيمة الأولى</b>${md(q.compare[0])}</div><div><b>القيمة الثانية</b>${md(q.compare[1])}</div></div>`:''}${fig(q.figure)}`;

/* ================= التحليل ================= */
function stats(){const at=DB.attempts;if(!at.length)return null;
  const pcts=at.map(a=>a.pct),avg=Math.round(pcts.reduce((a,b)=>a+b,0)/pcts.length),best=Math.max(...pcts);
  const agg=(key)=>{const m={};at.forEach(a=>a.items.forEach(it=>{const k=key(it);if(!k)return;(m[k]??=[0,0]);m[k][1]++;if(it.ok)m[k][0]++}));return Object.entries(m).map(([k,[c,n]])=>({k,c,n,p:Math.round(c/n*100)}))};
  const types=agg(it=>it.t).sort((a,b)=>a.p-b.p),cmp=agg(it=>it.c?'أسئلة المقارنة':null),skills=agg(it=>it.k).sort((a,b)=>a.p-b.p||b.n-a.n);
  const weak=skills.filter(s=>s.n>=2&&s.p<60),mid=skills.filter(s=>s.n>=2&&s.p>=60&&s.p<80),strong=skills.filter(s=>s.n>=2&&s.p>=80).sort((a,b)=>b.p-a.p);
  return{n:at.length,avg,best,last:at[at.length-1],types,cmp,skills,weak,mid,strong,done:new Set(at.map(a=>a.tid)).size}}
const bestOf=tid=>{const a=DB.attempts.filter(x=>x.tid===tid);return a.length?Math.max(...a.map(x=>x.pct)):null};
const bar=(label,c,n)=>{const p=n?Math.round(c/n*100):0;return `<div class="r"><span>${label}</span><div class="tr"><i style="width:${p}%;background:${barColor(p)}"></i></div><span>${ar(p)}٪ <small class="small">(${ar(c)}/${ar(n)})</small></span></div>`};

function reportText(){const s=stats(),st=DB.student;const L=[];
  L.push('📘 تقرير منصة الأول في القدرات (القسم الكمي)');
  L.push('الطالب: '+(st.name||'بدون اسم')+(st.cls?' ، '+st.cls:''));
  L.push('تاريخ التقرير: '+dstr(Date.now()));
  if(!s){L.push('لم يؤدِّ الطالب أي اختبار بعد.');return L.join('\n')}
  L.push('');L.push(`عدد مرات الاختبار: ${ar(s.n)} (اختبارات مختلفة: ${ar(s.done)} من ${ar(TESTS.length)})`);
  L.push(`متوسط النتائج: ${ar(s.avg)}٪ ، أفضل نتيجة: ${ar(s.best)}٪`);
  L.push('');L.push('آخر النتائج:');DB.attempts.slice(-6).reverse().forEach(a=>L.push(`• ${a.title}: ${ar(a.pct)}٪ (${ar(a.score)} من ${ar(a.total)}) ، ${dstr(a.ts)}`));
  L.push('');L.push('الأداء حسب المجال:');s.types.concat(s.cmp).forEach(t=>L.push(`• ${t.k}: ${ar(t.p)}٪`));
  L.push('');L.push('مهارات تحتاج إلى دعم: '+(s.weak.length?s.weak.map(x=>`${x.k} (${ar(x.p)}٪)`).join('، '):'لا توجد'));
  if(s.mid.length)L.push('مهارات تحتاج إلى تثبيت: '+s.mid.map(x=>`${x.k} (${ar(x.p)}٪)`).join('، '));
  if(s.strong.length)L.push('نقاط القوة: '+s.strong.slice(0,6).map(x=>x.k).join('، '));
  return L.join('\n')}
const waLink=()=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(reportText())}`;

/* ================= التوجيه ================= */
const VIEWS={home,tests,record,tools,exam:examView,result:resultView};
const TOOLSEC=['formulas','algebra','squares','convert','compare-tips','scratch'];
function route(){let h=location.hash.slice(1)||'home';
  if(h==='exam'&&!X)h='home';if(h==='result'&&!lastResult&&!DB.attempts.length)h='home';
  const sec=TOOLSEC.includes(h)?h:null;if(sec)h='tools';
  if(!VIEWS[h])h='home';
  document.body.classList.toggle('inexam',h==='exam');
  $('nav').hidden=false;$('xbar').hidden=h!=='exam';
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===h));
  clearInterval(tick);VIEWS[h]();
  if(sec)requestAnimationFrame(()=>$(sec+'-s')?.scrollIntoView());else if(h!=='exam')scrollTo(0,0)}
addEventListener('hashchange',route);
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};

/* ================= الرئيسية ================= */
function home(){const s=stats(),nm=DB.student.name;
  const next=TESTS.findIndex(t=>!DB.attempts.some(a=>a.tid===t.id));
  $('view').innerHTML=`
<section class="hero"><svg class="confetti" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true">${confetti()}</svg>
 <div class="wrap">
  <div>
   <span class="chip">سلسلة الأول في القدرات</span>
   <h1>اختبارات القدرات، القسم الكمي</h1>
   <p class="lead">${ar(TESTS.length)} اختبارات محاكية للاختبار المحوسب من بنوك أسئلة الأول: مؤقت، وتنقل بين الأسئلة، وتمييز للمراجعة، وقوانين هندسية أمامك طوال الاختبار، ثم تحليل لمهاراتك ونقاط ضعفك.</p>
   <div class="row">
    ${X?`<button class="gold" id="hResume">أكمل اختبارك الجاري</button>`:`<button class="gold" id="hStart">${next>=0?'ابدأ '+testName(next):'اختر اختباراً'}</button>`}
    <a class="btn" href="#record" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">سجل نتائجي</a>
   </div>
   <div class="credit"><img src="img/logo.png" alt="" width="54" height="54"><div><span>إعداد</span><b>${CFG.author}</b><span>${CFG.authorRole}</span></div></div>
  </div>
  <div class="mascot"><img class="m" src="img/mascot.svg" alt="فطين، تميمة سلسلة الأول: مصباح مبتسم يرتدي قبعة التخرج ووسام الرقم واحد"><span class="name">فطين</span></div>
 </div>
</section>
<section class="band"><div class="wrap">
 ${nm?`<h2>أهلاً ${esc(nm)}</h2>`:`<div class="card alt" style="margin-bottom:18px"><h3>اكتب اسمك ليُحفظ سجل نتائجك على هذا الجهاز</h3><div class="form"><label>اسم الطالب<input id="hName" autocomplete="name" placeholder="مثال: عبدالله محمد"></label><label>الصف أو المدرسة (اختياري)<input id="hCls"></label></div><div class="row" style="margin-top:10px"><button class="pri" id="hSave">حفظ</button></div></div>`}
 ${s?`<div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div><div class="stat"><b style="font-size:20px">${s.weak[0]?esc(s.weak[0].k):'لا يوجد بعد'}</b><span>أضعف مهارة حالياً</span></div></div>`:''}
</div></section>
<section class="band alt" style="padding-top:clamp(28px,4vw,48px)"><div class="wrap">
 <div class="row" style="justify-content:space-between"><h2>الاختبارات</h2><a href="#tests">عرض الكل</a></div>
 <div class="grid">${TESTS.map(testCard).join('')}</div>
</div></section>
<section class="band"><div class="wrap">
 <h2>أدوات الطالب</h2>
 <div class="tools">${[['ق','القوانين الهندسية','المساحات والمحيطات والزوايا والدائرة والمجسمات','formulas'],['ج','قوانين جبرية وإحصائية','الأسس والمتطابقات والنسبة والمتوسط','algebra'],['²','المربعات والمكعبات','جدول سريع من ١ إلى ٢٠ والجذور الشائعة','squares'],['٪','تحويل الكسور','كسر عادي، عشري، ونسبة مئوية','convert'],['؟','استراتيجية المقارنة','كيف تحسم أسئلة القيمتين','compare-tips'],['✎','المسودة','ارسم واحسب بإصبعك أو بالفأرة','scratch'],['📊','سجلي وتحليلي','نتائجك ونقاط ضعفك والتقرير','record']].map(([i,t,d,h])=>`<a class="tool" href="#${h}"><i>${i}</i><div><b>${t}</b><span>${d}</span></div></a>`).join('')}</div>
</div></section>`;
  $('hStart')&&($('hStart').onclick=()=>next>=0?startTest(next):go('tests'));
  $('hResume')&&($('hResume').onclick=()=>go('exam'));
  bindTestCards();
  if($('hSave'))$('hSave').onclick=()=>{const n=$('hName').value.trim();if(!n)return $('hName').focus();DB.student={name:n,cls:$('hCls').value.trim()};saveDB();home()};
}
function confetti(){let s='',c=['#f2b705','#ffffff','#8fb0ff','#f7d774'];for(let i=0;i<46;i++){const x=(i*263)%1200,y=(i*137)%500,r=(i%3)+2;s+=i%2?`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[i%4]}" opacity=".55"/>`:`<rect x="${x}" y="${y}" width="${r*2.4}" height="${r}" fill="${c[i%4]}" opacity=".5" transform="rotate(${i*23} ${x} ${y})"/>`}return s}
function testCard(t,i){const b=bestOf(t.id),n=t.questions.length;
  return `<div class="tcard"><span class="num">${ar(i+1)}</span><h3>${testName(i)}</h3><span class="meta">${esc(t.bank)} · ${ar(n)} سؤالاً · ${ar(t.minutes)} دقيقة</span>
  <span class="best ${b==null?'b-new':pctCls(b)}">${b==null?'جديد':'أفضل نتيجة '+ar(b)+'٪'}</span>
  <button class="${b==null?'pri':''}" data-t="${i}">${b==null?'ابدأ الاختبار':'أعد الاختبار'}</button></div>`}
function bindTestCards(){document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startTest(+b.dataset.t))}

/* ================= صفحة الاختبارات ================= */
function tests(){$('view').innerHTML=`<section class="band"><div class="wrap">
 ${X?`<div class="resume"><p>لديك ${esc(TESTS.find(t=>t.id===X.tid)?.title||'اختبار')} لم يكتمل بعد.</p><button class="gold" id="tResume">أكمل الاختبار</button></div>`:''}
 <h2>الاختبارات</h2><p class="small">كل اختبار مأخوذ من بنك أسئلة مختلف في سلسلة الأول. أسئلة المقارنة خياراتها ثابتة: (أ) القيمة الأولى أكبر، (ب) القيمة الثانية أكبر، (ج) متساويتان، (د) المعطيات غير كافية.</p>
 <div class="grid">${TESTS.map(testCard).join('')}</div></div></section>`;
  bindTestCards();$('tResume')&&($('tResume').onclick=()=>go('exam'))}

/* ================= الاختبار ================= */
let tick=null;
function startTest(i){const t=TESTS[i];if(!t)return;
  const begin=()=>{X={tid:t.id,cur:0,ans:{},flag:{},endAt:Date.now()+t.minutes*60000,screen:'exam',filter:'all'};saveX();go('exam')};
  if(X&&X.tid!==t.id)return modal(`<h3>لديك اختبار لم يكتمل</h3><p>إذا بدأت ${testName(i)} فسيُلغى الاختبار الجاري دون حفظ نتيجته.</p>`,[['رجوع'],['ابدأ الاختبار الجديد','pri',begin]]);
  if(X)return go('exam');
  modal(`<h3>${testName(i)}</h3><p>${ar(t.questions.length)} سؤالاً في ${ar(t.minutes)} دقيقة. يمكنك التنقل بين الأسئلة وتمييز ما تريد مراجعته، وينتهي الاختبار تلقائياً عند انتهاء الوقت.</p><p class="small">لوحة القوانين الهندسية ظاهرة بجانب الأسئلة طوال الاختبار.</p>`,[['رجوع'],['ابدأ الآن','pri',begin]])}
const curT=()=>TESTS.find(t=>t.id===X.tid);
const left=()=>(X.endAt-Date.now())/1000;
const status=i=>X.flag[i]?'f':X.ans[i]!=null?'a':'u';
function clock(){const l=left(),f=fmt(l);$('xTime').textContent=f;$('xClock').classList.toggle('low',l<300);const p=$('pTime');if(p){p.textContent=f;$('pT').classList.toggle('low',l<300)}}
function startTick(){clearInterval(tick);tick=setInterval(()=>{if(!X)return clearInterval(tick);if(left()<=0)return finish(true);clock()},1000)}
function examView(){const t=curT();if(!t){X=null;saveX();return go('home')}
  if(left()<=0)return finish(true);
  $('xTitle').textContent=t.title;clock();startTick();
  if(X.screen==='review')return reviewView(t);
  const N=t.questions.length,q=t.questions[X.cur],cs=choicesOf(q),wide=innerWidth>=1200;
  const nav=`<div class="nv"><div class="timer" id="pT"><small>الوقت المتبقي</small><b id="pTime">${fmt(left())}</b></div>
   <div class="legend"><span><i class="a-c"></i>تمت الإجابة</span><span><i class="u-c"></i>لم تتم الإجابة</span><span><i class="f-c"></i>مميز للمراجعة</span></div>
   <div class="qg">${t.questions.map((_,i)=>`<button data-q="${i}" class="${status(i)}-c ${i===X.cur?'cur':''}" aria-label="${'السؤال '+ar(i+1)}">${ar(i+1)}</button>`).join('')}</div>
   <div class="acts"><button class="g" id="bRev">المراجعة</button><button class="r" id="bEnd">إنهاء الاختبار</button><button class="w" id="bPad">المسودة</button></div></div>`;
  $('view').innerHTML=`<div class="exam"><section class="qa">
   <div class="qhead"><span>${'السؤال '+ar(X.cur+1)+' من '+ar(N)}</span><span class="tag">${q.compare?'مقارنة · ':''}${esc(q.type)}</span></div>
   ${X.flag[X.cur]?'<p class="fl">مميز للمراجعة</p>':''}
   ${qText(q)}
   <fieldset class="ch" role="radiogroup" aria-label="الخيارات">${cs.map((c,i)=>`<label class="${X.ans[X.cur]===i?'on':''}"><input type="radio" name="c" id="c${i}" value="${i}" ${X.ans[X.cur]===i?'checked':''}><span class="l">${LET[i]}</span><span>${md(c)}</span></label>`).join('')}</fieldset>
   <div class="qnav"><button class="pri" id="bNext">${X.cur<N-1?'التالي':'إلى المراجعة'}</button><button id="bPrev" ${X.cur?'':'disabled'}>السابق</button><span class="sp"></span><button id="bFlag">${X.flag[X.cur]?'إلغاء التمييز':'تمييز للمراجعة'}</button></div>
  </section>${wide?fxAside()+`<div class="side">${nav}</div>`:`<div class="side">${nav}${fxAside()}</div>`}</div>`;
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
  const at={tid:t.id,title:t.title,ts:Date.now(),score,total,pct:Math.round(score/total*100),sec:Math.round(sec),items};
  DB.attempts.push(at);saveDB();lastResult=DB.attempts.length-1;X=null;saveX();
  if(timeout)modal('<h3>انتهى الوقت</h3><p>انتهى وقت الاختبار وحُفظت إجاباتك تلقائياً.</p>',[['عرض النتيجة','pri']]);
  go('result')}

/* ================= النتيجة ================= */
function resultView(){const idx=lastResult??DB.attempts.length-1,a=DB.attempts[idx];if(!a)return go('home');
  const t=TESTS.find(x=>x.id===a.tid),ti=TESTS.indexOf(t);
  const grp=key=>{const m={};a.items.forEach(it=>{const k=key(it);if(!k)return;(m[k]??=[0,0]);m[k][1]++;if(it.ok)m[k][0]++});return Object.entries(m)};
  const types=grp(it=>it.t).concat(grp(it=>it.c?'أسئلة المقارنة':null)),skills=grp(it=>it.k).map(([k,[c,n]])=>({k,c,n,p:Math.round(c/n*100)})).filter(s=>s.p<100).sort((x,y)=>x.p-y.p);
  const msg=a.pct>=90?'أداء ممتاز، واصل!':a.pct>=75?'أداء جيد جداً':a.pct>=60?'أداء جيد، وتستطيع أفضل':'تحتاج إلى مزيد من التدريب';
  $('view').innerHTML=`<section class="band alt"><div class="wrap" style="max-width:1000px">
  <div class="card"><div class="score"><div class="ring" style="background:conic-gradient(${barColor(a.pct)} ${a.pct}%,var(--pane) 0)"><span>${ar(a.pct)}٪</span></div>
   <div style="flex:1;min-width:220px"><p class="small" style="margin:0">${esc(a.title)}${DB.student.name?' · '+esc(DB.student.name):''}</p><h2 style="font-size:clamp(28px,4vw,40px)">${msg}</h2>
   <p>${`أجبت إجابة صحيحة عن ${ar(a.score)} من ${ar(a.total)} سؤالاً، في ${fmt(a.sec)} دقيقة.`}</p>
   <div class="row"><a class="btn wa" href="${waLink()}" target="_blank" rel="noopener">إرسال التقرير عبر واتساب</a><a class="btn" href="#record">سجلي وتحليلي</a>${ti>=0?`<button id="rAgain">إعادة الاختبار</button>`:''}${TESTS[ti+1]?`<button class="pri" id="rNext">${testName(ti+1)}</button>`:''}</div></div></div>
   <div class="split" style="margin-top:22px"><div><h3>النتيجة حسب المجال</h3><div class="bars">${types.map(([k,[c,n]])=>bar(k,c,n)).join('')}</div></div>
   <div><h3>مهارات تحتاج مراجعة في هذا الاختبار</h3>${skills.length?`<div class="weak">${skills.slice(0,5).map(s=>`<div class="w ${s.p>=50?'m':''}"><b>${esc(s.k)}</b>أجبت صحيحاً عن ${ar(s.c)} من ${ar(s.n)}<div class="tip">${md(tipOf(s.k))}</div></div>`).join('')}</div>`:'<p>أجبت عن جميع الأسئلة إجابة صحيحة. ممتاز!</p>'}</div></div>
  </div>
  <h2 style="margin-top:28px">مراجعة الإجابات</h2>
  <div class="tabs"><button class="on" data-rf="all">الكل</button><button data-rf="no">الخاطئة وغير المجاب عنها</button></div>
  <div id="ansList">${t?t.questions.map((q,i)=>{const it=a.items[i]||{},cs=choicesOf(q),u=it.a;return `<div class="ans ${it.ok?'ok':'no'}" data-ok="${it.ok?1:0}"><p><b>${'السؤال '+ar(i+1)}</b> <span class="small">· ${esc(q.type)} · ${esc(q.skill||'')}</span></p>${qText(q)}
   <p>إجابتك: ${u==null?'<span class="st u">لم تُجب</span>':`<span class="st ${it.ok?'a':'u'}">${LET[u]}) ${md(cs[u])}</span>`} · الإجابة الصحيحة: <b>${LET[q.answer]}) ${md(cs[q.answer])}</b></p><p class="small">الحل: ${md(q.explain||'')}</p></div>`}).join(''):''}</div>
  </div></section>`;
  $('rAgain')&&($('rAgain').onclick=()=>startTest(ti));$('rNext')&&($('rNext').onclick=()=>startTest(ti+1));
  document.querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-rf]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#ansList .ans').forEach(e=>e.hidden=b.dataset.rf==='no'&&e.dataset.ok==='1')});
  bindZoom()}

/* ================= السجل ================= */
function record(){const s=stats(),st=DB.student;
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>سجلي وتحليل أدائي</h2><p class="small">يُحفظ هذا السجل على هذا الجهاز وهذا المتصفح فقط، ولا يُرسل إلى أي جهة إلا إذا أرسلت التقرير بنفسك.</p>
  <div class="card alt"><div class="form"><label>اسم الطالب<input id="sName" value="${esc(st.name)}" autocomplete="name"></label><label>الصف أو المدرسة (اختياري)<input id="sCls" value="${esc(st.cls)}"></label></div>
   <div class="row" style="margin-top:12px"><a class="btn wa" id="sWa" href="${waLink()}" target="_blank" rel="noopener">إرسال التقرير عبر واتساب</a><button id="sCopy">نسخ التقرير</button><span class="small" id="sMsg"></span></div>
   <p class="small" style="margin:8px 0 0">يُفتح واتساب برسالة جاهزة إلى الرقم ${ar('+'+CFG.whatsapp)}، وتضغط أنت زر الإرسال.</p></div>
  ${!s?`<div class="card" style="margin-top:18px;text-align:center"><img src="img/mascot.svg" alt="" width="140"><h3>لا توجد نتائج بعد</h3><p>ابدأ أول اختبار، وسيظهر هنا تحليل مهاراتك ونقاط ضعفك.</p><a class="btn pri" href="#tests">اذهب إلى الاختبارات</a></div>`:`
  <div class="stats"><div class="stat"><b>${ar(s.n)}</b><span>مرات اختبار</span></div><div class="stat"><b>${ar(s.done)} / ${ar(TESTS.length)}</b><span>اختبارات مختلفة</span></div><div class="stat"><b>${ar(s.avg)}٪</b><span>متوسط النتائج</span></div><div class="stat"><b>${ar(s.best)}٪</b><span>أفضل نتيجة</span></div></div>
  <div class="split"><div class="card"><h3>تطور النتائج</h3><div class="prog">${DB.attempts.slice(-12).map(a=>`<div title="${esc(a.title)}"><b>${ar(a.pct)}٪</b><i style="height:${Math.max(4,a.pct)}%;background:${barColor(a.pct)}"></i><span>${ar(TESTS.findIndex(t=>t.id===a.tid)+1)}</span></div>`).join('')}</div><p class="small">رقم الاختبار أسفل كل عمود، لآخر ${ar(Math.min(12,s.n))} محاولات.</p></div>
   <div class="card"><h3>الأداء حسب المجال</h3><div class="bars">${s.types.concat(s.cmp).map(x=>bar(x.k,x.c,x.n)).join('')}</div></div></div>
  <div class="split" style="margin-top:20px"><div class="card"><h3>نقاط الضعف: مهارات تحتاج إلى دعم</h3>${s.weak.length||s.mid.length?`<div class="weak">${s.weak.map(x=>`<div class="w"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ (${ar(x.c)} من ${ar(x.n)})<div class="tip">${md(tipOf(x.k))}</div></div>`).join('')}${s.mid.map(x=>`<div class="w m"><b>${esc(x.k)}</b>نسبة الإتقان ${ar(x.p)}٪ تحتاج تثبيتاً<div class="tip">${md(tipOf(x.k))}</div></div>`).join('')}</div>`:'<p>لا توجد نقاط ضعف واضحة حتى الآن. استمر!</p>'}</div>
   <div class="card"><h3>نقاط القوة</h3>${s.strong.length?`<div class="row">${s.strong.map(x=>`<span class="st a">${esc(x.k)} ${ar(x.p)}٪</span>`).join('')}</div>`:'<p class="small">تظهر هنا المهارات التي تتقنها (٨٠٪ فأكثر في سؤالين على الأقل).</p>'}</div></div>
  <div class="card" style="margin-top:20px"><h3>جميع المهارات</h3><div class="scroll"><table class="skills"><tr><th>المهارة</th><th>الصحيح</th><th>النسبة</th><th>الحالة</th></tr>${s.skills.map(x=>`<tr><td>${esc(x.k)}</td><td>${ar(x.c)} من ${ar(x.n)}</td><td>${ar(x.p)}٪</td><td><span class="st ${x.n<2?'f':x.p>=80?'a':x.p>=60?'f':'u'}">${x.n<2?'بيانات قليلة':x.p>=80?'متقنة':x.p>=60?'تحتاج تثبيتاً':'تحتاج دعماً'}</span></td></tr>`).join('')}</table></div></div>
  <div class="card" style="margin-top:20px"><h3>سجل المحاولات</h3><div class="scroll"><table class="rv"><tr><th>الاختبار</th><th>التاريخ</th><th>النتيجة</th><th>الوقت</th><th></th></tr>${DB.attempts.map((a,i)=>`<tr><td>${esc(a.title)}</td><td>${dstr(a.ts)}</td><td><span class="st ${a.pct>=80?'a':a.pct>=60?'f':'u'}">${ar(a.pct)}٪</span> <span class="small">(${ar(a.score)}/${ar(a.total)})</span></td><td>${fmt(a.sec)}</td><td><button data-v="${i}" style="min-height:38px;padding:4px 12px">التفاصيل</button></td></tr>`).reverse().join('')}</table></div>
   <div class="row" style="margin-top:14px"><button id="sClear" style="color:var(--bad)">مسح السجل</button></div></div>`}
  </div></section>`;
  const upd=()=>{DB.student={name:$('sName').value.trim(),cls:$('sCls').value.trim()};saveDB();$('sWa').href=waLink()};
  $('sName').oninput=upd;$('sCls').oninput=upd;
  $('sWa').onclick=e=>{if(!DB.student.name){e.preventDefault();$('sMsg').textContent='اكتب اسمك أولاً ليظهر في التقرير.';$('sName').focus()}};
  $('sCopy').onclick=async()=>{try{await navigator.clipboard.writeText(reportText());$('sMsg').textContent='نُسخ التقرير.'}catch(e){modal(`<h3>نص التقرير</h3><textarea style="width:100%;height:280px;font:inherit" readonly>${esc(reportText())}</textarea>`,[['إغلاق']])}};
  document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{lastResult=+b.dataset.v;go('result')});
  $('sClear')&&($('sClear').onclick=()=>modal('<h3>مسح السجل؟</h3><p>ستُحذف جميع نتائجك المحفوظة على هذا الجهاز نهائياً.</p>',[['رجوع'],['مسح السجل','pri',()=>{DB.attempts=[];saveDB();lastResult=null;record()}]]))}

/* ================= الأدوات ================= */
function tools(){const sq=[...Array(20)].map((_,i)=>i+1),cu=[...Array(10)].map((_,i)=>i+1);
  const conv=[['1/2','0.5','50'],['1/3','0.333...','33.3'],['2/3','0.666...','66.7'],['1/4','0.25','25'],['3/4','0.75','75'],['1/5','0.2','20'],['2/5','0.4','40'],['1/6','0.1666...','16.7'],['1/8','0.125','12.5'],['3/8','0.375','37.5'],['5/8','0.625','62.5'],['1/9','0.111...','11.1'],['1/10','0.1','10'],['1/20','0.05','5'],['1/25','0.04','4'],['1/50','0.02','2']];
  $('view').innerHTML=`<section class="band"><div class="wrap">
  <h2>أدوات الطالب</h2>
  <div class="row" style="margin-bottom:18px">${[['formulas','القوانين الهندسية'],['algebra','الجبر والإحصاء'],['squares','المربعات والمكعبات'],['convert','تحويل الكسور'],['compare-tips','استراتيجية المقارنة'],['scratch','المسودة']].map(([h,t])=>`<a class="btn" href="#${h}">${t}</a>`).join('')}</div>
  <div class="card" id="formulas-s"><h3>القوانين الهندسية</h3><div class="split">${FORMULAS.map(([h,l])=>`<div><h3 style="font-size:17px;color:var(--acc)">${h}</h3><table class="ftab">${l.map(([a,b])=>`<tr><td>${md(a)}</td><td>${md(b)}</td></tr>`).join('')}</table></div>`).join('')}</div></div>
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

route();
}
