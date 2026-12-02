# LIGHT — Spectrum Lab · v1.4.0
เกมแสงสำหรับ SimVerse Studio SDK v7+ / Audio SDK v9 เหลือฉากเดียว ไม่มีชื่อด่าน ไม่มีตัวเลือกด่าน ไม่มีการวนอัตโนมัติ
- บอทเริ่มเอง; Start / Replay หรือ Restart scene เริ่มใหม่; ปิด Bot เล่นเอง; เปิด Bot อีกครั้งระหว่างเล่นจะเริ่มฉากจากต้น
- ผนังทึบคงที่ 15 ชิ้น ตัวรับแสง 5 สี ปริซึมและกระจกเว้าอย่างละหนึ่งชิ้น
- จำกัด 45 วินาทีจำลอง ไม่รวม intro/สรุปผล; จบแล้วค้างหน้าสรุป
- src/levels.js เก็บฉากคงที่; src/choreography.js เก็บ 32 คิวที่กำหนดตำแหน่งและมุมเอง รวม 31.60 วินาทีจำลอง ไม่สุ่มและไม่ค้นหาคำตอบ; กระจกลากหลบผนังก่อนวาง
- ชนะเมื่อท่าทางครบและฟิสิกส์ตรวจรับแสงทั้งห้าสีได้จริง; เล่นเองยังลากและหมุนได้
- คง Ray tracing, Snell, dispersion, ผนังดูดกลืนแสง, คะแนนดาว, Web Audio SDK v9, ปุ่มเปิดเสียงสดนอก Canvas, Hosted UI, recording prepareRestart/launch, cinematic intro, snapshot, แนวตั้ง/นอน/สี่เหลี่ยม
- Snapshot schema v2 เพราะฉากเดิมถูกลบ; snapshot v1 ไม่รองรับ
- ใช้ index.html ไฟล์เดียวสำหรับ import และเปิดโดยตรง; แยก source แล้ว build รวม ไม่มี CDN
## Build / tests
```
node build.mjs
node --test tests/optics.test.cjs
node tests/scene.test.cjs
node tests/audio.test.cjs
```
ตรวจตรรกะและท่าทางด้วย JS/DOM mock ยังไม่ได้ตรวจภาพเสียงบนอุปกรณ์จริงหรือบันทึก SimVerse จริง
