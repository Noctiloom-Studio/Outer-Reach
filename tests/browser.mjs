import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {chromium} from "playwright";
const port=4173,base="http://127.0.0.1:"+port;const server=spawn(process.execPath,["tools/serve.mjs"],{stdio:"inherit",env:{...process.env,PORT:String(port)}});let browser;
async function positionAt(page,kind,index=0,dx=0,dy=0,deplete=false){await page.goto(base);await page.evaluate(async({kind,index,dx,dy,deplete})=>{const {createWorld}=await import("/src/core/simulation.js"),{snapshot,restoreSnapshot,SAVE_KEY}=await import("/src/core/save.js");const raw=localStorage.getItem(SAVE_KEY),env=raw?JSON.parse(raw):null,w=env?restoreSnapshot(env.data):createWorld();const object=kind==="rock"?w.rocks[index]:kind==="gas"?w.gasClouds[index]:kind==="gate"?w.structures.filter(s=>s.type==="jump-gate")[index]:kind==="wreck"?w.structures.find(s=>s.siteKind==="wreck"):w.stations[index];if(deplete)for(const d of w.rocks.filter(r=>r.beltId===object.beltId&&r!==object))d.remaining=0;Object.assign(w.player,{x:object.x+dx,y:object.y+dy,vx:0,vy:0});localStorage.setItem(SAVE_KEY,JSON.stringify({revision:(env?.revision||0)+1,savedAt:Date.now(),data:snapshot(w)}));},{kind,index,dx,dy,deplete});await page.reload();await page.locator("#play").tap();}
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===49)throw new Error("Serveur indisponible");await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 for(const [width,height] of [[320,568],[360,640],[390,844],[430,932],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,hasTouch:true});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});await page.goto(base);await page.locator(".title-logo").evaluate(img=>img.decode());await page.locator(".title-hero").evaluate(img=>img.decode());assert.ok(await page.evaluate(()=>{const l=document.querySelector("#launch"),r=l.getBoundingClientRect();return [...l.querySelectorAll(".title-head,.title-brand,.title-fleet,.title-actions,.title-footer")].every(e=>{const b=e.getBoundingClientRect();return b.top>=r.top-1&&b.bottom<=r.bottom+1&&b.left>=r.left-1&&b.right<=r.right+1;})&&l.scrollHeight<=l.clientHeight+1;}),"Title layout "+width+"x"+height);await page.locator("#title-news").click();await page.locator("#news-back").click();assert.equal(await page.locator("#title-news-sheet").isVisible(),false);await page.locator("#play").click();await page.waitForFunction(()=>document.querySelector("#launch").hidden);assert.equal(await page.locator("#pilot-name").textContent(),"Pilote invité");assert.equal(await page.locator("#pilot-identity").getAttribute("data-state"),"guest");
  await page.waitForFunction(()=>document.querySelector("#world").dataset.environment==="ready");
  await page.waitForFunction(()=>document.querySelector("#world").dataset.stations==="ready");
  await page.waitForFunction(()=>{const d=document.querySelector("#world").dataset;return d.ships==="ready"&&d.shipDrawn==="pathfinder"&&d.shipArt==="astrion-vega"&&d.shipFrame==="0"&&d.shipPropulsion==="idle";});
  await page.waitForFunction(()=>document.querySelector("#world").dataset.resources==="ready");
  await page.waitForFunction(()=>{const d=document.querySelector("#world").dataset;return d.structures==="ready";});
  await page.waitForFunction(()=>document.querySelector("#world").dataset.effects==="active");
  const structureAssets=await page.evaluate(()=>performance.getEntriesByType("resource").filter(e=>e.name.includes("/assets/structures/")&&e.name.endsWith(".png")).length);assert.equal(structureAssets,3,"Structures chargées");
  assert.equal(await page.locator("[data-structure]").count(),6);assert.equal(await page.locator("[data-structure]:not([hidden])").count(),0);
  assert.equal(await page.locator(".unknown-blip").count(),46);assert.equal(await page.locator(".structure-ring,.structure-triangle,.structure-square,.station-blip,.rock-scanned").count(),0);assert.equal(await page.locator("[data-structure]").first().getAttribute("title"),"Contact inconnu");
  const depositAssets=await page.evaluate(()=>performance.getEntriesByType("resource").filter(e=>e.name.includes("/assets/resources/deposits/")&&e.name.endsWith(".png")).length);assert.equal(depositAssets,6,"Gisements chargés");
  assert.equal(await page.locator("[data-rock]").count(),32);
  const iconSizes=await page.evaluate(async()=>Promise.all(["ferrite","cobalt","silica","aetherite","noctyrite","vesperite"].map(async id=>{const img=new Image();img.src="assets/resources/icons/"+id+".png";await img.decode();return [img.naturalWidth,img.naturalHeight];})));assert.deepEqual(iconSizes,Array.from({length:6},()=>[32,32]));
  const shipAssets=await page.evaluate(()=>performance.getEntriesByType("resource").filter(e=>e.name.includes("/assets/ships/fleet/")&&e.name.endsWith("-sheet.png")).length);assert.equal(shipAssets,4,"Atlas de vaisseaux chargés");
  assert.equal(await page.locator("[data-station]").count(),5);
  const stationAssets=await page.evaluate(()=>performance.getEntriesByType("resource").filter(e=>e.name.includes("/assets/stations/")&&e.name.endsWith(".png")).length);assert.equal(stationAssets,3,"Sprites de station chargés");
  const backgroundAssets=await page.evaluate(()=>new Set(performance.getEntriesByType("resource").filter(e=>e.name.includes("/assets/space/backgrounds/")&&e.name.endsWith(".png")).map(e=>e.name)).size);assert.equal(backgroundAssets,4,"Textures chargées");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight),"Débordement "+width+"x"+height);
  const bounds=await page.locator("#game").boundingBox();assert.ok(bounds.width<=width&&bounds.height<=height&&bounds.height>=bounds.width);
  const regions=await page.evaluate(()=>{const ids=["#location","#vitals","#radar","#cockpit","#module-rack","#actions","#stick",".flight-info","#nav"];const game=document.querySelector("#game").getBoundingClientRect();return ids.map(id=>{const r=document.querySelector(id).getBoundingClientRect();return {id,inside:r.left>=game.left-1&&r.right<=game.right+1&&r.top>=game.top-1&&r.bottom<=game.bottom+1,left:r.left,right:r.right,top:r.top,bottom:r.bottom};});});
  assert.ok(regions.every(r=>r.inside),"HUD hors écran "+JSON.stringify(regions));
  const rect=id=>regions.find(r=>r.id===id);assert.ok(Math.abs((rect("#location").bottom-rect("#location").top)-(rect("#radar").bottom-rect("#radar").top))<=1,"Panneau / radar "+width+"x"+height);assert.ok(await page.evaluate(()=>{const r=document.querySelector("#location").getBoundingClientRect();return [...document.querySelectorAll("#location .location-copy,#pilot-identity,#tactical-line")].every(e=>{const b=e.getBoundingClientRect();return b.top>=r.top&&b.bottom<=r.bottom&&b.left>=r.left&&b.right<=r.right;});}));const overlap=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;
  for(const [a,b] of [["#location","#vitals"],["#vitals","#radar"],["#cockpit","#actions"],["#cockpit","#stick"],["#cockpit","#nav"],["#location","#radar"],["#actions","#stick"],["#actions",".flight-info"],["#stick","#nav"],[".flight-info","#nav"]])assert.ok(!overlap(rect(a),rect(b)),a+" / "+b+" "+width+"x"+height);
  assert.equal(await page.locator("#vitals progress").count(),4);assert.deepEqual(await page.locator("#vitals progress").evaluateAll(els=>els.map(e=>e.value)),[100,100,0,100]);assert.deepEqual(await page.locator("#vitals progress").evaluateAll(els=>els.map(e=>e.max)),[100,100,3,100]);assert.deepEqual(await page.locator("#vitals output").allTextContents(),["100/100","100/100","0/3","100/100"]);assert.ok(await page.evaluate(()=>[...document.querySelectorAll("#vitals .vital")].every(e=>{const out=e.querySelector("output"),r=e.getBoundingClientRect(),b=out.getBoundingClientRect(),bar=e.querySelector("progress").getBoundingClientRect(),rack=document.querySelector("#module-rack").getBoundingClientRect();return b.left>=r.left-1&&b.right<=r.right+1&&out.scrollWidth<=out.clientWidth+1&&bar.bottom<=rack.top+1;})),"Jauges compactes "+width+"x"+height);
  assert.ok(rect("#cockpit").bottom-rect("#cockpit").top<=80,"Cockpit <= 80px "+width+"x"+height);assert.equal(await page.locator('[data-action="mine"]').isVisible(),false);assert.equal(await page.locator('[data-action="dock"]').isVisible(),false);assert.equal(await page.locator('[data-action="scan"]').isVisible(),true);assert.equal(await page.locator("#mission").count(),0);assert.equal(await page.locator("[data-module-slot]").count(),5);assert.equal(await page.locator("[data-module-slot][data-state=locked]").count(),2);assert.ok(await page.evaluate(()=>{const rack=document.querySelector("#module-rack").getBoundingClientRect();return [...document.querySelectorAll("[data-module-slot]")].every(e=>{const r=e.getBoundingClientRect();return r.width>=30&&r.height>=40&&r.left>=rack.left-1&&r.right<=rack.right+1&&r.top>=rack.top-1&&r.bottom<=rack.bottom+1;});}));
  const scanner=page.locator('[data-action="scan"]');await scanner.click();assert.match(await page.locator("#status").textContent(),/gisement/);await page.waitForFunction(()=>document.querySelector("#tactical-event").textContent.startsWith("Scan ·"));await page.waitForFunction(()=>document.querySelector("#world").dataset.scanEffect==="active");await page.waitForFunction(()=>document.querySelector('[data-station="0"]').dataset.identified==="true");assert.equal(await page.locator(".station-blip").count(),1);
  await page.keyboard.down("ArrowRight");await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)>50);await page.waitForFunction(()=>{const d=document.querySelector("#world").dataset;return d.shipFrame==="4"&&d.shipPropulsion==="active";});assert.ok(Number(await page.locator("#world").getAttribute("data-thrust-length"))>0);await page.keyboard.up("ArrowRight");
  await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)<10);await page.waitForFunction(()=>document.querySelector("#world").dataset.scanEffect==="idle");
  const stick=await page.locator("#stick").boundingBox();await page.mouse.move(stick.x+stick.width*.8,stick.y+stick.height*.5);await page.mouse.down();await page.waitForFunction(()=>Number.parseInt(document.querySelector("#speed").textContent)>30);await page.mouse.up();
  for(const id of ["map","ship","inventory","missions","comms"]){await page.locator('[data-window="'+id+'"]').click();await page.waitForFunction(()=>document.querySelector("#panel").open);const box=await page.locator("#panel").boundingBox();assert.ok(box.x>=0&&box.y>=0&&box.x+box.width<=width+.5&&box.y+box.height<=height+.5);await page.waitForFunction(()=>document.querySelector("#world").dataset.effects==="paused");if(id==="map"){assert.match(await page.locator("#panel-body").textContent(),/ORION I · Havre/);assert.equal(await page.locator("[data-map-pin]").count(),1);assert.equal(await page.locator('[data-map-pin="station-1"]').count(),1);assert.equal(await page.locator('[data-kind="belt"],[data-kind="gas"],[data-kind="science"]').count(),0);await page.locator('[data-map-tab="network"]').click();assert.match(await page.locator("#panel-body").textContent(),/ORION III · Brèche/);assert.equal(await page.locator("[data-region]").count(),4);assert.equal(await page.locator("[data-atlas-boundary]").count(),3);assert.equal(await page.locator("[data-atlas-edge]").count(),3);assert.equal(await page.locator('[data-region][data-current="true"]').count(),1);await page.locator('[data-region="vesper"]').click();assert.equal(await page.locator('[data-atlas-edge][data-route="true"]').count(),3);assert.match(await page.locator(".atlas-destination").textContent(),/3 saut\(s\)/);await page.locator("[data-atlas-zoom=in]").click();assert.equal(await page.locator(".atlas-stage").evaluate(e=>e.style.getPropertyValue("--atlas-zoom")),"1.25");await page.locator("[data-atlas-zoom=out]").click();assert.equal(await page.locator("[data-region-route]").isDisabled(),true);assert.match(await page.locator("#panel-body").textContent(),/Prochaine porte non identifiée/);}if(id==="ship"){assert.equal(await page.locator(".ship-preview").count(),16);await page.waitForFunction(()=>[...document.querySelectorAll(".ship-preview img")].every(i=>i.complete&&[64,96,128,192].includes(i.naturalWidth)&&i.naturalWidth===i.naturalHeight));}await page.locator("#panel-close").click();await page.waitForFunction(()=>!document.querySelector("#panel").open);}
  await page.emulateMedia({reducedMotion:"reduce"});await page.waitForFunction(()=>document.querySelector("#world").dataset.effects==="reduced");await scanner.click();assert.equal(await page.locator("#world").getAttribute("data-scan-effect"),"idle");
  assert.equal(await page.locator("#sector-name").textContent(),"Zone d’essai A");assert.equal(await page.locator("#sector-security").textContent(),"ORION I · Havre");
  assert.deepEqual(errors,[],"Erreurs navigateur "+width+"x"+height);await context.close();console.log(width+"x"+height+" OK");
 }
 // Exercise a real round trip with controls in a fresh mobile viewport.
 const navContext=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const navPage=await navContext.newPage(),navErrors=[];navPage.on("pageerror",e=>navErrors.push(e.message));navPage.on("console",m=>{if(m.type()==="error")navErrors.push(m.text());});
 await positionAt(navPage,"gate",0,-250,0);await navPage.locator('[data-window="map"]').tap();assert.equal(await navPage.locator("[data-map-pin]").count(),0);assert.equal(await navPage.locator("[data-map-destination]").isDisabled(),true);await navPage.locator("#panel-close").tap();
 await navPage.waitForFunction(()=>document.querySelector("#world").dataset.sector==="oree-a");
 const jump=navPage.locator('[data-action="jump"]');
 assert.equal(await jump.isVisible(),false);await navPage.keyboard.press("e");assert.equal(await navPage.locator("#status").textContent(),"Approchez-vous de la porte");
 await navPage.locator('[data-action="scan"]').tap();await navPage.locator('[data-window="map"]').tap();assert.equal(await navPage.locator('[data-kind="gate"]').count(),1);await navPage.locator('[data-map-tab="network"]').tap();await navPage.locator('[data-region="vesper"]').tap();await navPage.locator("[data-region-route]").tap();assert.equal(await navPage.locator("[data-map-destination]").inputValue(),"structure-1");await navPage.locator("#panel-close").tap();await navPage.keyboard.down("ArrowRight");await navPage.waitForFunction(()=>Number(document.querySelector("#world").dataset.playerX)>=20945);await navPage.keyboard.up("ArrowRight");await jump.waitFor({state:"visible"});await navPage.waitForFunction(()=>!document.querySelector('[data-action="jump"]').disabled);
 await jump.tap();await navPage.waitForFunction(()=>document.querySelector("#world").dataset.sector==="oree-b");
 assert.equal(await navPage.locator("#sector-name").textContent(),"Zone d’essai B");assert.equal(await navPage.locator("#sector-security").textContent(),"ORION III · Brèche");assert.equal(await jump.isVisible(),false);
 await navPage.keyboard.press("e");assert.equal(await navPage.locator("#status").textContent(),"Approchez-vous de la porte");
 await navPage.locator('[data-action="scan"]').tap();await navPage.keyboard.down("ArrowLeft");await navPage.waitForFunction(()=>Number(document.querySelector("#world").dataset.playerX)<=3045);await navPage.keyboard.up("ArrowLeft");await navPage.waitForFunction(()=>!document.querySelector('[data-action="jump"]').disabled&&!document.querySelector('[data-action="jump"]').hidden);
 await navPage.keyboard.press("e");await navPage.waitForFunction(()=>document.querySelector("#world").dataset.sector==="oree-a");assert.equal(await navPage.locator("#sector-name").textContent(),"Zone d’essai A");
 assert.deepEqual(navErrors,[]);await navContext.close();console.log("Navigation aller-retour OK");
 // Collect ore by flying to a real deposit, then inspect the cargo window.
 const mineContext=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const mp=await mineContext.newPage(),mineErrors=[];mp.on("pageerror",e=>mineErrors.push(e.message));mp.on("console",m=>{if(m.type()==="error")mineErrors.push(m.text());});
 await positionAt(mp,"rock",0,160,0);
 await mp.locator('[data-action="scan"]').tap();assert.match(await mp.locator("#status").textContent(),/gisement/);
 await mp.keyboard.down("ArrowLeft");await mp.waitForFunction(()=>Number(document.querySelector("#world").dataset.playerX)<=10525);await mp.keyboard.up("ArrowLeft");
 
 const mine=mp.locator('[data-action="mine"]');await mp.waitForFunction(()=>document.querySelector('[data-action="mine"]').dataset.ready==="true");assert.equal(await mp.locator('[data-module-slot="mining"]').getAttribute("data-state"),"ready");
 await mp.locator('[data-module-slot="mining"]').tap();await mp.waitForFunction(()=>document.querySelector('[data-module-slot="mining"]').dataset.state==="active"&&!document.querySelector('[data-module-slot="mining"] .module-timer').hidden&&document.querySelector('[data-vital="energy"] progress').value<100);await mp.waitForFunction(()=>document.querySelector("#world").dataset.mining==="active");
 await mp.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)>=30);
 await mine.tap();await mp.waitForFunction(()=>document.querySelector("#world").dataset.mining==="idle");
 await mp.locator('[data-window="inventory"]').tap();assert.equal(await mp.locator('[data-resource="ferrite"]').textContent(),"3");assert.match(await mp.locator("#panel-body").textContent(),/0,30 \/ 3,00 m³/);
 assert.equal(await mp.locator('[data-vital="cargo"] progress').evaluate(e=>e.value),0.3);assert.equal(await mp.locator('[data-vital="cargo"] output').textContent(),"0,3/3");
 await mp.locator("#panel-close").tap();await mp.waitForFunction(()=>!document.querySelector("#panel").open&&document.querySelector("#world").dataset.effects==="active");
 // Return to the industrial station, dock and sell the actual mined cargo.
 await positionAt(mp,"station",0,0,0);
 await mp.locator('[data-action="scan"]').tap();await mp.waitForFunction(()=>document.querySelector('[data-action="dock"]').getAttribute("aria-disabled")==="false");
 await mp.locator('[data-action="dock"]').tap();await mp.waitForFunction(()=>document.querySelector("#station-panel").open);
 assert.match(await mp.locator("#station-title").textContent(),/Hub commercial/);
 await mp.locator('[data-sell-one="ferrite"]').tap();assert.equal(await mp.locator("#station-summary").getAttribute("data-credits"),"8");assert.equal(await mp.locator("#station-summary").getAttribute("data-cargo"),"20");
 await mp.locator("#station-sell-all").tap();assert.equal(await mp.locator("#station-summary").getAttribute("data-credits"),"24");assert.equal(await mp.locator("#station-summary").getAttribute("data-cargo"),"0");assert.equal(await mp.locator("#station-sell-all").isDisabled(),true);
 await mp.keyboard.press("Escape");assert.equal(await mp.locator("#station-panel").evaluate(e=>e.open),true);
 await mp.locator("#station-undock").tap();await mp.waitForFunction(()=>!document.querySelector("#station-panel").open&&document.querySelector("#world").dataset.docked==="");
 assert.equal(await mp.locator("#world").getAttribute("data-credits"),"24");assert.equal(await mp.locator('[data-vital="cargo"] progress').evaluate(e=>e.value),0);
 assert.deepEqual(mineErrors,[]);await mineContext.close();console.log("Scan, extraction, amarrage, vente et désamarrage OK");
 // Mobile-only interaction: actual touch joystick (CDP), mandatory discovery and full depletion.
 const tc=await browser.newContext({viewport:{width:360,height:640},hasTouch:true,isMobile:true,deviceScaleFactor:2});
 const tp=await tc.newPage(),touchErrors=[];tp.on("pageerror",e=>touchErrors.push(e.message));tp.on("console",m=>{if(m.type()==="error")touchErrors.push(m.text());});
 await positionAt(tp,"rock",0,160,0,true);
 const tm=tp.locator('[data-action="mine"]');assert.equal(await tm.isVisible(),false);
 const cdp=await tc.newCDPSession(tp);
 async function steer(dx,dy,axis,limit){const b=await tp.locator("#stick").boundingBox();const x=b.x+b.width*(.5+dx*.32),y=b.y+b.height*(.5+dy*.32);await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y,id:1}]});try{await tp.waitForFunction(({axis,limit,dx,dy})=>{const n=Number(document.querySelector("#world").dataset[axis]);return (dx<0||dy<0)?n<=limit:n>=limit;},{axis,limit,dx,dy},{timeout:10000});}finally{await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});}}
 await steer(-1,0,"playerX",10525);assert.equal(await tm.isVisible(),false);assert.equal(await tp.locator("#world").getAttribute("data-cargo"),"0");await tp.locator('[data-action="scan"]').tap();
 await tp.waitForFunction(()=>document.querySelector('[data-action="mine"]').dataset.ready==="true");
 await tm.tap();await tp.waitForFunction(()=>document.querySelector("#world").dataset.mining==="active");await tp.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)===180,{},{timeout:25000});await tp.waitForFunction(()=>document.querySelector("#world").dataset.mining==="idle"&&document.querySelector('[data-rock="0"]').dataset.generation==="1");assert.equal(await tp.locator('[data-rock="0"]').getAttribute("title"),"Contact inconnu");assert.equal(await tp.locator('[data-rock="0"]').getAttribute("data-identified"),"false");
 await tp.locator('[data-window="inventory"]').tap();assert.equal(await tp.locator('[data-resource="ferrite"]').textContent(),"18");
 await tp.locator("#panel-close").tap();await tp.waitForFunction(()=>!document.querySelector("#panel").open&&document.querySelector("#world").dataset.effects==="active");
 await positionAt(tp,"station",4,0,0);await tp.locator('[data-action="scan"]').tap();await tp.waitForFunction(()=>document.querySelector('[data-action="dock"]').getAttribute("aria-disabled")==="false");
 await tp.locator('[data-action="dock"]').tap();await tp.waitForFunction(()=>document.querySelector("#station-panel").open);
 await tp.locator('[data-station-tab="industry"]').tap();await tp.locator('[data-deposit-ore="ferrite"]').tap();assert.equal(await tp.locator("#station-summary").getAttribute("data-cargo"),"0");assert.equal(await tp.locator('[data-process-id="hull-plate"]').count(),0);await tp.locator('[data-process-id="refined-ferrite"][data-process-mode="max"]').tap();assert.match(await tp.locator('[data-industry-item="refined-ferrite"]').textContent(),/Stock : 18 u/);await tp.locator('[data-withdraw-ore="refined-ferrite"]').tap();assert.equal(await tp.locator("#station-summary").getAttribute("data-cargo"),"180");await tp.locator("#station-undock").tap();await positionAt(tp,"station",1,0,0);await tp.locator('[data-action="scan"]').tap();await tp.locator('[data-action="dock"]').tap();await tp.locator('[data-station-tab="industry"]').tap();await tp.locator('[data-deposit-ore="refined-ferrite"]').tap();await tp.locator('[data-process-id="hull-plate"][data-process-mode="max"]').tap();assert.match(await tp.locator('[data-industry-item="hull-plate"]').textContent(),/Stock : 9 u/);await tp.locator('[data-station-tab="hangar"]').tap();await tp.locator('[data-corp="karvex"]').tap();await tp.locator('[data-craft-ship="prospector"]').tap();await tp.locator('[data-activate-ship="prospector"]').tap();assert.match(await tp.locator("#station-summary").textContent(),/6,00 m³/);
 await tp.locator('[data-station-tab="modules"]').tap();await tp.locator('[data-craft-module="scanner-i"]').tap();await tp.locator('[data-fit-module="scanner-i"]').tap();assert.equal(await tp.locator("#station-summary").getAttribute("data-credits"),"0");
 await tp.locator("#station-undock").tap();await tp.waitForFunction(()=>{const d=document.querySelector("#world").dataset;return d.docked===""&&d.shipDrawn==="prospector"&&d.shipArt==="karvex-bore"&&d.capacity==="600"&&d.scanRange==="550"&&d.miningYield==="5";});await tp.waitForFunction(()=>document.querySelector('[data-vital="shield"] output').textContent==="90/90"&&document.querySelector('[data-vital="hull"] output').textContent==="140/140"&&document.querySelector('[data-vital="energy"] progress').max===120&&document.querySelector('[data-vital="cargo"] progress').max===6);
 await tp.locator('[data-window="ship"]').tap();assert.match(await tp.locator("#panel-body").textContent(),/Prospecteur/);assert.match(await tp.locator("#panel-body").textContent(),/Scanner amplifié I/);
 assert.deepEqual(touchErrors,[]);await tc.close();console.log("Scan, minage tactile, réapparition, raffinage, assemblage, fret industriel, fabrication, activation et modules OK");

 // Full visual test catalogue, using the actual game UI on mobile.
 const fleetContext=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const fp=await fleetContext.newPage(),fleetErrors=[];fp.on("pageerror",e=>fleetErrors.push(e.message));fp.on("console",m=>{if(m.type()==="error")fleetErrors.push(m.text());});fp.on("response",r=>{if(r.status()>=400)fleetErrors.push(r.url());});
 await fp.goto(base+"?fleet-test=1");await fp.locator("#play").tap();
 await fp.locator('[data-window="ship"]').tap();
 const ids=await fp.locator("[data-test-fleet]").evaluateAll(els=>els.map(e=>e.dataset.testFleet));assert.equal(ids.length,16);
 for(const id of ids){const b=fp.locator('[data-test-fleet="'+id+'"]');if(!await b.isDisabled())await b.tap();
  await fp.waitForFunction(id=>document.querySelector("#world").dataset.shipArt===id,id);
  assert.equal(await fp.locator("#world").getAttribute("data-capacity"),"300");assert.equal(await fp.locator("#world").getAttribute("data-credits"),"0");}
 assert.equal(await fp.locator("#world").getAttribute("data-ship-draw-size"),"144");
 await fp.locator("#panel-close").tap();await fp.keyboard.down("ArrowRight");
 await fp.waitForFunction(()=>{const d=document.querySelector("#world").dataset;return d.shipArt==="vanth-oblivion"&&d.shipFrame==="4"&&d.shipPropulsion==="active"&&Number(d.thrustLength)>0;});await fp.keyboard.up("ArrowRight");
 // Load and draw every direction of every atlas with the real renderer and canvas.
 const checked=await fp.evaluate(async()=>{
  const {createShipRenderer}=await import("/src/render/ships.js"),{FLEET_ART}=await import("/src/world/fleet-art.js");
  const canvas=document.createElement("canvas");canvas.width=canvas.height=256;const ctx=canvas.getContext("2d");const renderer=createShipRenderer(canvas);
  let count=0;for(const art of FLEET_ART){
   const p={shipType:"pathfinder",fleetTest:true,shipVisualId:art.id,x:128,y:128,vx:0,vy:0,heading:0};
   for(let retry=0;retry<150;retry++){renderer.draw(ctx,p);if(canvas.dataset.shipArt===art.id)break;await new Promise(r=>setTimeout(r,20));}
   if(canvas.dataset.shipArt!==art.id)throw new Error("Missing atlas "+art.id);
   for(let i=0;i<16;i++){p.heading=i*Math.PI/8;ctx.clearRect(0,0,256,256);renderer.draw(ctx,p);
    if(canvas.dataset.shipFrame!==String(i)||canvas.dataset.shipDrawSize!==String(art.drawSize)||!ctx.getImageData(0,0,256,256).data.some((v,j)=>j%4===3&&v>0))throw new Error("Invalid rendered frame "+art.id+" "+i);
    count++;}
  }return count;
 });assert.equal(checked,256);assert.deepEqual(fleetErrors,[]);await fleetContext.close();console.log("Flotte officielle : 16 coques, 256 frames, essai XL et propulsion OK");

 // Collect gas through the actual flight controls and inspect its volume.
 const gc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const gp=await gc.newPage(),gasErrors=[];gp.on("pageerror",e=>gasErrors.push(e.message));gp.on("response",r=>{if(r.status()>=400)gasErrors.push(r.url());});
 await positionAt(gp,"gas",0,35,0);
 assert.equal(await gp.locator('[data-gas="0"]').getAttribute("data-identified"),"false");
 await gp.locator('[data-action="scan"]').tap();await gp.waitForFunction(()=>document.querySelector('[data-gas="0"]').dataset.identified==="true"&&Number(document.querySelector("#world").dataset.gasSprites)>0);
 const collect=gp.locator('[data-action="mine"]');await gp.waitForFunction(()=>document.querySelector('#mining-label').textContent==="Collecter"&&document.querySelector('[data-action="mine"]').dataset.ready==="true");await collect.tap();
 await gp.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)===6);await collect.tap();
 await gp.locator('[data-window="inventory"]').tap();assert.equal(await gp.locator('[data-resource="hydrogen"]').textContent(),"3");assert.match(await gp.locator("#panel-body").textContent(),/0,06 \/ 3,00 m³/);
 assert.deepEqual(gasErrors,[]);await gp.locator("#panel-close").tap();await gp.reload();assert.equal(await gp.locator("#play").textContent(),"Reprendre");await gp.locator("#play").tap();await gp.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)===6);await gp.locator('[data-window="inventory"]').tap();assert.equal(await gp.locator('[data-resource="hydrogen"]').textContent(),"3");assert.deepEqual(gasErrors,[]);await gc.close();console.log("Collecte gazeuse, volume et reprise de sauvegarde OK");

 // Simulated authenticated transport: same browser UI, no real Google account or external writes.
 const ac=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const ap=await ac.newPage();
 await ap.route("**/src/vendor/noctiloom-compte.js",route=>route.fulfill({contentType:"application/javascript",body:`window.NoctiloomCompte={etat:()=>({connecte:true}),identite:uid=>({connecte:uid==="test-uid",profil:{pseudo:"Pilote Test",photo:""}}),connecter:async()=>({ok:true}),partie:{session:async()=>"test-uid",lirePrivee:async()=>({ok:true,existe:false,uid:"test-uid"}),ecrirePrivee:async(game,uid,expected,contenu)=>({ok:true,existe:true,uid,maj:1,contenu})}};`}));
 await ap.goto(base);
 await ap.locator("#account-play").tap();
 await ap.locator('[data-account-choice="new"]').tap();
 await ap.waitForFunction(()=>document.querySelector("#launch").hidden);
 await ap.waitForFunction(()=>localStorage.getItem("oro.solo.save.v1.account.test-uid")!==null);
 assert.equal(await ap.evaluate(()=>localStorage.getItem("oro.solo.save.v1")),null);
 await ap.locator('[data-window="comms"]').tap();
 await ap.waitForFunction(()=>document.querySelector("#cloud-indicator").dataset.state==="ok");assert.equal(await ap.locator("#pilot-name").textContent(),"Pilote Test");assert.equal(await ap.locator("#pilot-state").textContent(),"Cloud OK");assert.equal(await ap.locator("#pilot-identity").getAttribute("data-state"),"ok");await ap.evaluate(()=>{window.NoctiloomCompte.identite=()=>({connecte:false,profil:null});window.dispatchEvent(new CustomEvent("noctiloom:compte"));});assert.equal(await ap.locator("#pilot-name").textContent(),"Pilote Noctiloom");assert.equal(await ap.locator("#pilot-identity").getAttribute("data-state"),"offline");
 await ap.locator("#account-home").tap();
 await ap.waitForFunction(()=>!document.querySelector("#launch").hidden);
 assert.equal(await ap.locator("#play").textContent(),"Jouer");
 await ac.close();console.log("Compte simulé, slot isolé et synchronisation conditionnelle OK");

 // Actual browser controls: scan, fly to the wreck, investigate, preserve through reload.
 const ec=await browser.newContext({viewport:{width:390,height:844},hasTouch:true}),ep=await ec.newPage();
 await positionAt(ep,"wreck",0,55,0);await ep.locator('[data-action="scan"]').tap();
 await ep.waitForFunction(()=>document.querySelector('[data-action="mine"]').dataset.mode==="explore"&&document.querySelector('[data-action="mine"]').dataset.ready==="true");await ep.locator('[data-action="mine"]').tap();
 await ep.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)===15);
 await ep.waitForFunction(()=>document.querySelector('[data-structure="structure-3"]').dataset.identified==="false");
 await ep.locator('[data-window="inventory"]').tap();assert.equal(await ep.locator('[data-resource="wreck-archive"]').textContent(),"3");await ep.locator("#panel-close").tap();
 await ep.reload();await ep.locator("#play").tap();await ep.waitForFunction(()=>Number(document.querySelector("#world").dataset.cargo)===15);await ep.locator('[data-window="missions"]').tap();assert.match(await ep.locator("#panel-body").textContent(),/Données récupérées/);
 await ec.close();console.log("Exploration : épave, données et reprise OK");

 // Autopilot through actual map controls, cap and manual override.
 const auc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true}),aup=await auc.newPage();
 await positionAt(aup,"station",1,300,0);await aup.locator('[data-action="scan"]').tap();await positionAt(aup,"station",0,300,0);await aup.locator('[data-window="map"]').tap();await aup.locator("[data-map-destination]").selectOption("station-2");await aup.locator('[data-autopilot="station-2"]').tap();
 await aup.waitForFunction(()=>document.querySelector("#world").dataset.autopilot==="active"&&parseInt(document.querySelector("#speed").textContent)>100);
 assert.ok(parseInt(await aup.locator("#speed").textContent())<=132);assert.equal(await aup.locator("#autopilot-state").textContent(),"AUTO · 132 u/s max");
 await aup.keyboard.down("ArrowRight");await aup.waitForFunction(()=>document.querySelector("#world").dataset.autopilot==="idle"&&parseInt(document.querySelector("#speed").textContent)>150);await aup.keyboard.up("ArrowRight");
 await aup.locator('[data-window="map"]').tap();await aup.locator("[data-map-destination]").selectOption("station-2");await aup.locator('[data-autopilot="station-2"]').tap();await aup.waitForFunction(()=>document.querySelector("#world").dataset.autopilot==="active"&&!document.querySelector("#autopilot-stop").hidden);await aup.locator("#autopilot-stop").waitFor({state:"visible"});await aup.locator("#autopilot-stop").tap();await aup.waitForFunction(()=>document.querySelector("#world").dataset.autopilot==="idle");
 await auc.close();console.log("Pilotage automatique : cap, commandes manuelles et stop OK");
}finally{if(browser)await browser.close();server.kill();}
