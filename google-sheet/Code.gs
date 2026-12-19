/**
 * قاعدة بيانات منصة الأول (Google Sheets)
 * تستقبل بيانات الطلاب ونتائجهم من المنصة، وتتحقق من دخول المشرف والمدربين.
 *
 * التركيب أول مرة:
 * 1) افتح Google Sheets بالحساب loveislove1973@gmail.com وأنشئ جدولاً باسم «قاعدة بيانات منصة الأول».
 * 2) الإضافات (Extensions) ← Apps Script، احذف ما في المحرر والصق هذا الملف كله، ثم احفظ.
 * 3) نشر (Deploy) ← نشر جديد (New deployment) ← النوع: تطبيق ويب (Web app)
 *    التنفيذ باسم: أنا (Me)، ومن لديه حق الوصول: أي شخص (Anyone)، ثم «نشر» ووافق على الأذونات.
 * 4) انسخ رابط تطبيق الويب (ينتهي بـ /exec) وضعه في js/app.js في  sheetUrl:'الرابط هنا'
 *
 * التحديث (إذا كان السكربت منشوراً من قبل):
 * 1) الصق هذا الملف مكان القديم واحفظ.
 * 2) نشر ← إدارة عمليات النشر (Manage deployments) ← القلم ← الإصدار: إصدار جديد (New version) ← نشر.
 *    بهذه الطريقة يبقى الرابط كما هو ولا تحتاج تعديل app.js.
 *
 * حساب المشرف: أعد تحميل الجدول، ثم من القائمة «منصة الأول» اختر «إنشاء حساب المشرف أو تغيير كلمة مروره».
 * بعدها يضيف المشرف المدربين من صفحة «دخول المشرفين والمدربين» في المنصة.
 * الشروحات: يضيفها المشرف أو المدرب من لوحته في المنصة (رابط فيديو YouTube، ويُفضَّل «غير مدرج»)، وتُحفظ في ورقة «الشروحات».
 * كلمات المرور تُحفظ مشفرة في ورقة «المستخدمون»، ولا يُكتب منها شيء في ملفات المنصة على GitHub.
 */

const SHEETS = {
  log:      { name: 'السجل',     head: ['التاريخ والوقت', 'الحدث', 'اسم الطالب', 'الجوال', 'الصف أو المدرسة', 'المسار', 'الاختبار', 'الدرجة', 'النسبة ٪', 'المدة (دقيقة)', 'وحدات ضعيفة', 'الجهاز'] },
  students: { name: 'الطلاب',    head: ['الجوال', 'اسم الطالب', 'الصف أو المدرسة', 'أول دخول', 'آخر نشاط', 'عدد الاختبارات', 'آخر اختبار', 'آخر نتيجة ٪'] },
  lessons:  { name: 'الشروحات',   head: ['المعرف', 'المادة', 'الوحدة أو الفصل', 'عنوان الدرس', 'رابط الفيديو', 'الترتيب', 'أضافه', 'تاريخ الإضافة'] },
  users:    { name: 'المستخدمون', head: ['اسم المستخدم', 'الاسم', 'الدور', 'المواد', 'الحالة', 'الملح', 'كلمة المرور (مشفرة)', 'تاريخ الإضافة', 'آخر دخول', 'الجوال', 'كلمة مرور مؤقتة', 'يظهر في الرئيسية'] },
};
const LS = { id: 0, track: 1, unit: 2, title: 3, url: 4, order: 5, by: 6, created: 7 };
const U = { user: 0, name: 1, role: 2, tracks: 3, active: 4, salt: 5, hash: 6, created: 7, last: 8, phone: 9, temp: 10, show: 11 };
const ADMIN = 'مشرف', COACH = 'مدرب', ON = 'نشط', OFF = 'موقوف';
const SESSION_SEC = 6 * 3600;   // مدة الجلسة: ست ساعات من آخر استخدام
const MAX_FAILS = 5;            // بعد خمس محاولات خاطئة يُقفل الحساب عشر دقائق
const RESULT_ROWS = 5000;       // عدد صفوف السجل الأخيرة التي تُقرأ للوحة النتائج

