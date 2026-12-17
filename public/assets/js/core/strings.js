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
  brand: { en: "Erbil Utilities", ckb: "خزمەتگوزارییەکانی هەولێر", kmr: "Xizmetên Hewlêrê", ar: "خدمات أربيل" },
  skip: { en: "Skip to content", ckb: "بڕۆ بۆ ناوەڕۆک", kmr: "Derbasî naverokê bibe", ar: "انتقل إلى المحتوى" },
  "nav.home": { en: "Home", ckb: "سەرەتا", kmr: "Destpêk", ar: "الرئيسية" },
  "nav.map": { en: "Map", ckb: "نەخشە", kmr: "Nexşe", ar: "الخريطة" },
  "nav.areas": { en: "Neighbourhoods", ckb: "گەڕەکەکان", kmr: "Tax", ar: "الأحياء" },
  "nav.runaki": { en: "Runaki & bills", ckb: "ڕووناکی و پسوولە", kmr: "Runakî û fatûre", ar: "روناكي والفواتير" },
  "nav.about": { en: "About", ckb: "دەربارە", kmr: "Derbarê me", ar: "عن الموقع" },
  "nav.report": { en: "Report a problem", ckb: "ڕاگەیاندنی کێشە", kmr: "Pirsgirêkekê ragihîne", ar: "بلّغ عن مشكلة" },
  "nav.menu": { en: "Menu", ckb: "مێنیو", kmr: "Menû", ar: "القائمة" },
  "nav.language": { en: "Language", ckb: "زمان", kmr: "Ziman", ar: "اللغة" },

  "foot.what": {
    en: "Erbil Utilities is a community site where neighbours share power and water problems. It is not a government website and does not speak for any office.",
    ckb: "خزمەتگوزارییەکانی هەولێر ماڵپەڕێکی کۆمەڵایەتییە کە دراوسێکان کێشەی کارەبا و ئاوی تێدا بڵاو دەکەنەوە. ماڵپەڕی حکومی نییە و بە ناوی هیچ فەرمانگەیەکەوە قسە ناکات.",
    kmr: "Xizmetên Hewlêrê malperek civakî ye ku cîran pirsgirêkên kehrebê û avê tê de parve dikin. Ew ne malpera hikûmetê ye û ji navê tu dezgehekê naaxive.",
    ar: "خدمات أربيل موقع مجتمعي يتشارك فيه الجيران مشاكل الكهرباء والماء. ليس موقعًا حكوميًا ولا يتحدث باسم أي جهة رسمية.",
  },
  "foot.official": { en: "Official websites", ckb: "ماڵپەڕە فەرمییەکان", kmr: "Malperên fermî", ar: "المواقع الرسمية" },
  "foot.privacy": { en: "Privacy", ckb: "تایبەتێتی", kmr: "Nepenî", ar: "الخصوصية" },
  "link.runaki": { en: "Runaki programme", ckb: "پرۆگرامی ڕووناکی", kmr: "Bernameya Runakî", ar: "برنامج روناكي" },
  "link.epsule": {
    en: "e-Psûle (pay bills)",
    ckb: "ئی-پسوولە (پارەدان)",
    kmr: "e-Psûle (dayîna fatûreyan)",
    ar: "إي-بسولة (دفع الفواتير)",
  },
  "link.water": {
    en: "Ministry of Agriculture and Water Resources",
    ckb: "وەزارەتی کشتوکاڵ و سەرچاوەکانی ئاو",
    kmr: "Wezareta Çandinî û Çavkaniyên Avê",
    ar: "وزارة الزراعة والموارد المائية",
  },

  /* ---------- services, states ---------- */
  "svc.electricity": { en: "Electricity", ckb: "کارەبا", kmr: "Kehreba", ar: "الكهرباء" },
  "svc.water": { en: "Water", ckb: "ئاو", kmr: "Av", ar: "الماء" },
  "state.out.electricity": { en: "No power", ckb: "کارەبا نییە", kmr: "Kehreba tune", ar: "لا توجد كهرباء" },
  "state.out.water": { en: "No water", ckb: "ئاو نییە", kmr: "Av tune", ar: "لا يوجد ماء" },
  "state.trouble": { en: "Problems reported", ckb: "کێشە هەیە", kmr: "Pirsgirêk hene", ar: "توجد مشاكل" },
  "state.trouble.short": { en: "Problems", ckb: "کێشە", kmr: "Pirsgirêk", ar: "مشاكل" },
  "state.back": { en: "Back to normal", ckb: "ئاسایی بووەتەوە", kmr: "Vegeriyaye", ar: "الوضع طبيعي" },
  "state.none": {
    en: "No reports today",
    ckb: "ئەمڕۆ هیچ ڕاپۆرتێک نییە",
    kmr: "Îro tu rapor tune",
    ar: "لا بلاغات اليوم",
  },
  "state.unconfirmed": {
    en: "Not confirmed yet",
    ckb: "هێشتا پشتڕاست نەکراوەتەوە",
    kmr: "Hê nehatiye piştrastkirin",
    ar: "لم يُؤكَّد بعد",
  },
  "state.unconfirmed.short": { en: "1 report", ckb: "یەک ڕاپۆرت", kmr: "1 rapor", ar: "بلاغ واحد" },
  "unconfirmed.detail": {
    en: "Only one person has reported this. If it's happening to you too, tap “Me too”.",
    ckb: "تەنها یەک کەس ئەمەی ڕاگەیاندووە. ئەگەر لای تۆش وایە، «منیش» دابگرە.",
    kmr: "Tenê kesekî ev ragihandiye. Heke li cem te jî wisa be, li «Li cem min jî» bitikîne.",
    ar: "أبلغ شخص واحد فقط عن هذا. إن كان يحدث عندك أيضًا فاضغط «عندي أيضًا».",
  },
  "unconfirmed.mine": {
    en: "This is your report. It counts as confirmed once a neighbour reports the same thing.",
    ckb: "ئەمە ڕاپۆرتەکەی تۆیە. کاتێک دراوسێیەک هەمان شت ڕابگەیەنێت، پشتڕاست دەبێتەوە.",
    kmr: "Ev rapora te ye. Gava cîranek heman tiştî ragihîne, tê piştrastkirin.",
    ar: "هذا بلاغك. يُعدّ مؤكدًا عندما يبلّغ جار عن الشيء نفسه.",
  },
  "state.none.short": { en: "No reports", ckb: "ڕاپۆرت نییە", kmr: "Rapor tune", ar: "لا بلاغات" },

  people: {
    en: "{n} people reported this",
    ckb: "{n} کەس ڕاپۆرتیان داوە",
    kmr: "{n} kesan ragihandiye",
    ar: "أبلغ {n} شخصًا",
  },
  "people:one": {
    en: "1 person reported this",
    ckb: "یەک کەس ڕاپۆرتی داوە",
    kmr: "1 kesî ragihandiye",
    ar: "أبلغ شخص واحد",
  },
  "people:two": { ar: "أبلغ شخصان" },
  "people:few": { ar: "أبلغ {n} أشخاص" },
  "people.fine": {
    en: "{n} say it's fine",
    ckb: "{n} کەس دەڵێن باشە",
    kmr: "{n} kes dibêjin baş e",
    ar: "{n} يقولون إن الوضع عندهم طبيعي",
  },
  "people.fine:one": {
    en: "1 says it's fine",
    ckb: "یەک کەس دەڵێت باشە",
    kmr: "1 kes dibêje baş e",
    ar: "شخص واحد يقول إن الوضع عنده طبيعي",
  },

  "time.now": { en: "just now", ckb: "ئێستا", kmr: "niha", ar: "الآن" },
  "time.min": { en: "{n} min ago", ckb: "{n} خولەک لەمەوبەر", kmr: "berî {n} deqîqeyan", ar: "قبل {n} دقيقة" },
  "time.min:one": { en: "1 min ago", kmr: "berî deqîqeyekê", ar: "قبل دقيقة" },
  "time.min:two": { ar: "قبل دقيقتين" },
  "time.min:few": { ar: "قبل {n} دقائق" },
  "time.h": { en: "{n} hours ago", ckb: "{n} کاتژمێر لەمەوبەر", kmr: "berî {n} saetan", ar: "قبل {n} ساعة" },
  "time.h:one": { en: "1 hour ago", kmr: "berî saetekê", ar: "قبل ساعة" },
  "time.h:two": { ar: "قبل ساعتين" },
  "time.h:few": { ar: "قبل {n} ساعات" },
  "time.last": {
    en: "last report {time}",
    ckb: "دوایین ڕاپۆرت {time}",
    kmr: "rapora dawî {time}",
    ar: "آخر بلاغ {time}",
  },

  "btn.metoo": { en: "Me too", ckb: "منیش", kmr: "Li cem min jî", ar: "عندي أيضًا" },
  "btn.fine": { en: "Fine here", ckb: "لای من باشە", kmr: "Li cem min baş e", ar: "عندي طبيعي" },
  "btn.fixed": { en: "It's fixed now", ckb: "چاک بووەوە", kmr: "Niha çêbû", ar: "انحلّت المشكلة" },
  "btn.thanks": { en: "Thanks, got it.", ckb: "سوپاس، تۆمار کرا.", kmr: "Spas, hat tomarkirin.", ar: "شكرًا، وصلنا." },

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
    ckb: "هێشتا بە مۆلیدەیە",
    kmr: "Hê bi moelîdeyê ye",
    ar: "ما زالت على المولدات",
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
  "home.locate": { en: "Use my location", ckb: "شوێنەکەم بەکاربهێنە", kmr: "Cihê min bi kar bîne", ar: "استخدم موقعي" },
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
    ckb: "بەڵام کاتێک تۆڕەکە دەبڕێت، هیچ یەدەگێک نییە",
    kmr: "Lê gava tor diqute, yedek tune",
    ar: "لكن عندما تنقطع الشبكة، لا يوجد بديل",
  },
  "story.3.body": {
    en: "There's no generator to switch to any more, and no public live map of cuts. Is it just my house? The whole street? Is anyone fixing it? The first people who know are your neighbours.",
    ckb: "ئیتر مۆلیدەیەک نەماوە بۆی بگوازیتەوە و هیچ نەخشەیەکی گشتی ڕاستەوخۆش بۆ بڕانەکان نییە. تەنها ماڵی منە؟ هەموو شەقامەکەیە؟ کەس خەریکی چاککردنەوەیەتی؟ پێش هەموو کەس دراوسێکانت دەزانن.",
    kmr: "Êdî moelîdeyek tune ku tu vegerî ser, û nexşeyeke giştî ya zindî ya qutbûnan jî tune. Tenê mala min e? Hemû kolan e? Kesek wê çêdike? Yên ku pêşî dizanin cîranên te ne.",
    ar: "لم تعد هناك مولدة تنتقل إليها، ولا توجد خريطة عامة مباشرة للانقطاعات. هل هو بيتي فقط؟ الشارع كله؟ هل يصلحه أحد؟ أول من يعرف هم جيرانك.",
  },
  "story.4.title": {
    en: "So neighbours tell each other",
    ckb: "بۆیە دراوسێکان بە یەکتر دەڵێن",
    kmr: "Ji ber vê cîran ji hev re dibêjin",
    ar: "لذلك يُخبر الجيران بعضهم بعضًا",
  },
};