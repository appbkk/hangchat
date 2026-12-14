LP360 FAST HOME — 14 ธันวาคม 2569
==================================
ชุดไฟล์ปรับประสิทธิภาพจาก ZIP ต้นฉบับทั้ง 4 ของผู้ใช้

วิธีติดตั้ง (สำรองข้อมูลก่อน)
1. Module3 admin: แทนไฟล์ รหัส.js เท่านั้น
2. Module3 ITW: แทน รหัส.js และ LP360_ConfigReceiver.js
   (ทำกับ Web App ตำบลทุกโครงการที่ต้องการใช้รุ่นใหม่)
3. Library: แทน รหัส.js เท่านั้น
4. ในแต่ละ Apps Script บันทึก แล้ว Deploy > Manage deployments >
   Edit > New version > Deploy โดยใช้ deployment เดิม
   ไม่ต้องเปลี่ยน /exec และไม่ต้องเปลี่ยน Spreadsheet ID หรือ Script Properties
   ตรวจสิทธิ์และอนุญาต OAuth ใหม่ถ้าระบบแจ้ง
5. GitHub: แตก ZIP hangchat-main_FAST แล้วนำเนื้อหาภายใน hangchat-main
   วางทับไฟล์ใน repository เดิม (เก็บไฟล์ซ่อน .github ด้วย)
   อย่าวางโฟลเดอร์ hangchat-main ซ้อนลงไปอีกชั้น
   sites-config.js ไม่ได้เปลี่ยน URL หากใช้ระบบสำเนาอื่นให้รักษา sites-config.js ของระบบนั้น
   ตรวจว่า GitHub Pages อัปเดตแล้วจึงเปิดเว็บจาก Incognito

เปิดใช้ Warm Cache (แนะนำให้เริ่มจากสามโครงการหลัก)
- ใน Apps Script Editor เลือก LP360_installFastHomeWarmup แล้ว Run 1 ครั้ง
- ใช้บัญชีเจ้าของ/บัญชีที่เผยแพร่ Web App; อนุญาตสิทธิ์หากจำเป็น
- สร้าง Trigger ทุก 5 นาที สำหรับ LP360_warmPublicHomeCache_
- อุ่นเฉพาะข้อมูล public homefast และ uicritical ไม่ใช่ข้อมูลบัญชีผู้ใช้
- cache TTL 10 นาที; แคชอาจถูกระบบคืนพื้นที่ก่อนหมดอายุได้
- หากยังไม่ติดตั้ง Trigger เว็บไซต์ยังทำงานปกติ แคชสร้างเมื่อมีผู้เยี่ยมชมครั้งแรก
- หากต้องการหยุด Run LP360_removeFastHomeWarmup (ลบเฉพาะ Trigger นี้)
- การอุ่นทุก 5 นาทีประมาณ 288 executions/วัน/โครงการ โดยไม่รวมผู้เข้าชม
  ตรวจ Apps Script > Executions/Triggers; หากมีหลายตำบลในบัญชีเดียว
  ให้ทยอยเปิดและตรวจโควตา ไม่จำเป็นต้องเปิดทุกสำเนาพร้อมกัน
- การแก้ข้อมูลจากเมนู Web App มีระบบล้างแคชเดิมและเพิ่มล้าง UI cache เมื่อบันทึก Template/สี/Hero
  แก้ข้อมูลตรงในชีตอาจเห็นข้อมูลช้าตามอายุแคช; แคชเบราว์เซอร์เดิมยังมี fallback 24 ชม.
  admin edit ควรทดสอบจากหน้าที่เกี่ยวข้อง และเปิด Incognito เพื่อดูจากมุมผู้เข้าชม

สิ่งที่ปรับ
- ไม่ซ่อนทั้ง body เพื่อรอ Template + Hero; ใช้ชื่อหน่วยงานจาก SEO เป็นหน้าพร้อมแสดงเบื้องต้น
- uicritical รวม Template + Hero + palette ใน response เดียว; รองรับ backend เดิมด้วย fallback
- เบราว์เซอร์ prefetch homefast 1 ชุด; ตัด homecritical ที่ไม่มีใน Apps Script รุ่นที่แนบ
- ลดขนาด Hero ที่เป็น Google Drive/lh3 บนมือถือจาก 1800 เป็น 960px
  (รูปจาก host อื่นใช้ URL เดิม)
- แยกส่วนล่างให้เริ่มโหลดตาม viewport, ให้ homefast ได้ลำดับก่อน
- cache ปุ่มหน้าแรก, แชร์คำขอรายการกิจกรรม, ลดการโหลดรูปกิจกรรมที่ยังไม่เห็น
- Font CSS และ SweetAlert CSS โหลดไม่ขวางการแสดง HTML
- Cache key หน้าแรกผูกกับ URL /exec; แก้การล้าง storage namespace และยกเลิก prefetch เก่าเมื่อแก้ homefast
- GitHub root: แก้ path sites-config.js/site-bootstrap.js สำหรับกรณี project pages
  กู้ CSS/JS ที่ index.html อ้างถึงแต่ไม่มีไฟล์ จากชุด library ที่แนบ
  ลบ popup-user references ที่ไฟล์เดิมไม่มีและ Module3 admin ไม่มี endpoint นี้
