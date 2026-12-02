/**
 * مزرعة الملاك ميخائيل – ديروط
 * سكريبت الشيت: بيشتغل كـ API للأب.
 *
 * التركيب:
 * 1) من الشيت: Extensions ← Apps Script، والصق الملف ده مكان الكود الموجود.
 * 2) ارجع للشيت واعمل Refresh، هتلاقي قايمة "الأب" فوق ← "تحديد الكود السري".
 * 3) من Apps Script: Deploy ← New deployment ← Web app
 *    Execute as: Me    ،   Who has access: Anyone
 * 4) انسخ لينك الـ Web app وحطه في الأب أول مرة.
 */

const SH = {
  dash: 'الرئيسية',
  journal: 'اليومية',
  moves: 'حركات الشركاء',
  sales: 'المبيعات',
  assets: 'الأصول',
  hosha: 'الحوش',
  items: 'البنود',
  suppliers: 'الموردين',
  settings: 'الإعدادات',
  stockMoves: 'حركة المخزن',
  products: 'الأصناف',
  supplierPay: 'سداد الموردين',
  budget: 'البادجيت',
};

// ===================== قايمة الشيت =====================
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('الأب')
    .addItem('تحديد الكود السري', 'setAppKey')
    .addItem('تشغيل التسريع التلقائي', 'enableWarmUp')
    .addItem('تحديث بيانات الأب الآن', 'refreshApp')
    .addToUi();
}

function setAppKey() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('الكود السري للأب', 'اكتب كود من ٦ حروف أو أرقام على الأقل. أي حد هيستخدم الأب محتاج الكود ده.', ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  const key = String(res.getResponseText()).trim();
  if (key.length < 6) { ui.alert('الكود لازم يكون ٦ حروف أو أرقام على الأقل.'); return; }
  PropertiesService.getScriptProperties().setProperty('APP_KEY', key);
  ui.alert('تم حفظ الكود السري.');
}

// ===================== التسريع =====================
// الردود بتتحفظ في الكاش لحد ما حد يسجّل حركة جديدة، فالقراية بتبقى سريعة.
const READ_KEYS = ['dashboard', 'journal', 'partners', 'all', 'stock', 'assets', 'suppliers', 'budget'];
function cache_() { return CacheService.getScriptCache(); }
function cached_(key, ttl, build) {
  const c = cache_(), hit = c.get(key);
  if (hit) return JSON.parse(hit);
  const val = build();
  try { c.put(key, JSON.stringify(val), ttl); } catch (e) { /* أكبر من حد الكاش */ }
  return val;
}
function clearCache_() {
  const names = sh_(SH.hosha).getRange('A2:A9').getValues().map(r => 'hosha_' + r[0]);
  cache_().removeAll(READ_KEYS.concat(names, ['config']));
}
function getAll_() {
  return { dashboard: cached_('dashboard', 21600, getDashboard_), journal: cached_('journal', 21600, () => getRecent_(0)), partners: cached_('partners', 21600, getPartners_), stock: cached_('stock', 21600, getStock_) };
}

/** أي تعديل بإيدك في الشيت بيمسح الكاش، عشان الأب يعرض الأرقام الجديدة. */
function onEdit() { try { clearCache_(); } catch (e) { /* ignore */ } }

/** بيتشغل أوتوماتيك كل ١٠ دقايق: بيجهّز الأرقام ويخلّي السكريبت صاحي. */
function warmUp() { clearCache_(); getAll_(); cached_('config', 21600, getConfig_); }

/** من قايمة "الأب": بيحدّث بيانات الأب فوراً بعد أي تعديل أو استيراد. */
function refreshApp() {
  warmUp();
  try { SpreadsheetApp.getUi().alert('بيانات الأب اتحدثت.'); } catch (e) { /* من المحرر */ }
}

function enableWarmUp() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'warmUp').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('warmUp').timeBased().everyMinutes(10).create();
  warmUp();
  try { SpreadsheetApp.getUi().alert('تم تشغيل التسريع التلقائي.'); } catch (e) { /* من المحرر */ }
}

// ===================== نقطة الدخول =====================
function doGet(e) {
  return handle_(e.parameter || {}, null);
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents || '{}'); } catch (err) { return out_({ ok: false, error: 'بيانات مش مفهومة' }); }
  return handle_(body, body.data || {});
}

