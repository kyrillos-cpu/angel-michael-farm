/* مزرعة الملاك ميخائيل – ديروط: واجهة الأب (عربي / English) */
'use strict';

// ===================== التخزين =====================
const store = {
  get(k, d) { try { const v = localStorage.getItem('amf_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('amf_' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  del(k) { try { localStorage.removeItem('amf_' + k); } catch (e) { /* ignore */ } },
};

// ===================== اللغة =====================
let LANG = store.get('lang', 'ar');
const STR = {
  ar: {
    loading: 'بيحمّل…', syncing: 'بيحدّث…', back: 'رجوع', connErr: 'مشكلة في الاتصال', retry: 'جرّب تاني', settings: 'الإعدادات',
    badResp: 'السيرفر رد برد مش مفهوم. اتأكد من لينك السكريبت.', genericErr: 'حصل خطأ', cantRefresh: 'مش قادر يحدّث دلوقتي: ',
    tabHome: 'الرئيسية', tabHoshas: 'الحوش', tabJournal: 'السجل', tabPartners: 'الشركاء', newEntry: 'تسجيل حركة جديدة',
    farm: 'مزرعة الملاك ميخائيل', place: 'ديروط', hello: 'أهلاً', helloName: 'أهلاً يا ', install: 'تثبيت الأب',
    installPhone: 'تثبيت الأب على الموبايل', installHint: 'من قايمة ⋮ في Chrome اختار "Install app" أو "Add to Home screen"',
    apiUrl: 'لينك السكريبت (Web app URL)', secret: 'الكود السري', yourName: 'اسمك (بيتسجل مع كل حركة)', namePh: 'مثال: كيرلس',
    enter: 'ادخل', saveTest: 'حفظ واختبار الاتصال', testing: 'بيختبر الاتصال…', connected: 'تم الاتصال بالشيت',
    setupSub: 'أول مرة بس: دخّل لينك السكريبت والكود السري',
    setupHint: 'اللينك والكود بيتحفظوا على الموبايل ده بس. اللينك بتاخده من Apps Script بعد ما تعمل Deploy، والكود هو اللي حددته من قايمة "الأب" في الشيت.',
    reloadLists: 'تحديث القوائم من الشيت', listsUpdated: 'القوائم اتحدثت', logout: 'خروج من الموبايل ده', language: 'اللغة',
    plots: n => `${n} حوش`, feddan: 'فدان', year: 'السنة', yearCost: y => `تكلفة سنة ${y}`, egp: 'ج.م',
    sinceStart: 'التكلفة منذ البداية', perFeddanShort: 'الفدان', cash: 'رصيد الخزنة', yearSales: 'مبيعات السنة',
    partnerBalance: 'ميزان الشركاء', details: 'التفاصيل', monthlyCost: 'التكلفة الشهرية', changingYear: 'بيغيّر السنة…',
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    setupChip: 'تأسيس', producing: 'منتجة', perFeddanUnit: '/ فدان', totalSetup: 'إجمالي تكلفة التأسيس', avgFeddan: 'متوسط الفدان',
    plotsHint: 'الأرقام هنا تراكمية من أول التأسيس، وشاملة نصيب كل حوشة من المصروفات المشتركة وإهلاك الأصول.',
    crop: 'المحصول', variety: 'الصنف', notSet: 'لم يُحدد', sharedPct: 'نصيبها من المشترك', costToDate: 'التكلفة حتى اليوم',
    costPerFeddan: 'تكلفة الفدان', byItem: 'التكلفة حسب البند', noCosts: 'لسه مفيش مصروفات على الحوشة دي', recent: 'آخر الحركات',
    sharedTag: 'نصيب من مشترك', noMoves: 'مفيش حركات',
    newTitle: 'تسجيل جديد', expense: 'مصروف', expenseSub: 'على حوشة أو مشترك، وبيتخصم من الخزنة',
    move: 'حركة شريك', moveSub: 'توريد للخزنة، سحب، أو تسوية بين الشريكين', sale: 'بيع محصول', saleSub: 'على حوشة، وفلوسها بتدخل الخزنة',
    asset: 'أصل ثابت', assetSub: 'بير، طلمبة، سور، ماشيات… بيتهلك على الحوش',
    saving: 'بيحفظ…', saved: 'اتسجّل بنجاح', fromCash: 'من الخزنة', paidOwn: p => `${p} دفع من جيبه`, alreadyRecorded: 'اتسجل في المصروفات قبل كده',
    addExpense: 'تسجيل مصروف', date: 'التاريخ', amount: 'المبلغ (ج.م)', item: 'البند', chargeTo: 'يتحمّل على', specificPlot: 'حوشة محددة',
    sharedArea: 'مشترك (يتوزع بالمساحة)', whoPaid: 'مين دفع؟', supplier: 'المورد / المقاول', supplierPh: 'اختار أو اكتب اسم',
    desc: 'البيان', descPh: 'مثال: تسوية بالليزر', docNo: 'رقم الفاتورة / الإيصال', saveExpense: 'حفظ المصروف',
    cashHint: 'المصروف بيتخصم من الخزنة. فلوس الشركاء بتدخل الخزنة من "حركة شريك ← توريد للخزنة".', enterAmount: 'اكتب المبلغ',
    partner: 'الشريك', moveType: 'نوع الحركة', depositTxt: 'توريد فلوس للخزنة', withdrawTxt: 'سحب فلوس من الخزنة',
    settleTxt: 'دفع للشريك التاني مباشرة (تسوية)', descPh2: 'مثال: تحويل بنكي',
    settleHint: 'التسوية بتتسجل على الاتنين مرة واحدة: على اللي دفع كمدفوعة، وعلى التاني كمستلمة.', saveMove: 'حفظ الحركة',
    hSales: 'المبيعات', hNet: 'الصافي', saleToCash: 'فلوس البيعة بتدخل الخزنة. التقسيم على الشريكين بيتعمل بعد كده من "حركة شريك ← سحب من الخزنة".',
    plot: 'الحوشة', cropName: 'المحصول', buyer: 'التاجر', qty: 'الكمية (كجم)', price: 'السعر (ج/كجم)', saleTotal: 'إجمالي البيعة',
    whereMoney: 'الفلوس راحت فين؟', toCash: 'دخلت خزنة المزرعة', toSplit: 'اتوزعت على الشريكين حسب النسبة',
    toPartner: p => `استلمها ${p} كلها`, toMixed: 'جزء للخزنة والباقي اتوزع', toBoxAmt: 'المبلغ اللي دخل الخزنة',
    impact: 'الأثر على ميزان الشركاء', notes: 'ملاحظات', saveSale: 'حفظ البيعة', enterQtyPrice: 'اكتب الكمية والسعر',
    assetName: 'الأصل', assetPh: 'مثال: بير ارتوازي، طلمبة، سور', startDate: 'تاريخ التشغيل', life: 'العمر (سنوات)', cost: 'التكلفة (ج.م)',
    allPlots: 'كل الحوش (مشترك بالمساحة)', paidFrom: 'الفلوس اتدفعت منين؟', supplierOnly: 'المورد',
    assetHint: 'تمن الأصل بيتخصم من الخزنة ويتسجل في اليومية، وبعدين بيتهلك كل شهر على عمره والإهلاك بيتوزع على الحوش.',
    saveAsset: 'حفظ الأصل', enterAssetName: 'اكتب اسم الأصل', enterCostLife: 'اكتب التكلفة والعمر',
    journal: 'السجل', refresh: 'تحديث', kExpense: 'مصروف', kMove: 'شريك', kSale: 'بيع', saleOf: 'بيع', cropDefault: 'محصول',
    noEntries: 'لسه مفيش حركات. ابدأ من زرار + تحت.', editInSheet: 'التعديل والمسح بيتعملوا من الشيت نفسه.',
    partners: 'الشركاء', contributions: 'توريد للخزنة', outOfPocket: 'مدفوع من جيبه', settlementsPaid: 'تسويات دفعها',
    withdrawals: 'سحب من الخزنة', settlementsReceived: 'تسويات استلمها', salesReceived: 'مبيعات استلمها', salesShare: 'نصيبه من مبيعات موزعة',
    net: 'إجمالي التوريد', fair: 'نصيبه حسب النسبة', addMoveBtn: 'تسجيل توريد أو تسوية',
    isOwed: 'له', owes: 'عليه', even: 'متساوي', settledAll: 'الشريكين متساويين، مفيش تسوية مطلوبة',
    stock: 'المخزن', stockSub: 'رصيد الأسمدة والمبيدات وقيمته', buy: 'شراء للمخزن', buySub: 'سماد أو مبيد… بيتخصم من الخزنة ويدخل المخزن',
    issue: 'صرف من المخزن', issueSub: 'على حوشة أو مشترك، بيتحسب بمتوسط سعر الشراء', stockValue: 'قيمة المخزن',
    product: 'الصنف', newProduct: '+ صنف جديد', productName: 'اسم الصنف', productPh: 'مثال: يوريا 46%', unit: 'الوحدة',
    nameEn: 'الاسم بالإنجليزي (اختياري)', qtyU: u => `الكمية${u ? ' (' + u + ')' : ''}`, totalPrice: 'إجمالي السعر (ج.م)', unitPrice: 'سعر الوحدة',
    saveBuy: 'حفظ الشراء', saveIssue: 'حفظ الصرف', balance: 'الرصيد', avgPrice: 'متوسط السعر', available: 'المتاح',
    enterProduct: 'اختار أو اكتب الصنف', enterQty: 'اكتب الكمية', notEnough: b => `الرصيد مش كفاية، المتاح ${b}`,
    buyHint: 'الشراء بيتخصم من الخزنة ويتسجل في اليومية على "مخزن"، ومش بيتحسب على أي حوشة غير لما يتصرف.',
    issueHint: 'الصرف مش بيخصم من الخزنة (اتدفع وقت الشراء). قيمته = الكمية × متوسط سعر الشراء، وبتتحمّل على الحوشة.',
    noStock: 'المخزن فاضي. ابدأ بـ"شراء للمخزن".', stockMoves: 'آخر حركات المخزن', bought: 'شراء', issued: 'صرف', value: 'القيمة',
    issueFor: 'الصرف على', emptyStock: 'مفيش رصيد في المخزن', needDeploy: 'المخزن محتاج تحديث كود السكريبت في الشيت (Deploy نسخة جديدة).',
    assets: 'الأصول', assetsValue: 'قيمة الأصول', assetCost: 'التكلفة', assetDep: 'اتهلك لحد النهارده', assetBook: 'القيمة الحالية',
    perMonth: 'في الشهر', years: n => `${n} سنة`, noDep: 'بدون إهلاك', inService: 'التشغيل', spentOn: 'اللي اتصرف عليه',
    assetsHint: 'الأصل بيتحمّل على الحوش على شكل إهلاك شهري طول عمره، مش مرة واحدة.', noAssets: 'لسه مفيش أصول',
    budget: 'بادجيت', budgetSub: 'خطة مصاريف الشهر الجاي ومتابعة الشهر الحالي', bPlan: 'تخطيط', bRun: 'تنفيذ', bClosed: 'اتقفل',
    bOpen: 'مفتوح للإضافة', bActive: 'شغال', bDone: 'اتنفذ', bLeft: 'باقي', bNew: 'بند جديد', bItemPh: 'البند (مثلاً: سلفات بوتاسيوم 20 شيكارة)',
    bCat: 'التصنيف', bPlot: 'الحوشة (اختياري)', bGeneral: 'عام', bPri: 'الأولوية', bAdd: 'إضافة', bNone: 'مفيش بنود',
    bNotDone: 'لسه متنفذش', bCarried: 'مترحل من', bCarryNote: 'أي بند متعلمش عليه "تم" أو "إلغاء" لحد آخر الشهر، بيترحل لوحده للشهر اللي بعده',
    bDoneBtn: 'تم ✔', bCancel: 'إلغاء', bUndo: 'رجوع', bDel: 'تحذف البند ده؟', bEditItem: 'عدّل البند', bEditAmt: 'عدّل المبلغ',
    bEnterItem: 'اكتب البند', bActual: 'المصروف الفعلي في اليومية', bTotal: 'الإجمالي', bTapPri: 'دوس على الأولوية تغيّرها', edit: 'تعديل', bItems: 'بند', bTwoTotal: 'المطلوب خلال الفترة الجاية (الباقي + الشهر الجاي)', bDate: 'التاريخ (جوه الشهر)', bDetails: 'تفاصيل (اختياري)', bDetailsPh: 'الكمية، المورد، ملاحظات…', bSave: 'حفظ', bNoDate: 'من غير تاريخ', searchPh: 'اكتب عشان تدوّر…', noMatch: 'مفيش حاجة بالاسم ده',
    payHow: 'الدفع', payCash: 'كاش من الخزنة', payCredit: 'آجل على المورد', creditHint: 'الآجل مش بيخصم من الخزنة دلوقتي. بيتسجّل للمورد، ولما تدفع له سجّل "سداد مورد".',
    needSupplier: 'اكتب اسم المورد', credit: 'آجل', paySup: 'سداد مورد', paySupSub: 'فلوس من الخزنة لمورد اشترينا منه آجل',
    suppliers: 'الموردين', suppliersSub: 'مين لينا عنده ومين ليه عندنا', payable: 'مستحق للموردين', due: 'المتبقي له',
    creditBuys: 'مشتريات آجل', paidTo: 'اتدفع له', savePay: 'حفظ السداد', noSuppliers: 'مفيش مشتريات آجل لسه',
    payAll: 'سدّد', cPay: 'سداد الموردين',
    cDep: 'توريد الشركاء', cSales: 'المبيعات', cOut: 'المصروفات والأصول', cWd: 'سحب الشركاء',
    ledger: 'حركة الفلوس', allF: 'الكل', inF: 'داخل', outF: 'خارج', assetsF: 'أصول', expF: 'مصروفات', storeF: 'مخزن', salesF: 'بيع',
    totalIn: 'دخل الخزنة', totalOut: 'خرج من الخزنة', balAfter: 'الرصيد', allYears: 'كل السنين', count: n => `${n} حركة`, noCash: 'من غير خزنة',
    settleSentence: (payer, recv, a, b) => `${payer} يدفع ${a} ج.م لـ${recv} مباشرة، أو يورّد ${b} ج.م للخزنة، عشان الاتنين يتساووا`,
  },
  en: {
    loading: 'Loading…', syncing: 'Updating…', back: 'Back', connErr: 'Connection problem', retry: 'Try again', settings: 'Settings',
    badResp: 'Unexpected server response. Check the script link.', genericErr: 'Something went wrong', cantRefresh: "Couldn't refresh: ",
    tabHome: 'Home', tabHoshas: 'Plots', tabJournal: 'Log', tabPartners: 'Partners', newEntry: 'New entry',
    farm: 'Angel Michael Farm', place: 'Dayrut', hello: 'Hello', helloName: 'Hello, ', install: 'Install app',
    installPhone: 'Install app on this phone', installHint: 'In the Chrome ⋮ menu choose "Install app" or "Add to Home screen"',
    apiUrl: 'Script link (Web app URL)', secret: 'Secret code', yourName: 'Your name (saved with each entry)', namePh: 'e.g. Milad',
    enter: 'Sign in', saveTest: 'Save and test connection', testing: 'Testing connection…', connected: 'Connected to the sheet',
    setupSub: 'First time only: enter the script link and secret code',
    setupHint: 'The link and code are saved on this phone only. The link comes from Apps Script after Deploy, and the code is the one set from the "الأب" menu in the sheet.',
    reloadLists: 'Reload lists from the sheet', listsUpdated: 'Lists updated', logout: 'Sign out on this phone', language: 'Language',
    plots: n => `${n} plots`, feddan: 'feddan', year: 'Year', yearCost: y => `${y} cost`, egp: 'EGP',
    sinceStart: 'Since start', perFeddanShort: 'per feddan', cash: 'Cash box', yearSales: 'Sales this year',
    partnerBalance: 'Partner balance', details: 'Details', monthlyCost: 'Monthly cost', changingYear: 'Changing year…',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    setupChip: 'Setup', producing: 'Producing', perFeddanUnit: '/ feddan', totalSetup: 'Total establishment cost', avgFeddan: 'Average per feddan',
    plotsHint: 'Figures are cumulative since establishment, including each plot’s share of shared expenses and asset depreciation.',
    crop: 'Crop', variety: 'Variety', notSet: 'not set', sharedPct: 'share of shared costs', costToDate: 'Cost to date',
    costPerFeddan: 'Cost per feddan', byItem: 'Cost by item', noCosts: 'No expenses on this plot yet', recent: 'Recent entries',
    sharedTag: 'shared portion', noMoves: 'No entries',
    newTitle: 'New entry', expense: 'Expense', expenseSub: 'On a plot or shared, paid from the cash box',
    move: 'Partner entry', moveSub: 'Deposit, withdrawal, or settlement between partners', sale: 'Crop sale', saleSub: 'From a plot, into the cash box',
    asset: 'Fixed asset', assetSub: 'Well, pump, fence, roads… depreciated across plots',
    saving: 'Saving…', saved: 'Saved', fromCash: 'From the cash box', paidOwn: p => `${p} paid personally`, alreadyRecorded: 'Already recorded as an expense',
    addExpense: 'New expense', date: 'Date', amount: 'Amount (EGP)', item: 'Item', chargeTo: 'Charge to', specificPlot: 'Specific plot',
    sharedArea: 'Shared (by area)', whoPaid: 'Who paid?', supplier: 'Supplier / contractor', supplierPh: 'Pick or type a name',
    desc: 'Description', descPh: 'e.g. laser leveling', docNo: 'Invoice / receipt no.', saveExpense: 'Save expense',
    cashHint: 'Expenses are paid from the cash box. Partner money goes in through "Partner entry → Deposit to cash box".', enterAmount: 'Enter the amount',
    partner: 'Partner', moveType: 'Type', depositTxt: 'Deposit money to the cash box', withdrawTxt: 'Withdraw money from the cash box',
    settleTxt: 'Pay the other partner directly (settlement)', descPh2: 'e.g. bank transfer',
    settleHint: 'A settlement is recorded for both partners at once: paid for the payer, received for the other.', saveMove: 'Save entry',
    hSales: 'Sales', hNet: 'Net', saleToCash: 'Sale money goes into the cash box. Splitting between partners is done later via "Partner entry → Withdrawal".',
    plot: 'Plot', cropName: 'Crop', buyer: 'Buyer', qty: 'Quantity (kg)', price: 'Price (EGP/kg)', saleTotal: 'Sale total',
    whereMoney: 'Where did the money go?', toCash: 'Into the farm cash box', toSplit: 'Split between partners by share',
    toPartner: p => `All received by ${p}`, toMixed: 'Part to cash box, rest split', toBoxAmt: 'Amount into the cash box',
    impact: 'Effect on partner balance', notes: 'Notes', saveSale: 'Save sale', enterQtyPrice: 'Enter quantity and price',
    assetName: 'Asset', assetPh: 'e.g. artesian well, pump, fence', startDate: 'In service from', life: 'Useful life (years)', cost: 'Cost (EGP)',
    allPlots: 'All plots (shared by area)', paidFrom: 'Paid from?', supplierOnly: 'Supplier',
    assetHint: 'The asset price is paid from the cash box and recorded in the journal, then depreciated monthly over its life across plots.',
    saveAsset: 'Save asset', enterAssetName: 'Enter the asset name', enterCostLife: 'Enter cost and life',
    journal: 'Log', refresh: 'Refresh', kExpense: 'Expense', kMove: 'Partner', kSale: 'Sale', saleOf: 'Sale of', cropDefault: 'crop',
    noEntries: 'No entries yet. Start with the + button below.', editInSheet: 'Editing and deleting are done in the sheet.',
    partners: 'Partners', contributions: 'Deposits to cash box', outOfPocket: 'Paid personally', settlementsPaid: 'Settlements paid',
    withdrawals: 'Withdrawals', settlementsReceived: 'Settlements received', salesReceived: 'Sales received', salesShare: 'Share of split sales',
    net: 'Total deposited', fair: 'Share by percentage', addMoveBtn: 'Record a deposit or settlement',
    isOwed: 'is owed', owes: 'owes', even: 'settled', settledAll: 'Partners are even; no settlement needed',
    stock: 'Store', stockSub: 'Fertilizer and pesticide balances and value', buy: 'Buy for store', buySub: 'Fertilizer, pesticide… paid from cash, goes to store',
    issue: 'Issue from store', issueSub: 'To a plot or shared, at average purchase cost', stockValue: 'Store value',
    product: 'Product', newProduct: '+ New product', productName: 'Product name', productPh: 'e.g. Urea 46%', unit: 'Unit',
    nameEn: 'English name (optional)', qtyU: u => `Quantity${u ? ' (' + u + ')' : ''}`, totalPrice: 'Total price (EGP)', unitPrice: 'Unit price',
    saveBuy: 'Save purchase', saveIssue: 'Save issue', balance: 'Balance', avgPrice: 'Avg price', available: 'Available',
    enterProduct: 'Pick or type a product', enterQty: 'Enter the quantity', notEnough: b => `Not enough stock, available ${b}`,
    buyHint: 'A purchase is paid from the cash box and logged against "Store"; it is not charged to any plot until issued.',
    issueHint: 'An issue does not touch the cash box (paid at purchase). Its value = qty × average purchase price, charged to the plot.',
    noStock: 'The store is empty. Start with "Buy for store".', stockMoves: 'Recent store entries', bought: 'Purchase', issued: 'Issue', value: 'Value',
    issueFor: 'Issue to', emptyStock: 'No stock available', needDeploy: 'The store needs the updated script code (Deploy a new version).',
    assets: 'Assets', assetsValue: 'Assets value', assetCost: 'Cost', assetDep: 'Depreciated to date', assetBook: 'Current value',
    perMonth: 'per month', years: n => `${n} years`, noDep: 'Not depreciated', inService: 'In service', spentOn: 'Spent on it',
    assetsHint: 'An asset is charged to the plots as monthly depreciation over its life, not all at once.', noAssets: 'No assets yet',
    budget: 'Budget', budgetSub: "Plan next month's spending and track this month", bPlan: 'Planning', bRun: 'In progress', bClosed: 'Closed',
    bOpen: 'Open for additions', bActive: 'Active', bDone: 'Done', bLeft: 'Remaining', bNew: 'New item', bItemPh: 'Item (e.g. 20 bags potassium sulfate)',
    bCat: 'Category', bPlot: 'Plot (optional)', bGeneral: 'General', bPri: 'Priority', bAdd: 'Add', bNone: 'No items',
    bNotDone: 'Not done yet', bCarried: 'Carried over from', bCarryNote: 'Any item not marked "Done" or "Cancel" by month end carries over to the next month automatically',
    bDoneBtn: 'Done ✔', bCancel: 'Cancel', bUndo: 'Undo', bDel: 'Delete this item?', bEditItem: 'Edit item', bEditAmt: 'Edit amount',
    bEnterItem: 'Enter the item', bActual: 'Actual spending in the journal', bTotal: 'Total', bTapPri: 'Tap a priority to change it', edit: 'Edit', bItems: 'items', bTwoTotal: 'Needed ahead (remaining + next month)', bDate: 'Date (within the month)', bDetails: 'Details (optional)', bDetailsPh: 'Quantity, supplier, notes…', bSave: 'Save', bNoDate: 'No date', searchPh: 'Type to search…', noMatch: 'No matches',
    payHow: 'Payment', payCash: 'Cash from box', payCredit: 'On credit (supplier)', creditHint: 'Credit is not taken from the cash box now. It is owed to the supplier; when you pay, record "Pay supplier".',
    needSupplier: 'Enter the supplier name', credit: 'Credit', paySup: 'Pay supplier', paySupSub: 'Cash to a supplier we bought from on credit',
    suppliers: 'Suppliers', suppliersSub: 'What we owe each supplier', payable: 'Owed to suppliers', due: 'Still owed',
    creditBuys: 'Credit purchases', paidTo: 'Paid', savePay: 'Save payment', noSuppliers: 'No credit purchases yet',
    payAll: 'Pay', cPay: 'Supplier payments',
    cDep: 'Partner deposits', cSales: 'Sales', cOut: 'Expenses & assets', cWd: 'Partner withdrawals',
    ledger: 'Money flow', allF: 'All', inF: 'In', outF: 'Out', assetsF: 'Assets', expF: 'Expenses', storeF: 'Store', salesF: 'Sales',
    totalIn: 'Into cash box', totalOut: 'Out of cash box', balAfter: 'Balance', allYears: 'All years', count: n => `${n} entries`, noCash: 'no cash',
    settleSentence: (payer, recv, a, b) => `${payer} pays ${a} EGP directly to ${recv}, or deposits ${b} EGP to the cash box, to even out.`,
  },
};
const T = (k, ...a) => { const v = (STR[LANG] && STR[LANG][k]) || STR.ar[k]; return typeof v === 'function' ? v(...a) : v; };

// ترجمة الأسماء اللي جاية من الشيت (الحوش، البنود، القوائم…)
const EXTRA_TR = { 'مصروفات مشتركة (نصيب الحوشة)': 'Shared expenses (plot share)', 'إهلاك الأصول (نصيب الحوشة)': 'Asset depreciation (plot share)', 'أخرى': 'Other' };
// أسماء الشركاء بتظهر بالإنجليزي دايماً
const PARTNER_EN = { 'كيرلس موسى': 'Kyrillos Moussa', 'ميلاد رزق': 'Milad Rezk' };
const pn = v => PARTNER_EN[v] || (CFG && CFG.tr && CFG.tr[v]) || v;
const dn = v => (LANG === 'en' && v !== undefined && v !== null ? ((CFG && CFG.tr && CFG.tr[v]) || EXTRA_TR[v] || v) : v);

function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.title = LANG === 'ar' ? 'مزرعة الملاك ميخائيل – ديروط' : 'Angel Michael Farm – Dayrut';
  const tb = $('#tabbar');
  if (tb) {
    tb.setAttribute('aria-label', T('tabHome'));
    [['home', 'tabHome'], ['hoshas', 'tabHoshas'], ['journal', 'tabJournal'], ['partners', 'tabPartners']].forEach(([tab, k]) => {
      const a = tb.querySelector(`[data-tab="${tab}"] span`); if (a) a.textContent = T(k);
    });
    const fab = tb.querySelector('.fab'); if (fab) fab.setAttribute('aria-label', T('newEntry'));
  }
  $('#sync').textContent = T('syncing');
}
function setLang(l) { LANG = l; store.set('lang', l); applyLang(); route(); }
const langBtn = (style) => `<button type="button" class="chip lang-btn" style="${style || ''}" onclick="setLang('${LANG === 'ar' ? 'en' : 'ar'}')" aria-label="${T('language')}">${LANG === 'ar' ? 'EN' : 'ع'}</button>`;

// ===================== الاتصال =====================
const api = {
  url() { return store.get('api', ''); },
  key() { return store.get('key', ''); },
  async get(action, params = {}) {
    const q = new URLSearchParams({ action, key: api.key(), ...params });
    return api._handle(await fetch(api.url() + '?' + q.toString(), { redirect: 'follow' }));
  },
  async post(action, data) {
    // text/plain عشان المتصفح ما يبعتش طلب preflight لـ Apps Script
    const res = await fetch(api.url(), {
      method: 'POST', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, key: api.key(), data }),
    });
    return api._handle(res);
  },
  async _handle(res) {
    let j;
    try { j = await res.json(); } catch (e) { throw new Error(T('badResp')); }
    if (!j.ok) {
      if (j.auth === false) { store.del('key'); }
      throw new Error(j.error || T('genericErr'));
    }
    return j.data;
  },
};

