import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {enterFlightFullscreen} from '../fullscreen.js';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('PWA : plein écran portrait et chargement de la surface sans défilement',()=>{
 const manifest=JSON.parse(read('manifest.webmanifest'));
 assert.equal(manifest.display,'fullscreen');assert.equal(manifest.orientation,'portrait-primary');
 assert.match(read('index.html'),/fullscreen\.css/);assert.match(read('index.html'),/fullscreen\.js/);
 assert.match(read('fullscreen.css'),/100dvh/);assert.match(read('fullscreen.css'),/overflow:hidden/);
});
test('plein écran : demande native, orientation et repli si refus',async()=>{
 let requested=0,locked='';
 const doc={documentElement:{requestFullscreen:async()=>{requested++;}}};
 assert.equal(await enterFlightFullscreen(doc,{orientation:{lock:async v=>{locked=v;}}}),true);
 assert.equal(requested,1);assert.equal(locked,'portrait-primary');
 assert.equal(await enterFlightFullscreen({documentElement:{requestFullscreen:async()=>{throw Error('refus');}}},{}),false);
 assert.equal(await enterFlightFullscreen({documentElement:{}},{}),false);
});
test('solo : aucun import ou activation de services en ligne dans le point d’entrée',()=>{
 assert.doesNotMatch(read('app.js'),/firebase|createChatUI|createSocialUI|createTradeUI|presence\.js|squad-live\.js/i);
 assert.doesNotMatch(read('index.html'),/(?:chat|social|trade)\.css/);
 assert.match(read('app.js'),/localStorage\.getItem\('oree-v01'\)/);
 assert.match(read('app.js'),/localStorage\.setItem\('oree-v01'/);
});