function handle_(p, data) {
  try {
    const key = PropertiesService.getScriptProperties().getProperty('APP_KEY');
    if (!key) return out_({ ok: false, error: 'لسه ما اتحددش كود سري من الشيت (قايمة الأب)' });
    if (String(p.key || '') !== key) return out_({ ok: false, error: 'الكود السري غلط', auth: false });

    const a = p.action;
    let result;
    if (data === null) {
      if (a === 'ping') result = { pong: true };
      else if (a === 'config') result = cached_('config', 21600, getConfig_);
      else if (a === 'all') result = getAll_();
      else if (a === 'dashboard') result = cached_('dashboard', 21600, getDashboard_);
      else if (a === 'journal') result = cached_('journal', 21600, () => getRecent_(0));
      else if (a === 'hosha') result = cached_('hosha_' + p.name, 21600, () => getHosha_(p.name));
      else if (a === 'partners') result = cached_('partners', 21600, getPartners_);
      else if (a === 'stock') result = cached_('stock', 21600, getStock_);
      else if (a === 'assets') result = cached_('assets', 21600, getAssets_);
      else if (a === 'suppliers') result = cached_('suppliers', 21600, getSuppliers_);
      else if (a === 'budget') result = cached_('budget', 21600, getBudget_);
      else throw new Error('طلب غير معروف');
    } else {
      const lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        if (a === 'addExpense') result = addExpense_(data);
        else if (a === 'addMove') result = addMove_(data);
        else if (a === 'addSale') result = addSale_(data);
        else if (a === 'addAsset') result = addAsset_(data);
        else if (a === 'addPurchase') result = addPurchase_(data);
        else if (a === 'addIssue') result = addIssue_(data);
        else if (a === 'paySupplier') result = paySupplier_(data);
        else if (a === 'addBudget') result = addBudget_(data);
        else if (a === 'setBudget') result = budgetUpdate_(data, 'status');
        else if (a === 'editBudget') result = budgetUpdate_(data, 'edit');
        else if (a === 'priBudget') result = budgetUpdate_(data, 'priority');
        else if (a === 'delBudget') result = budgetUpdate_(data, 'delete');
        else if (a === 'setYear') result = setYear_(data);
        else throw new Error('طلب غير معروف');
        SpreadsheetApp.flush();
        clearCache_();
      } finally { lock.releaseLock(); }
    }
    return out_({ ok: true, data: result });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ===================== أدوات =====================
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sh_(name) {
  const s = ss_().getSheetByName(name);
  if (!s) throw new Error('مش لاقي تاب: ' + name);
  return s;
}
function nonEmpty_(arr) { return arr.map(r => r[0]).filter(v => v !== '' && v !== null); }
function col_(sheet, a1) { return nonEmpty_(sheet.getRange(a1).getValues()); }
function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }
function fmtDate_(d) { return d instanceof Date ? Utilities.formatDate(d, 'Africa/Cairo', 'yyyy-MM-dd') : String(d || ''); }

