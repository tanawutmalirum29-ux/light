# LIGHT — Spectrum Lab · v1.3.0
เกมปริศนาแสง 2 มิติสำหรับดูบอทเล่นอัตโนมัติ หรือเล่นด้วยตนเอง รองรับ SimVerse Studio SDK v7 ขึ้นไป

## เปิดเกม
- เลือก Repository `light` ใน SimVerse Studio หรือเปิด `index.html` ในเบราว์เซอร์
- `simverse.game.json` อยู่ที่ root สำหรับ GitHub discovery ของ SimVerse; คงชื่อไฟล์นี้และ `index.html` ที่ root
- HTML มีสคริปต์ inline ทั้งหมด ไม่ต้องใช้ server, npm install, CDN หรือ asset ภายนอก
- โหมดบอทเปิดตั้งแต่เริ่มต้น เล่น 7 ด่านแล้ววนกลับด่านแรก เลือกความเร็ว 0.25–4 เท่า หยุดหรือเลือกด่านแล้วกด Start experiment ได้ ปิด Auto next หากต้องการเลือกด่านเอง
- เล่นเอง: ปิด Bot plays automatically หรือแตะพื้นที่เกม จากนั้นลากอุปกรณ์จากคลังลงกระดาน ลากจุดวงกลมเพื่อหมุน Q/E หมุนทีละ 0.5 องศา ลูกศรเลื่อนตำแหน่ง Shift+ลูกศรเลื่อน 5 หน่วย Delete คืนอุปกรณ์ Space หยุด/เล่นต่อ
- ปุ่ม Fine adjustment ช่วยตั้งพิกัดและมุมละเอียด; ลากกลับไปยังคลังเพื่อคืนอุปกรณ์
- เลือก Canvas landscape 1280×720, portrait 1080×1920, square 1080×1080 หรือ Full HD 1920×1080 ได้โดยไม่รีเซ็ตเกม
- เสียงเป็น Web Audio สังเคราะห์ ต้องแตะเกมหรือปุ่มหนึ่งครั้งเพื่อปลดล็อกตามนโยบายเบราว์เซอร์

## v1.3.0 — Optical maze
- ทุกด่านใช้ปริซึมและกระจกอย่างน้อยหนึ่งชิ้น มีผนังทึบ 2–3 แนวพร้อมช่องแสงเฉพาะเส้นทาง; ผนังหยุด ray tracing จริงและห้ามวาง/หมุนอุปกรณ์ให้ทับผนัง
- ตัวรับ 5 สีอยู่คนละพิกัดและระยะ ไม่เรียงบนขอบเดียว; ออกแบบจากเส้นทางฟิสิกส์ที่ตรวจสอบได้
- เวลาจำกัดใหม่ 45/65 วินาทีตามความซับซ้อน; บอทยังใช้ reference-guided placement ไม่ใช่ตัวแก้เขาวงกตทั่วไป
- ทดสอบทุกด่านว่าคำตอบจริงได้ 5/5 และถอดกระจกแล้วไม่ครบ 5 สี; SDK, เอฟเฟกต์และเสียงเดิมคงไว้
- ยังไม่ได้ตรวจภาพ/เสียงบนอุปกรณ์จริงหรืออัดวิดีโอจาก Studio จริง

## v1.2.0 — Procedural audio / SDK v9
- ศึกษา Source ของ Ball-Arena: game/index.html, game/js/game.js, game/js/action-audio.js, game/css/style.css และเอกสาร SDK/Hosted UI ของ SimVerse
- เสียงสังเคราะห์หลายชั้น: intro, start, pick, place, rotate, return, prism, reflect, lens, hit (5 pitch), starRise/Fall/Land, tick, warning, win, timeout, next
- AudioContext เดียว → Game Mix → compressor → Direct Output / MediaStream capture. HTML Audio เล่น stream เดียวกันเมื่อได้รับสิทธิ์และปิด direct gain เมื่อเล่นสำเร็จ; pause/waiting/error/ended คืน direct gain. ปุ่มเปิดเสียงสดนอก Hosted controls และนอก Canvas; gesture โดยตรง, audioSession, visibility/pageshow/focus recovery
- Pause/reset/restore/prepareRestart ยกเลิกเสียงค้าง; launch เริ่มเสียงตามภาพ; จำกัด 32 voice และ throttle ต่อเหตุการณ์; ไม่เปลี่ยน stream ระหว่างบันทึก
- ปรับ Game volume ผ่าน Scene SDK ได้; ค่าเริ่มต้น 78%; เปิดเสียงเป็นค่าเริ่มต้น
- ใช้ HTML inline ต่อไปเพื่อให้เปิดเดี่ยวและนำเข้าด้วย manifest แบบ html ได้; Source แยก action-audio.js และ build รวมไฟล์
- ทดสอบตรรกะด้วย mock; ยังไม่ยืนยันเสียงจากลำโพงจริง, Safari/iPadOS, การกลับจากพักเครื่องจริง หรือเสียงในไฟล์วิดีโอที่ Studio บันทึก

## v1.1.0 — Spectrum celebration
- เวลาจำกัด 22 / 38 / 55 วินาทีตามจำนวนเครื่องมือ (เวลาจำลอง ไม่รวม intro และหน้าสรุป)
- แสงที่เข้าตัวรับตรงสีจะกระเด้งเป็นดาว มีวงแสงและประกายสีตรงกัน เมื่อจบด่านล็อกผล 0–5 ดาวตามตัวรับที่ตรงจริง ณ เวลาจบ; ไม่เพิ่มคะแนนจากแสงที่เคยโดนชั่วคราว
- ดาวตกแล้วลอยเข้าหน้าสรุปกลาง Canvas พร้อมเวลาเล่นและเวลาจำกัด; บอทเปลี่ยนด่านเองหลัง 6 วินาทีจริงเมื่อ Auto next เปิดอยู่ ไม่รอคิวบอทเดิม
- เลือกด่านหรือ Next experiment จะรอ Start experiment; Restart scene และ Recording Lifecycle เริ่มตามปกติ
- ผิวเลนส์แก้ว กระจกโลหะ ปริซึม ลำแสง คลังเครื่องมือ และตัวปล่อยแสงปรับภาพใหม่โดยไม่เปลี่ยน geometry ฟิสิกส์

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
node tests/audio.test.cjs
```
ผลทดสอบของ v1.0.0: ฟิสิกส์ 14/14 ผ่าน; บอทผ่านทั้ง 7 ด่านใน DOM mock. v1.1.0 เพิ่ม regression tests สำหรับ timer, result lock, manual start, auto next, snapshots และ hosted UI. ยังไม่ได้ยืนยันการบันทึกวิดีโอบน Studio จริงหรือ Safari/iOS จริง