function sheet_(key) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const def = SHEETS[key];
  let sh = ss.getSheetByName(def.name);
  if (!sh) {
    sh = ss.insertSheet(def.name);
    sh.appendRow(def.head);
    sh.getRange(1, 1, 1, def.head.length).setFontWeight('bold').setBackground('#16285f').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
  }
  return sh;
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return json_({ ok: true }); }

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents || '{}'); } catch (err) { return json_({ ok: false, error: 'طلب غير صالح' }); }
  if (data.action) {
    try { return json_(api_(data)); } catch (err) { return json_({ ok: false, error: String(err.message || err) }); }
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const rows = Array.isArray(data.rows) ? data.rows : [data];
    rows.forEach(saveRow_);
    return json_({ ok: true, n: rows.length });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function clean_(v) { return String(v == null ? '' : v).slice(0, 300).replace(/^[=+\-@]/, "'$&"); }

function saveRow_(r) {
  const now = new Date();
  // السجل: كل حدث في صف
  sheet_('log').appendRow([now, clean_(r.event), clean_(r.name), r.phone ? "'" + clean_(r.phone) : '', clean_(r.cls), clean_(r.track), clean_(r.test), clean_(r.score), r.pct == null ? '' : Number(r.pct), r.minutes == null ? '' : Number(r.minutes), clean_(r.weak), clean_(r.device)]);
  // الطلاب: صف واحد لكل رقم جوال
  if (!r.phone) return;
  const sh = sheet_('students');
  const phone = clean_(r.phone);
  const last = sh.getLastRow();
  let rowIdx = -1;
  if (last > 1) {
    const phones = sh.getRange(2, 1, last - 1, 1).getDisplayValues().map(x => x[0]);
    const i = phones.indexOf(phone);
    if (i >= 0) rowIdx = i + 2;
  }
  const isResult = String(r.event || '').indexOf('نتيجة') === 0;
  if (rowIdx < 0) {
    sh.appendRow([phone, clean_(r.name), clean_(r.cls), now, now, isResult ? 1 : 0, isResult ? clean_(r.track) + ' · ' + clean_(r.test) : '', isResult ? Number(r.pct) : '']);
    sh.getRange(sh.getLastRow(), 1).setNumberFormat('@').setValue(phone);
  } else {
    sh.getRange(rowIdx, 2, 1, 2).setValues([[clean_(r.name), clean_(r.cls)]]);
    sh.getRange(rowIdx, 5).setValue(now);
    if (isResult) {
      const n = Number(sh.getRange(rowIdx, 6).getValue() || 0) + 1;
      sh.getRange(rowIdx, 6, 1, 3).setValues([[n, clean_(r.track) + ' · ' + clean_(r.test), Number(r.pct)]]);
    }
  }
}

/* ---------------- المستخدمون وكلمات المرور ---------------- */

function hash_(pass, salt) {
  let h = salt + '|' + pass;
  for (let i = 0; i < 2000; i++) {
    h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + pass, Utilities.Charset.UTF_8));
  }
  return h;
}
function newSalt_() { return Utilities.getUuid().replace(/-/g, ''); }

