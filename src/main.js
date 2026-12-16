import {DEV_SAVE_KEY,prepareDevWorld,refreshDevCredits} from "./core/dev-sandbox.js";
import {cancelAutopilot} from "./core/autopilot.js";
import {investigation,investigate,investigationMessage,INVESTIGATE_RANGE} from "./core/exploration.js";
import {scanContacts} from "./core/scanner.js";
import {updateScienceRespawns,updateRespawns} from "./world/respawns.js";
import {dock,undock,stationMessage} from "./core/station-services.js";
import {createStationPanel} from "./ui/station-panel.js";
import {engageMining,stepMining,miningMessage,miningEventText,miningHint,miningOpportunity} from "./core/mining.js";
import {travel} from "./core/navigation.js";
import {accountKey,accountChoices,decodeCloud,installAccountSave,createCloudSession,CLOUD_GAME_ID} from "./core/cloud-save.js";
import {readSave,createLocalSave,SAVE_KEY} from "./core/save.js";
import {createWorld,step,advance} from "./core/simulation.js";
import {createInput} from "./input/controller.js";
import {createRenderer} from "./render/space.js";
import {createHud} from "./ui/hud.js";
import {createHudState} from "./ui/hud-model.js";
const storage={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)};
const devSandbox=document.querySelector('meta[name="oro-dev-sandbox"]')?.content==="1"&&!document.querySelector('meta[name="oro-build"]');
const saveKey=devSandbox?DEV_SAVE_KEY:SAVE_KEY;
const initial=readSave(storage,saveKey),world=initial.world||createWorld(),hudState=createHudState(),clock={accumulator:0};
// Temporary, opt-in visual audit. Not serialized by snapshot().
world.auditMap=new URLSearchParams(location.search).get("audit-map")==="1";
if(devSandbox)prepareDevWorld(world);
let localSave=createLocalSave(storage,initial,saveKey),activeKey=saveKey,cloudSession=null,started=false,paused=false;
let accountUid=null,accountBusy=false,selection=null;
const saveStatus=document.querySelector("#save-status"),play=document.querySelector("#play");
if(initial.world){play.textContent="Reprendre";saveStatus.textContent="Progression locale disponible";}else if(!initial.ok)saveStatus.textContent="Sauvegarde inaccessible ou incompatible : aucune écriture ne sera effectuée.";
function saveProgress(){if(!started)return;refreshDevCredits(world);const r=localSave.write(world);if(r.ok&&!r.unchanged&&cloudSession&&!cloudSession.blocked&&pilotCloudState==="ok")cloudMessage({status:"pending",message:"Modifications locales en attente de synchronisation."});if(!r.ok&&cloudSession&&!cloudSession.blocked)cloudSession.block();if(r.ok)saveStatus.textContent="Progression enregistrée sur cet appareil";else saveStatus.textContent=r.reason==="conflict"?"Sauvegarde modifiée ailleurs. Rechargez pour reprendre la dernière version.":"Sauvegarde locale indisponible. Progression non enregistrée.";document.querySelector("#save-indicator").textContent=saveStatus.textContent;}
window.addEventListener("storage",e=>{if(e.key===activeKey&&started){localSave.block();if(cloudSession)cloudSession.block();saveStatus.textContent="Autre session détectée. Rechargez pour éviter un écrasement.";document.querySelector("#save-indicator").textContent=saveStatus.textContent;}});
world.player.fleetTest=new URLSearchParams(location.search).get("fleet-test")==="1";
const canvas=document.querySelector("#world"),launch=document.querySelector("#launch"),controls=document.querySelector("#controls"),nav=document.querySelector("#nav");
const enabled=()=>started&&!paused&&!document.hidden&&!world.docking.stationId;
const input=createInput(document.querySelector("#stick"),document.querySelector("#stick-knob"),enabled);
const renderer=createRenderer(canvas,world,hudState);
const status=document.querySelector("#status");let miningSerial=world.mining.serial,paidCycleSerial=world.mining.cycleSerial;
function report(text,channel="general",priority="info",short=text){status.textContent=text;hudState.tactical.push({text,short,channel,priority},performance.now());}
function requestScan(){if(!enabled())return;const r=scanContacts(world);saveProgress();hudState.scanSerial++;report(r.found?r.found+" contact(s) identifié(s) · "+r.deposits+" gisement(s)":"Aucun nouveau contact détecté","scan","info",r.found?"Scan · "+r.found+" contact(s)":"Scan · aucune nouveauté");}
function requestMine(extractionOnly=false){if(!enabled())return;cancelAutopilot(world);const site=investigation(world);if(extractionOnly!==true&&!world.mining.targetId&&!miningOpportunity(world).ok&&site.target&&site.distance<=INVESTIGATE_RANGE){const r=investigate(world);report(investigationMessage(r),"science",r.ok?"notice":"warning");if(r.ok){input.clear();clock.accumulator=0;saveProgress();}return;}const r=engageMining(world);if(r.ok&&r.reason==="ready"){input.clear();clock.accumulator=0;}miningSerial=world.mining.serial;paidCycleSerial=world.mining.cycleSerial;report(r.ok?miningMessage(r.reason==="ready"?"started":r.reason):miningHint(world),"mining",r.ok?"info":"warning");if(r.ok)saveProgress();}
const stationPanel=createStationPanel(world,requestUndock,saveProgress);
function requestDock(){
 if(!enabled())return;cancelAutopilot(world);const r=dock(world);if(!r.ok){report(stationMessage(r.reason),"station","warning");return;}
 miningSerial=world.mining.serial;input.clear();clock.accumulator=0;report("Amarré : "+r.station.label,"station","notice","Amarrage effectué");stationPanel.open();saveProgress();
}
function requestUndock(){
 const r=undock(world);if(!r.ok)return;stationPanel.close();input.clear();clock.accumulator=0;report("Départ : "+r.station.label,"station","info","Station quittée");canvas.focus();saveProgress();
}
function requestJump(){
 if(!enabled())return;
 cancelAutopilot(world);const result=travel(world);
 if(result.ok){if(devSandbox)prepareDevWorld(world);miningSerial=world.mining.serial;input.clear();clock.accumulator=0;report("Arrivée : "+result.label,"navigation","notice");canvas.focus();saveProgress();}
 else report(result.reason==="scan"?"Scannez les contacts avant de sauter":result.reason==="speed"?"Ralentissez avant le saut":result.reason==="distance"?"Approchez-vous de la porte":"Saut indisponible","navigation","warning");
}
const hud=createHud(world,hudState,value=>{paused=value;input.clear();clock.accumulator=0;},requestJump,requestScan,requestMine,requestDock);
window.addEventListener("keydown",event=>{if(enabled()&&!event.repeat&&!event.altKey&&!event.ctrlKey&&!event.metaKey ){const key=event.key.toLowerCase(),action={e:requestJump,r:requestScan,f:requestMine,c:requestDock}[key];if(action){event.preventDefault();action();}}});
const overlays=[controls,nav,document.querySelector("#cockpit"),document.querySelector("#actions")];
for(const el of overlays)el.inert=true;
function startGame(){
 if(started)return;started=true;renderPilot();document.querySelector("#title-account-sheet").hidden=true;launch.hidden=true;for(const el of overlays)el.inert=false;document.querySelector("#status").textContent="";hudState.tactical.clear();canvas.tabIndex=-1;canvas.focus();saveProgress();
 if(cloudSession&&!localSave.blocked)void cloudSession.sync();
}
const accountButton=document.querySelector("#account-play"),accountMessage=document.querySelector("#account-status"),accountOptions=document.querySelector("#account-options"),cloudStatus=document.querySelector("#cloud-indicator");
const compte=window.NoctiloomCompte,partie=compte?.partie;
function busy(value){accountBusy=value;for(const b of [accountButton,play,document.querySelector("#account-retry"),document.querySelector("#account-close"),document.querySelector("#account-guest"),document.querySelector("#account-signout")])b.disabled=value;for(const b of accountOptions.querySelectorAll("button"))b.disabled=value;}
let pilotCloudState="guest",pilotCloudMessage="";
const pilotIdentity=document.querySelector("#pilot-identity"),pilotName=document.querySelector("#pilot-name"),pilotState=document.querySelector("#pilot-state"),pilotAvatar=document.querySelector("#pilot-avatar"),pilotDetail=document.querySelector("#pilot-detail"),defaultAvatar=pilotAvatar.getAttribute("src");
function renderPilot(){
 const identity=accountUid?compte?.identite?.(accountUid):null,connected=identity?.connecte===true;
 const profile=connected?identity.profil:null;
 const state=!accountUid?"guest":!connected?"offline":pilotCloudState==="guest"?"pending":pilotCloudState;
 const labels={guest:"Local",pending:"Cloud…",ok:"Cloud OK",error:"Cloud HS",conflict:"En conflit",offline:"Déconnecté"};
 const details={guest:"Mode invité · sauvegarde locale",pending:"Compte Noctiloom connecté · synchronisation en attente",ok:"Compte Noctiloom connecté · sauvegarde cloud synchronisée",error:"Compte Noctiloom connecté · cloud indisponible, sauvegarde locale conservée",conflict:"Compte Noctiloom connecté · synchronisation suspendue",offline:"Compte Noctiloom déconnecté · sauvegarde locale du compte conservée"};
 const name=profile?.pseudo||(accountUid?"Pilote Noctiloom":"Pilote invité");
 const photo=typeof profile?.photo==="string"&&profile.photo.length<=60000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(profile.photo)?profile.photo:null;
 if(pilotAvatar.getAttribute("src")!==(photo||defaultAvatar))pilotAvatar.setAttribute("src",photo||defaultAvatar);
 pilotAvatar.dataset.photo=String(!!photo);pilotIdentity.dataset.state=state;
 pilotName.textContent=name;pilotState.textContent=labels[state]||"Cloud…";
 pilotIdentity.title=name+" · "+details[state];pilotDetail.textContent=name+" · "+details[state];
}
function cloudMessage(info){
 const stale=info.status==="ok"&&info.raw!==localSave.raw;
 pilotCloudState=stale?"pending":info.status;pilotCloudMessage=stale?"Modifications locales en attente de synchronisation.":info.message;
 cloudStatus.textContent=pilotCloudMessage;cloudStatus.dataset.state=pilotCloudState;renderPilot();
}
pilotAvatar.addEventListener("error",()=>{if(pilotAvatar.dataset.photo==="true"){pilotAvatar.dataset.photo="false";pilotAvatar.setAttribute("src",defaultAvatar);}});
window.addEventListener("noctiloom:profil",renderPilot);
window.addEventListener("storage",e=>{if(e.key==="noctiloom:profil"||e.key==="noctiloom:compte-uid")renderPilot();});
function showChoices(){
 document.querySelector("#account-signout").hidden=false;
 accountOptions.replaceChildren();
 const {local,remote,decoded,guest}=selection,choices=accountChoices(local,decoded,guest);
 const label={local:"Reprendre la partie de cet appareil (compte)",cloud:"Reprendre la partie du cloud",guest:"Copier ma partie invité vers ce compte",new:"Nouvelle partie connectée"};
 const summary=d=>d?.envelope? " · "+d.world.player.credits+" CR · "+d.world.player.hangar.ownedShips.length+" vaisseau(x) · "+new Date(d.envelope.savedAt).toLocaleString("fr-FR"):"";
 for(const choice of choices){const b=document.createElement("button");b.type="button";b.className="oro-button";b.dataset.accountChoice=choice;b.textContent=label[choice]+summary(choice==="local"?local:choice==="cloud"?decoded:choice==="guest"?guest:null);b.addEventListener("click",()=>chooseAccount(choice));accountOptions.append(b);}
 if(local.world&&decoded&&local.raw!==decoded.raw)accountMessage.textContent="Deux parties différentes. Choisissez celle à conserver ; aucune fusion automatique.";
 else if(!choices.length)accountMessage.textContent="Sauvegarde locale incompatible : conservée. Le mode invité reste disponible.";
 else accountMessage.textContent="Compte Google connecté. Choisissez votre partie solo.";
}
async function prepareAccount(){
 if(devSandbox)return;
 if(started||accountBusy||!partie)return;busy(true);selection=null;accountOptions.replaceChildren();
 accountMessage.textContent="Connexion au compte Noctiloom…";
 try{
 let uid=await partie.session();
 if(!uid){const result=await compte.connecter();if(!result.ok)throw Error(result.raison==="bloque"?"Fenêtre Google bloquée. Autorisez les pop-ups puis réessayez.":"Connexion Google annulée ou indisponible.");uid=await partie.session();}
 if(!uid)throw Error("Connexion Google indisponible.");
 const key=accountKey(uid),remote=await partie.lirePrivee(CLOUD_GAME_ID,uid),decoded=decodeCloud(remote,uid),guest=readSave(storage);
 const observedRaw=storage.getItem(key),local=readSave({getItem:()=>observedRaw},key);
 selection={uid,key,remote,decoded,local,guest,observedRaw};
 showChoices();
 }catch(e){accountMessage.textContent=e.message||"Compte indisponible. Vous pouvez jouer en invité.";}
 finally{busy(false);}
}
async function chooseAccount(choice){
 if(started||accountBusy||!selection)return;const s=selection;
 if(!accountChoices(s.local,s.decoded,s.guest).includes(choice))return;
 busy(true);
 try{
 if(await partie.session()!==s.uid)throw Error("Compte changé. Reconnectez-vous.");
 const latest=await partie.lirePrivee(CLOUD_GAME_ID,s.uid);
 decodeCloud(latest,s.uid);
 if(latest.existe!==s.remote.existe||latest.maj!==s.remote.maj||latest.contenu!==s.remote.contenu)throw Error("La partie du compte a changé. Vérifiez à nouveau.");
 const raw=choice==="cloud"?s.decoded.raw:choice==="local"?s.local.raw:choice==="guest"?s.guest.raw:null;
 if(choice==="guest"&&storage.getItem(SAVE_KEY)!==s.guest.raw)throw Error("La partie invité a changé. Vérifiez à nouveau.");
 // Keep the existing guest slot intact; a previous account slot is backed up before replacement.
 const loaded=installAccountSave(storage,s.key,s.observedRaw,raw);
 if(!loaded.ok)throw Error("Sauvegarde locale inaccessible.");
 const replacement=loaded.world||createWorld();
 Object.assign(world,replacement,{navigationSerial:world.navigationSerial+1});
 world.player.fleetTest=new URLSearchParams(location.search).get("fleet-test")==="1";
 activeKey=s.key;accountUid=s.uid;localSave=createLocalSave(storage,loaded,activeKey);
 cloudSession=createCloudSession({partie,uid:s.uid,remote:latest,getRaw:()=>{if(localSave.blocked)throw Error("blocked");if(storage.getItem(activeKey)!==localSave.raw){localSave.block();throw Error("conflict");}return localSave.raw;},onChange:cloudMessage});
 cloudMessage({status:"pending",message:"Compte Noctiloom · synchronisation en attente"});
 startGame();
 }catch(e){accountMessage.textContent=e.message;selection=null;accountOptions.replaceChildren();}
 finally{busy(false);}
}
const accountSheet=document.querySelector("#title-account-sheet"),newsSheet=document.querySelector("#title-news-sheet"),full=document.querySelector("#title-fullscreen");
function openSheet(sheet){sheet.hidden=false;sheet.querySelector("button")?.focus();}
function closeSheet(sheet,button){if(accountBusy&&sheet===accountSheet)return;sheet.hidden=true;button.focus();}
if(devSandbox){accountButton.hidden=true;accountButton.disabled=true;saveStatus.textContent="MODE DEV · 16 vaisseaux · crédits illimités · stocks de test locaux";document.querySelector("#game").dataset.devSandbox="true";document.querySelector("#pilot-detail").textContent="Bac à sable local, sans cloud";}
accountButton.addEventListener("click",()=>{if(devSandbox)return;openSheet(accountSheet);void prepareAccount();});
document.querySelector("#account-retry").addEventListener("click",prepareAccount);
document.querySelector("#account-close").addEventListener("click",()=>closeSheet(accountSheet,accountButton));
document.querySelector("#account-guest").addEventListener("click",()=>{if(!accountBusy){accountSheet.hidden=true;startGame();}});
document.querySelector("#title-news").addEventListener("click",()=>openSheet(newsSheet));
for(const id of ["news-close","news-back"])document.querySelector("#"+id).addEventListener("click",()=>closeSheet(newsSheet,document.querySelector("#title-news")));
full.addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else full.title="Plein écran indisponible dans ce navigateur";}catch{full.title="Plein écran indisponible dans ce navigateur";}});
document.addEventListener("fullscreenchange",()=>full.setAttribute("aria-label",document.fullscreenElement?"Quitter le plein écran":"Plein écran"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!started){if(!newsSheet.hidden)closeSheet(newsSheet,document.querySelector("#title-news"));else if(!accountSheet.hidden)closeSheet(accountSheet,accountButton);}});
document.querySelector("#account-signout").addEventListener("click",async()=>{if(started||accountBusy)return;busy(true);selection=null;accountOptions.replaceChildren();try{const result=await compte.deconnecter();if(!result.ok)throw Error("Déconnexion impossible.");document.querySelector("#account-signout").hidden=true;accountMessage.textContent="Compte déconnecté. Choisissez un autre compte Google.";}catch(e){accountMessage.textContent=e.message;}finally{busy(false);}});
play.addEventListener("click",()=>{if(!accountBusy)startGame();});
document.querySelector("#account-home").addEventListener("click",async()=>{saveProgress();if(cloudSession&&!localSave.blocked)await Promise.race([cloudSession.sync(),new Promise(resolve=>setTimeout(resolve,3000))]);location.reload();});
window.addEventListener("noctiloom:compte",()=>{if(started&&cloudSession&&compte?.identite?.(accountUid)?.connecte!==true&&!cloudSession.blocked)cloudSession.block();renderPilot();});
window.addEventListener("online",()=>{if(cloudSession&&!localSave.blocked)void cloudSession.sync();});
setInterval(()=>{if(started&&cloudSession&&!localSave.blocked)void cloudSession.sync();},30000);
let last=null;
document.addEventListener("visibilitychange",()=>{last=null;clock.accumulator=0;input.clear();if(document.hidden){cancelAutopilot(world);saveProgress();}});
window.addEventListener("pagehide",saveProgress);
setInterval(saveProgress,5000);
function frame(now){let scienceRespawned=false;const elapsed=last===null?0:(now-last)/1000;last=now;if(enabled())advance(clock,elapsed,dt=>{const movement=input.read();step(world,movement,dt);stepMining(world,dt,movement);updateRespawns(world);if(updateScienceRespawns(world))scienceRespawned=true;});else clock.accumulator=0;if(scienceRespawned)saveProgress();if(paidCycleSerial!==world.mining.cycleSerial){paidCycleSerial=world.mining.cycleSerial;saveProgress();}if(miningSerial!==world.mining.serial){miningSerial=world.mining.serial;const event=world.mining.event;report(miningEventText(world),"mining",event?.kind==="energy"||event?.end==="energy"||event?.end==="full"||event?.end==="space"?"warning":event?.end==="depleted"?"notice":"info");saveProgress();}refreshDevCredits(world);renderer.draw(elapsed,enabled());hud.render();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