function parseDate_(s) {
  const m = String(s || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) throw new Error('التاريخ مش مظبوط');
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** آخر صف فيه تاريخ في عمود B (بيتجاهل أعمدة المعادلات). */
function lastDataRow_(sheet) {
  const vals = sheet.getRange(2, 2, sheet.getMaxRows() - 1, 1).getValues();
  for (let i = vals.length - 1; i >= 0; i--) if (vals[i][0] !== '' && vals[i][0] !== null) return i + 2;
  return 1;
}

function nextId_(sheet, lastRow) {
  if (lastRow < 2) return 1;
  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues().map(r => num_(r[0]));
  return Math.max(0, ...ids) + 1;
}

/** بيكتب قيم في أعمدة معينة بس، عشان أعمدة المعادلات تفضل شغالة. */
function writeCols_(sheet, row, map) {
  // بيجمع الأعمدة المتجاورة في كتابة واحدة عشان السرعة
  const cols = Object.keys(map).map(Number).sort((a, b) => a - b);
  let i = 0;
  while (i < cols.length) {
    let j = i;
    while (j + 1 < cols.length && cols[j + 1] === cols[j] + 1) j++;
    sheet.getRange(row, cols[i], 1, j - i + 1).setValues([cols.slice(i, j + 1).map(c => map[c])]);
    i = j + 1;
  }
}

function requireIn_(value, list, label) {
  if (list.indexOf(value) === -1) throw new Error(label + ' مش موجود في القوائم: ' + value);
}

function amount_(v, label) {
  const n = Number(v);
  if (!isFinite(n) || n <= 0) throw new Error((label || 'المبلغ') + ' لازم يكون رقم أكبر من صفر');
  return Math.round(n * 100) / 100;
}

function ensureSupplier_(name) {
  name = String(name || '').trim();
  if (!name) return '';
  const s = sh_(SH.suppliers);
  const names = col_(s, 'A2:A' + s.getMaxRows());
  if (names.indexOf(name) === -1) s.getRange(names.length + 2, 1).setValue(name);
  return name;
}

// ===================== القراءة =====================
function getConfig_() {
  const st = sh_(SH.settings);
  const h = sh_(SH.hosha).getRange('A2:H9').getValues();
  const it = sh_(SH.items).getRange('A2:B100').getValues().filter(r => r[0] !== '');
  const sup = sh_(SH.suppliers);
  return {
    farm: st.getRange('C4').getValue(),
    location: st.getRange('C5').getValue(),
    partners: st.getRange('B10:C11').getValues().filter(r => r[0] !== '').map(r => ({ name: r[0], share: num_(r[1]) })),
    hoshas: h.filter(r => r[0] !== '').map(r => ({ name: r[0], area: num_(r[1]), crop: r[2], variety: r[3], status: r[5], ratio: num_(r[7]) })),
    items: it.map(r => ({ name: r[0], group: r[1] })),
    payMethods: col_(st, 'B16:B20'),
    costCenters: col_(st, 'C16:C26'),
    units: col_(st, 'I16:I30'),
    products: sh_(SH.products).getRange('A2:C200').getValues().filter(r => r[0] !== '').map(r => ({ name: r[0], item: r[1], unit: r[2] })),
    moveTypes: col_(st, 'D16:D19'),
    saleDest: col_(st, 'E16:E19'),
    years: col_(st, 'G16:G26'),
    suppliers: col_(sup, 'A2:A' + sup.getMaxRows()),
    year: sh_(SH.dash).getRange('C4').getValue(),
    tr: getTranslations_(),
  };
}

/** الأسماء بالإنجليزي: من عمود J في الحوش، وD في البنود، وجدول الترجمة في الإعدادات. */
function getTranslations_() {
  const tr = {};
  const add = rows => rows.forEach(r => { if (r[0] !== '' && r[r.length - 1] !== '') tr[String(r[0])] = String(r[r.length - 1]); });
  add(sh_(SH.hosha).getRange('A2:J9').getValues().map(r => [r[0], r[9]]));
  add(sh_(SH.items).getRange('A2:D100').getValues().map(r => [r[0], r[3]]));
  add(sh_(SH.products).getRange('A2:D200').getValues().map(r => [r[0], r[3]]));
  const st = sh_(SH.settings);
  add(st.getRange(30, 2, st.getMaxRows() - 29, 2).getValues());
  return tr;
}

function getDashboard_() {
  const v = sh_(SH.dash).getRange('B4:J40').getValues(); // قراية واحدة بدل خمسة
  const at = (r, c) => v[r - 4][c - 2];
  const k = v[3].slice(0, 6);
  const p = [v[7].slice(0, 5), v[8].slice(0, 5)];
  const h = v.slice(13, 22);
  const m = v.slice(25, 37).map(r => r.slice(0, 2));
  return {
    year: at(4, 3),
    kpis: { yearCost: num_(k[0]), totalCost: num_(k[1]), perFeddan: num_(k[2]), cash: num_(k[3]), yearSales: num_(k[4]), assets: num_(k[5]), stock: num_(v[3][6]), payable: num_(v[3][7]) },
    partners: p.filter(r => r[0] !== '').map(r => ({ name: r[0], share: num_(r[1]), net: num_(r[2]), balance: num_(r[3]), status: r[4] })),
    settleText: at(13, 2),
    hoshas: h.slice(0, 8).map(r => ({ name: r[0], area: num_(r[1]), status: r[2], crop: r[3], yearCost: num_(r[4]), totalCost: num_(r[5]), perFeddan: num_(r[6]), sales: num_(r[7]), net: num_(r[8]) })),
    total: { area: num_(h[8][1]), yearCost: num_(h[8][4]), totalCost: num_(h[8][5]), perFeddan: num_(h[8][6]), sales: num_(h[8][7]), net: num_(h[8][8]) },
    monthly: m.map(r => ({ month: r[0], cost: num_(r[1]) })),
  };
}

function getPartners_() {
  const s = sh_('ميزان الشركاء');
  const rows = s.getRange('B4:N5').getValues();
  return {
    rows: rows.map(r => ({
      name: r[0], share: num_(r[1]), contributions: num_(r[2]), outOfPocket: num_(r[3]), settlementsPaid: num_(r[4]),
      withdrawals: num_(r[5]), settlementsReceived: num_(r[6]), salesReceived: num_(r[7]), salesShare: num_(r[8]),
      net: num_(r[9]), fair: num_(r[10]), balance: num_(r[11]), status: r[12],
    })),
    settleText: s.getRange('B8').getValue(),
  };
}

/** كل حركة فلوس في المزرعة، بأثرها على الخزنة والرصيد بعدها. */
function getRecent_(limit) {
  const items = [];
  const j = sh_(SH.journal), jl = lastDataRow_(j);
  if (jl >= 2) j.getRange(2, 1, jl - 1, 14).getValues().forEach(r => {
    if (r[1] === '') return;
    const amt = num_(r[7]);
    const sub = r[6] === 'أصل ثابت' ? 'asset' : (r[6] === 'مخزن' || r[8] === 'المخزن') ? 'store' : 'expense';
    items.push({ kind: 'expense', sub, id: r[0], date: fmtDate_(r[1]), title: r[4], group: r[5], center: r[6], amount: amt, by: r[8], supplier: r[9], desc: r[10], note: r[13], cash: r[8] === 'الخزنة' ? -amt : 0 });
  });
  const m = sh_(SH.moves), ml = lastDataRow_(m);
  if (ml >= 2) m.getRange(2, 1, ml - 1, 8).getValues().forEach(r => {
    if (r[1] === '') return;
    const amt = num_(r[5]);
    items.push({ kind: 'move', id: r[0], date: fmtDate_(r[1]), title: r[4], partner: r[3], amount: amt, desc: r[7], cash: r[4] === 'توريد للخزنة' ? amt : r[4] === 'سحب من الخزنة' ? -amt : 0 });
  });
  const s = sh_(SH.sales), sl = lastDataRow_(s);
  if (sl >= 2) s.getRange(2, 1, sl - 1, 12).getValues().forEach(r => {
    if (r[1] === '') return;
    const amt = num_(r[9]);
    items.push({ kind: 'sale', id: r[0], date: fmtDate_(r[1]), title: 'بيع ' + (r[5] || 'محصول'), center: r[4], buyer: r[6], amount: amt, dest: r[10], desc: r[11], cash: r[10] === 'الخزنة' ? amt : 0 });
  });
  const p = sh_(SH.supplierPay), pl = lastDataRow_(p);
  if (pl >= 2) p.getRange(2, 1, pl - 1, 6).getValues().forEach(r => {
    if (r[1] === '') return;
    const amt = num_(r[4]);
    items.push({ kind: 'pay', id: r[0], date: fmtDate_(r[1]), title: 'سداد مورد', supplier: r[3], amount: amt, desc: r[5], cash: -amt });
  });
  // الرصيد بعد كل حركة: الداخل قبل الخارج في نفس اليوم
  items.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : b.cash - a.cash));
  let bal = 0;
  items.forEach(i => { bal += i.cash; i.balance = Math.round(bal * 100) / 100; });
  items.reverse();
  return limit ? items.slice(0, limit) : items;
}