function users_() {
  const sh = sheet_('users');
  const head = SHEETS.users.head;
  if (sh.getLastColumn && sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#16285f').setFontColor('#ffffff');
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, SHEETS.users.head.length).getValues().map((r, i) => ({ row: i + 2, r: r }));
}
function findUser_(username) {
  const u = String(username || '').trim().toLowerCase();
  return users_().find(x => String(x.r[U.user]).trim().toLowerCase() === u) || null;
}
function pub_(r) {
  return {
    username: String(r[U.user]), name: String(r[U.name]), role: String(r[U.role]),
    tracks: String(r[U.tracks] || '').split('|').filter(String),
    active: String(r[U.active]) !== OFF,
    phone: String(r[U.phone] || '').replace(/^'/, ''),
    mustChange: String(r[U.temp] || '') === 'نعم',
    show: String(r[U.show] || '') !== 'لا',
    last: r[U.last] instanceof Date ? Utilities.formatDate(r[U.last], Session.getScriptTimeZone(), 'yyyy/MM/dd HH:mm') : String(r[U.last] || ''),
  };
}

function session_(token) {
  if (!token) throw new Error('انتهت الجلسة، سجّل الدخول من جديد');
  const cache = CacheService.getScriptCache();
  const user = cache.get('s:' + token);
  if (!user) throw new Error('انتهت الجلسة، سجّل الدخول من جديد');
  const u = findUser_(user);
  if (!u || String(u.r[U.active]) === OFF) { cache.remove('s:' + token); throw new Error('هذا الحساب موقوف'); }
  cache.put('s:' + token, user, SESSION_SEC);
  return u;
}

function api_(d) {
  // صاحب كلمة المرور المؤقتة لا يصل إلى شيء قبل أن يغيّرها
  if (['saveUser', 'deleteUser', 'users', 'results', 'saveLesson', 'deleteLesson'].indexOf(d.action) >= 0) {
    const u = session_(d.token);
    if (String(u.r[U.temp] || '') === 'نعم') throw new Error('غيّر كلمة المرور المؤقتة أولاً');
  }
  switch (d.action) {
    case 'login': return login_(d);
    case 'lessons': return { ok: true, lessons: lessons_() };
    case 'team': return { ok: true, team: team_() };
    case 'deleteUser': return deleteUser_(session_(d.token), String(d.username || ''));
    case 'saveLesson': return saveLesson_(session_(d.token), d.lesson || {});
    case 'deleteLesson': return deleteLesson_(session_(d.token), String(d.id || ''));
    case 'logout': CacheService.getScriptCache().remove('s:' + d.token); return { ok: true };
    case 'me': return { ok: true, user: pub_(session_(d.token).r) };
    case 'results': return results_(session_(d.token));
    case 'users': return listUsers_(session_(d.token));
    case 'saveUser': return saveUser_(session_(d.token), d.user || {});
    case 'password': return changePass_(session_(d.token), d);
  }
  return { ok: false, error: 'طلب غير معروف' };
}

function login_(d) {
  const name = String(d.username || '').trim().toLowerCase();
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get('f:' + name) || 0);
  if (fails >= MAX_FAILS) return { ok: false, error: 'محاولات كثيرة خاطئة. انتظر عشر دقائق ثم حاول مرة أخرى' };
  const u = findUser_(name);
  if (!u || hash_(String(d.password || ''), String(u.r[U.salt])) !== String(u.r[U.hash])) {
    cache.put('f:' + name, String(fails + 1), 600);
    return { ok: false, error: 'اسم المستخدم أو كلمة المرور غير صحيحة' };
  }
  if (String(u.r[U.active]) === OFF) return { ok: false, error: 'هذا الحساب موقوف. تواصل مع مشرف المنصة' };
  cache.remove('f:' + name);
  const token = newSalt_() + newSalt_();
  cache.put('s:' + token, String(u.r[U.user]), SESSION_SEC);
  sheet_('users').getRange(u.row, U.last + 1).setValue(new Date());
  return { ok: true, token: token, user: pub_(u.r) };
}

function results_(u) {
  const role = String(u.r[U.role]);
  const allowed = String(u.r[U.tracks] || '').split('|').filter(String);
  const sh = sheet_('log');
  const last = sh.getLastRow();
  if (last < 2) return { ok: true, rows: [] };
  const from = Math.max(2, last - RESULT_ROWS + 1);
  const vals = sh.getRange(from, 1, last - from + 1, 11).getDisplayValues();
  const rows = [];
  for (let i = vals.length - 1; i >= 0; i--) {
    const v = vals[i];
    if (String(v[1]).indexOf('نتيجة') !== 0) continue;
    if (role !== ADMIN && allowed.indexOf(v[5]) < 0) continue;
    rows.push({ time: v[0], event: v[1], name: v[2], phone: v[3], cls: v[4], track: v[5], test: v[6], score: v[7], pct: v[8], minutes: v[9], weak: v[10] });
  }
  return { ok: true, rows: rows };
}

function admin_(u) { if (String(u.r[U.role]) !== ADMIN) throw new Error('هذه الصفحة للمشرف فقط'); }

function listUsers_(u) {
  admin_(u);
  return { ok: true, users: users_().map(x => pub_(x.r)) };
}

