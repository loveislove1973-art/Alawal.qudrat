/**
 * قاعدة بيانات منصة الأول — Google Sheets
 * تستقبل بيانات الطلاب ونتائجهم من المنصة وتكتبها في هذا الجدول.
 *
 * طريقة التركيب (مرة واحدة):
 * 1) افتح Google Sheets بالحساب loveislove1973@gmail.com وأنشئ جدولاً جديداً باسم «قاعدة بيانات منصة الأول».
 * 2) من القائمة: الإضافات (Extensions) ← Apps Script، واحذف ما في المحرر والصق هذا الملف كله، ثم احفظ.
 * 3) نشر (Deploy) ← نشر جديد (New deployment) ← النوع: تطبيق ويب (Web app)
 *    - التنفيذ باسم (Execute as): أنا (Me)
 *    - من لديه حق الوصول (Who has access): أي شخص (Anyone)
 *    ثم «نشر» ووافق على الأذونات، وانسخ رابط تطبيق الويب (ينتهي بـ /exec).
 * 4) ضع الرابط في ملف js/app.js في السطر:  const CFG={sheetUrl:'الرابط هنا', ...
 */

const SHEETS = {
  log:      { name: 'السجل',     head: ['التاريخ والوقت', 'الحدث', 'اسم الطالب', 'الجوال', 'الصف أو المدرسة', 'المسار', 'الاختبار', 'الدرجة', 'النسبة ٪', 'المدة (دقيقة)', 'وحدات ضعيفة', 'الجهاز'] },
  students: { name: 'الطلاب',    head: ['الجوال', 'اسم الطالب', 'الصف أو المدرسة', 'أول دخول', 'آخر نشاط', 'عدد الاختبارات', 'آخر اختبار', 'آخر نتيجة ٪'] },
};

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

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const rows = Array.isArray(data.rows) ? data.rows : [data];
    rows.forEach(saveRow_);
    return ContentService.createTextOutput(JSON.stringify({ ok: true, n: rows.length })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function clean_(v) { return String(v == null ? '' : v).slice(0, 300).replace(/^[=+\-@]/, "'$&"); }

function saveRow_(r) {
  const now = new Date();
  // 1) السجل: كل حدث في صف
  sheet_('log').appendRow([now, clean_(r.event), clean_(r.name), r.phone ? "'" + clean_(r.phone) : '', clean_(r.cls), clean_(r.track), clean_(r.test), clean_(r.score), r.pct == null ? '' : Number(r.pct), r.minutes == null ? '' : Number(r.minutes), clean_(r.weak), clean_(r.device)]);
  // 2) الطلاب: صف واحد لكل رقم جوال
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

/** للتجربة من محرر Apps Script: شغّل هذه الدالة مرة وسيظهر صف تجريبي في الجدول */
function test() {
  saveRow_({ event: 'تجربة', name: 'طالب تجريبي', phone: '0500000000', cls: 'ثالث ثانوي', track: 'التحصيلي، الأحياء', test: 'الاختبار الأول', score: '20/30', pct: 67, minutes: 25 });
}