/** الأصول وكل مصروف اتصرف على كل أصل. */
function getAssets_() {
  const a = sh_(SH.assets);
  const rows = a.getRange('A2:L300').getValues().filter(r => r[1] !== '');
  const j = sh_(SH.journal), jl = lastDataRow_(j);
  const lines = jl >= 2 ? j.getRange(2, 1, jl - 1, 14).getValues().filter(r => r[1] !== '' && r[6] === 'أصل ثابت') : [];
  const items = rows.map(r => {
    const name = String(r[1]);
    const ls = lines.filter(l => String(l[13]) === 'أصل: ' + name || (!l[13] && String(l[10]) === name))
      .map(l => ({ date: fmtDate_(l[1]), desc: l[10], amount: num_(l[7]), supplier: l[9] }))
      .sort((x, y) => (x.date < y.date ? 1 : -1));
    return { code: r[0], name, start: fmtDate_(r[2]), cost: num_(r[3]), life: num_(r[4]), center: r[5], monthly: num_(r[6]),
      depreciated: num_(r[9]), book: num_(r[10]), notes: r[11], lines: ls };
  });
  const sum = k => items.reduce((t, x) => t + x[k], 0);
  return { items, cost: sum('cost'), depreciated: sum('depreciated'), book: sum('book'), monthly: sum('monthly') };
}