let CFG = store.get('cfg', null);
async function loadConfig(force) {
  if (CFG && !force) return CFG;
  CFG = await api.get('config');
  store.set('cfg', CFG);
  return CFG;
}

// ===================== أدوات =====================
function $(s, el = document) { return el.querySelector(s); }
const view = () => $('#view');
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(Number(n) || 0).toLocaleString('en-US');
const signed = n => (n > 0.5 ? '+' : n < -0.5 ? '−' : '') + fmt(Math.abs(n));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const enc = s => encodeURIComponent(s);
const statusWord = b => (b > 0.5 ? T('isOwed') : b < -0.5 ? T('owes') : T('even'));

/** جملة التسوية بتتحسب هنا عشان تظهر باللغة المختارة. */
function settleText(rows) {
  const payer = rows.find(p => p.balance < -0.5), recv = rows.find(p => p.balance > 0.5);
  if (!payer || !recv) return T('settledAll');
  const amt = Math.abs(payer.balance), share = payer.share || 0.5;
  return T('settleSentence', pn(payer.name), pn(recv.name), fmt(amt), fmt(amt / (1 - share)));
}

const ICON = {
  back: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  gear: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  refresh: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
};

function toast(msg, err) {
  const t = $('#toast');
  t.textContent = msg; t.className = err ? 'err' : ''; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, err ? 4500 : 2500);
}
function loading(msg) { view().innerHTML = `<div class="loading"><div class="spinner"></div>${esc(msg || T('loading'))}</div>`; }
function bar(title, back, extra) {
  return `<header class="bar">${back ? `<a class="icon-btn back" href="${back}" aria-label="${T('back')}">${ICON.back}</a>` : ''}<h1>${esc(title)}</h1><span style="flex:1"></span>${extra || ''}</header>`;
}
function errorView(e, retry) {
  view().innerHTML = `${bar(T('connErr'))}<div class="wrap"><div class="card"><p>${esc(e.message)}</p>
    <button class="btn" id="retry">${T('retry')}</button><a class="btn ghost" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="#settings">${T('settings')}</a></div></div>`;
  $('#retry').onclick = retry;
}

