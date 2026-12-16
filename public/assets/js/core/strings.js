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

  