function getHosha_(name) {
  const cfg = sh_(SH.hosha).getRange('A2:H9').getValues().find(r => r[0] === name);
  if (!cfg) throw new Error('الحوشة مش موجودة');
  const ratio = num_(cfg[7]), area = num_(cfg[1]);
  const groups = {};
  const recent = [];
  let direct = 0, shared = 0;
  const j = sh_(SH.journal), jl = lastDataRow_(j);
  if (jl >= 2) j.getRange(2, 1, jl - 1, 11).getValues().forEach(r => {
    if (r[1] === '') return;
    const amt = num_(r[7]);
    if (r[6] === name) {
      direct += amt;
      const g = r[5] || 'أخرى';
      groups[g] = (groups[g] || 0) + amt;
      recent.push({ date: fmtDate_(r[1]), title: r[4], amount: amt, by: r[8], desc: r[10], shared: false });
    } else if (r[6] === 'مشترك') {
      shared += amt;
      recent.push({ date: fmtDate_(r[1]), title: r[4], amount: amt * ratio, by: r[8], desc: r[10], shared: true });
    }
  });
  let dep = 0;
  const a = sh_(SH.assets), al = a.getRange('B2:B').getValues().filter(r => r[0] !== '').length;
  if (al) a.getRange(2, 1, a.getMaxRows() - 1, 11).getValues().forEach(r => {
    if (r[1] === '') return;
    if (r[5] === 'مشترك') dep += num_(r[9]) * ratio;
    else if (r[5] === name) dep += num_(r[9]);
  });
  const breakdown = Object.keys(groups).map(g => ({ name: g, amount: groups[g] }));
  if (shared) breakdown.push({ name: 'مصروفات مشتركة (نصيب الحوشة)', amount: shared * ratio });
  if (dep) breakdown.push({ name: 'إهلاك الأصول (نصيب الحوشة)', amount: dep });
  breakdown.sort((x, y) => y.amount - x.amount);
  const total = direct + shared * ratio + dep;
  // المبيعات اللي اتسجلت على الحوشة دي
  let sales = 0;
  const sa = sh_(SH.sales), sl = lastDataRow_(sa);
  if (sl >= 2) sa.getRange(2, 1, sl - 1, 12).getValues().forEach(r => {
    if (r[1] === '' || r[4] !== name) return;
    const amt = num_(r[9]);
    sales += amt;
    recent.push({ date: fmtDate_(r[1]), title: 'بيع ' + (r[5] || 'محصول'), amount: amt, by: r[6], desc: r[11], sale: true });
  });
  recent.sort((x, y) => (x.date < y.date ? 1 : -1));
  return {
    name, area, crop: cfg[2], variety: cfg[3], status: cfg[5], ratio,
    total, perFeddan: area ? total / area : 0, sales, net: sales - total, breakdown, recent: recent.slice(0, 25),
  };
}

// ===================== الكتابة =====================
function addExpense_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  requireIn_(d.item, cfg.items.map(x => x.name), 'البند');
  requireIn_(d.center, cfg.costCenters, 'مركز التكلفة');
  requireIn_(d.paidBy, cfg.payMethods, 'طريقة الدفع');
  if (d.paidBy === 'آجل' && !String(d.supplier || '').trim()) throw new Error('اكتب اسم المورد عشان المصروف الآجل');
  return { id: journalRow_(d) };
}

/** بيكتب قيد في اليومية ويرجّع رقمه. */
function journalRow_(d) {
  const s = sh_(SH.journal);
  const last = lastDataRow_(s), row = last + 1, id = nextId_(s, last);
  writeCols_(s, row, {
    1: id, 2: parseDate_(d.date), 5: d.item, 7: d.center, 8: amount_(d.amount), 9: d.paidBy,
    10: ensureSupplier_(d.supplier), 11: d.desc || '', 12: d.docNo || '', 13: d.user || '', 14: d.notes || '',
  });
  return id;
}

function addMove_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  requireIn_(d.partner, cfg.partners.map(x => x.name), 'الشريك');
  requireIn_(d.type, cfg.moveTypes, 'نوع الحركة');
  const s = sh_(SH.moves);
  const amt = amount_(d.amount);
  const add = (partner, type, desc) => {
    const last = lastDataRow_(s), row = last + 1, id = nextId_(s, last);
    writeCols_(s, row, { 1: id, 2: parseDate_(d.date), 4: partner, 5: type, 6: amt, 8: desc || '' });
    return id;
  };
  const ids = [add(d.partner, d.type, d.desc)];
  // التسوية بين الشريكين بتتسجل مرتين: مدفوعة على اللي دفع، ومستلمة على التاني.
  if (d.type === 'تسوية مدفوعة') {
    const other = cfg.partners.map(x => x.name).find(n => n !== d.partner);
    if (other) ids.push(add(other, 'تسوية مستلمة', (d.desc ? d.desc + ' – ' : '') + 'من ' + d.partner));
  }
  return { ids };
}

function addSale_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  requireIn_(d.hosha, cfg.hoshas.map(x => x.name), 'الحوشة');
  const s = sh_(SH.sales);
  const qty = amount_(d.qty, 'الكمية'), price = amount_(d.price, 'السعر');
  const total = qty * price;
  const parts = [];
  if (d.dest === 'تقسيم') {
    const toBox = Number(d.toTreasury) || 0;
    if (toBox <= 0 || toBox >= total) throw new Error('المبلغ اللي داخل الخزنة لازم يكون أقل من إجمالي البيعة');
    parts.push({ dest: 'الخزنة', qty: qty * (toBox / total) });
    parts.push({ dest: 'توزيع على الشريكين', qty: qty * (1 - toBox / total) });
  } else {
    requireIn_(d.dest, cfg.saleDest, 'وجهة الفلوس');
    parts.push({ dest: d.dest, qty });
  }
  const ids = parts.map(p => {
    const last = lastDataRow_(s), row = last + 1, id = nextId_(s, last);
    writeCols_(s, row, {
      1: id, 2: parseDate_(d.date), 5: d.hosha, 6: d.crop || '', 7: d.buyer || '', 8: Math.round(p.qty * 1000) / 1000,
      9: price, 11: p.dest, 12: d.notes || '',
    });
    return id;
  });
  return { ids, total };
}

