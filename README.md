# LIGHT — Spectrum Lab · v1.5.0
เกมแสงสำหรับ SimVerse Studio SDK v7+ / Audio SDK v9 มี 2 ด่านให้เลือก ไม่มีการวนอัตโนมัติ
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

## Continuous pickup and spectral irradiance
- Mirror pickup is one minimum-jerk cubic reach from tray to board; grows to full size before entering the optical scene. No right-angle stop. Original static scene and final calibrated pose retained.
- 401 wavelength samples (380–780 nm at 1 nm intervals), each traced at three source offsets with weights 0.25 / 0.5 / 0.25. Shared geometry accelerates tracing. Soft additive beam cross-sections and cached raster replace thin highlighted rays; halo is an illustrative scattering visualization.
- Absorbing circular receivers collect incident energy for all wavelengths, stop rays at entry, and display the CIE XYZ mixture of the actual received light. No color bias or artificial reinforcement. A receiver scores when its nominal band (nearest nominal wavelength) has strictly more incident energy than any other band and receives at least 1 sample-power unit through prism and mirror. Source assumed equal power per nm; screen color and intensity approximate, not a full wave-optics or radiometric renderer.

## v1.5.0 — Level 2: Folded spectrum
- Level 1 preserved. Level 2 adds a plane mirror before the prism and concave mirror, 18 opaque wall sections in three gates, five calibrated receivers and 55 seconds. Each receiver must get sufficient guided energy through all three tool types, and its own band must dominate.
- Select a level in Experiment controls, or use Next level after solving Level 1. Start / Replay, Restart, bot re-enable and recording restart keep the selected level. No automatic next scene; finished results stay visible. Snapshot v2 remains backward compatible with existing level-1 saves.
- Independent deterministic human-like bot choreography; continuous curved concave mirror pickup. Same 401 wavelengths / 1203 sampled rays and soft irradiance renderer.
