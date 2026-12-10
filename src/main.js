import {scanContacts} from "./core/scanner.js";
import {updateRespawns} from "./world/respawns.js";
import {dock,undock,stationMessage} from "./core/station-services.js";
import {createStationPanel} from "./ui/station-panel.js";
import {engageMining,stepMining,miningMessage,miningEventText,miningHint} from "./core/mining.js";
import {travel} from "./core/navigation.js";
import {readSave,createLocalSave,SAVE_KEY} from "./core/save.js";
import {createWorld,step,advance} from "./core/simulation.js";
import {createInput} from "./input/controller.js";
import {createRenderer} from "./render/space.js";
import {createHud} from "./ui/hud.js";
import {createHudState} from "./ui/hud-model.js";
const storage={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)};
const initial=readSave(storage),world=initial.world||createWorld(),localSave=createLocalSave(storage,initial),hudState=createHudState(),clock={accumulator:0};let started=false,paused=false;
const saveStatus=document.querySelector("#save-status"),play=document.querySelector("#play");
if(initial.world){play.textContent="Reprendre";saveStatus.textContent="Progression locale disponible";}else if(!initial.ok)saveStatus.textContent="Sauvegarde inaccessible ou incompatible : aucune écriture ne sera effectuée.";
function saveProgress(){if(!started)return;const r=localSave.write(world);if(r.ok)saveStatus.textContent="Progression enregistrée sur cet appareil";else saveStatus.textContent=r.reason==="conflict"?"Sauvegarde modifiée ailleurs. Rechargez pour reprendre la dernière version.":"Sauvegarde locale indisponible. Progression non enregistrée.";document.querySelector("#save-indicator").textContent=saveStatus.textContent;}
window.addEventListener("storage",e=>{if(e.key===SAVE_KEY&&started){localSave.block();saveStatus.textContent="Autre session détectée. Rechargez pour éviter un écrasement.";document.querySelector("#save-indicator").textContent=saveStatus.textContent;}});
world.player.fleetTest=new URLSearchParams(location.search).get("fleet-test")==="1";
const canvas=document.querySelector("#world"),launch=document.querySelector("#launch"),controls=document.querySelector("#controls"),nav=document.querySelector("#nav");
const enabled=()=>started&&!paused&&!document.hidden&&!world.docking.stationId;
const input=createInput(document.querySelector("#stick"),document.querySelector("#stick-knob"),enabled);
const renderer=createRenderer(canvas,world,hudState);
const status=document.querySelector("#status");let miningSerial=world.mining.serial;
function requestScan(){if(!enabled())return;const r=scanContacts(world);saveProgress();hudState.scanSerial++;status.textContent=r.found?r.found+" contact(s) identifié(s) · "+r.deposits+" gisement(s)":"Aucun contact à portée";}
function requestMine(){if(!enabled())return;const r=engageMining(world);if(r.ok&&r.reason==="ready"){input.clear();clock.accumulator=0;}miningSerial=world.mining.serial;status.textContent=r.ok?miningMessage(r.reason==="ready"?"started":r.reason):miningHint(world);}
const stationPanel=createStationPanel(world,requestUndock,saveProgress);
function requestDock(){
 if(!enabled())return;const r=dock(world);if(!r.ok){status.textContent=stationMessage(r.reason);return;}
 miningSerial=world.mining.serial;input.clear();clock.accumulator=0;status.textContent="Amarré : "+r.station.label;stationPanel.open();saveProgress();
}
function requestUndock(){
 const r=undock(world);if(!r.ok)return;stationPanel.close();input.clear();clock.accumulator=0;status.textContent="Départ : "+r.station.label;canvas.focus();saveProgress();
}
function requestJump(){
 if(!enabled())return;
 const result=travel(world);
 if(result.ok){miningSerial=world.mining.serial;input.clear();clock.accumulator=0;document.querySelector("#status").textContent="Arrivée : "+result.label;canvas.focus();saveProgress();}
 else document.querySelector("#status").textContent=result.reason==="scan"?"Scannez les contacts avant de sauter":result.reason==="speed"?"Ralentissez avant le saut":result.reason==="distance"?"Approchez-vous de la porte":"Saut indisponible";
}
const hud=createHud(world,hudState,value=>{paused=value;input.clear();clock.accumulator=0;},requestJump,requestScan,requestMine,requestDock);
window.addEventListener("keydown",event=>{if(enabled()&&!event.repeat&&!event.altKey&&!event.ctrlKey&&!event.metaKey ){const key=event.key.toLowerCase(),action={e:requestJump,r:requestScan,f:requestMine,c:requestDock}[key];if(action){event.preventDefault();action();}}});
const overlays=[controls,nav,document.querySelector("#mission"),document.querySelector("#actions")];
for(const el of overlays)el.inert=true;
play.addEventListener("click",()=>{started=true;launch.hidden=true;for(const el of overlays)el.inert=false;document.querySelector("#status").textContent="Pilotez librement";canvas.tabIndex=-1;canvas.focus();saveProgress();});
let last=null;
document.addEventListener("visibilitychange",()=>{last=null;clock.accumulator=0;input.clear();if(document.hidden)saveProgress();});
window.addEventListener("pagehide",saveProgress);
setInterval(saveProgress,5000);
function frame(now){const elapsed=last===null?0:(now-last)/1000;last=now;if(enabled())advance(clock,elapsed,dt=>{const movement=input.read();step(world,movement,dt);stepMining(world,dt,movement);updateRespawns(world);});else clock.accumulator=0;if(miningSerial!==world.mining.serial){miningSerial=world.mining.serial;status.textContent=miningEventText(world);saveProgress();}renderer.draw(elapsed,enabled());hud.render();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