function addAsset_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  const centers = cfg.costCenters.filter(c => c !== 'أصل ثابت');
  requireIn_(d.center, centers, 'يتحمّل على');
  const life = amount_(d.life, 'العمر');
  const cost = amount_(d.cost, 'التكلفة');
  const s = sh_(SH.assets);
  const names = col_(s, 'B2:B' + s.getMaxRows());
  const row = names.length + 2;
  const code = 'A' + (names.length + 1);
  writeCols_(s, row, { 1: code, 2: d.name, 3: parseDate_(d.date), 4: cost, 5: life, 6: d.center, 12: d.notes || '' });
  let journalId = null;
  if (d.paidBy) {
    const assetItem = cfg.items.find(x => x.group === 'أصول');
    if (!assetItem) throw new Error('مفيش بند في مجموعة "أصول" في تاب البنود');
    journalId = addExpense_({ date: d.date, item: assetItem.name, center: 'أصل ثابت', amount: cost, paidBy: d.paidBy, supplier: d.supplier, desc: d.name, notes: 'أصل: ' + d.name, user: d.user }).id;
  }
  return { code, journalId };
}

function setYear_(d) {
  const y = Number(d.year);
  if (getConfig_().years.indexOf(y) === -1) throw new Error('السنة مش في القايمة');
  sh_(SH.dash).getRange('C4').setValue(y);
  return { year: y };
}


// ===================== المخزن =====================
function getStock_() {
  const p = sh_(SH.products);
  const items = p.getRange('A2:J200').getValues().filter(r => r[0] !== '').map(r => ({
    name: r[0], item: r[1], unit: r[2], bought: num_(r[4]), boughtValue: num_(r[5]), issued: num_(r[6]),
    balance: num_(r[7]), avg: num_(r[8]), value: num_(r[9]),
  }));
  const m = sh_(SH.stockMoves), ml = lastDataRow_(m);
  const moves = [];
  if (ml >= 2) m.getRange(2, 1, ml - 1, 13).getValues().forEach(r => {
    if (r[1] === '') return;
    moves.push({ id: r[0], date: fmtDate_(r[1]), product: r[3], type: r[4], qty: num_(r[5]), price: num_(r[6]), value: num_(r[7]), center: r[8], supplier: r[9], desc: r[10] });
  });
  moves.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return { items, total: items.reduce((t, x) => t + x.value, 0), moves: moves.slice(0, 40) };
}

function productRow_(name) {
  const p = sh_(SH.products);
  const names = p.getRange('A2:A200').getValues().map(r => r[0]);
  const i = names.indexOf(name);
  return i === -1 ? null : { row: i + 2, values: p.getRange(i + 2, 1, 1, 10).getValues()[0] };
}

function stockMove_(d) {
  const m = sh_(SH.stockMoves);
  const last = lastDataRow_(m), row = last + 1, id = nextId_(m, last);
  writeCols_(m, row, {
    1: id, 2: parseDate_(d.date), 4: d.product, 5: d.type, 6: d.qty, 8: d.value, 9: d.center,
    10: d.supplier || '', 11: d.desc || '', 12: d.journalId, 13: d.user || '',
  });
  return id;
}

/** شراء للمخزن: الفلوس بتخرج من الخزنة، والصنف بيدخل المخزن (لسه مش تكلفة على حوشة). */
function addPurchase_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  const product = String(d.product || '').trim();
  if (!product) throw new Error('اكتب اسم الصنف');
  const qty = amount_(d.qty, 'الكمية'), total = amount_(d.total, 'المبلغ');
  let p = productRow_(product);
  if (!p) {
    requireIn_(d.item, cfg.items.map(x => x.name), 'البند');
    requireIn_(d.unit, cfg.units, 'الوحدة');
    const ps = sh_(SH.products);
    const n = ps.getRange('A2:A200').getValues().filter(r => r[0] !== '').length;
    writeCols_(ps, n + 2, { 1: product, 2: d.item, 3: d.unit, 4: d.nameEn || '' });
    p = productRow_(product);
  }
  const item = p.values[1], unit = p.values[2];
  const supplier = ensureSupplier_(d.supplier);
  const credit = d.pay === 'آجل';
  if (credit && !supplier) throw new Error('اكتب اسم المورد عشان الشراء الآجل');
  const journalId = journalRow_({ date: d.date, item, center: 'مخزن', amount: total, paidBy: credit ? 'آجل' : 'الخزنة', supplier,
    desc: 'شراء ' + product + ' ' + qty + ' ' + unit + (d.desc ? ' – ' + d.desc : ''), user: d.user });
  const id = stockMove_({ date: d.date, product, type: 'شراء', qty, value: total, center: 'مخزن', supplier, desc: d.desc, journalId, user: d.user });
  return { id, journalId };
}