// ===================== الكاش على الموبايل =====================
// بيعرض آخر بيانات محفوظة فوراً، وبعدين بيحدّثها من الشيت في الخلفية.
const FRESH_MS = 60 * 1000; // لو البيانات أحدث من دقيقة مش بنطلبها تاني
function putView(key, d) { store.set('v_' + key, { t: Date.now(), d }); }
function markStale() { ['dash', 'journal', 'partners', 'stock', 'assets', 'suppliers', 'budget'].forEach(k => { const v = store.get('v_' + k, null); if (v) { v.t = 0; store.set('v_' + k, v); } }); }

async function showCached(cacheKey, fetcher, render, retry) {
  const key = 'v_' + cacheKey, here = location.hash;
  const raw = store.get(key, null);
  const old = raw && raw.d !== undefined ? raw : null;
  const sync = $('#sync');
  if (old) render(old.d); else loading();
  if (old && Date.now() - old.t < FRESH_MS) return;
  sync.hidden = false;
  try {
    const fresh = await fetcher();
    putView(cacheKey, fresh);
    if (location.hash === here) render(fresh);
  } catch (e) {
    if (!old) errorView(e, retry);
    else toast(T('cantRefresh') + e.message, true);
  } finally { sync.hidden = true; }
}

// طلب واحد بيجيب الرئيسية والسجل والشركاء مرة واحدة
async function fetchAll() {
  await loadConfig();
  let all;
  try { all = await api.get('all'); }
  catch (e) {
    if (!/غير معروف/.test(e.message)) throw e; // السكريبت لسه على نسخة قديمة
    return api.get('dashboard');
  }
  putView('journal', all.journal); putView('partners', all.partners); if (all.stock) putView('stock', all.stock);
  return all.dashboard;
}

// ===================== التوجيه =====================
const routes = {
  home: viewHome, hoshas: viewHoshas, hosha: viewHosha, add: viewAdd, expense: viewExpense, sale: viewSale,
  move: viewMove, asset: viewAsset, journal: viewJournal, partners: viewPartners, settings: viewSettings,
  stock: viewStock, buy: viewBuy, issue: viewIssue, assets: viewAssets, assetinfo: viewAssetInfo,
  suppliers: viewSuppliers, supplier: viewSupplierInfo, paysup: viewPaySup, budget: viewBudget,
};

function route() {
  if (!api.url() || !api.key()) { $('#tabbar').hidden = true; return viewSetup(); }
  $('#tabbar').hidden = false;
  const [name, arg] = (location.hash.slice(1) || 'home').split('/');
  document.querySelectorAll('#tabbar [data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === name));
  window.scrollTo(0, 0);
  (routes[name] || viewHome)(arg ? decodeURIComponent(arg) : undefined);
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', () => { applyLang(); route(); });

// ===================== التثبيت كأبلكيشن =====================
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; const b = $('#installBtn'); if (b) b.hidden = false; });
async function doInstall() {
  if (!installEvt) return toast(T('installHint'));
  installEvt.prompt(); await installEvt.userChoice; installEvt = null;
  const b = $('#installBtn'); if (b) b.hidden = true;
}
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {}));

// ===================== الإعداد =====================
function settingsForm(isSetup) {
  return `<form id="setForm">
    <div class="field"><label for="api">${T('apiUrl')}</label>
      <input id="api" dir="ltr" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(api.url())}" required></div>
    <div class="field"><label for="key">${T('secret')}</label>
      <input id="key" dir="ltr" type="password" autocomplete="current-password" value="${esc(api.key())}" required></div>
    <div class="field"><label for="user">${T('yourName')}</label>
      <input id="user" value="${esc(store.get('user', ''))}" placeholder="${T('namePh')}"></div>
    <button class="btn" type="submit">${isSetup ? T('enter') : T('saveTest')}</button>
  </form>`;
}

async function saveSettings(ev) {
  ev.preventDefault();
  const btn = ev.target.querySelector('button[type=submit]');
  store.set('api', $('#api').value.trim());
  store.set('key', $('#key').value.trim());
  store.set('user', $('#user').value.trim());
  btn.disabled = true; btn.textContent = T('testing');
  try {
    await api.get('ping');
    await loadConfig(true);
    toast(T('connected'));
    location.hash = '#home'; route();
  } catch (e) {
    toast(e.message, true);
    btn.disabled = false; btn.textContent = T('retry');
  }
}

function viewSetup() {
  view().innerHTML = `<section class="hero"><div class="top"><h1>${T('farm')} – ${T('place')}</h1>${langBtn()}</div><span class="sub">${T('setupSub')}</span></section>
    <div class="wrap"><div class="card">${settingsForm(true)}</div><p class="hint">${T('setupHint')}</p></div>`;
  $('#setForm').onsubmit = saveSettings;
}

function viewSettings() {
  view().innerHTML = `${bar(T('settings'), '#home')}<div class="wrap">
    <div class="card"><span class="muted">${T('language')}</span>
      <div class="seg" id="langSeg"><button type="button" data-v="ar" aria-pressed="${LANG === 'ar'}">العربية</button><button type="button" data-v="en" aria-pressed="${LANG === 'en'}">English</button></div></div>
    <div class="card">${settingsForm(false)}</div>
    <button class="btn" id="install2">${T('installPhone')}</button>
    <button class="btn ghost" id="reloadCfg">${T('reloadLists')}</button>
    <button class="btn ghost" id="logout">${T('logout')}</button></div>`;
  $('#langSeg').onclick = ev => { const b = ev.target.closest('button'); if (b && b.dataset.v !== LANG) setLang(b.dataset.v); };
  $('#setForm').onsubmit = saveSettings;
  $('#install2').onclick = doInstall;
  $('#reloadCfg').onclick = async () => { try { await loadConfig(true); toast(T('listsUpdated')); } catch (e) { toast(e.message, true); } };
  $('#logout').onclick = () => { ['api', 'key', 'cfg', 'v_dash', 'v_journal', 'v_partners', 'v_stock', 'v_assets', 'v_suppliers', 'v_budget'].forEach(store.del); CFG = null; location.hash = ''; route(); };
}

