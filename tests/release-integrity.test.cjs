const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');

test('SimVerse manifest advertises the same enabled HTML release as the game shell',()=>{
  const manifest=JSON.parse(read('simverse.game.json'));
  const shell=read('src/shell.html');
  const title=shell.match(/<title>([^<]+)<\/title>/);
  const version=shell.match(/LIGHT · v(\d+(?:\.\d+){1,2}) ·/);
  assert.ok(title,'shell must declare a release title');
  assert.ok(version,'shell must display a release version');
  const parts=version[1].split('.');
  while(parts.length<3)parts.push('0');
  assert.equal(manifest.version,parts.join('.'),'manifest version must match the visible game version');
  assert.equal(manifest.title,title[1]);
  assert.equal(manifest.enabled,true);
  assert.equal(manifest.schemaVersion,1);
  assert.deepEqual(manifest.source,{type:'html',path:'index.html'});
});

test('the SimVerse entry point is the exact current standalone build',()=>{
  const build=read('build.mjs');
  const paths=Array.from(build.matchAll(/'(src\/[^']+\.js)'/g),match=>match[1]);
  assert.ok(paths.includes('src/game.js')&&paths.includes('src/shot-profiles.js')&&paths.includes('src/visual-feedback.js'));
  const shell=read('src/shell.html');
  assert.ok(shell.includes('/* __INLINE_GAME__ */'));
  const expected=shell.replace('/* __INLINE_GAME__ */',()=>paths.map(read).join('\n'));
  assert.ok(read('index.html')===expected,'run node build.mjs and commit the updated index.html');
});
