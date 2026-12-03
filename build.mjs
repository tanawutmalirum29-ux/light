import fs from 'node:fs';
const base=new URL('.',import.meta.url);const read=p=>fs.readFileSync(new URL(p,base),'utf8');
const code=['src/optics.js','src/portrait-layout.js','src/light-renderer.js','src/receiver-feedback.js','src/room-controls.js','src/harbor-levels.js','src/levels.js','src/choreography.js','src/music.js','src/action-audio.js','src/level-preview.js','src/game.js'].map(read).join('\n');fs.writeFileSync(new URL('index.html',base),read('src/shell.html').replace('/* __INLINE_GAME__ */',()=>code));