// ===================== الرئيسية =====================
function viewHome() { showCached('dash', fetchAll, renderHome, viewHome); }
function renderHome(d) {
  const cfg = CFG || { hoshas: [], years: [] };
  const maxM = Math.max(1, ...d.monthly.map(m => m.cost));
  const years = (cfg.years || []).map(y => `<option ${y == d.year ? 'selected' : ''}>${y}</option>`).join('');
  const user = store.get('user', '');
  const partnerPill = p => {
    const cls = p.balance > 0.5 ? 'pill-pos' : p.balance < -0.5 ? 'pill-neg' : 'pill-zero';
    const tcls = p.balance > 0.5 ? 'pos' : p.balance < -0.5 ? 'neg' : '';
    return `<div class="row ${cls}"><b dir="ltr">${esc(pn(p.name))}</b><b class="${tcls}">${signed(p.balance)} ${statusWord(p.balance)}</b></div>`;
  };
  view().innerHTML = `
  <section class="hero compact">
    <div class="top"><h1>🌴 ${T('farm')} – ${T('place')}</h1>
      <span style="display:flex;align-items:center;gap:4px"><button class="chip" id="installBtn" ${installEvt ? '' : 'hidden'} style="border:0">${T('install')}</button>${langBtn()}<a class="icon-btn" style="color:#fff;width:36px;height:36px" href="#settings" aria-label="${T('settings')}">${ICON.gear}</a></span></div>
    <div class="top"><span class="sub">${esc(user ? T('helloName') + user : T('hello'))} · ${T('plots', cfg.hoshas.length)} · ${fmt(d.total.area)} ${T('feddan')}</span>
      <select class="year-select" id="year" aria-label="${T('year')}">${years}</select></div>
  </section>
  <div class="wrap home">
    <section class="card budhome" id="budHome">${budHomeHtml()}</section>
    <div class="grid2 duo"><section class="card">
      <span class="muted">${T('yearCost', esc(d.year))}</span>
      <span class="big">${fmt(d.kpis.yearCost)} <small style="font-size:15px">${T('egp')}</small></span>
      <span class="muted">${T('sinceStart')} ${fmt(d.kpis.totalCost)} · ${T('perFeddanShort')} ${fmt(d.kpis.perFeddan)}</span>
      <span class="muted">${T('yearSales')} <b class="pos">${fmt(d.kpis.yearSales)}</b></span>
    </section>
    ${cashCard(d)}</div>
    <div class="grid2">
      <a class="kpi link" href="#assets"><span class="muted">${T('assetsValue')}</span><span class="v">${fmt(d.kpis.assets || 0)}</span><span class="muted sm">${T('details')} ›</span></a>
      <a class="kpi link" href="#stock"><span class="muted">${T('stockValue')}</span><span class="v">${fmt(d.kpis.stock || 0)}</span><span class="muted sm">${T('details')} ›</span></a>
    </div>
    ${d.kpis.payable !== undefined ? `<a class="card" href="#suppliers" style="text-decoration:none;color:inherit"><div class="row"><span class="muted">${T('payable')}</span><span><b class="${d.kpis.payable > 0.5 ? 'neg' : ''}" style="font-size:18px">${fmt(d.kpis.payable)}</b> <span class="muted sm">›</span></span></div></a>` : ''}
    <section class="card">
      <div class="row"><h2>${T('partnerBalance')}</h2><a href="#partners">${T('details')}</a></div>
      ${d.partners.map(partnerPill).join('')}
      <div class="note">${esc(settleText(d.partners))}</div>
    </section>
    <section class="card">
      <h2>${T('monthlyCost')}</h2>
      <div class="bars">${d.monthly.map((m, i) => `<div class="b" title="${esc(T('months')[i])}: ${fmt(m.cost)}"><i style="height:${Math.round(m.cost / maxM * 100)}%"></i><span>${esc(T('months')[i].slice(0, 3))}</span></div>`).join('')}</div>
    </section>
    <section style="display:flex;flex-direction:column;gap:10px">
      <h2 style="font-size:16px">${T('tabHoshas')}</h2>
      <div class="grid2">${d.hoshas.map(hoshaCard).join('')}</div>
    </section>
  </div>`;
  $('#installBtn').onclick = doInstall;
  $('#year').onchange = async ev => {
    loading(T('changingYear'));
    try { await api.post('setYear', { year: Number(ev.target.value) }); markStale(); } catch (e) { toast(e.message, true); }
    viewHome();
  };
  refreshBudHome();
}

// الخزنة = توريد الشركاء + المبيعات − المصروفات − السحب (من حركة الفلوس)
function cashCard(d) {
  const j = (store.get('v_journal', null) || {}).d;
  let dep = 0, sal = 0, out = 0, wd = 0, sp = 0;
  const ok = Array.isArray(j) && j.length && j[0].cash !== undefined;
  if (ok) j.forEach(i => { if (i.kind === 'move') { if (i.cash > 0) dep += i.cash; else wd -= i.cash; } else if (i.kind === 'sale') sal += i.cash; else if (i.kind === 'pay') sp -= i.cash; else out -= i.cash; });
  const row = (k, v, cls, sign) => `<div class="row"><span class="muted">${T(k)}</span><b class="${cls}">${sign}${fmt(v)}</b></div>`;
  return `<a class="card" href="#journal" style="text-decoration:none;color:inherit">
    <div class="row"><span class="muted">${T('cash')}</span><span class="muted sm">${T('details')} ›</span></div>
    <span class="big ${d.kpis.cash < 0 ? 'neg' : ''}">${fmt(d.kpis.cash)} <small style="font-size:15px">${T('egp')}</small></span>
    ${ok ? row('cDep', dep, 'pos', '+') + row('cSales', sal, 'pos', '+') + row('cOut', out, 'neg', '−') + (sp > 0.5 ? row('cPay', sp, 'neg', '−') : '') + (wd > 0.5 ? row('cWd', wd, 'neg', '−') : '') : ''}
  </a>`;
}

function hoshaCard(h) {
  return `<a class="hosha-card" href="#hosha/${enc(h.name)}">
    <div class="row"><span class="name">${esc(dn(h.name))}</span><span class="chip soft">${h.status === 'منتجة' ? T('producing') : T('setupChip')}</span></div>
    <span class="muted">${h.area} ${T('feddan')} · ${esc(h.crop || '—')}</span>
    <span class="v">${fmt(h.totalCost)}</span>
    <span class="muted">${fmt(h.perFeddan)} ${T('perFeddanUnit')}</span>
    ${h.sales !== undefined ? `<div class="row" style="border-top:1px solid var(--border);padding-top:4px;margin-top:2px"><span class="muted">${T('hSales')} ${fmt(h.sales)}</span><b class="${h.net > 0.5 ? 'pos' : h.net < -0.5 ? 'neg' : ''}" style="font-size:13px">${signed(h.net)}</b></div>` : ''}</a>`;
}

function viewHoshas() { showCached('dash', () => api.get('dashboard'), renderHoshas, viewHoshas); }
function renderHoshas(d) {
  view().innerHTML = `${bar(T('tabHoshas'))}<div class="wrap">
    <div class="card"><div class="row"><span class="muted">${T('totalSetup')}</span><b>${fmt(d.total.totalCost)}</b></div>
    <div class="row"><span class="muted">${T('avgFeddan')}</span><b>${fmt(d.total.perFeddan)}</b></div>
    ${d.total.sales !== undefined ? `<div class="row"><span class="muted">${T('hSales')}</span><b>${fmt(d.total.sales)}</b></div><div class="row"><span class="muted">${T('hNet')}</span><b class="${d.total.net > 0.5 ? 'pos' : d.total.net < -0.5 ? 'neg' : ''}">${signed(d.total.net)}</b></div>` : ''}</div>
    <div class="grid2">${d.hoshas.map(hoshaCard).join('')}</div>
    <p class="hint">${T('plotsHint')}</p></div>`;
}

function viewHosha(name) { showCached('hosha_' + name, () => api.get('hosha', { name }), renderHosha, () => viewHosha(name)); }
function renderHosha(h) {
  const max = Math.max(1, ...h.breakdown.map(b => b.amount));
  view().innerHTML = `
  <section class="hero">
    <div class="top"><a class="icon-btn back" style="color:#fff" href="#hoshas" aria-label="${T('back')}">${ICON.back}</a>
      <h1 style="flex:1">${esc(dn(h.name))}</h1><span class="chip">${esc(dn(h.status))}</span></div>
    <span class="sub">${h.area} ${T('feddan')} · ${T('crop')}: ${esc(h.crop || T('notSet'))} · ${T('variety')}: ${esc(h.variety || T('notSet'))} · ${T('sharedPct')} ${Math.round(h.ratio * 1000) / 10}%</span>
    <div class="grid2" style="margin-top:6px">
      <div><span class="sub">${T('costToDate')}</span><div class="mid">${fmt(h.total)}</div></div>
      <div><span class="sub">${T('costPerFeddan')}</span><div class="mid">${fmt(h.perFeddan)}</div></div>
      ${h.sales !== undefined ? `<div><span class="sub">${T('hSales')}</span><div class="mid">${fmt(h.sales)}</div></div>
      <div><span class="sub">${T('hNet')}</span><div class="mid">${signed(h.net)}</div></div>` : ''}
    </div>
  </section>
  <div class="wrap">
    <section class="card"><h2>${T('byItem')}</h2>
      ${h.breakdown.length ? h.breakdown.map(b => `<div style="display:flex;flex-direction:column;gap:4px">
        <div class="row"><span>${esc(dn(b.name))}</span><b>${fmt(b.amount)}</b></div>
        <div class="meter"><i style="width:${Math.round(b.amount / max * 100)}%"></i></div></div>`).join('') : `<div class="empty">${T('noCosts')}</div>`}
    </section>
    <section class="list"><h2 style="font-size:15px">${T('recent')}</h2>
      ${h.recent.length ? h.recent.map(r => `<div class="item"><div><div class="t">${esc(r.sale ? T('saleOf') + ' ' + (String(r.title).replace(/^بيع\s*/, '') || T('cropDefault')) : dn(r.title))}${r.shared ? `<span class="tag">${T('sharedTag')}</span>` : ''}</div>
        <div class="s">${esc(r.date)} · ${esc(dn(r.by || ''))}${r.desc ? ' · ' + esc(r.desc) : ''}</div></div><span class="a ${r.sale ? 'pos' : ''}">${r.sale ? '+' : ''}${fmt(r.amount)}</span></div>`).join('') : `<div class="empty">${T('noMoves')}</div>`}
    </section>
  </div>`;
}

// ===================== الإضافة =====================
function viewAdd() {
  view().innerHTML = `${bar(T('newTitle'), '#home')}<div class="wrap"><div class="menu-grid">
    <a class="plan wide" href="#budget"><i class="ico" aria-hidden="true">📅</i><div class="txt"><b>${T('budget')}</b><span>${T('budgetSub')}</span></div></a>
    <a class="out" href="#expense"><i class="ico" aria-hidden="true">🧾</i><b>${T('expense')}</b><span>${T('expenseSub')}</span></a>
    <a class="out" href="#asset"><i class="ico" aria-hidden="true">🏗️</i><b>${T('asset')}</b><span>${T('assetSub')}</span></a>
    <a class="in" href="#move"><i class="ico" aria-hidden="true">🤝</i><b>${T('move')}</b><span>${T('moveSub')}</span></a>
    <a class="in" href="#sale"><i class="ico" aria-hidden="true">🌾</i><b>${T('sale')}</b><span>${T('saleSub')}</span></a>
    <a class="out" href="#buy"><i class="ico" aria-hidden="true">🛒</i><b>${T('buy')}</b><span>${T('buySub')}</span></a>
    <a class="store" href="#issue"><i class="ico" aria-hidden="true">🧪</i><b>${T('issue')}</b><span>${T('issueSub')}</span></a>
    <a class="out" href="#paysup"><i class="ico" aria-hidden="true">💸</i><b>${T('paySup')}</b><span>${T('paySupSub')}</span></a>
    <a class="store" href="#suppliers"><i class="ico" aria-hidden="true">🚚</i><b>${T('suppliers')}</b><span>${T('suppliersSub')}</span></a>
    <a class="store wide" href="#stock"><i class="ico" aria-hidden="true">📦</i><div class="txt"><b>${T('stock')}</b><span>${T('stockSub')}</span></div></a>
  </div></div>`;
}

function segInit(root, onChange) {
  root.querySelectorAll('[data-seg]').forEach(group => {
    group.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      onChange && onChange(group.dataset.seg, b.dataset.v);
    });
  });
}
const segVal = name => { const b = document.querySelector(`[data-seg="${name}"] [aria-pressed="true"]`); return b ? b.dataset.v : ''; };
const radioVal = name => { const r = document.querySelector(`input[name="${name}"]:checked`); return r ? r.value : ''; };

async function submitWith(form, action, collect, done) {
  form.onsubmit = async ev => {
    ev.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    let data;
    try { data = collect(); } catch (e) { return toast(e.message, true); }
    data.user = store.get('user', '');
    btn.disabled = true; const old = btn.textContent; btn.textContent = T('saving');
    try { const r = await api.post(action, data); markStale(); toast(T('saved')); done(r); }
    catch (e) { toast(e.message, true); }
    finally { btn.disabled = false; btn.textContent = old; }
  };
}

