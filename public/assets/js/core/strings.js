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