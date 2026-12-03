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

test('portrait commun : surface centrée, HUD dans le cadre et navigation à cinq entrées',()=>{
 const css=read('fullscreen.css'),ui=read('interface.js'),hud=read('interface.css');
 assert.match(css,/--flight-width:min\(100vw,550px,max\(300px,65dvh\),90dvh\)/);
 assert.match(css,/body\{position:relative;[^}]*width:var\(--flight-width\)[^}]*margin:0 auto/);
 assert.match(css,/body>dialog\{max-width:calc\(var\(--flight-width\) - 16px\)/);
 assert.match(hud,/grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
 assert.match(ui,/toolbarItems=\[\[flight,'vitesse'\],\[map,'saut'\],\[menuButton,'vaisseau'\],\[cargo,'cargaison'\],\[journalButton,'mission'\]\]/);
 assert.doesNotMatch(read('index.html'),/cockpit-polish\.css/);
 assert.match(read('context-menu.js'),/x-frame\.left/);
});