// القيم اللي بتتبعت للشيت بتفضل بالعربي، واللي بيظهر بس هو اللي بيتترجم
// ===== قايمة فيها بحث: بتتفلتر مع كل حرف =====
const normAr = s => String(s || '').toLowerCase().replace(/[أإآا]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ًٌٍَُِّْـ]/g, '').trim();
function searchSelect(sel) {
  if (!sel || sel.dataset.ss) return;
  sel.dataset.ss = '1';
  const opts = [...sel.options].map(o => ({ v: o.value, t: o.textContent, g: o.parentElement.tagName === 'OPTGROUP' ? o.parentElement.label : '' }));
  const box = document.createElement('div'); box.className = 'ss';
  const inp = document.createElement('input'); inp.type = 'search'; inp.className = 'ss-in'; inp.autocomplete = 'off'; inp.placeholder = T('searchPh');
  const list = document.createElement('div'); list.className = 'ss-list'; list.hidden = true; list.setAttribute('role', 'listbox');
  sel.hidden = true; sel.after(box); box.append(inp, list);
  if (sel.id && sel.labels && sel.labels[0]) { inp.id = sel.id + '_ss'; sel.labels[0].htmlFor = inp.id; }
  const cur = () => opts.find(x => x.v === sel.value);
  const show = () => { const c = cur(); inp.value = c ? c.t : ''; };
  const draw = q => {
    const nq = normAr(q);
    const hit = opts.filter(x => !nq || normAr(x.t + ' ' + x.v + ' ' + x.g).includes(nq));
    let last = null;
    list.innerHTML = hit.length ? hit.map(x => { const head = x.g && x.g !== last ? `<div class="ss-g">${esc(x.g)}</div>` : ''; last = x.g; return head + `<button type="button" role="option" data-v="${esc(x.v)}" aria-selected="${x.v === sel.value}">${esc(x.t)}</button>`; }).join('') : `<div class="ss-none">${T('noMatch')}</div>`;
    list.hidden = false;
  };
  const pick = v => {
    sel.value = v; show(); list.hidden = true; inp.blur();
    sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
  };
  inp.addEventListener('focus', () => { inp.value = ''; draw(''); });
  inp.addEventListener('input', () => draw(inp.value));
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); const b = list.querySelector('button[data-v]'); if (b) pick(b.dataset.v); }
    if (e.key === 'Escape') { list.hidden = true; show(); inp.blur(); }
  });
  list.addEventListener('pointerdown', e => e.preventDefault());
  list.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) pick(b.dataset.v); });
  inp.addEventListener('blur', () => setTimeout(() => { list.hidden = true; show(); }, 150));
  show();
}

function itemOptions(cfg, filter) {
  const groups = {};
  cfg.items.filter(filter || (() => true)).forEach(i => { (groups[i.group] = groups[i.group] || []).push(i.name); });
  return Object.keys(groups).map(g => `<optgroup label="${esc(dn(g))}">${groups[g].map(n => `<option value="${esc(n)}">${esc(dn(n))}</option>`).join('')}</optgroup>`).join('');
}
function payOptions(cfg, name, includeNone) {
  return (includeNone ? [`<label class="opt"><input type="radio" name="${name}" value="" checked>${T('alreadyRecorded')}</label>`] : [])
    .concat(cfg.payMethods.map((p, i) => `<label class="opt"><input type="radio" name="${name}" value="${esc(p)}" ${!includeNone && i === 0 ? 'checked' : ''}>${p === 'الخزنة' ? T('fromCash') : esc(T('paidOwn', dn(p)))}</label>`)).join('');
}
const supplierList = cfg => `<datalist id="suppliers">${(cfg.suppliers || []).map(s => `<option value="${esc(s)}">`).join('')}</datalist>`;
const hoshaChips = cfg => `<div class="chips" data-seg="hosha">${cfg.hoshas.map((h, i) => `<button type="button" data-v="${esc(h.name)}" aria-pressed="${i === 0}" aria-label="${esc(dn(h.name))}">${esc(String(dn(h.name)).replace(/^(حوشة|Plot)\s*/, ''))}</button>`).join('')}</div>`;
const payBox = () => `<fieldset><legend>${T('payHow')}</legend>
  <div class="seg" data-seg="pay"><button type="button" data-v="cash" aria-pressed="true">${T('payCash')}</button><button type="button" data-v="credit" aria-pressed="false">${T('payCredit')}</button></div>
  <p class="hint" id="creditHint" hidden>${T('creditHint')}</p></fieldset>`;
const payInit = root => segInit(root, (seg, v) => { if (seg === 'pay') $('#creditHint').hidden = v !== 'credit'; });
const isCredit = () => segVal('pay') === 'credit';
const needSup = () => { if (isCredit() && !$('#supplier').value.trim()) throw new Error(T('needSupplier')); };
const hoshaOptions = cfg => cfg.hoshas.map(h => `<option value="${esc(h.name)}">${esc(dn(h.name))}</option>`).join('');

async function viewExpense() {
  loading();
  let cfg; try { cfg = await loadConfig(); } catch (e) { return errorView(e, viewExpense); }
  view().innerHTML = `${bar(T('addExpense'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="grid2">
      <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}" required></div>
      <div class="field"><label for="amount">${T('amount')}</label><input id="amount" type="number" inputmode="decimal" min="0" step="any" required></div>
    </div>
    <div class="field"><label for="item">${T('item')}</label><select id="item">${itemOptions(cfg, i => i.group !== 'أصول')}</select></div>
    <fieldset><legend>${T('chargeTo')}</legend>
      <div class="seg" data-seg="ctype"><button type="button" data-v="hosha" aria-pressed="true">${T('specificPlot')}</button><button type="button" data-v="shared" aria-pressed="false">${T('sharedArea')}</button></div>
      <div id="hoshaBox">${hoshaChips(cfg)}</div>
    </fieldset>
    ${payBox()}
    <div class="field"><label for="supplier">${T('supplier')}</label><input id="supplier" list="suppliers" placeholder="${T('supplierPh')}">${supplierList(cfg)}</div>
    <div class="field"><label for="desc">${T('desc')}</label><input id="desc" placeholder="${T('descPh')}"></div>
    <div class="field"><label for="doc">${T('docNo')}</label><input id="doc"></div>
    <button class="btn" type="submit">${T('saveExpense')}</button>
  </form></div>`;
  const f = $('#f');
  searchSelect($('#item'));
  segInit(f, (seg, v) => { if (seg === 'ctype') $('#hoshaBox').hidden = v !== 'hosha'; if (seg === 'pay') $('#creditHint').hidden = v !== 'credit'; });
  submitWith(f, 'addExpense', () => {
    const amount = Number($('#amount').value);
    if (!(amount > 0)) throw new Error(T('enterAmount'));
    needSup();
    return {
      date: $('#date').value, amount, item: $('#item').value,
      center: segVal('ctype') === 'shared' ? 'مشترك' : segVal('hosha'),
      paidBy: isCredit() ? 'آجل' : 'الخزنة', supplier: $('#supplier').value, desc: $('#desc').value, docNo: $('#doc').value,
    };
  }, () => { CFG = null; store.del('cfg'); $('#amount').value = ''; $('#desc').value = ''; $('#doc').value = ''; });
}

async function viewMove() {
  loading();
  let cfg; try { cfg = await loadConfig(); } catch (e) { return errorView(e, viewMove); }
  const types = [['توريد للخزنة', T('depositTxt')], ['سحب من الخزنة', T('withdrawTxt')], ['تسوية مدفوعة', T('settleTxt')]];
  view().innerHTML = `${bar(T('move'), '#add')}<div class="wrap"><form id="f" novalidate>
    <fieldset><legend>${T('partner')}</legend><div class="seg" data-seg="partner">${cfg.partners.map((p, i) => `<button type="button" data-v="${esc(p.name)}" aria-pressed="${i === 0}">${esc(pn(p.name))}</button>`).join('')}</div></fieldset>
    <fieldset><legend>${T('moveType')}</legend>${types.map((t, i) => `<label class="opt"><input type="radio" name="type" value="${t[0]}" ${i === 0 ? 'checked' : ''}>${t[1]}</label>`).join('')}</fieldset>
    <div class="grid2">
      <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}"></div>
      <div class="field"><label for="amount">${T('amount')}</label><input id="amount" type="number" inputmode="decimal" min="0" step="any"></div>
    </div>
    <div class="field"><label for="desc">${T('desc')}</label><input id="desc" placeholder="${T('descPh2')}"></div>
    <p class="hint">${T('settleHint')}</p>
    <button class="btn" type="submit">${T('saveMove')}</button>
  </form></div>`;
  const f = $('#f'); segInit(f);
  submitWith(f, 'addMove', () => {
    const amount = Number($('#amount').value);
    if (!(amount > 0)) throw new Error(T('enterAmount'));
    return { date: $('#date').value, partner: segVal('partner'), type: radioVal('type'), amount, desc: $('#desc').value };
  }, () => { $('#amount').value = ''; $('#desc').value = ''; });
}

async function viewSale() {
  loading();
  let cfg; try { cfg = await loadConfig(); } catch (e) { return errorView(e, viewSale); }
  view().innerHTML = `${bar(T('sale'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="grid2">
      <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}"></div>
      <div class="field"><label for="hosha">${T('plot')}</label><select id="hosha">${hoshaOptions(cfg)}</select></div>
    </div>
    <div class="grid2">
      <div class="field"><label for="crop">${T('cropName')}</label><input id="crop"></div>
      <div class="field"><label for="buyer">${T('buyer')}</label><input id="buyer"></div>
    </div>
    <div class="grid2">
      <div class="field"><label for="qty">${T('qty')}</label><input id="qty" type="number" inputmode="decimal" min="0" step="any"></div>
      <div class="field"><label for="price">${T('price')}</label><input id="price" type="number" inputmode="decimal" min="0" step="any"></div>
    </div>
    <div class="total-box"><span class="muted">${T('saleTotal')}</span><span class="mid" id="total">0 ${T('egp')}</span></div>
    <p class="hint">${T('saleToCash')}</p>
    <div class="field"><label for="notes">${T('notes')}</label><input id="notes"></div>
    <button class="btn" type="submit">${T('saveSale')}</button>
  </form></div>`;
  const f = $('#f');
  const calc = () => {
    const total = (Number($('#qty').value) || 0) * (Number($('#price').value) || 0);
    $('#total').textContent = fmt(total) + ' ' + T('egp');
  };
  f.addEventListener('input', calc); f.addEventListener('change', calc); calc();
  submitWith(f, 'addSale', () => {
    const qty = Number($('#qty').value), price = Number($('#price').value);
    if (!(qty > 0) || !(price > 0)) throw new Error(T('enterQtyPrice'));
    return {
      date: $('#date').value, hosha: $('#hosha').value, crop: $('#crop').value, buyer: $('#buyer').value,
      qty, price, dest: 'الخزنة', notes: $('#notes').value,
    };
  }, () => { $('#qty').value = ''; $('#price').value = ''; calc(); });
}

async function viewAsset() {
  loading();
  let cfg; try { cfg = await loadConfig(); } catch (e) { return errorView(e, viewAsset); }
  view().innerHTML = `${bar(T('asset'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="field"><label for="name">${T('assetName')}</label><input id="name" placeholder="${T('assetPh')}"></div>
    <div class="grid2">
      <div class="field"><label for="date">${T('startDate')}</label><input id="date" type="date" value="${today()}"></div>
      <div class="field"><label for="life">${T('life')}</label><input id="life" type="number" inputmode="decimal" min="0" step="any" value="20"></div>
    </div>
    <div class="field"><label for="cost">${T('cost')}</label><input id="cost" type="number" inputmode="decimal" min="0" step="any"></div>
    <div class="field"><label for="center">${T('chargeTo')}</label><select id="center"><option value="مشترك">${T('allPlots')}</option>${hoshaOptions(cfg)}</select></div>
    ${payBox()}
    <div class="field"><label for="supplier">${T('supplierOnly')}</label><input id="supplier" list="suppliers">${supplierList(cfg)}</div>
    <p class="hint">${T('assetHint')}</p>
    <button class="btn" type="submit">${T('saveAsset')}</button>
  </form></div>`;
  const f = $('#f');
  payInit(f);
  submitWith(f, 'addAsset', () => {
    if (!$('#name').value.trim()) throw new Error(T('enterAssetName'));
    needSup();
    const cost = Number($('#cost').value), life = Number($('#life').value);
    if (!(cost > 0) || !(life > 0)) throw new Error(T('enterCostLife'));
    return { name: $('#name').value.trim(), date: $('#date').value, cost, life, center: $('#center').value, paidBy: isCredit() ? 'آجل' : 'الخزنة', supplier: $('#supplier').value };
  }, () => { location.hash = '#home'; });
}