function saveUser_(me, v) {
  admin_(me);
  const username = String(v.username || '').trim();
  if (!/^[A-Za-z0-9._-]{3,30}$/.test(username)) throw new Error('اسم المستخدم من 3 إلى 30 حرفاً إنجليزياً أو رقماً، بدون مسافات');
  const name = String(v.name || '').trim().slice(0, 80);
  if (!name) throw new Error('اكتب اسم المستخدم كما يظهر في المنصة');
  const role = v.role === ADMIN ? ADMIN : COACH;
  const tracks = (Array.isArray(v.tracks) ? v.tracks : []).map(String).filter(String);
  if (role === COACH && !tracks.length) throw new Error('اختر مادة واحدة على الأقل للمدرب');
  const pass = String(v.password || '');
  let phone = String(v.phone || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '').replace(/^(00966|966)/, '');
  if (/^5\d{8}$/.test(phone)) phone = '0' + phone;
  if (phone && !/^05\d{8}$/.test(phone)) throw new Error('رقم الجوال يبدأ بـ 05 ويتكون من 10 أرقام');
  if (pass && pass.length < 6) throw new Error('كلمة المرور 6 أحرف على الأقل');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_('users');
    const ex = findUser_(username);
    if (v.isNew && ex) throw new Error('اسم المستخدم موجود من قبل');
    if (!v.isNew && !ex) throw new Error('المستخدم غير موجود');
    const self = ex && ex.row === me.row;
    if (self && (role !== ADMIN || v.active === false)) throw new Error('لا يمكنك إيقاف حسابك أو تغيير دورك');
    if (!ex && !pass) throw new Error('اكتب كلمة مرور للمستخدم الجديد');
    const r = ex ? ex.r.slice() : [username, '', '', '', ON, '', '', new Date(), '', '', ''];
    while (r.length < SHEETS.users.head.length) r.push('');
    r[U.phone] = phone ? "'" + phone : '';
    r[U.show] = v.show === false ? 'لا' : '';
    r[U.name] = clean_(name); r[U.role] = role; r[U.tracks] = clean_(tracks.join('|')); r[U.active] = v.active === false ? OFF : ON;
    if (pass) { r[U.salt] = newSalt_(); r[U.hash] = hash_(pass, r[U.salt]); r[U.temp] = self ? '' : 'نعم'; }
    if (ex) sh.getRange(ex.row, 1, 1, r.length).setValues([r]); else sh.appendRow(r);
    return { ok: true, user: pub_(r) };
  } finally {
    lock.releaseLock();
  }
}

// المدربون النشطون للصفحة الرئيسية: الاسم والمواد فقط
function team_() {
  return users_().filter(x => String(x.r[U.role]) === COACH && String(x.r[U.active]) !== OFF && String(x.r[U.show] || '') !== 'لا')
    .map(x => ({ name: String(x.r[U.name]), tracks: String(x.r[U.tracks] || '').split('|').filter(String) }));
}

