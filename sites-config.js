/* LP360 central site configuration
 * แก้ URL /exec หลักของทุกเว็บไซต์ และ Student Profile เฉพาะเว็บไซต์ที่ใช้งาน ที่ไฟล์นี้ไฟล์เดียว
 * โครงสร้างประกอบด้วยอำเภอ 1 แห่ง ตำบล 8 แห่ง ห้องสมุด 1 แห่ง และหน้า User 8 หน้า
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_55b0959c5ce64be9bc2e8cb06ad4fcd0~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 2-25: ใส่ EXEC_URL เมื่อพร้อมใช้งาน; หากว่างจะแสดงข้อความแจ้งให้กำหนดค่า
  const USER_PAGES = Object.freeze({
    '1': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '2': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbycPtxfGw5DVm5Q6zh6SnV8Nh00y4H4ZB2n6dFDJ-ZM44PfWilSaWQjLzNpKgEJD6Riww/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลเมืองยาว',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเมืองยาว'
    }),
    '3': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '4': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '5': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '6': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '7': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '8': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
    '9': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: '',
      SEO_DESCRIPTION: ''
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: 'DISTRICT',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "pongyangkhok": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลปงยางคก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwavmmMAssNJFeGZaIo2jpRi9DOoIPxQ2UZCeFwY7AoH47AU3ExlfGcfL081bfAHXtSqQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbycPtxfGw5DVm5Q6zh6SnV8Nh00y4H4ZB2n6dFDJ-ZM44PfWilSaWQjLzNpKgEJD6Riww/exec",
      CACHE_PREFIX: "LP360:TAMBOL:pongyangkhok:"
    }),
    "nonglom": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "maesan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "special14": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "wokaew": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "wiangtan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "hangchat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "mueangyao": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเมืองยาว",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwC-0gHj3_QDirqUI_T62t7bjFmZCzsqnyW-4O5gUfJfVcRGXjdLrxi6V-dP53SiQCM/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyMMYwEuxpZ8YGrsgVd_OjweSpMTGjhsQh-enD6P40w_Og9meNe3HTM5deiCnQ76UO9eA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:mueangyao:"
    }),
    "special13": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
    "library": Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: "",
      SEO_DESCRIPTION: "เว็บไซต์ห้องสมุดประชาชน",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: ""
    }),
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  const mainExecUrl = String(site.MAIN_EXEC_URL || '').trim();
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: mainExecUrl,
    API_URL: mainExecUrl,
    MAIN_EXEC_URL: mainExecUrl,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: site.CACHE_PREFIX || `LP360:${site.SITE_TYPE}:${SITE_KEY}:`,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