// ===================== السجل والشركاء =====================
function viewJournal() { showCached('journal', () => api.get('journal'), renderJournal, viewJournal); }
let JF = { f: 'all', y: 'all' };
function renderJournal(items) {
  const label = { expense: T('kExpense'), move: T('kMove'), sale: T('kSale'), asset: T('assetsF'), store: T('storeF'), pay: T('paySup') };
  const isA = i => i.sub === 'asset' && i.desc;
  const title = i => i.kind === 'pay' ? T('paySup') : i.kind === 'sale' ? `${T('saleOf')} ${String(i.title || '').replace(/^بيع\s*/, '') || T('cropDefault')}` : isA(i) ? i.desc : dn(i.title);
  const sub = i => isA(i) ? esc(String(i.note || '').replace(/^أصل:\s*/, '')) : i.kind === 'expense' ? `${esc(dn(i.center))}${i.supplier ? ' · ' + esc(i.supplier) : ''}`
    : i.kind === 'move' ? esc(pn(i.partner)) : i.kind === 'pay' ? esc(i.supplier) : `${esc(dn(i.center))} · ${esc(dn(i.dest))}${i.buyer ? ' · ' + esc(i.buyer) : ''}`;
  const has = items.length && items[0].cash !== undefined;
  const cashOf = i => has ? i.cash : (i.kind === 'expense' ? -i.amount : i.amount);
  const years = [...new Set(items.map(i => String(i.date).slice(0, 4)))].sort().reverse();
  const filters = [['all', 'allF'], ['in', 'inF'], ['out', 'outF'], ['asset', 'assetsF'], ['expense', 'expF'], ['store', 'storeF'], ['sale', 'salesF']];
  const match = i => {
    if (JF.y !== 'all' && String(i.date).slice(0, 4) !== JF.y) return false;
    const k = i.kind === 'expense' ? (i.sub || 'expense') : i.kind;
    return JF.f === 'all' || (JF.f === 'in' && cashOf(i) > 0) || (JF.f === 'out' && cashOf(i) < 0) || JF.f === k;
  };
  const list = items.filter(match);
  const tin = list.reduce((t, i) => t + Math.max(0, cashOf(i)), 0), tout = list.reduce((t, i) => t + Math.max(0, -cashOf(i)), 0);
  const chip = (grp, v, txt, on) => `<button type="button" data-g="${grp}" data-v="${v}" aria-pressed="${on}">${esc(txt)}</button>`;
  view().innerHTML = `${bar(T('ledger'), '', `<a class="icon-btn" href="#journal" onclick="markStale();route();return false" aria-label="${T('refresh')}">${ICON.refresh}</a>`)}
  <div class="wrap">
    <div class="chips scroll" id="fy">${chip('y', 'all', T('allYears'), JF.y === 'all')}${years.map(y => chip('y', y, y, JF.y === y)).join('')}</div>
    <div class="chips scroll" id="ff">${filters.map(([v, k]) => chip('f', v, T(k), JF.f === v)).join('')}</div>
    <div class="grid2">
      <div class="kpi"><span class="muted">${T('totalIn')}</span><span class="v pos">${fmt(tin)}</span></div>
      <div class="kpi"><span class="muted">${T('totalOut')}</span><span class="v neg">${fmt(tout)}</span></div>
    </div>
    <span class="muted">${T('count', list.length)}</span>
    <div class="list">${list.length ? list.map(i => { const c = cashOf(i); const k = i.kind === 'expense' ? (i.sub || 'expense') : i.kind; return `<div class="item"><div>
    <div class="t">${esc(title(i))}<span class="tag">${label[k]}</span></div>
    <div class="s">${esc(i.date)} · ${sub(i)}${i.desc && !isA(i) ? ' · ' + esc(i.desc) : ''}</div></div>
    <div style="text-align:end;white-space:nowrap"><span class="a ${c > 0 ? 'pos' : c < 0 ? 'neg' : ''}">${c > 0 ? '+' : c < 0 ? '−' : ''}${fmt(i.amount)}</span>
    <div class="s">${c === 0 ? (i.by === 'آجل' ? T('credit') + ' · ' + esc(i.supplier || '') : T('noCash')) : i.balance !== undefined ? T('balAfter') + ' ' + fmt(i.balance) : ''}</div></div></div>`; }).join('') : `<div class="empty">${T('noEntries')}</div>`}</div>
  <p class="hint">${T('editInSheet')}</p></div>`;
  view().querySelectorAll('[data-g]').forEach(b => b.onclick = () => { JF[b.dataset.g] = b.dataset.v; renderJournal(items); });
}

function viewPartners() { showCached('partners', () => api.get('partners'), renderPartners, viewPartners); }
function renderPartners(d) {
  const card = p => {
    const cls = p.balance > 0.5 ? 'pos' : p.balance < -0.5 ? 'neg' : '';
    const line = (k, v) => `<div class="row"><span class="muted">${T(k)}</span><span>${fmt(v)}</span></div>`;
    return `<section class="card" style="border:2px solid ${p.balance > 0.5 ? 'var(--pos)' : p.balance < -0.5 ? 'var(--neg)' : 'var(--border)'}">
      <div class="row"><h2 dir="ltr">${esc(pn(p.name))} <span class="muted">(${Math.round(p.share * 100)}%)</span></h2><b class="${cls}" style="font-size:18px">${signed(p.balance)} ${statusWord(p.balance)}</b></div>
      ${line('contributions', p.contributions + p.outOfPocket + p.settlementsPaid)}${line('withdrawals', p.withdrawals + p.settlementsReceived + p.salesReceived + p.salesShare)}
      <div class="row" style="border-top:1px solid var(--border);padding-top:6px"><b>${T('net')}</b><b>${fmt(p.net)}</b></div>
      <div class="row"><span class="muted">${T('fair')}</span><span>${fmt(p.fair)}</span></div></section>`;
  };
  view().innerHTML = `${bar(T('partners'))}<div class="wrap">${d.rows.map(card).join('')}
    <div class="note">${esc(settleText(d.rows))}</div>
    <a class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="#move">${T('addMoveBtn')}</a></div>`;
}

// ===================== المخزن =====================
const qf = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('en-US');
async function fetchStock() { await loadConfig(); try { return await api.get('stock'); } catch (e) { if (/غير معروف/.test(e.message)) throw new Error(T('needDeploy')); throw e; } }
function viewStock() { showCached('stock', fetchStock, renderStock, viewStock); }
function renderStock(s) {
  view().innerHTML = `${bar(T('stock'), '#home')}<div class="wrap">
    <section class="card"><span class="muted">${T('stockValue')}</span><span class="big">${fmt(s.total)} <small style="font-size:15px">${T('egp')}</small></span>
      <div class="grid2"><a class="btn sm out" href="#buy">${T('buy')}</a><a class="btn sm ghost" href="#issue">${T('issue')}</a></div></section>
    ${s.items.length ? `<section class="list">${s.items.map(i => `<div class="item"><div><div class="t">${esc(dn(i.name))}</div>
      <div class="s">${T('avgPrice')} ${qf(i.avg)} · ${T('bought')} ${qf(i.bought)} · ${T('issued')} ${qf(i.issued)}</div></div>
      <div style="text-align:end"><b class="${i.balance <= 0 ? 'neg' : ''}">${qf(i.balance)} ${esc(dn(i.unit))}</b><div class="s">${fmt(i.value)}</div></div></div>`).join('')}</section>`
      : `<div class="empty">${T('noStock')}</div>`}
    ${s.moves && s.moves.length ? `<section class="list"><h2 style="font-size:15px">${T('stockMoves')}</h2>${s.moves.map(m => `<div class="item"><div>
      <div class="t">${esc(dn(m.product))} <span class="tag">${m.type === 'شراء' ? T('bought') : T('issued')}</span></div>
      <div class="s">${esc(m.date)} · ${qf(m.qty)} · ${esc(dn(m.type === 'شراء' ? (m.supplier || '') : m.center))}${m.desc ? ' · ' + esc(m.desc) : ''}</div></div>
      <span class="a ${m.type === 'شراء' ? '' : 'neg'}">${fmt(m.value)}</span></div>`).join('')}</section>` : ''}
  </div>`;
}

async function loadStockAndCfg() {
  const cfg = await loadConfig();
  let st = store.get('v_stock', null); st = st && st.d;
  if (!st || Date.now() - (store.get('v_stock', {}).t || 0) > FRESH_MS) { try { st = await api.get('stock'); putView('stock', st); } catch (e) { if (/غير معروف/.test(e.message)) throw new Error(T('needDeploy')); if (!st) st = { items: [], total: 0, moves: [] }; } }
  return [cfg, st];
}

async function viewBuy() {
  loading();
  let cfg, st; try { [cfg, st] = await loadStockAndCfg(); } catch (e) { return errorView(e, viewBuy); }
  const units = cfg.units || ['كجم', 'لتر', 'شيكارة', 'عبوة', 'طن', 'متر مكعب'];
  const prods = st.items.length ? st.items : (cfg.products || []);
  view().innerHTML = `${bar(T('buy'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="field"><label for="prod">${T('product')}</label><select id="prod">
      ${prods.map(p => `<option value="${esc(p.name)}" data-unit="${esc(p.unit)}">${esc(dn(p.name))}</option>`).join('')}<option value="__new" ${prods.length ? '' : 'selected'}>${T('newProduct')}</option></select></div>
    <div id="newBox" ${prods.length ? 'hidden' : ''} class="card" style="gap:10px">
      <div class="field"><label for="pname">${T('productName')}</label><input id="pname" placeholder="${T('productPh')}"></div>
      <div class="grid2"><div class="field"><label for="pitem">${T('item')}</label><select id="pitem">${itemOptions(cfg, i => i.group !== 'أصول')}</select></div>
      <div class="field"><label for="punit">${T('unit')}</label><select id="punit">${units.map(u => `<option value="${esc(u)}">${esc(dn(u))}</option>`).join('')}</select></div></div>
      <div class="field"><label for="pen">${T('nameEn')}</label><input id="pen" dir="ltr"></div>
    </div>
    <div class="grid2">
      <div class="field"><label for="qty" id="qtyL">${T('qtyU')}</label><input id="qty" type="number" inputmode="decimal" min="0" step="any"></div>
      <div class="field"><label for="total">${T('totalPrice')}</label><input id="total" type="number" inputmode="decimal" min="0" step="any"></div>
    </div>
    <p class="hint" id="up"></p>
    <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}"></div>
    ${payBox()}
    <div class="field"><label for="supplier">${T('supplier')}</label><input id="supplier" list="suppliers" placeholder="${T('supplierPh')}">${supplierList(cfg)}</div>
    <div class="field"><label for="desc">${T('desc')}</label><input id="desc"></div>
    <p class="hint">${T('buyHint')}</p>
    <button class="btn" type="submit">${T('saveBuy')}</button>
  </form></div>`;
  const unitNow = () => $('#prod').value === '__new' ? $('#punit').value : $('#prod').selectedOptions[0].dataset.unit;
  const upd = () => {
    $('#newBox').hidden = $('#prod').value !== '__new';
    $('#qtyL').textContent = T('qtyU', dn(unitNow()));
    const q = Number($('#qty').value), t = Number($('#total').value);
    $('#up').textContent = q > 0 && t > 0 ? `${T('unitPrice')}: ${qf(t / q)} ${T('egp')} / ${dn(unitNow())}` : '';
  };
  ['prod', 'punit', 'qty', 'total'].forEach(id => $('#' + id).addEventListener('input', upd)); upd();
  searchSelect($('#prod')); searchSelect($('#pitem'));
  payInit($('#f'));
  submitWith($('#f'), 'addPurchase', () => {
    needSup();
    const isNew = $('#prod').value === '__new';
    const product = isNew ? $('#pname').value.trim() : $('#prod').value;
    if (!product) throw new Error(T('enterProduct'));
    const qty = Number($('#qty').value), total = Number($('#total').value);
    if (!(qty > 0)) throw new Error(T('enterQty'));
    if (!(total > 0)) throw new Error(T('enterAmount'));
    const d = { date: $('#date').value, product, qty, total, supplier: $('#supplier').value, desc: $('#desc').value, pay: isCredit() ? 'آجل' : 'كاش' };
    if (isNew) Object.assign(d, { item: $('#pitem').value, unit: $('#punit').value, nameEn: $('#pen').value.trim() });
    return d;
  }, () => { store.del('cfg'); CFG = null; location.hash = '#stock'; });
}