- ไม่เปลี่ยนชื่อหรือ URL deployment ใน sites-config.js; อัปเดต SEO fallback จาก config
- Backend: ย้ายการอ่าน Sheet!D11:D15/D20 และ DB_ID จาก global ไปเป็น lazy request-local
  จึงไม่อ่านชีต login/พื้นที่จัดเก็บ/ช้อปกิจกรรมใน public cache hit
- เมนู H1:K อ่านครั้งเดียว, section_layout ไม่เขียน header ซ้ำถ้าตรงแล้ว
- homefast แคช 10 นาทีและ gzip เมื่อ JSON ยาว; cache miss/failure กลับไปอ่านชีตเดิม
- เพิ่ม public UI cache รวมและ invalidate เมื่อบันทึก, ตัวเลือก warm cache, ตรวจสิทธิ์ติดตั้ง Trigger
- ITW ล้าง homefast/UI cache หลังเชื่อมฐานใหม่ผ่านการจับคู่ที่ผ่านการตรวจสิทธิ์

ผลทดสอบ
- Node syntax check: ไฟล์ JavaScript ที่แก้และ inline scripts หน้า index ผ่าน
- ตรวจ 14 หน้า index: DOM IDs เดิมครบ; local JS/CSS ที่อ้างถึงมีไฟล์ครบ
- VM mock ทั้ง 3 backend: global init ไม่เรียก Sheets, homefast/uicritical cache hit ไม่เรียก Sheets,
  gzip cache round-trip, clear, trigger install/remove ผ่าน
- VM mock ตัวอย่าง 3 frontend: shared promise, cache clear/refetch, mobile hero 960, UI response palette ผ่าน
- ยังไม่ได้วัดความเร็วจริงที่ /exec production หรือทดสอบใน browser จริง
  เนื่องจากไม่สามารถเปิด Chromium ในสภาพแวดล้อมนี้ (ไม่มี browser executable)
  ก่อนใช้จริงให้ทดสอบหน้าแรก, template, login, admin edit, ranking, popups และเมนูในทั้ง 3 ระบบ
- ข้อแลกเปลี่ยน: อาจเห็น Template1/ชื่อ SEO ชั่วครู่ก่อนค่าที่บันทึกมาถึงครั้งแรก;
  จุดประสงค์คือหน้าไม่ว่างระหว่างรอ Apps Script
- ไม่รับประกันจำนวนวินาที เพราะขึ้นกับ Google Apps Script, network, รูปภาพ,
  ขนาดชีต, GitHub Pages, และสถานะแคช

แก้ไขเพิ่มเติม V2 — คืนหน้าอำเภอห้างฉัตร
----------------------------------------
พบว่า index.html ที่รากใน ZIP ต้นฉบับเป็นโครงหน้า Library
ทั้งที่ index-fast.js / index-fast-core.css / index-fast-profile.css เป็นรุ่น DISTRICT
จึงไม่มี bossPhoto/bossName/bossPosition, studentServicesBox และ userBox
และแสดงหนังสือน่าอ่านที่ไม่ตรงกับฐานอำเภอ

รุ่น V2 แทน root index.html ด้วยโครงหน้าอำเภอที่ถูกต้อง
จากต้นฉบับคลองหลวงที่มีองค์ประกอบตรงกับ bundle ของห้างฉัตร
คืนลำดับ: รูปผู้อำนวยการ + เมนูลัด > บริการนักศึกษา TOP 3 >
รายการ User > แหล่งเรียนรู้ผ่านแผนที่
เรียกข้อมูลจาก homefast.boss, homefast.studentLogin,
studentServiceTop3 และ usercards เดิม ไม่ย้ายข้อมูลข้ามอำเภอ
เปลี่ยน site template scope เป็น amphoe (เดิมผิดเป็น library)
ลิงก์ User เป็น user_all.html ของห้างฉัตรเอง

ถ้าติดตั้ง hangchat FAST รุ่นก่อนแล้ว ให้แทนเฉพาะ index.html ที่ราก
ไม่ต้องแก้ JS, CSS, sites-config.js หรือ Apps Script เพิ่มเพื่อคืน 3 ส่วนนี้
หากยังไม่ได้ลงรุ่น FAST ให้ใช้ ZIP V2 ฉบับเต็ม
หาก SECTION ถูกปิดใน section_layout โดยผู้ดูแล ให้เปิดผ่านหน้าจัดการ SECTION
รูปจริง/คะแนนจริง/รายชื่อจะขึ้นเมื่อ Google Sheets และ /exec ของห้างฉัตรตอบข้อมูล

ทดสอบแบบจำลอง boss, studentLogin, TOP 3 แบบทดสอบ/ใบงาน และ usercards ผ่าน
ยังไม่ได้วัดจริงหลัง Deploy