function deleteUser_(me, username) {
  admin_(me);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ex = findUser_(username);
    if (!ex) return { ok: true };
    if (ex.row === me.row) throw new Error('لا يمكنك حذف حسابك');
    sheet_('users').deleteRow(ex.row);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function changePass_(me, d) {
  if (hash_(String(d.old || ''), String(me.r[U.salt])) !== String(me.r[U.hash])) throw new Error('كلمة المرور الحالية غير صحيحة');
  const p = String(d.password || '');
  if (p.length < 6) throw new Error('كلمة المرور 6 أحرف على الأقل');
  const salt = newSalt_();
  if (p === String(d.old || '')) throw new Error('اختر كلمة مرور جديدة غير المؤقتة');
  const sh = sheet_('users');
  sh.getRange(me.row, U.salt + 1, 1, 2).setValues([[salt, hash_(p, salt)]]);
  sh.getRange(me.row, U.temp + 1).setValue('');
  return { ok: true };
}

/* ---------------- الشروحات (فيديوهات YouTube) ---------------- */

// يقبل روابط youtube.com/watch?v= و youtu.be/ و /shorts/ و /embed/ أو المعرف وحده
function ytId_(url) {
  const s = String(url || '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}

function lessonRows_() {
  const sh = sheet_('lessons');
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, SHEETS.lessons.head.length).getValues().map((r, i) => ({ row: i + 2, r: r }));
}

function lessons_() {
  return lessonRows_().filter(x => x.r[LS.id] && ytId_(x.r[LS.url])).map(x => ({
    id: String(x.r[LS.id]), track: String(x.r[LS.track]), unit: String(x.r[LS.unit] || ''), title: String(x.r[LS.title]),
    video: ytId_(x.r[LS.url]), order: Number(x.r[LS.order]) || 0, by: String(x.r[LS.by] || ''),
  })).sort((a, b) => a.order - b.order);
}

function canTrack_(u, track) {
  if (String(u.r[U.role]) === ADMIN) return true;
  return String(u.r[U.tracks] || '').split('|').indexOf(track) >= 0;
}

function saveLesson_(me, v) {
  const track = String(v.track || '').trim();
  if (!track) throw new Error('اختر المادة');
  if (!canTrack_(me, track)) throw new Error('لا تملك صلاحية إضافة شروحات لهذه المادة');
  const title = String(v.title || '').trim().slice(0, 150);
  if (!title) throw new Error('اكتب عنوان الدرس');
  const vid = ytId_(v.url);
  if (!vid) throw new Error('رابط YouTube غير صحيح. انسخ رابط الفيديو من زر «مشاركة» في YouTube');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_('lessons');
    let ex = null;
    if (v.id) {
      ex = lessonRows_().find(x => String(x.r[LS.id]) === String(v.id));
      if (!ex) throw new Error('الدرس غير موجود، ربما حُذف');
      if (!canTrack_(me, String(ex.r[LS.track]))) throw new Error('لا تملك صلاحية تعديل هذا الدرس');
    }
    const r = ex ? ex.r.slice() : [Utilities.getUuid().slice(0, 8), '', '', '', '', 0, String(me.r[U.name]), new Date()];
    r[LS.track] = clean_(track); r[LS.unit] = clean_(String(v.unit || '').trim().slice(0, 100)); r[LS.title] = clean_(title);
    r[LS.url] = 'https://youtu.be/' + vid; r[LS.order] = Number(v.order) || 0;
    if (ex) sh.getRange(ex.row, 1, 1, r.length).setValues([r]); else sh.appendRow(r);
    return { ok: true, id: String(r[LS.id]) };
  } finally {
    lock.releaseLock();
  }
}

function deleteLesson_(me, id) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ex = lessonRows_().find(x => String(x.r[LS.id]) === id);
    if (!ex) return { ok: true };
    if (!canTrack_(me, String(ex.r[LS.track]))) throw new Error('لا تملك صلاحية حذف هذا الدرس');
    sheet_('lessons').deleteRow(ex.row);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- قائمة الجدول وحساب المشرف ---------------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('منصة الأول')
    .addItem('إنشاء حساب المشرف أو تغيير كلمة مروره', 'setupAdmin')
    .addToUi();
}

function setupAdmin() {
  const ui = SpreadsheetApp.getUi();
  const a = ui.prompt('حساب المشرف', 'اكتب اسم المستخدم بالإنجليزية (مثل: admin)', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  const username = a.getResponseText().trim();
  if (!/^[A-Za-z0-9._-]{3,30}$/.test(username)) return ui.alert('اسم المستخدم من 3 إلى 30 حرفاً إنجليزياً أو رقماً، بدون مسافات');
  const b = ui.prompt('حساب المشرف', 'اكتب كلمة المرور (6 أحرف على الأقل)', ui.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== ui.Button.OK) return;
  const pass = b.getResponseText();
  if (pass.length < 6) return ui.alert('كلمة المرور 6 أحرف على الأقل');
  const sh = sheet_('users');
  const ex = findUser_(username);
  const salt = newSalt_();
  const r = ex ? ex.r.slice() : [username, 'مشرف المنصة', ADMIN, '', ON, '', '', new Date(), '', '', ''];
  while (r.length < SHEETS.users.head.length) r.push('');
  r[U.temp] = '';
  r[U.role] = ADMIN; r[U.active] = ON; r[U.salt] = salt; r[U.hash] = hash_(pass, salt);
  if (ex) sh.getRange(ex.row, 1, 1, r.length).setValues([r]); else sh.appendRow(r);
  ui.alert('تم حفظ حساب المشرف «' + username + '». ادخل به من صفحة «دخول المشرفين والمدربين» في المنصة.');
}

/** للتجربة من محرر Apps Script: شغّل هذه الدالة مرة وسيظهر صف تجريبي في الجدول */
function test() {
  saveRow_({ event: 'تجربة', name: 'طالب تجريبي', phone: '0500000000', cls: 'ثالث ثانوي', track: 'التحصيلي، الأحياء', test: 'الاختبار الأول', score: '20/30', pct: 67, minutes: 25 });
}