async function viewIssue() {
  loading();
  let cfg, st; try { [cfg, st] = await loadStockAndCfg(); } catch (e) { return errorView(e, viewIssue); }
  const items = st.items.filter(i => i.balance > 0);
  if (!items.length) { view().innerHTML = `${bar(T('issue'), '#add')}<div class="wrap"><div class="empty">${T('emptyStock')}</div><a class="btn" href="#buy">${T('buy')}</a></div>`; return; }
  view().innerHTML = `${bar(T('issue'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="field"><label for="prod">${T('product')}</label><select id="prod">${items.map(p => `<option value="${esc(p.name)}">${esc(dn(p.name))} — ${qf(p.balance)} ${esc(dn(p.unit))}</option>`).join('')}</select></div>
    <div class="field"><label for="qty" id="qtyL"></label><input id="qty" type="number" inputmode="decimal" min="0" step="any"></div>
    <p class="hint" id="val"></p>
    <fieldset><legend>${T('issueFor')}</legend>
      <div class="seg" data-seg="ctype"><button type="button" data-v="hosha" aria-pressed="true">${T('specificPlot')}</button><button type="button" data-v="shared" aria-pressed="false">${T('sharedArea')}</button></div>
      <div id="hoshaBox">${hoshaChips(cfg)}</div>
    </fieldset>
    <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}"></div>
    <div class="field"><label for="desc">${T('desc')}</label><input id="desc"></div>
    <p class="hint">${T('issueHint')}</p>
    <button class="btn" type="submit">${T('saveIssue')}</button>
  </form></div>`;
  const cur = () => items.find(i => i.name === $('#prod').value);
  const upd = () => {
    const p = cur(), q = Number($('#qty').value);
    $('#qtyL').textContent = T('qtyU', dn(p.unit)) + ` · ${T('available')} ${qf(p.balance)}`;
    $('#val').textContent = q > 0 ? `${T('value')}: ${fmt(q * p.avg)} ${T('egp')} (${qf(p.avg)} × ${qf(q)})` : '';
  };
  ['prod', 'qty'].forEach(id => $('#' + id).addEventListener('input', upd)); upd();
  searchSelect($('#prod'));
  const f = $('#f');
  segInit(f, (seg, v) => { if (seg === 'ctype') $('#hoshaBox').hidden = v !== 'hosha'; });
  submitWith(f, 'addIssue', () => {
    const p = cur(), qty = Number($('#qty').value);
    if (!(qty > 0)) throw new Error(T('enterQty'));
    if (qty > p.balance + 1e-9) throw new Error(T('notEnough', qf(p.balance) + ' ' + dn(p.unit)));
    return { date: $('#date').value, product: p.name, qty, center: segVal('ctype') === 'shared' ? 'مشترك' : segVal('hosha'), desc: $('#desc').value };
  }, () => { location.hash = '#stock'; });
}

// ===================== الأصول =====================
function viewAssets() { showCached('assets', async () => { await loadConfig(); try { return await api.get('assets'); } catch (e) { if (/غير معروف/.test(e.message)) throw new Error(T('needDeploy')); throw e; } }, renderAssets, viewAssets); }
function renderAssets(d) {
  view().innerHTML = `${bar(T('assets'), '#home')}<div class="wrap">
    <section class="card"><span class="muted">${T('assetBook')}</span><span class="big">${fmt(d.book)} <small style="font-size:15px">${T('egp')}</small></span>
      <div class="row"><span class="muted">${T('assetCost')}</span><b>${fmt(d.cost)}</b></div>
      <div class="row"><span class="muted">${T('assetDep')}</span><b>${fmt(d.depreciated)}</b></div>
      <div class="row"><span class="muted">${T('perMonth')}</span><b>${fmt(d.monthly)}</b></div></section>
    ${d.items.length ? `<div class="list">${d.items.map(x => `<a class="item" href="#assetinfo/${enc(x.name)}" style="text-decoration:none;color:inherit"><div>
      <div class="t">${esc(dn(x.name))}</div>
      <div class="s">${x.life ? T('years', x.life) + ' · ' + fmt(x.monthly) + ' ' + T('perMonth') : T('noDep')} · ${T('assetCost')} ${fmt(x.cost)}</div>
      <div class="meter" style="margin-top:6px"><i style="width:${x.cost ? Math.round(x.depreciated / x.cost * 100) : 0}%"></i></div></div>
      <div style="text-align:end"><b>${fmt(x.book)}</b><div class="s">${T('assetBook')}</div></div></a>`).join('')}</div>` : `<div class="empty">${T('noAssets')}</div>`}
    <p class="hint">${T('assetsHint')}</p></div>`;
}
function viewAssetInfo(name) {
  const c = store.get('v_assets', null);
  const show = d => { const x = d.items.find(i => i.name === name); if (!x) { location.hash = '#assets'; return; } renderAssetInfo(x); };
  if (c && c.d) return show(c.d);
  showCached('assets', () => api.get('assets'), show, () => viewAssetInfo(name));
}
function renderAssetInfo(x) {
  view().innerHTML = `${bar(dn(x.name), '#assets')}<div class="wrap">
    <section class="card">
      <div class="row"><span class="muted">${T('assetCost')}</span><b>${fmt(x.cost)}</b></div>
      <div class="row"><span class="muted">${T('inService')}</span><b>${esc(x.start)}</b></div>
      <div class="row"><span class="muted">${T('life')}</span><b>${x.life ? T('years', x.life) : T('noDep')}</b></div>
      <div class="row"><span class="muted">${T('perMonth')}</span><b>${fmt(x.monthly)}</b></div>
      <div class="row"><span class="muted">${T('assetDep')}</span><b>${fmt(x.depreciated)}</b></div>
      <div class="row"><span class="muted">${T('assetBook')}</span><b>${fmt(x.book)}</b></div>
    </section>
    <section class="list"><h2 style="font-size:15px">${T('spentOn')} (${x.lines.length})</h2>
      ${x.lines.length ? x.lines.map(l => `<div class="item"><div><div class="t">${esc(l.desc)}</div><div class="s">${esc(l.date)}${l.supplier ? ' · ' + esc(l.supplier) : ''}</div></div><span class="a">${fmt(l.amount)}</span></div>`).join('') : `<div class="empty">${T('noMoves')}</div>`}
    </section></div>`;
}

// ===================== الموردين =====================
const getSup = () => api.get('suppliers').catch(e => { if (/غير معروف/.test(e.message)) throw new Error(T('needDeploy')); throw e; });
function viewSuppliers() { showCached('suppliers', getSup, renderSuppliers, viewSuppliers); }
function renderSuppliers(d) {
  view().innerHTML = `${bar(T('suppliers'), '#home')}<div class="wrap">
    <section class="card"><span class="muted">${T('payable')}</span><span class="big ${d.due > 0.5 ? 'neg' : ''}">${fmt(d.due)} <small style="font-size:15px">${T('egp')}</small></span>
      <a class="btn sm out" href="#paysup">${T('paySup')}</a></section>
    ${d.items.length ? `<div class="list">${d.items.map(x => `<a class="item" href="#supplier/${enc(x.name)}" style="text-decoration:none;color:inherit"><div>
      <div class="t">${esc(x.name)}</div><div class="s">${T('creditBuys')} ${fmt(x.credit)} · ${T('paidTo')} ${fmt(x.paid)}</div></div>
      <div style="text-align:end"><b class="${x.due > 0.5 ? 'neg' : ''}">${fmt(x.due)}</b><div class="s">${T('due')}</div></div></a>`).join('')}</div>` : `<div class="empty">${T('noSuppliers')}</div>`}
  </div>`;
}
function viewSupplierInfo(name) {
  const show = d => { const x = d.items.find(i => i.name === name); if (!x) { location.hash = '#suppliers'; return; } renderSupplierInfo(x); };
  const c = store.get('v_suppliers', null);
  if (c && c.d) return show(c.d);
  showCached('suppliers', getSup, show, () => viewSupplierInfo(name));
}
function renderSupplierInfo(x) {
  view().innerHTML = `${bar(x.name, '#suppliers')}<div class="wrap">
    <section class="card">
      <div class="row"><span class="muted">${T('creditBuys')}</span><b>${fmt(x.credit)}</b></div>
      <div class="row"><span class="muted">${T('paidTo')}</span><b>${fmt(x.paid)}</b></div>
      <div class="row"><span class="muted">${T('due')}</span><b class="${x.due > 0.5 ? 'neg' : ''}">${fmt(x.due)}</b></div>
      ${x.due > 0.5 ? `<a class="btn sm out" href="#paysup/${enc(x.name)}">${T('payAll')}</a>` : ''}
    </section>
    <section class="list">${x.lines.map(l => `<div class="item"><div><div class="t">${esc(l.desc || (l.type === 'pay' ? T('paySup') : T('credit')))}<span class="tag">${l.type === 'pay' ? T('paySup') : T('credit')}</span></div><div class="s">${esc(l.date)}</div></div>
      <span class="a ${l.type === 'pay' ? 'pos' : 'neg'}">${l.type === 'pay' ? '−' : '+'}${fmt(l.amount)}</span></div>`).join('')}</section>
  </div>`;
}
async function viewPaySup(pre) {
  loading();
  let d; try { await loadConfig(); d = await getSup(); putView('suppliers', d); } catch (e) { return errorView(e, () => viewPaySup(pre)); }
  const owed = d.items.filter(x => x.due > 0.5);
  if (!owed.length) { view().innerHTML = `${bar(T('paySup'), '#add')}<div class="wrap"><div class="empty">${T('noSuppliers')}</div></div>`; return; }
  view().innerHTML = `${bar(T('paySup'), '#add')}<div class="wrap"><form id="f" novalidate>
    <div class="field"><label for="sup">${T('supplierOnly')}</label><select id="sup">${owed.map(x => `<option value="${esc(x.name)}" ${x.name === pre ? 'selected' : ''}>${esc(x.name)} — ${fmt(x.due)}</option>`).join('')}</select></div>
    <div class="grid2">
      <div class="field"><label for="date">${T('date')}</label><input id="date" type="date" value="${today()}"></div>
      <div class="field"><label for="amount">${T('amount')}</label><input id="amount" type="number" inputmode="decimal" min="0" step="any"></div>
    </div>
    <div class="field"><label for="desc">${T('desc')}</label><input id="desc"></div>
    <button class="btn" type="submit">${T('savePay')}</button>
  </form></div>`;
  const setMax = () => { const x = owed.find(o => o.name === $('#sup').value); $('#amount').value = Math.round(x.due); };
  $('#sup').onchange = setMax; setMax();
  submitWith($('#f'), 'paySupplier', () => {
    const amount = Number($('#amount').value);
    if (!(amount > 0)) throw new Error(T('enterAmount'));
    return { supplier: $('#sup').value, date: $('#date').value, amount, desc: $('#desc').value };
  }, () => { location.hash = '#suppliers'; });
}

// ===================== البادجيت =====================
// نفس فكرة بادجيت Farm Work Plan: الشهر الجاي للتخطيط، والحالي للتنفيذ، واللي فات اتقفل.
const BUD_EN = { 'سماد': 'Fertilizer', 'مبيدات': 'Pesticides', 'خامات': 'Materials', 'عمالة': 'Labor', 'صيانة': 'Maintenance', 'وقود': 'Fuel', 'أصول': 'Assets', 'أخرى': 'Other',
  'عاجلة': 'Urgent', 'عالية': 'High', 'متوسطة': 'Medium', 'منخفضة': 'Low', 'تم': 'Done', 'ملغي': 'Cancelled' };
