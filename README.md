# LIGHT — Spectrum Lab · v1.4.1
เกมแสงสำหรับ SimVerse Studio SDK v7+ / Audio SDK v9 เหลือฉากเดียว ไม่มีชื่อด่าน ไม่มีตัวเลือกด่าน ไม่มีการวนอัตโนมัติ
- บอทเริ่มเอง; Start / Replay หรือ Restart scene เริ่มใหม่; ปิด Bot เล่นเอง; เปิด Bot อีกครั้งระหว่างเล่นจะเริ่มฉากจากต้น
- ผนังทึบคงที่ 15 ชิ้น ตัวรับแสง 5 สี ปริซึมและกระจกเว้าอย่างละหนึ่งชิ้น
- จำกัด 45 วินาทีจำลอง ไม่รวม intro/สรุปผล; จบแล้วค้างหน้าสรุป
- src/levels.js เก็บฉากคงที่; src/choreography.js เก็บ 32 คิวที่กำหนดตำแหน่งและมุมเอง รวม 31.60 วินาทีจำลอง ไม่สุ่มและไม่ค้นหาคำตอบ; กระจกลากหลบผนังก่อนวาง
- ชนะเมื่อท่าทางครบและฟิสิกส์ตรวจรับแสงทั้งห้าสีได้จริง; เล่นเองยังลากและหมุนได้
- คง Ray tracing, Snell, dispersion, ผนังดูดกลืนแสง, คะแนนดาว, Web Audio SDK v9, ปุ่มเปิดเสียงสดนอก Canvas, Hosted UI, recording prepareRestart/launch, cinematic intro, snapshot, แนวตั้ง/นอน/สี่เหลี่ยม
- Snapshot schema v2 เพราะฉากเดิมถูกลบ; snapshot v1 ไม่รองรับ
- ใช้ index.html ไฟล์เดียวสำหรับ import และเปิดโดยตรง; แยก source แล้ว build รวม ไม่มี CDN
## v1.4.1 — Clean recording / result timeline
- แก้ alpha ของดาวให้คูณกับ alpha แม่; ป้ายขึ้นก่อน 0.65 วินาที, ช่องกลางแสดงหลังป้ายชัด, ดาวเริ่มบินหลัง 0.85 วินาที, คะแนนเพิ่มตามดาวที่ลงช่องจริง; เวลาแสดงหลังดาวครบ
- เสียงดาวใช้ timeline เดียวกับภาพ; เมื่อ restore ไม่เล่นเสียงเหตุการณ์เก่า
- ลด HUD ให้เหลือชื่อเกม/สถานะสี/เวลา/ไอเทม; ตัดข้อความบรรยายบอท, ป้ายชื่อไอเทมบนกระดาน, คำสั่งเล่นซ้ำ และข้อความซ้ำในแนวตั้ง; เวอร์ชันอยู่ใน DOM controls ไม่ติดวิดีโอ
- ตรวจคลิป v1.4.0 ที่ผู้ใช้ส่งและทดสอบลำดับการแสดงด้วย Canvas mock; ยังไม่ได้อัดคลิปจริงของรุ่นใหม่

## Build / tests
```
node build.mjs
node --test tests/optics.test.cjs
node tests/scene.test.cjs
node tests/audio.test.cjs
```
ตรวจตรรกะและท่าทางด้วย JS/DOM mock ยังไม่ได้ตรวจภาพเสียงบนอุปกรณ์จริงหรือบันทึก SimVerse จริง

## Spectral / human motion update
- 81 vacuum wavelengths from 380 to 780 nm (5 nm spacing), independent Snell/reflection ray paths, Fresnel transmission for unpolarized light, wavelength in glass = vacuum wavelength / n. Frequency stays constant at interfaces. CIE 1931 approximate display colors (Wyman et al., JCGT 2013, https://jcgt.org/published/0002/02/01/).
- Calibrated Cauchy glass is an idealized material, not catalog-measured glass. Primary transmitted rays only: reflected Fresnel branches are not traced except total internal reflection. Board units and glow are illustrative; no optical-scale wave simulation, interference, diffraction or exact sRGB reproduction of spectral colors.
- Deterministic minimum-jerk cursor, curved reaches, small settling movements and progressive pickup; original detector positions and solution retained.
