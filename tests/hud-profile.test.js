import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const mobileLayoutSource=readFileSync(new URL('../mobile-layout.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../interface.css',import.meta.url),'utf8');

test('HUD pilote : le portrait reste contenu dans son cadre doré',()=>{
 assert.match(mobileLayoutSource,/avatar-frame medium hud-avatar/);
 assert.match(css,/width:44px/);
 assert.match(css,/height:44px/);
 assert.match(css,/border:2px solid #e6c88f/);
 assert.match(css,/overflow:hidden/);
 assert.match(css,/object-fit:cover/);
 assert.match(css,/object-position:center/);
});
