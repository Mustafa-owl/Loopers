/* © 2026 NorthPoint Tech. All rights reserved. */
/* Erbil Utilities: the words on the site, in four languages
   ----------------------------------------------------------
   English (en), Central Kurdish / Sorani (ckb), Northern Kurdish /
   Kurmanji in Latin letters (kmr) and Arabic (ar).

   Every string sits next to its translations so a missing one is easy to
   spot. Keys ending in :one / :two / :few / :many are plural forms; Arabic
   uses all of them, English and Kurmanji only :one.

   In HTML:  <span data-i18n="nav.map">Map</span>
             <input data-i18n-attr="placeholder:areas.search">

   The team page adds its own words from assets/js/team/strings.js. */

window.EU_STRINGS = {
  /* ---------- site chrome ---------- */
  brand: { en: "Erbil Utilities", ckb: "خزمەتگوزارییەکانی هەولێر", kmr: "خزمەتێن هەولێرێ", ar: "خدمات أربيل" },
  skip: { en: "Skip to content", ckb: "بڕۆ بۆ ناوەڕۆک", kmr: "بچە سەر ناڤەڕۆکێ", ar: "انتقل إلى المحتوى" },
  "nav.home": { en: "Home", ckb: "سەرەتا", kmr: "سەرەکی", ar: "الرئيسية" },
  "nav.map": { en: "Map", ckb: "نەخشە", kmr: "نەخشە", ar: "الخريطة" },
  "nav.areas": { en: "Neighbourhoods", ckb: "گەڕەکەکان", kmr: "گەڕەک", ar: "الأحياء" },
  "nav.runaki": { en: "Runaki & bills", ckb: "ڕووناکی و پسوولە", kmr: "ڕووناکی و پسوولە", ar: "روناكي والفواتير" },
  "nav.about": { en: "About", ckb: "دەربارە", kmr: "دەربارا مە", ar: "عن الموقع" },
  "nav.report": { en: "Report a problem", ckb: "ڕاگەیاندنی کێشە", kmr: "ئاریشەیەکێ ڕاگەهێنە", ar: "بلّغ عن مشكلة" },
  "nav.menu": { en: "Menu", ckb: "مێنیو", kmr: "لیست", ar: "القائمة" },
  "nav.language": { en: "Language", ckb: "زمان", kmr: "زمان", ar: "اللغة" },

  "foot.what": {
    en: "Erbil Utilities is a community site where neighbours share power and water problems. It is not a government website and does not speak for any office.",
    ckb: "خزمەتگوزارییەکانی هەولێر ماڵپەڕێکی کۆمەڵایەتییە کە دراوسێکان کێشەی کارەبا و ئاوی تێدا بڵاو دەکەنەوە. ماڵپەڕی حکومی نییە و بە ناوی هیچ فەرمانگەیەکەوە قسە ناکات.",
    kmr: "خزمەتێن هەولێرێ ماڵپەڕەکێ جڤاکییە کو دراوسێ ئاریشەیێن کارەبا و ئاڤێ تێدا پارڤە دکەن. ئەڤە ماڵپەڕێ حکومەتێ نینە و ب ناڤێ چ دەزگەهەکێ نائاخڤە.",
    ar: "خدمات أربيل موقع مجتمعي يتشارك فيه الجيران مشاكل الكهرباء والماء. ليس موقعًا حكوميًا ولا يتحدث باسم أي جهة رسمية.",
  },
  "foot.official": { en: "Official websites", ckb: "ماڵپەڕە فەرمییەکان", kmr: "ماڵپەڕێن فەرمی", ar: "المواقع الرسمية" },
  "foot.privacy": { en: "Privacy", ckb: "تایبەتێتی", kmr: "تایبەتمەندی", ar: "الخصوصية" },
  "link.runaki": { en: "Runaki programme", ckb: "پرۆگرامی ڕووناکی", kmr: "بەرنامەیا ڕووناکی", ar: "برنامج روناكي" },
  "link.epsule": {
    en: "e-Psûle (pay bills)",
    ckb: "ئی-پسوولە (پارەدان)",
    kmr: "ئی-پسوولە (دانا پسوولان)",
    ar: "إي-بسولة (دفع الفواتير)",
  },
  "link.water": {
    en: "Ministry of Agriculture and Water Resources",
    ckb: "وەزارەتی کشتوکاڵ و سەرچاوەکانی ئاو",
    kmr: "وەزارەتا کشتوکاڵێ و سەرچاوەیێن ئاڤێ",
    ar: "وزارة الزراعة والموارد المائية",
  },


   /* ---------- services, states ---------- */
  "svc.electricity": { en: "Electricity", ckb: "کارەبا", kmr: "کارەبا", ar: "الكهرباء" },
  "svc.water": { en: "Water", ckb: "ئاو", kmr: "ئاڤ", ar: "الماء" },
  "state.out.electricity": { en: "No power", ckb: "کارەبا نییە", kmr: "کارەبا نینە", ar: "لا توجد كهرباء" },
  "state.out.water": { en: "No water", ckb: "ئاو نییە", kmr: "ئاڤ نینە", ar: "لا يوجد ماء" },
  "state.trouble": { en: "Problems reported", ckb: "کێشە هەیە", kmr: "ئاریشە هەنە", ar: "توجد مشاكل" },
  "state.trouble.short": { en: "Problems", ckb: "کێشە", kmr: "ئاریشە", ar: "مشاكل" },
  "state.back": { en: "Back to normal", ckb: "ئاسایی بووەتەوە", kmr: "ڤەگەڕیایە ئاسایی", ar: "الوضع طبيعي" },
  "state.none": {
    en: "No reports today",
    ckb: "ئەمڕۆ هیچ ڕاپۆرتێک نییە",
    kmr: "ئەڤرۆ چ ڕاگەهاندن نینە",
    ar: "لا بلاغات اليوم",
  },
  "state.unconfirmed": {
    en: "Not confirmed yet",
    ckb: "هێشتا پشتڕاست نەکراوەتەوە",
    kmr: "هێشتا پشتڕاست نەبوویە",
    ar: "لم يُؤكَّد بعد",
  },
  "state.unconfirmed.short": { en: "1 report", ckb: "یەک ڕاپۆرت", kmr: "1 ڕاگەهاندن", ar: "بلاغ واحد" },
  "unconfirmed.detail": {
    en: "Only one person has reported this. If it's happening to you too, tap “Me too”.",
    ckb: "تەنها یەک کەس ئەمەی ڕاگەیاندووە. ئەگەر لای تۆش وایە، کلیک لە «منیش» بکە.",
    kmr: "تەنێ کەسەکی ئەڤە ڕاگەهاندیە. ئەگەر ل دەڤ تە ژی وەسایە، کلیک ل «ل دەڤ من ژی» بکە.",
    ar: "أبلغ شخص واحد فقط عن هذا. إن كان يحدث عندك أيضًا فاضغط «عندي أيضًا».",
  },
  "unconfirmed.mine": {
    en: "This is your report. It counts as confirmed once a neighbour reports the same thing.",
    ckb: "ئەمە ڕاپۆرتەکەی تۆیە. کاتێک دراوسێیەک هەمان شت ڕابگەیەنێت، پشتڕاست دەبێتەوە.",
    kmr: "ئەڤە ڕاگەهاندنا تە یە. دەمێ دراوسێیەک هەمان تشت ڕاگەهینیت، دێ هێتە پشتڕاستکرن.",
    ar: "هذا بلاغك. يُعدّ مؤكدًا عندما يبلّغ جار عن الشيء نفسه.",
  },
  "state.none.short": { en: "No reports", ckb: "ڕاپۆرت نییە", kmr: "ڕاگەهاندن نینە", ar: "لا بلاغات" },

  people: {
    en: "{n} people reported this",
    ckb: "{n} کەس ڕاپۆرتیان داوە",
    kmr: "{n} کەسان ڕاگەهاندیە",
    ar: "أبلغ {n} شخصًا",
  },
  "people:one": {
    en: "1 person reported this",
    ckb: "یەک کەس ڕاپۆرتی داوە",
    kmr: "1 کەسەکی ڕاگەهاندیە",
    ar: "أبلغ شخص واحد",
  },
  "people:two": { ar: "أبلغ شخصان" },
  "people:few": { ar: "أبلغ {n} أشخاص" },
  "people.fine": {
    en: "{n} say it's fine",
    ckb: "{n} کەس دەڵێن باشە",
    kmr: "{n} کەس دبێژن باشە",
    ar: "{n} يقولون إن الوضع عندهم طبيعي",
  },
  "people.fine:one": {
    en: "1 says it's fine",
    ckb: "یەک کەس دەڵێت باشە",
    kmr: "1 کەس دبێژیت باشە",
    ar: "شخص واحد يقول إن الوضع عنده طبيعي",
  },

  "time.now": { en: "just now", ckb: "ئێستا", kmr: "نوکە", ar: "الآن" },
  "time.min": { en: "{n} min ago", ckb: "{n} خولەک لەمەوبەر", kmr: "بەری {n} خولەکان", ar: "قبل {n} دقيقة" },
  "time.min:one": { en: "1 min ago", kmr: "بەری خولەکەکێ", ar: "قبل دقيقة" },
  "time.min:two": { ar: "قبل دقيقتين" },
  "time.min:few": { ar: "قبل {n} دقائق" },
  "time.h": { en: "{n} hours ago", ckb: "{n} کاتژمێر لەمەوبەر", kmr: "بەری {n} دەمژمێران", ar: "قبل {n} ساعة" },
  "time.h:one": { en: "1 hour ago", kmr: "بەری دەمژمێرەکێ", ar: "قبل ساعة" },
  "time.h:two": { ar: "قبل ساعتين" },
  "time.h:few": { ar: "قبل {n} ساعات" },
  "time.last": {
    en: "last report {time}",
    ckb: "دوایین ڕاپۆرت {time}",
    kmr: "ڕاگەهاندنا دوماهیێ {time}",
    ar: "آخر بلاغ {time}",
  },

  "btn.metoo": { en: "Me too", ckb: "منیش", kmr: "ل دەڤ من ژی", ar: "عندي أيضًا" },
  "btn.fine": { en: "Fine here", ckb: "لای من باشە", kmr: "ل دەڤ من باشە", ar: "عندي طبيعي" },
  "btn.fixed": { en: "It's fixed now", ckb: "ئێستا چاک بووەتەوە", kmr: "نوکە چێبوو", ar: "انحلّت المشكلة" },
  "btn.thanks": { en: "Thanks, got it.", ckb: "سوپاس، تۆمار کرا.", kmr: "سوپاس، هاتە تۆمارکرن.", ar: "شكرًا، وصلنا." },

  /* ---------- problems ---------- */
  "p.no_power": {
    en: "No power at all",
    ckb: "بە تەواوی کارەبا نییە",
    kmr: "Qet kehreba tune",
    ar: "انقطاع كامل للكهرباء",
  },
  "p.some_houses": {
    en: "Only some houses, or one phase",
    ckb: "تەنها هەندێک ماڵ، یان یەک فاز",
    kmr: "Tenê hin mal, an yek faz",
    ar: "بعض البيوت فقط أو فاز واحد",
  },
  "p.keeps_cutting": { en: "Keeps cutting out", ckb: "هەر دەچێت و دێتەوە", kmr: "Hey diçe û tê", ar: "تنقطع باستمرار" },
  "p.weak_voltage": {
    en: "Weak or jumping voltage",
    ckb: "ڤۆڵتی کز یان ناجێگیر",
    kmr: "Voltaja qels an nearam",
    ar: "فولتية ضعيفة أو متذبذبة",
  },
  "p.cable_damage": {
    en: "Damaged cable or transformer",
    ckb: "وایەر یان مەحەوەلەی تێکچوو",
    kmr: "Kabl an transformator xirab bûye",
    ar: "كابل أو محولة متضررة",
  },
  "p.generator": { en: "Generator problem", ckb: "کێشەی مۆلیدە", kmr: "Pirsgirêka moelîdeyê", ar: "مشكلة في المولدة" },
  "p.other_power": { en: "Something else", ckb: "شتێکی تر", kmr: "Tiştekî din", ar: "شيء آخر" },
  "p.no_water": { en: "No water", ckb: "ئاو نییە", kmr: "Av tune", ar: "لا يوجد ماء" },
  "p.low_pressure": { en: "Weak pressure", ckb: "ئاوەکە کزە", kmr: "Pesta avê kêm e", ar: "ضغط ضعيف" },
  "p.dirty_water": {
    en: "Dirty, coloured or smelly water",
    ckb: "ئاوی پیس، ڕەنگ گۆڕاو یان بۆنناخۆش",
    kmr: "Av qirêj e, reng an bêhna wê xirab e",
    ar: "ماء متسخ أو ملوّن أو له رائحة",
  },
  "p.broken_pipe": {
    en: "Leak or broken pipe",
    ckb: "دزەی ئاو یان بۆریی شکاو",
    kmr: "Av diherike an borî şikestiye",
    ar: "تسرب أو أنبوب مكسور",
  },
  "p.sewage": {
    en: "Sewage overflowing",
    ckb: "ئاوەڕۆ سەرڕێژ بووە",
    kmr: "Ava kanalîzasyonê diherike",
    ar: "طفح المجاري",
  },
  "p.other_water": { en: "Something else", ckb: "شتێکی تر", kmr: "Tiştekî din", ar: "شيء آخر" },

  /* ---------- Runaki + water supply ---------- */
  "runaki.covered": {
    en: "Has 24-hour power",
    ckb: "کارەبای ٢٤ کاتژمێری هەیە",
    kmr: "Kehreba 24 saetan heye",
    ar: "كهرباء ٢٤ ساعة",
  },
  "runaki.switching": { en: "Switching over", ckb: "لە گواستنەوەدایە", kmr: "Niha derbas dibe", ar: "قيد التحويل" },
  "runaki.notyet": {
    en: "Still on generators",
    ckb: "هێشتا بە مۆلیدەوەیە.",
    kmr: "Hê jî bi generatorê ye.",
    ar: "ما زالت على المولداتلا يزال يعمل على المولدة الكهربائية.",
  },
  "runaki.unknown": { en: "Not known yet", ckb: "هێشتا نەزانراوە", kmr: "Hê nayê zanîn", ar: "غير معروف بعد" },
  "runaki.since": { en: "since {date}", ckb: "لە {date}ەوە", kmr: "ji {date} ve", ar: "منذ {date}" },
  "supply.network": { en: "Mains network", ckb: "تۆڕی گشتی", kmr: "Tora giştî", ar: "الشبكة العامة" },
  "supply.tanker": {
    en: "Mostly water tankers",
    ckb: "زۆرتر بە تانکەر",
    kmr: "Bi piranî bi tankeran",
    ar: "غالبًا بالصهاريج",
  },
  "supply.mixed": { en: "Mains and tankers", ckb: "تۆڕ و تانکەر", kmr: "Tor û tanker", ar: "الشبكة والصهاريج" },
  "supply.unknown": { en: "Not known", ckb: "نەزانراو", kmr: "Nayê zanîn", ar: "غير معروف" },

  /* ---------- home ---------- */
  "home.title": {
    en: "Is the power on in your neighbourhood?",
    ckb: "لە گەڕەکەکەت کارەبا هەیە؟",
    kmr: "Li taxa te kehreba heye?",
    ar: "هل الكهرباء موجودة في حيّك؟",
  },
  "home.lead": {
    en: "Neighbours across Erbil post power cuts and water problems here as they happen. Pick your area to see what people are saying.",
    ckb: "دراوسێکان لە سەرانسەری هەولێر بڕانی کارەبا و کێشەی ئاو هەر کە ڕوو دەدات لێرە دەنووسن. گەڕەکەکەت هەڵبژێرە بزانە خەڵک چی دەڵێن.",
    kmr: "Cîranên li seranserê Hewlêrê qutbûna kehrebê û pirsgirêkên avê gava diqewimin li vir dinivîsin. Taxa xwe hilbijêre û bibîne mirov çi dibêjin.",
    ar: "يبلّغ الجيران في أنحاء أربيل هنا عن انقطاعات الكهرباء ومشاكل الماء لحظة حدوثها. اختر حيّك لترى ما يقوله الناس.",
  },
  "home.pick": { en: "Your neighbourhood", ckb: "گەڕەکەکەت", kmr: "Taxa te", ar: "حيّك" },
  "home.choose": {
    en: "Choose a neighbourhood or city",
    ckb: "گەڕەک یان شارێک هەڵبژێرە",
    kmr: "Taxekê an bajarekî hilbijêre",
    ar: "اختر حيًّا أو مدينة",
  },
  "home.locate": { en: "Use my location", ckb: "شوێنی ئێستات بەکاربهێنە.", kmr: "Cihê xwe yê niha bi kar bîne.", ar: "استخدم موقعي" },
  "home.locating": {
    en: "Finding you…",
    ckb: "شوێنەکەت دەدۆزینەوە…",
    kmr: "Li cihê te digerin…",
    ar: "جارٍ تحديد موقعك…",
  },
  "home.locateFail": {
    en: "Couldn't get your location. Choose from the list instead.",
    ckb: "نەمانتوانی شوێنەکەت بزانین. لە لیستەکە هەڵیبژێرە.",
    kmr: "Me nekarî cihê te bibînin. Ji lîsteyê hilbijêre.",
    ar: "تعذّر تحديد موقعك. اختر من القائمة بدلًا من ذلك.",
  },
  "home.empty": {
    en: "Choose your neighbourhood above and you'll see whether anyone has reported a power cut or water problem there today.",
    ckb: "گەڕەکەکەت لە سەرەوە هەڵبژێرە و دەبینیت ئایا کەسێک ئەمڕۆ بڕانی کارەبا یان کێشەی ئاوی لەوێ ڕاگەیاندووە.",
    kmr: "Taxa xwe li jor hilbijêre û tu yê bibînî ka îro kesekî li wir qutbûna kehrebê an pirsgirêka avê ragihandiye.",
    ar: "اختر حيّك من الأعلى لترى إن كان أحد قد أبلغ اليوم عن انقطاع كهرباء أو مشكلة ماء هناك.",
  },
  "home.areaLink": {
    en: "Everything about {area}",
    ckb: "هەموو شتێک دەربارەی {area}",
    kmr: "Her tişt li ser {area}",
    ar: "كل شيء عن {area}",
  },
  "home.reportHere": {
    en: "Something wrong? Report it",
    ckb: "کێشەیەک هەیە؟ ڕایبگەیەنە",
    kmr: "Pirsgirêkek heye? Ragihîne",
    ar: "هناك مشكلة؟ بلّغ عنها",
  },
  "home.board": { en: "Erbil right now", ckb: "هەولێر لە ئێستادا", kmr: "Hewlêr niha", ar: "أربيل الآن" },
  "home.boardLead": {
    en: "Every neighbourhood, by what people reported in the last 24 hours.",
    ckb: "هەموو گەڕەکەکان، بەپێی ئەوەی خەڵک لە ٢٤ کاتژمێری ڕابردوودا ڕایانگەیاندووە.",
    kmr: "Hemû tax, li gorî tiştên ku mirovan di 24 saetên dawî de ragihandine.",
    ar: "كل الأحياء، بحسب ما أبلغ عنه الناس خلال آخر ٢٤ ساعة.",
  },
  "home.latest": { en: "Latest reports", ckb: "دوایین ڕاپۆرتەکان", kmr: "Raporên dawî", ar: "أحدث البلاغات" },
  "home.allReports": {
    en: "See them on the map",
    ckb: "لەسەر نەخشە بیانبینە",
    kmr: "Li ser nexşeyê bibîne",
    ar: "شاهدها على الخريطة",
  },
  "home.runaki": {
    en: "Runaki, the 24-hour power programme",
    ckb: "ڕووناکی، پرۆگرامی کارەبای ٢٤ کاتژمێری",
    kmr: "Runakî, bernameya kehrebê ya 24 saetan",
    ar: "روناكي، برنامج الكهرباء على مدار ٢٤ ساعة",
  },
  "home.runakiBody": {
    en: "Neighbourhoods are moving off private generators onto 24-hour government power. Here's where each one stands, from what we know.",
    ckb: "گەڕەکەکان لە مۆلیدەی ئەهلییەوە دەگوازرێنەوە بۆ کارەبای ٢٤ کاتژمێری حکومەت. ئەمە دۆخی هەر گەڕەکێکە، بەپێی ئەوەی ئێمە دەیزانین.",
    kmr: "Tax ji moelîdeyên taybet derbasî kehreba hikûmetê ya 24 saetan dibin. Ev rewşa her yekê ye, li gorî agahiyên vê malperê.",
    ar: "تنتقل الأحياء من المولدات الأهلية إلى كهرباء حكومية على مدار ٢٤ ساعة. وهذا وضع كل حي بحسب المعلومات المتوفرة لدينا.",
  },
  "home.runakiLink": {
    en: "Estimate your Runaki bill",
    ckb: "پسوولەی ڕووناکییەکەت خەمڵێنە",
    kmr: "Fatûreya xwe ya Runakî texmîn bike",
    ar: "قدّر فاتورتك من روناكي",
  },

  /* ---------- home: the story ---------- */
  "hero.title": {
    en: "When the power goes out, your neighbours know first.",
    ckb: "کە کارەبا دەبڕێت، دراوسێکانت پێش هەموو کەس دەزانن.",
    kmr: "Gava kehreba diqute, cîranên te pêşî dizanin.",
    ar: "عندما تنقطع الكهرباء، جيرانك أول من يعرف.",
  },
  "hero.sub": {
    en: "A community map of power cuts and water problems in Erbil, reported street by street by the people who live there.",
    ckb: "نەخشەیەکی کۆمەڵایەتی بۆ بڕانی کارەبا و کێشەی ئاو لە هەولێر، کە خەڵکی هەر گەڕەکێک خۆیان شەقام بە شەقام ڕایدەگەیەنن.",
    kmr: "Nexşeyeke civakî ya qutbûna kehrebê û pirsgirêkên avê li Hewlêrê, ku mirovên her taxê bi xwe kolan bi kolan radigihînin.",
    ar: "خريطة مجتمعية لانقطاعات الكهرباء ومشاكل الماء في أربيل، يبلّغ عنها سكان كل حي بأنفسهم، شارعًا شارعًا.",
  },
  "hero.check": {
    en: "Check your neighbourhood",
    ckb: "گەڕەکەکەت بپشکنە",
    kmr: "Taxa xwe kontrol bike",
    ar: "تحقق من حيّك",
  },
  "hero.how": { en: "How it works", ckb: "چۆن کار دەکات", kmr: "Çawa dixebite", ar: "كيف يعمل" },
  "hero.mine": { en: "Your neighbourhood", ckb: "گەڕەکەکەت", kmr: "Taxa te", ar: "حيّك" },

  "story.1.title": {
    en: "The street you grew up with",
    ckb: "ئەو شەقامەی تێیدا گەورە بوویت",
    kmr: "Kolana ku tu tê de mezin bûyî",
    ar: "الشارع الذي كبرت فيه",
  },
  "story.1.body": {
    en: "For years, power in Erbil came from two places: a few hours of government electricity, and the neighbourhood generator. Every street had the same web of black cables, a monthly ampere bill, and the hum at night.",
    ckb: "بۆ چەندین ساڵ، کارەبای هەولێر لە دوو شوێنەوە دەهات: چەند کاتژمێرێک کارەبای حکومەت و مۆلیدەی گەڕەک. هەموو شەقامێک هەمان تەونی وایەری ڕەش و پسوولەی مانگانەی ئەمپێر و دەنگی مۆلیدەی شەوی هەبوو.",
    kmr: "Bi salan kehreba Hewlêrê ji du cihan dihat: çend saet kehreba hikûmetê, û moelîdeya taxê. Her kolanê heman tora kablên reş, fatûreya ampêran a mehane û dengê moelîdeyê bi şev hebû.",
    ar: "لسنوات، كانت كهرباء أربيل تأتي من مكانين: ساعات قليلة من الكهرباء الحكومية، ومولدة الحي. وكان في كل شارع الشبكة نفسها من الأسلاك السوداء، وفاتورة الأمبير كل شهر، وضجيج المولدة في الليل.",
  },
  "story.2.title": {
    en: "Runaki is taking the cables down",
    ckb: "ڕووناکی وایەرەکان لادەبات",
    kmr: "Runakî kablan radike",
    ar: "روناكي تزيل الأسلاك",
  },
  "story.2.body": {
    en: "Since the first Erbil neighbourhood switched over in July 2024, the KRG's Runaki programme has brought 24-hour grid power to most homes in the Kurdistan Region and removed around 6,000 diesel generators.",
    ckb: "لەو کاتەوەی یەکەم گەڕەکی هەولێر لە تەممووزی ٢٠٢٤ گوازرایەوە، پرۆگرامی ڕووناکی حکومەتی هەرێم کارەبای ٢٤ کاتژمێری گەیاندووەتە زۆربەی ماڵەکانی هەرێمی کوردستان و نزیکەی ٦٠٠٠ مۆلیدەی دیزڵی لابردووە.",
    kmr: "Ji dema ku taxa yekem a Hewlêrê di Tîrmeha 2024an de hate veguhestin, bernameya Runakî ya HHKê kehreba torê ya 24 saetan gihandiye piraniya malên Herêma Kurdistanê û nêzîkî 6,000 moelîdeyên mazotê rakirine.",
    ar: "منذ تحويل أول حي في أربيل في تموز ٢٠٢٤، أوصل برنامج روناكي التابع لحكومة الإقليم كهرباء الشبكة على مدار ٢٤ ساعة إلى معظم بيوت إقليم كردستان، وأزال نحو ٦٠٠٠ مولدة ديزل.",
  },
  "story.2.source": {
    en: "Source: Rudaw, April 2026",
    ckb: "سەرچاوە: ڕووداو، نیسانی ٢٠٢٦",
    kmr: "Çavkanî: Rûdaw, Nîsana 2026",
    ar: "المصدر: روداو، نيسان ٢٠٢٦",
  },
  "story.3.title": {
    en: "But when the grid cuts, there's no backup",
    ckb: "بەڵام لە کاتی پچڕانی کارەبای تۆڕی گشتی، هیچ سەرچاوەیەکی کارەبای جێگرەوە بەردەست نییە.",
    kmr: "Lê dema ku elektrîka tora giştî qut dibe, tu çavkaniyek din a elektrîkê tune ye.",
    ar: "ولكن عند انقطاع الكهرباء من الشبكة العامة، لا يتوفر أي مصدر بديل للطاقة الكهربائية.",
  },
  "story.3.body": {
    en: "There's no generator to switch to any more, and no public live map of cuts. Is it just my house? The whole street? Is anyone fixing it? The first people who know are your neighbours.",
    ckb: "ئیتر مۆلیدەیەک نەماوە بۆی بگوازیتەوە و هیچ نەخشەیەکی گشتی ڕاستەوخۆش بۆ بڕانەکان نییە. تەنها ماڵی منە؟ هەموو شەقامەکەیە؟ کەس خەریکی چاککردنەوەیەتی؟ پێش هەموو کەس دراوسێکانت دەزانن.",
    kmr: "Êdî moelîdeyek tune ku tu vegerî ser, û nexşeyeke giştî ya zindî ya qutbûnan jî tune. Tenê mala min e? Hemû kolan e? Kesek wê çêdike? Yên ku pêşî dizanin cîranên te ne.",
    ar: "لم تعد هناك مولدة تنتقل إليها، ولا توجد خريطة عامة مباشرة للانقطاعات. هل هو بيتي فقط؟ الشارع كله؟ هل يصلحه أحد؟ أول من يعرف هم جيرانك.",
  },
  "story.4.title": {
    en: "So neighbours tell each other",
    ckb: "بۆیە، دراوسێکان ئاگاداری یەکتر دەکەنەوە.",
    kmr: "Ji ber vê yekê, cîran bi hevûdu re agahdarî parve dikin.",
    ar: "لذلك، يقوم الجيران بإبلاغ بعضهم بعضًا.",
  },
  "story.4.body": {
    en: "Report a cut or a water problem in a few taps. When a second neighbour confirms it, it turns red on the map, and when it's fixed it clears. If it's only your house, it goes privately to the team, who call you back.",
    ckb: "بە چەند کلیکێک بڕانی کارەبا یان کێشەی ئاو ڕابگەیەنە. کە دراوسێیەکی تر پشتڕاستی کردەوە، لەسەر نەخشە سوور دەبێت و کە چاک بووەوە لادەچێت. ئەگەر تەنها ماڵەکەی تۆ بێت، بە تایبەتی بۆ تیمەکە دەچێت و پەیوەندیت پێوە دەکەن.",
    kmr: "Bi çend tikandinan qutbûnek an pirsgirêkeke avê ragihîne. Gava cîranek din piştrast dike, li ser nexşeyê sor dibe, û gava çêbû winda dibe. Heke tenê mala te be, bi taybetî diçe tîmê û ew dê têkiliyê bi te re bikin.",
    ar: "بلّغ عن انقطاع أو مشكلة ماء ببضع نقرات. عندما يؤكده جار آخر يصبح أحمر على الخريطة، وعند إصلاحه يختفي. وإن كانت المشكلة في بيتك فقط، يذهب البلاغ إلى الفريق وحده دون أن يُنشر، ويتصلون بك.",
  },
  "story.step": { en: "{n} of {total}", ckb: "{n} لە {total}", kmr: "{n} ji {total}", ar: "{n} من {total}" },

  "ask.title": {
    en: "Ask in your own language",
    ckb: "بە زمانی خۆت بپرسە",
    kmr: "Bi zimanê xwe bipirse",
    ar: "اسأل بلغتك",
  },
  "ask.body": {
    en: "Write the way you'd text a friend, in Sorani, Kurmanji, Arabic or English. Even “slaw, karaba haya?” works. It answers in the same language.",
    ckb: "وەک ئەوەی نامە بۆ هاوڕێیەک بنووسیت، بە سۆرانی، کرمانجی، عەرەبی یان ئینگلیزی بنووسە. تەنانەت لە «⁨slaw, karaba haya?⁩»ش تێدەگات. بە هەمان زمان وەڵامت دەداتەوە.",
    kmr: "Wek ku ji hevalekî re dinivîsî binivîse, bi soranî, kurmancî, erebî an îngilîzî. «⁨slaw, karaba haya?⁩» jî fêm dike. Bi heman zimanî bersiv dide.",
    ar: "اكتب كما تكتب لصديق، بالسورانية أو الكرمانجية أو العربية أو الإنجليزية. حتى لو كتبت «⁨slaw, karaba haya?⁩» سيفهمك، ويردّ عليك باللغة نفسها.",
  },
   /* ---------- map ---------- */
  "map.title": { en: "Map of reports", ckb: "نەخشەی ڕاپۆرتەکان", kmr: "Nexşeya raporan", ar: "خريطة البلاغات" },
  "map.lead": {
    en: "Each label is a neighbourhood. Black means people say there's no power or no water; white means other problems, and a ring means a planned cut. Zoom in to see the quiet ones.",
    ckb: "هەر نیشانەیەک گەڕەکێکە. ڕەش واتە خەڵک دەڵێن کارەبا یان ئاو نییە؛ سپی واتە کێشەی تر، و بازنەیەک واتە بڕانی پلانکراو. زووم بکە بۆ بینینی ئەو گەڕەکانەی کێشەیان نییە.",
    kmr: "Her nîşan taxek e. Reş tê wateya ku mirov dibêjin kehreba an av tune; spî tê wateya pirsgirêkên din, û xelekek tê wateya qutbûneke plankirî. Nêzîk bike da ku taxên bêdeng jî bibînî.",
    ar: "كل اسم على الخريطة حيّ. الأسود يعني أن الناس يقولون إنه لا كهرباء أو لا ماء، والأبيض يعني مشاكل أخرى، والإطار يعني قطعًا مجدولًا. قرّب الخريطة لترى الأحياء الهادئة.",
  },
  "map.urgent": {
    en: "Most urgent first",
    ckb: "گرنگترینەکان لە سەرەتا.",
    kmr: "Yên herî girîng pêşî",
    ar: "الأهم أولًا.",
  },
  "map.urgentLead": {
    en: "No power or no water comes first, then the most people and the longest time. Tap one to see it on the map.",
    ckb: "سەرەتا کێشەکانی نەبوونی کارەبا یان ئاو، پاشان ئەو ناوچانەی کە زۆرترین هاوڵاتی و درێژترین ماوەی کاریگەرییان هەیە، پیشان دەدرێن. بۆ بینینی کێشەکە لەسەر نەخشە، یەکێکیان هەڵبژێرە.",
    kmr: "Pêşî pirsgirêkên nebûna elektrîkê an avê, paşê wan deveran ên ku herî zêde welatî û dirêjtirîn dem bandor lê kiriye, tên nîşandan. Ji bo dîtina pirsgirêkê li ser nexşeyê, yekê hilbijêre.",
    ar: "تُعرض أولًا مشكلات انقطاع الكهرباء أو المياه، ثم المناطق الأكثر تضررًا من حيث عدد السكان ومدة الانقطاع. اختر إحداها لعرضها على الخريطة.",
  },
  "map.urgentNone": {
    en: "No problems reported right now.",
    ckb: "لە ئێستادا هیچ کێشەیەک تۆمار نەکراوە.",
    kmr: "Niha tu pirsgirêk nehatine tomarkirin.",
    ar: "لا توجد أي مشكلات مُبلّغ عنها حاليًا.",
  },
  "map.started": { en: "started {time}", ckb: "دەستیپێکرد {time}", kmr: "dest pê kir {time}", ar: "بدأ {time}" },
  "map.show": { en: "Show", ckb: "پیشاندان", kmr: "Nîşan bide", ar: "إظهار" },
  "map.both": { en: "Both", ckb: "هەردووکیان", kmr: "Herdu", ar: "كلاهما" },
  "map.offline": {
    en: "The map couldn't load. It needs an internet connection, but the neighbourhood list works without it.",
    ckb: "نەخشەکە نەکرایەوە. بۆ کردنەوەی پێویستی بە پەیوەندی ئینتەرنێت هەیە، بەڵام لیستی گەڕەکەکان بەبێ ئینتەرنێتیش بەردەستە.",
    kmr: "Nexşe venebû. Ji bo vekirinê pêdivî bi girêdana înternetê heye, lê lîsteya taxan bê înternetê jî dixebite.",
    ar: "تعذّر فتح الخريطة. يتطلب فتحها الاتصال بالإنترنت، لكن قائمة الأحياء تعمل أيضًا دون اتصال بالإنترنت.",
  },
  "map.open": { en: "Open {area}", ckb: "{area} بکەرەوە", kmr: "{area} veke", ar: "افتح {area}" },

   /* ---------- neighbourhoods list ---------- */
  "areas.title": { en: "Neighbourhoods", ckb: "گەڕەکەکان", kmr: "Tax", ar: "الأحياء" },
  "areas.lead": {
    en: "Power, water and Runaki for every neighbourhood we cover. Tap one to see its reports.",
    ckb: "کارەبا، ئاو و ڕووناکی بۆ هەموو ئەو گەڕەکانەی هەمانن. یەکێکیان دابگرە بۆ بینینی ڕاپۆرتەکانی.",
    kmr: "Kehreba, av û Runakî ji bo her taxa ku em dişopînin. Li yekê bitikîne da ku raporên wê bibînî.",
    ar: "الكهرباء والماء وروناكي لكل حيّ نغطيه. اضغط على أحدها لرؤية بلاغاته.",
  },
  "areas.search": {
    en: "Search, e.g. Ankawa",
    ckb: "گەڕان، بۆ نموونە عەنکاوە",
    kmr: "Bigere, mînak: Enkawa",
    ar: "ابحث، مثلًا عنكاوا",
  },
  "areas.onlyProblems": {
    en: "Only places with problems",
    ckb: "تەنها ئەو شوێنانەی کێشەیان هەیە",
    kmr: "Tenê cihên ku pirsgirêk lê hene",
    ar: "الأماكن التي فيها مشاكل فقط",
  },
  "areas.none": {
    en: "Nothing matches “{q}”. Try another spelling, or ask the assistant.",
    ckb: "هیچ گەڕەکێک بە ناوی «{q}» نەدۆزرایەوە. جۆرێکی تر بینووسە، یان لە یاریدەدەر بپرسە.",
    kmr: "Ji bo «{q}» tiştek nehat dîtin. Rastnivîseke din biceribîne, an ji alîkar bipirse.",
    ar: "لا نتائج لـ «{q}». جرّب كتابة الاسم بطريقة أخرى أو اسأل المساعد.",
  },
  "areas.count": { en: "{n} places", ckb: "{n} شوێن", kmr: "{n} dever", ar: "{n} مكانًا" },
  "areas.count:two": { ar: "مكانان" },
  "areas.count:one": { en: "1 place", kmr: "1 dever", ar: "مكان واحد" },
  "areas.count:few": { ar: "{n} أماكن" },

  /* ---------- one neighbourhood ---------- */
  "area.back": { en: "All neighbourhoods", ckb: "هەموو گەڕەکەکان", kmr: "Hemû tax", ar: "كل الأحياء" },
  "area.notFound": {
    en: "We don't have that neighbourhood yet.",
    ckb: "ئەو گەڕەکەمان هێشتا نییە.",
    kmr: "Ew tax hê li cem me tune.",
    ar: "هذا الحي غير موجود لدينا بعد.",
  },
  "area.runaki": { en: "Runaki", ckb: "ڕووناکی", kmr: "Runakî", ar: "روناكي" },
  "area.supply": { en: "Water comes from", ckb: "سەرچاوەی ئاو", kmr: "Av ji ku tê", ar: "مصدر الماء" },
  "area.reports": {
    en: "Reports in the last 24 hours",
    ckb: "ڕاپۆرتەکانی ٢٤ کاتژمێری ڕابردوو",
    kmr: "Raporên 24 saetên dawî",
    ar: "بلاغات آخر ٢٤ ساعة",
  },
  "area.noReports": {
    en: "Nobody has reported anything here today. If something is wrong, you'll be the first to tell your neighbours.",
    ckb: "ئەمڕۆ کەس لێرە هیچی ڕانەگەیاندووە. ئەگەر کێشەیەک هەیە، تۆ یەکەم کەس دەبیت کە بە دراوسێکانت دەڵێیت.",
    kmr: "Îro kesî li vir tiştek ranegihandiye. Heke pirsgirêkek hebe, tu yê bibî yê yekem ku ji cîranên xwe re bibêjî.",
    ar: "لم يبلّغ أحد عن شيء هنا اليوم. إن كانت هناك مشكلة، فكن أول من يخبر جيرانه.",
  },
  "area.report": {
    en: "Report a problem in {area}",
    ckb: "کێشەکانی ناوچەکەت ڕابگەیەنە.",
    kmr: "Pirsgirêkên li devera xwe ragihîne",
    ar: "أبلِغ عن المشكلات في منطقتك.",
  },
  "area.cuts": {
    en: "Planned cuts here",
    ckb: "پچڕانە پلانکراوەکانی ئەم ناوچەیە.",
    kmr: "Qutbûnên plankirî yên vê deverê",
    ar: "الانقطاعات المجدولة في هذه المنطقة.",
  },
  "area.stay": { en: "Alerts", ckb: "ئاگادارکردنەوە", kmr: "Hişyarî", ar: "التنبيهات" },
  "area.stayLead": {
    en: "We tell you when a cut here is confirmed or planned.",
    ckb: "ککاتێک پچڕانێک لەم ناوچەیە پشتڕاست بکرێتەوە یان پلانی بۆ دابنرێت، ئاگادارت دەکەینەوە.",
    kmr: "Dema ku qutbûnek li vê deverê were piştrastkirin an ji bo wê planek were danîn, em ê te agahdar bikin.",
    ar: "سنُعلمك عند تأكيد أي انقطاع في هذه المنطقة أو عند وضع خطة لمعالجته.",
  },
  "area.since": { en: "since {time}", ckb: "لە کاتژمێر {time}ەوە", kmr: "ji saet {time} ve", ar: "منذ الساعة {time}" },
  "area.forHM": {
    en: "{h} h {m} min",
    ckb: "{h} کاتژمێر و {m} خولەک",
    kmr: "{h} saet û {m} deqîqe",
    ar: "{h} ساعة و{m} دقيقة",
  },
  "area.forH": { en: "{h} h", ckb: "{h} کاتژمێر", kmr: "{h} saet", ar: "{h} ساعة" },
  "area.forMin": { en: "{m} min", ckb: "{m} خولەک", kmr: "{m} deqîqe", ar: "{m} دقيقة" },
  "area.onMap": {
    en: "Show on map",
    ckb: "لەسەر نەخشە پیشانی بدە",
    kmr: "Li ser nexşeyê nîşan bide",
    ar: "اعرض على الخريطة",
  },
  "area.resolved": { en: "Fixed", ckb: "چاککرا", kmr: "Hat çêkirin", ar: "تم الإصلاح" },
  "area.yours": { en: "Your report", ckb: "ڕاپۆرتەکەی تۆ", kmr: "Rapora te", ar: "بلاغك" },