/** صرف من المخزن: التكلفة بمتوسط سعر الشراء بتتحمّل على الحوشة (أو المشترك). */
function addIssue_(d) {
  const cfg = cached_('config', 21600, getConfig_);
  requireIn_(d.center, cfg.costCenters.filter(c => c !== 'أصل ثابت' && c !== 'مخزن'), 'الحوشة');
  const p = productRow_(d.product);
  if (!p) throw new Error('الصنف مش موجود في المخزن');
  const qty = amount_(d.qty, 'الكمية');
  const balance = num_(p.values[7]), avg = num_(p.values[8]), item = p.values[1], unit = p.values[2];
  if (qty > balance + 1e-9) throw new Error('الرصيد مش كفاية. الموجود ' + balance + ' ' + unit);
  const value = Math.round(qty * avg * 100) / 100;
  if (value <= 0) throw new Error('الصنف ملوش سعر شراء مسجّل');
  const journalId = journalRow_({ date: d.date, item, center: d.center, amount: value, paidBy: 'المخزن',
    desc: 'صرف ' + d.product + ' ' + qty + ' ' + unit + (d.desc ? ' – ' + d.desc : ''), user: d.user });
  const id = stockMove_({ date: d.date, product: d.product, type: 'صرف', qty, value, center: d.center, desc: d.desc, journalId, user: d.user });
  return { id, journalId, value };
}


// ===================== الموردين (الآجل) =====================
/** كل مورد: اشترينا منه آجل بكام، ودفعنا له كام، وفاضل له كام. */
function getSuppliers_() {
  const sp = sh_(SH.suppliers);
  const rows = sp.getRange(2, 1, Math.max(1, sp.getMaxRows() - 1), 8).getValues().filter(r => r[0] !== '');
  const j = sh_(SH.journal), jl = lastDataRow_(j);
  const credit = jl >= 2 ? j.getRange(2, 1, jl - 1, 11).getValues().filter(r => r[1] !== '' && r[8] === 'آجل') : [];
  const p = sh_(SH.supplierPay), pl = lastDataRow_(p);
  const pays = pl >= 2 ? p.getRange(2, 1, pl - 1, 6).getValues().filter(r => r[1] !== '') : [];
  const items = rows.map(r => {
    const name = String(r[0]);
    const lines = credit.filter(l => l[9] === name).map(l => ({ type: 'buy', date: fmtDate_(l[1]), desc: l[10], amount: num_(l[7]) }))
      .concat(pays.filter(x => x[3] === name).map(x => ({ type: 'pay', date: fmtDate_(x[1]), desc: x[5], amount: num_(x[4]) })))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    return { name, phone: r[1], credit: num_(r[5]), paid: num_(r[6]), due: num_(r[7]), lines };
  }).filter(x => x.credit || x.paid);
  items.sort((a, b) => b.due - a.due);
  return { items, due: items.reduce((t, x) => t + x.due, 0) };
}

/** سداد لمورد: بيخرج من الخزنة ويقلل اللي له. */
function paySupplier_(d) {
  const name = String(d.supplier || '').trim();
  if (!name) throw new Error('اختار المورد');
  const amt = amount_(d.amount);
  const sup = getSuppliers_().items.find(x => x.name === name);
  const due = sup ? sup.due : 0;
  if (amt > due + 0.5) throw new Error('المبلغ أكبر من المستحق للمورد (' + Math.round(due).toLocaleString('en-US') + ')');
  const s = sh_(SH.supplierPay);
  const last = lastDataRow_(s), row = last + 1, id = nextId_(s, last);
  writeCols_(s, row, { 1: id, 2: parseDate_(d.date), 4: name, 5: amt, 6: d.desc || '', 7: d.user || '' });
  return { id };
}


// ===================== البادجيت =====================
// الشهر الجاي مفتوح للتخطيط، والشهر الحالي للتنفيذ، واللي فات اتقفل.
// أي بند متعلمش عليه "تم" أو "ملغي" لحد آخر الشهر بيترحل لوحده للشهر اللي بعده.
const BUD_TZ = 'Africa/Cairo';
const BUD_PRI = ['عاجلة', 'عالية', 'متوسطة', 'منخفضة'];
const BUD_CAT = ['سماد', 'مبيدات', 'خامات', 'عمالة', 'صيانة', 'وقود', 'أصول', 'أخرى'];

