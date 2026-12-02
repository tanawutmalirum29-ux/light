# LIGHT — Spectrum Lab · v1.0.0
เกมปริศนาแสง 2 มิติสำหรับดูบอทเล่นอัตโนมัติ หรือเล่นด้วยตนเอง รองรับ SimVerse Studio SDK v7 ขึ้นไป

## เปิดเกม
- เลือก Repository `light` ใน SimVerse Studio หรือเปิด `index.html` ในเบราว์เซอร์
- `simverse.game.json` อยู่ที่ root สำหรับ GitHub discovery ของ SimVerse; คงชื่อไฟล์นี้และ `index.html` ที่ root
- HTML มีสคริปต์ inline ทั้งหมด ไม่ต้องใช้ server, npm install, CDN หรือ asset ภายนอก
- โหมดบอทเปิดตั้งแต่เริ่มต้น เล่น 7 ด่านแล้ววนกลับด่านแรก เลือกความเร็ว 0.25–4 เท่า หยุดหรือเลือกด่านได้
- เล่นเอง: ปิด Bot plays automatically หรือแตะพื้นที่เกม จากนั้นลากอุปกรณ์จากคลังลงกระดาน ลากจุดวงกลมเพื่อหมุน Q/E หมุนทีละ 0.5 องศา ลูกศรเลื่อนตำแหน่ง Shift+ลูกศรเลื่อน 5 หน่วย Delete คืนอุปกรณ์ Space หยุด/เล่นต่อ
- ปุ่ม Fine adjustment ช่วยตั้งพิกัดและมุมละเอียด; ลากกลับไปยังคลังเพื่อคืนอุปกรณ์
- เลือก Canvas landscape 1280×720, portrait 1080×1920, square 1080×1080 หรือ Full HD 1920×1080 ได้โดยไม่รีเซ็ตเกม
- เสียงเป็น Web Audio สังเคราะห์ ต้องแตะเกมหรือปุ่มหนึ่งครั้งเพื่อปลดล็อกตามนโยบายเบราว์เซอร์

## ฟิสิกส์และข้อจำกัด
Ray tracing เชิงเรขาคณิต 2D: กฎ Snell, การสะท้อน, total internal reflection, ดัชนีหักเหแปรตามความยาวคลื่นด้วย Cauchy model, เลนส์เว้า/นูน และกระจกระนาบ/เว้า/นูน (ผิวโค้งประมาณด้วยหลาย segment) ตัวรับ 5 ช่วงความยาวคลื่น 650, 590, 530, 470, 410 nm ตรวจจากระยะเส้นทางจริง และต้องใช้อุปกรณ์ที่กำหนดครบทุกชิ้น ไม่ใช่สีที่กำหนดไว้ล่วงหน้าตามตำแหน่ง บอทใช้คำตอบอ้างอิงของด่านเพื่อวางและหมุน แล้วตรวจคะแนนจริงระหว่างทดลองมุม จึงไม่ใช่ตัวแก้ปัญหาทั่วไปสำหรับด่านที่ไม่รู้คำตอบ ไม่จำลอง diffraction, polarization, Fresnel splitting หรือสเปกตรัมต่อเนื่อง อุปกรณ์ที่วางซ้อนทับกันไม่ใช่สื่อจริงที่รองรับ

## SimVerse SDK
ศึกษา `docs/SDK.md`, `docs/HOSTED-GAME-UI.md`, `examples/scene-sdk-orbits.html` และ `src/github/manifest.ts` จาก https://github.com/tanawutmalirum29-ux/SimVerse ก่อนพัฒนา
- ลงทะเบียน Canvas เดียว, Scene controls แยก Experiment / Playback / Video / Optics / Audio / Tools / Fine adjustment
- `setHostedUI(true)` ซ่อนเฉพาะ DOM controls; `false` คืน UI ไม่เปลี่ยนสถานะ
- Recording: `prepareRestart()` รีเซ็ตด่านและ freeze เฟรมแรก; `launch()` เริ่มเดินเวลารวม cinematic intro; Canvas ไม่ถูกแทนที่
- HUD, คลังอุปกรณ์ และเคอร์เซอร์เป็น Canvas จึงอยู่ในวิดีโอ; ตัวควบคุม DOM ไม่อยู่ในวิดีโอ
- Snapshot schema `light-spectrum.v1` รองรับ save/restore สถานะด่านและตำแหน่งอุปกรณ์ พร้อมตรวจข้อมูลก่อน restore; restore จะหยุดเกมและสร้างแผนบอทใหม่เมื่อจำเป็น
- ลงทะเบียน Web Audio context และ capture stream สำหรับ SDK v9; v7 ใช้ stream ได้ตาม API รุ่นก่อนหน้า

## Source / tests
`src/optics.js`: สมการแสงและการตรวจเส้นทาง; `src/levels.js`: ด่านและ calibration; `src/game.js`: simulation, bot, rendering, controls และ SDK; `src/shell.html`: HTML/CSS ต้นฉบับ

```
node build.mjs
node --test tests/optics.test.cjs
node tests/scene.test.cjs
```
ผลตรวจในสภาพแวดล้อมพัฒนา: ฟิสิกส์ 14/14 ผ่าน; บอทผ่านทั้ง 7 ด่าน 5/5; hosted toggle, canvas dimensions, recording lifecycle, cinematic intro, snapshot, auto progression และ manual pointer flow ผ่านการทดสอบด้วย SDK/DOM mock ใน Node. Chromium แสดงเกมและบอทด่านแรกผ่านได้ แต่ชุดทดสอบเบราว์เซอร์เต็มไม่เสร็จภายในเวลาที่ใช้ได้ ยังไม่ได้ทดสอบบันทึกวิดีโอใน SimVerse จริงหรือ Safari/iOS จริง