const bt = s => (LANG === 'en' && BUD_EN[s]) || s;
const PRI_C = { 'عاجلة': '#C0392B', 'عالية': '#E08A1E', 'متوسطة': '#2F7BBF', 'منخفضة': '#8A948C' };
let BMONTH = 'current', BPRI = 'متوسطة', BEDIT = '';
const monthLabel = m => { const [y, mm] = String(m).split('-'); return `${T('months')[Number(mm) - 1]} ${y}`; };
const getBud = () => api.get('budget').catch(e => { if (/غير معروف/.test(e.message)) throw new Error(T('needDeploy')); throw e; });
function viewBudget(which) {
  if (which === 'current' || which === 'next' || which === 'prev') BMONTH = which;
  showCached('budget', async () => { await loadConfig(); return getBud(); }, renderBudget, () => viewBudget(which));
}
// كارت البادجيت في الرئيسية: الشهر الحالي والجاي
function budHomeHtml() {
  const c = store.get('v_budget', null), d = c && c.d;
  if (!d || !d.months) return `<div class="row"><b>📅 ${T('budget')}</b><span class="muted sm">…</span></div>`;
  const sum = m => { const l = d.items.filter(b => b.month === m && b.status !== 'ملغي'); const t = l.reduce((s, b) => s + b.amount, 0); const done = l.filter(b => b.status === 'تم').reduce((s, b) => s + b.amount, 0); return { t, done, n: l.length }; };
  const cur = sum(d.months.current), nx = sum(d.months.next), pct = cur.t ? Math.round(cur.done / cur.t * 100) : 0;
  return `<div class="row"><b>📅 ${T('budget')}</b><a class="muted sm" href="#budget/current">${T('details')} ›</a></div>
    <div class="grid2">
      <a class="bh cur" href="#budget/current"><span class="muted sm">${esc(monthLabel(d.months.current))} · ${T('bRun')}</span><b>${fmt(cur.t)}</b>
        <div class="meter"><i style="width:${pct}%"></i></div><span class="muted sm">${T('bDone')} ${fmt(cur.done)} · ${T('bLeft')} ${fmt(cur.t - cur.done)}</span></a>
      <a class="bh nx" href="#budget/next"><span class="muted sm">${esc(monthLabel(d.months.next))} · ${T('bPlan')}</span><b>${fmt(nx.t)}</b>
        <span class="muted sm">${nx.n} ${T('bItems')}</span></a>
    </div>
    <div class="row"><span class="muted">${T('bTwoTotal')}</span><b>${fmt(cur.t - cur.done + nx.t)}</b></div>`;
}
async function refreshBudHome() {
  const c = store.get('v_budget', null);
  if (c && c.d && Date.now() - (c.t || 0) < FRESH_MS) return;
  try { const d = await getBud(); putView('budget', d); const el = $('#budHome'); if (el) el.innerHTML = budHomeHtml(); }
  catch (e) { const el = $('#budHome'); if (el && !(c && c.d)) el.hidden = true; }
}
async function budRun(action, data) {
  $('#sync').hidden = false;
  try {
    data.user = store.get('user', '');
    await api.post(action, data);
    const fresh = await getBud(); putView('budget', fresh);
    if (location.hash === '#budget') renderBudget(fresh);
    toast(T('saved'));
  } catch (e) { toast(e.message, true); } finally { $('#sync').hidden = true; }
}
function renderBudget(d) {
  const M = d.months, m = M[BMONTH] || M.next, isNext = BMONTH === 'next', isCur = BMONTH === 'current', open = isNext || isCur;
  const items = d.items.filter(b => b.month === m), active = items.filter(b => b.status !== 'ملغي');
  const sum = l => l.reduce((t, b) => t + (Number(b.amount) || 0), 0);
  const tot = sum(active), done = sum(active.filter(b => b.status === 'تم')), left = tot - done, pct = tot ? Math.round(done / tot * 100) : 0;
  const byCat = {}, byPri = {};
  active.forEach(b => { byCat[b.category] = (byCat[b.category] || 0) + b.amount; });
  active.filter(b => b.status !== 'تم').forEach(b => { byPri[b.priority] = (byPri[b.priority] || 0) + b.amount; });
  // المصروف الفعلي من اليومية في نفس الشهر (من غير صرف المخزن عشان ميتحسبش مرتين)
  const j = (store.get('v_journal', null) || {}).d;
  const actual = Array.isArray(j) ? j.filter(i => i.kind === 'expense' && i.by !== 'المخزن' && String(i.date).slice(0, 7) === m).reduce((t, i) => t + i.amount, 0) : null;
  const plots = CFG && CFG.hoshas ? CFG.hoshas.map(h => h.name) : [];
  const tagSt = isNext ? T('bOpen') : isCur ? T('bActive') : T('bClosed');
  const chip = (k, t) => `<button type="button" data-bm="${k}" aria-pressed="${BMONTH === k}">${esc(t)}</button>`;
  const order = { '': 0, 'تم': 1, 'ملغي': 2 }, pr = b => d.pris.indexOf(b.priority);
  const dk = b => b.date || '9999';
  const rows = [...items].sort((a, b) => (order[a.status] - order[b.status]) || (dk(a) < dk(b) ? -1 : dk(a) > dk(b) ? 1 : 0) || (pr(a) - pr(b)));
  const [yy, mo] = m.split('-').map(Number);
  const mMin = m + '-01', mMax = m + '-' + String(new Date(yy, mo, 0).getDate()).padStart(2, '0');
  const dLabel = s => { if (!s) return ''; const [y, mm, dd] = s.split('-'); return `${Number(dd)} ${T('months')[Number(mm) - 1]}`; };
  view().innerHTML = `${bar(T('budget'), '#add')}<div class="wrap">
    <div class="chips scroll">${chip('current', monthLabel(M.current) + ' · ' + T('bRun'))}${chip('next', monthLabel(M.next) + ' · ' + T('bPlan'))}${chip('prev', monthLabel(M.prev) + ' · ' + T('bClosed'))}</div>
    <section class="card">
      <div class="row"><b>${T('budget')} ${esc(monthLabel(m))}</b><span class="tag">${tagSt}</span></div>
      <span class="big">${fmt(tot)} <small style="font-size:15px">${T('egp')}</small></span>
      ${tot && (!isNext || done) ? `<div class="meter"><i style="width:${pct}%"></i></div>
        <div class="row"><span class="pos">✔ ${T('bDone')} ${fmt(done)}</span><span class="muted">⏳ ${T('bLeft')} ${fmt(left)}</span></div>` : ''}
      ${actual !== null && !isNext ? `<div class="row"><span class="muted">${T('bActual')}</span><b>${fmt(actual)}</b></div>` : ''}
      ${Object.keys(byCat).length ? `<div class="bchips">${Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<span class="tag">${esc(bt(c))}: ${fmt(v)}</span>`).join('')}</div>` : ''}
      ${Object.keys(byPri).length ? `<div class="bchips"><span class="muted sm">${T('bNotDone')}:</span>${d.pris.filter(p => byPri[p]).map(p => `<span class="tag" style="background:${PRI_C[p]}1f;color:${PRI_C[p]}">${esc(bt(p))}: ${fmt(byPri[p])}</span>`).join('')}</div>` : ''}
    </section>
    ${open ? `<form class="card" id="bf" novalidate style="gap:10px"><b>➕ ${T('bNew')}${isCur ? ' — ' + esc(monthLabel(m)) : ''}</b>
      <input id="b_i" placeholder="${T('bItemPh')}">
      <div class="grid2">
        <select id="b_c" aria-label="${T('bCat')}">${d.cats.map(c => `<option value="${esc(c)}">${esc(bt(c))}</option>`).join('')}</select>
        <input id="b_a" type="number" min="0" inputmode="decimal" placeholder="${T('amount')}">
      </div>
      <label class="bl">${T('bDate')}<input id="b_d" type="date" min="${mMin}" max="${mMax}"></label>
      <textarea id="b_t" rows="2" placeholder="${T('bDetails')}: ${T('bDetailsPh')}"></textarea>
      <select id="b_h" aria-label="${T('bPlot')}"><option value="">${T('bPlot')}: ${T('bGeneral')}</option>${plots.map(p => `<option value="${esc(p)}">${esc(dn(p))}</option>`).join('')}</select>
      <div class="bchips"><span class="muted sm">${T('bPri')}:</span>${d.pris.map(p => `<button type="button" class="pri" data-pri="${esc(p)}" aria-pressed="${BPRI === p}" style="--pc:${PRI_C[p]}">${esc(bt(p))}</button>`).join('')}</div>
      <button class="btn" type="submit">${T('bAdd')}</button></form>` : ''}
    ${rows.length ? `<div class="list">${rows.map(b => {
      const st = b.status, off = st === 'ملغي';
      const acts = !open ? (st ? `<span class="tag">${esc(bt(st))}</span>` : '')
        : st ? `<span class="tag">${esc(bt(st))}</span><button type="button" class="mini l" data-act="undo" data-id="${b.id}">${T('bUndo')}</button>`
        : `<button type="button" class="mini ok" data-act="done" data-id="${b.id}">${T('bDoneBtn')}</button>${isCur ? `<button type="button" class="mini no" data-act="cancel" data-id="${b.id}">${T('bCancel')}</button>` : ''}<button type="button" class="mini l" data-act="del" data-id="${b.id}" aria-label="${T('bDel')}">✕</button>`;
      return `<div class="item bud" style="border-inline-start:4px solid ${st ? 'var(--border)' : PRI_C[b.priority]};${off ? 'opacity:.5' : ''}"><div style="min-width:0">
        <div class="t" style="${off ? 'text-decoration:line-through' : ''}"><span class="tag pri-t" style="background:${PRI_C[b.priority]}1f;color:${PRI_C[b.priority]};margin:0 0 0 6px" ${open && !st ? `data-act="pri" data-id="${b.id}"` : ''}>${esc(bt(b.priority))}${open && !st ? ' ⇅' : ''}</span>${esc(b.item)}</div>
        ${b.date ? `<div class="s bdate">📅 ${esc(dLabel(b.date))}</div>` : ''}
        ${b.details ? `<div class="s bdet">${esc(b.details)}</div>` : ''}
        <div class="s">${esc(bt(b.category))}${b.center ? ' · ' + esc(dn(b.center)) : ''}${b.by ? ' · ' + esc(pn(b.by)) : ''}${open ? ` · <a href="#budget" data-act="edit" data-id="${b.id}">${T('edit')}</a>` : ''}</div>
        ${b.from ? `<div class="s" style="color:var(--amber)">↪ ${T('bCarried')} ${esc(monthLabel(b.from))}</div>` : ''}
</div>
        <div style="text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:4px"><b>${fmt(b.amount)}</b><div class="bacts">${acts}</div></div>${BEDIT === String(b.id) ? `<div class="bedit">
          <input id="e_i" value="${esc(b.item)}">
          <div class="grid2"><input id="e_a" type="number" inputmode="decimal" value="${esc(b.amount)}"><input id="e_d" type="date" min="${mMin}" max="${mMax}" value="${esc(b.date && b.date.slice(0, 7) === m ? b.date : '')}"></div>
          <textarea id="e_t" rows="2" placeholder="${T('bDetails')}">${esc(b.details)}</textarea>
          <div class="bacts"><button type="button" class="mini ok" data-act="save" data-id="${b.id}">${T('bSave')}</button><button type="button" class="mini l" data-act="close" data-id="${b.id}">${T('bCancel')}</button></div></div>` : ''}</div>`;
    }).join('')}
    <div class="item"><b>${T('bTotal')}</b><b>${fmt(tot)}</b></div></div>` : `<div class="empty">${T('bNone')}</div>`}
    ${open ? `<p class="hint" style="text-align:center">${T('bCarryNote')}</p>` : ''}
  </div>`;
  view().querySelectorAll('[data-bm]').forEach(b => b.onclick = () => { BMONTH = b.dataset.bm; BEDIT = ''; renderBudget(d); });
  view().querySelectorAll('[data-pri]').forEach(b => b.onclick = () => { BPRI = b.dataset.pri; view().querySelectorAll('[data-pri]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  view().querySelectorAll('[data-act]').forEach(el => el.onclick = ev => {
    ev.preventDefault();
    const id = el.dataset.id, b = d.items.find(x => String(x.id) === id); if (!b) return;
    const act = el.dataset.act;
    if (act === 'done') budRun('setBudget', { id, status: 'تم' });
    else if (act === 'cancel') budRun('setBudget', { id, status: 'ملغي' });
    else if (act === 'undo') budRun('setBudget', { id, status: '' });
    else if (act === 'del') { if (confirm(T('bDel'))) budRun('delBudget', { id }); }
    else if (act === 'pri') budRun('priBudget', { id, priority: d.pris[(d.pris.indexOf(b.priority) + 1) % d.pris.length] });
    else if (act === 'edit') { BEDIT = id; renderBudget(d); const e = $('#e_i'); if (e) e.focus(); }
    else if (act === 'close') { BEDIT = ''; renderBudget(d); }
    else if (act === 'save') {
      const item = $('#e_i').value.trim(), amt = Number($('#e_a').value);
      if (!item) return toast(T('bEnterItem'), true);
      if (!(amt > 0)) return toast(T('enterAmount'), true);
      BEDIT = '';
      budRun('editBudget', { id, item, amount: amt, date: $('#e_d').value, details: $('#e_t').value });
    }
  });
  const f = $('#bf');
  if (f) f.onsubmit = ev => {
    ev.preventDefault();
    const item = $('#b_i').value.trim(), amount = Number($('#b_a').value);
    if (!item) return toast(T('bEnterItem'), true);
    if (!(amount > 0)) return toast(T('enterAmount'), true);
    budRun('addBudget', { month: isCur ? M.current : M.next, item, category: $('#b_c').value, center: $('#b_h').value, amount, priority: BPRI, date: $('#b_d').value, details: $('#b_t').value });
    BPRI = 'متوسطة';
  };
}