function budMonths_() {
  const now = new Date();
  const cur = Utilities.formatDate(now, BUD_TZ, 'yyyy-MM');
  const [y, m] = cur.split('-').map(Number);
  const f = (yy, mm) => { const d = new Date(yy, mm - 1, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  return { current: cur, next: f(y, m + 1), prev: f(y, m - 1) };
}
function budMonth_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, BUD_TZ, 'yyyy-MM');
  return String(v || '').trim();
}

/** بيرحّل البنود المفتوحة من الشهور اللي فاتت للشهر الحالي. */
function budCarry_(sh, months) {
  const last = lastDataRow_(sh);
  if (last < 2) return;
  const vals = sh.getRange(2, 1, last - 1, 9).getValues();
  vals.forEach((r, i) => {
    const m = budMonth_(r[1]);
    if (r[2] !== '' && m && m < months.current && !r[7]) {
      sh.getRange(i + 2, 2).setValue(months.current);
      if (!r[8]) sh.getRange(i + 2, 9).setValue(m);
    }
  });
}

/** تاريخ البند لازم يكون جوه شهر البادجيت (أو فاضي). */
function budDate_(v, month) {
  if (!v) return '';
  const dt = parseDate_(v);
  if (Utilities.formatDate(dt, BUD_TZ, 'yyyy-MM') !== month && (dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0')) !== month)
    throw new Error('التاريخ لازم يكون جوه شهر البادجيت');
  return dt;
}

function getBudget_() {
  const sh = sh_(SH.budget), months = budMonths_();
  budCarry_(sh, months);
  const last = lastDataRow_(sh);
  const items = last < 2 ? [] : sh.getRange(2, 1, last - 1, 13).getValues().filter(r => r[2] !== '').map(r => ({
    id: r[0], month: budMonth_(r[1]), item: r[2], category: r[3] || 'أخرى', center: r[4], amount: num_(r[5]),
    priority: r[6] || 'متوسطة', status: r[7] || '', from: budMonth_(r[8]), by: r[9], added: r[10] ? fmtDate_(r[10]) : '',
    date: r[11] ? fmtDate_(r[11]) : '', details: r[12] || '',
  })).filter(b => b.month >= months.prev);
  return { months, items, cats: BUD_CAT, pris: BUD_PRI };
}

function addBudget_(d) {
  const months = budMonths_();
  const month = d.month === months.current ? months.current : months.next;
  const item = String(d.item || '').trim();
  if (!item) throw new Error('اكتب البند');
  const amt = amount_(d.amount);
  const pri = BUD_PRI.indexOf(d.priority) >= 0 ? d.priority : 'متوسطة';
  const date = budDate_(d.date, month);
  const sh = sh_(SH.budget), last = lastDataRow_(sh), id = nextId_(sh, last);
  sh.getRange(last + 1, 2).setNumberFormat('@');
  writeCols_(sh, last + 1, { 1: id, 2: month, 3: item, 4: d.category || 'أخرى', 5: d.center || '', 6: amt, 7: pri, 8: '', 9: '', 10: d.user || '', 11: new Date(), 12: date, 13: String(d.details || '').trim() });
  return { id };
}

function budgetUpdate_(d, kind) {
  const sh = sh_(SH.budget), last = lastDataRow_(sh), months = budMonths_();
  if (last < 2) throw new Error('مش لاقي البند ده، اعمل تحديث');
  const ids = sh.getRange(2, 1, last - 1, 2).getValues();
  const i = ids.findIndex(r => String(r[0]) === String(d.id));
  if (i === -1) throw new Error('مش لاقي البند ده، اعمل تحديث');
  const row = i + 2, month = budMonth_(ids[i][1]);
  if (month < months.current) throw new Error('البادجيت ده اتقفل');
  if (kind === 'delete') { sh.deleteRow(row); return { ok: 1 }; }
  if (kind === 'status') {
    const st = ['', 'تم', 'ملغي'].indexOf(d.status) >= 0 ? d.status : '';
    sh.getRange(row, 8).setValue(st);
  } else if (kind === 'priority') {
    sh.getRange(row, 7).setValue(BUD_PRI.indexOf(d.priority) >= 0 ? d.priority : 'متوسطة');
  } else {
    if (d.item !== undefined) { const t = String(d.item).trim(); if (!t) throw new Error('اكتب البند'); sh.getRange(row, 3).setValue(t); }
    if (d.amount !== undefined) sh.getRange(row, 6).setValue(amount_(d.amount));
    if (d.date !== undefined) sh.getRange(row, 12).setValue(budDate_(d.date, month));
    if (d.details !== undefined) sh.getRange(row, 13).setValue(String(d.details).trim());
  }
  return { ok: 1 };
}
