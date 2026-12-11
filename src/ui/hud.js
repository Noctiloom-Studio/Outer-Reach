import {startAutopilot,cancelAutopilot,AUTOPILOT_SPEED_RATIO} from "../core/autopilot.js";
import {renderNavigationMap} from "./navigation-map.js";
import {investigation,investigationMessage,INVESTIGATE_RANGE} from "../core/exploration.js";
import {shipStats,cockpitModuleSlots,COCKPIT_MODULE_SLOTS} from "../world/ship-config.js";
import {renderShipOverview} from "./ship-panel.js";
import {renderInventory} from "./inventory-panel.js";
import {renderJournal,renderSocial} from "./premium-panels.js";
import {dockingReadiness,DOCK_MARGIN} from "../core/station-services.js";
import {cargoUsed,miningOpportunity,miningHint,MINE_CYCLE,MINE_RADIUS,MINING_MODULE} from "../core/mining.js";
import {getCargoType,allDeposits} from "../world/resources.js";
import {jumpReadiness,JUMP_RANGE} from "../core/navigation.js";
import {getSector} from "../world/sectors.js";
import {formatOrion,orionColor} from "../world/orion.js";
import {SHIP_TYPES,getShipType} from "../world/ships.js";
import {radarPoint,displayPercent,vitalReadings} from "./hud-model.js";
const copy={map:["Carte","Zone d’essai des Marches d’Orée. La carte détaillée arrivera au chantier 15."],ship:["Vaisseau","Vaisseau de test. Les caractéristiques et équipements seront définis au chantier 14."],inventory:["Inventaire",""],missions:["Journal","Exploration scientifique"],comms:["Social",""]};
export function createHud(world,state,onPause,onJump,onScan,onMine,onDock){
 const panel=document.querySelector("#panel"),buttons=[...document.querySelectorAll("[data-window]")],body=document.querySelector("#panel-body"),title=document.querySelector("#panel-title"),speed=document.querySelector("#speed"),radarPlayer=document.querySelector("#radar-player"),status=document.querySelector("#status");
 const radar=document.querySelector("#radar");
 for(const e of radar.querySelectorAll("[data-station],[data-rock]"))e.remove();
 const makeContacts=(items,key)=>items.map((_,i)=>{const e=document.createElement("span");e.className="blip unknown-blip";e.dataset[key]=String(i);e.title="Contact inconnu";e.hidden=true;radar.append(e);return e;});
 const contacts=makeContacts(world.stations,"station"),rocks=makeContacts(world.rocks,"rock");
 const tacticalLine=document.querySelector("#tactical-line"),tacticalEvent=document.querySelector("#tactical-event");
 function report(text,channel="navigation",priority="info",short=text){status.textContent=text;state.tactical.push({text,short,channel,priority},performance.now());}
 let waypoint=null;const guide=document.querySelector("#navigation-guide"),autoStop=document.querySelector("#autopilot-stop"),autoState=document.querySelector("#autopilot-state");autoStop.addEventListener("click",()=>{cancelAutopilot(world);previousAuto=false;report("Pilotage manuel","navigation","info","Pilotage manuel");});
 function chart(){renderNavigationMap(world,body,{current:waypoint,onManual:q=>{cancelAutopilot(world);waypoint={...q,sector:world.sectorId};panel.close();finishPanel();},onAuto:q=>{waypoint={...q,sector:world.sectorId};if(startAutopilot(world,waypoint)){panel.close();finishPanel();report("Pilotage automatique","navigation","info","Auto · vitesse réduite");}},onClear:()=>{cancelAutopilot(world);waypoint=null;guide.hidden=true;}});}
 const moduleRack=document.querySelector("#module-rack"),moduleSlots=COCKPIT_MODULE_SLOTS.map(({id:slot,label,asset})=>{const e=document.createElement(slot==="mining"?"button":"span");if(slot==="mining"){e.type="button";e.addEventListener("click",()=>onMine(true));}e.className="module-socket";e.dataset.moduleSlot=slot;const img=asset?document.createElement("img"):document.createElement("span");if(asset){img.alt="";img.src=new URL("../../assets/ui/icons/"+asset,import.meta.url).href;}else{img.className="socket-symbol";img.setAttribute("aria-hidden","true");img.textContent="+";}const name=document.createElement("small");name.textContent=label;e.append(img,name);const timer=document.createElement("span");timer.className="module-timer";timer.hidden=true;timer.setAttribute("aria-hidden","true");e.append(timer);moduleRack.append(e);return {slot,label,e,img,name,timer};});
 let previousLoadout="",previousAuto=false;
 let structureContacts=[];
 function rebuildStructureContacts(){for(const el of structureContacts)el.remove();structureContacts=world.structures.map(s=>{const el=document.createElement("span");el.className="blip unknown-blip";el.dataset.structure=s.id;el.title="Contact inconnu";el.hidden=true;radar.append(el);return el;});}
 rebuildStructureContacts();
 const gasContacts=(world.gasClouds||[]).map((_,i)=>{const e=document.createElement("span");e.className="blip unknown-blip";e.dataset.gas=String(i);e.title="Contact inconnu";e.hidden=true;radar.append(e);return e;});
 const dock=document.querySelector('[data-action="dock"]'),jump=document.querySelector('[data-action="jump"]'),sectorName=document.querySelector("#sector-name");
 jump.addEventListener("click",onJump);
 const mine=document.querySelector('[data-action="mine"]'),miningLabel=document.querySelector("#mining-label"),miningHintEl=document.querySelector("#mining-hint");mine.addEventListener("click",onMine);
 let previousSector=world.sectorId;
 radar.setAttribute("aria-label","Radar : orientation et contacts proches, scanner pour les identifier");
 const meterEls=[...document.querySelectorAll("[data-vital]")].map(el=>{const key=el.dataset.vital,b=document.createElement("button");b.type="button";b.className="vital-detail";b.setAttribute("aria-label",key==="cargo"?"Détails du fret":"Détails du vaisseau : "+el.querySelector(".vital-label span").textContent);b.addEventListener("click",()=>document.querySelector('[data-window="'+(key==="cargo"?"inventory":"ship")+'"]').click());el.append(b);return {key,progress:el.querySelector("progress"),output:el.querySelector("output"),button:b,ring:document.querySelector(`[data-ring="${key}"]`)};});
 const dial=document.querySelector("#vital-dial"),diagnostic=document.querySelector("#vital-diagnostic");
 function closeDiagnostic(){diagnostic.hidden=true;dial.setAttribute("aria-expanded","false");}
 dial.addEventListener("click",()=>{diagnostic.hidden=!diagnostic.hidden;dial.setAttribute("aria-expanded",String(!diagnostic.hidden));});
 diagnostic.addEventListener("click",e=>{if(e.target.closest(".vital-detail"))closeDiagnostic();});
 document.addEventListener("pointerdown",e=>{if(!e.target.closest("#vitals"))closeDiagnostic();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!diagnostic.hidden){closeDiagnostic();dial.focus();}});
 let active=null;
 for(const b of buttons)b.addEventListener("click",()=>{if(panel.open)return;active=b;panel.dataset.view=b.dataset.window;body.classList.remove("navigation-map","inventory-panel","ship-tree-panel");const [name,text]=copy[b.dataset.window];title.textContent=name;body.textContent=text;if(b.dataset.window==="map"){chart();}if(b.dataset.window==="inventory"){renderInventory(world,body);}if(b.dataset.window==="missions"){renderJournal(world,body);}if(b.dataset.window==="comms"){renderSocial(body);}if(b.dataset.window==="ship"){renderShipOverview(world,body);}b.setAttribute("aria-pressed","true");onPause(true);panel.showModal();});
 function finishPanel(){if(panel.open||!active)return;const previous=active;active=null;previous.setAttribute("aria-pressed","false");onPause(false);previous.focus();}
 document.querySelector("#panel-close").addEventListener("click",()=>{panel.close();finishPanel();});panel.addEventListener("close",finishPanel);
 const scan=document.querySelector('[data-action="scan"]');scan.addEventListener("click",onScan);const scanLabel=scan.querySelector("span:last-child");
 dock.addEventListener("click",onDock);
 function position(el,point){el.hidden=!point;if(point){el.style.left=point.left+"%";el.style.top=point.top+"%";}}
 let last=-1,previousHeading=null;
 return {render(){
 const p=world.player,v=Math.round(Math.hypot(p.vx,p.vy));
 const loadout=cockpitModuleSlots(p),key=p.shipType+"/"+loadout.map(s=>s.state+":"+(s.module?.id||"")).join("/");if(key!==previousLoadout){previousLoadout=key;for(let i=0;i<moduleSlots.length;i++){const s=moduleSlots[i],m=loadout[i];s.e.dataset.installed=String(m.installed);s.e.dataset.state=m.state;s.e.title=m.locked?"Emplacement verrouillé · coque de taille supérieure requise":m.module?m.module.label+" · Passif":m.state==="reserved"?"Emplacement disponible pour un futur module":"Emplacement "+s.label+" · Vide";s.e.setAttribute("aria-label",s.e.title);s.name.textContent=m.locked?"—":m.installed?"Passif":s.label;if(!m.asset)s.img.textContent=m.locked?"▣":"+";}}
 const scanRange=shipStats(p).scanRange;const scanTitle="Scanner les contacts à "+scanRange+" u (R)";if(scan.title!==scanTitle)scan.title=scanTitle;const scanCopy="Scanner";if(scanLabel.textContent!==scanCopy)scanLabel.textContent=scanCopy;
 state.cargo=displayPercent(cargoUsed(p.cargo),p.cargo.capacity);
 const mr=miningOpportunity(world),mining=!!world.mining.targetId,site=investigation(world),explore=!mining&&!mr.ok&&site.target&&site.distance<=INVESTIGATE_RANGE;const localDeposit=allDeposits(world).find(d=>d.scanned&&d.remaining>0&&Math.hypot(d.x-p.x,d.y-p.y)<=MINE_RADIUS);mine.hidden=!!world.docking.stationId||!(mining||explore||localDeposit);mine.setAttribute("aria-pressed",String(mining));mine.dataset.ready=String(mining||(explore?site.ok:mr.ok));mine.dataset.mode=explore?"explore":"mining";const hint=explore?investigationMessage(site):miningHint(world);mine.title=hint;miningLabel.textContent=explore?"Étudier":mining?"Arrêter":(mr.target||localDeposit)?.kind==="gas"?"Collecter":"Miner";const actionIcon=explore?"explore":mining?"stop":(mr.target||localDeposit)?.kind==="gas"?"collect":"mine";const actionImage=mine.querySelector("img");if(actionImage.dataset.icon!==actionIcon){actionImage.dataset.icon=actionIcon;actionImage.src=new URL("../../assets/ui/icons/hd-v2/actions/"+actionIcon+".png",import.meta.url).href;}if(miningHintEl.textContent!==hint)miningHintEl.textContent=hint;
 const progress=document.querySelector("#mining-progress");progress.hidden=true;progress.value=world.mining.progress/MINE_CYCLE;
 const laser=moduleSlots.find(s=>s.slot==="mining"),remaining=Math.max(0,MINE_CYCLE-world.mining.progress),laserState=mining?"active":mr.ok?"ready":mr.reason==="energy"?"starved":"unavailable";
 laser.e.dataset.state=laserState;laser.e.dataset.installed="true";laser.e.disabled=!!world.docking.stationId||!mining&&!mr.ok;laser.e.setAttribute("aria-pressed",String(mining));
 const laserTitle=MINING_MODULE.label+" · "+MINING_MODULE.cost+" points / "+MINING_MODULE.duration+" s · "+miningHint(world);
 if(laser.e.title!==laserTitle){laser.e.title=laserTitle;laser.e.setAttribute("aria-label",laserTitle);}
 laser.e.style.setProperty("--cycle",Math.max(0,Math.min(1,world.mining.progress/MINE_CYCLE))*100+"%");
 laser.timer.hidden=!mining;const timerText=remaining.toFixed(1).replace(".",",")+" s";if(laser.timer.textContent!==timerText)laser.timer.textContent=timerText;
 if(previousSector!==world.sectorId){previousSector=world.sectorId;cancelAutopilot(world);waypoint=null;rebuildStructureContacts();}if(waypoint&&waypoint.sector===world.sectorId){const dx=waypoint.x-p.x,dy=waypoint.y-p.y,d=Math.hypot(dx,dy),dir=["→","↘","↓","↙","←","↖","↑","↗"][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];guide.hidden=false;const station=world.stations.find(s=>s.id===waypoint.id),arrival=station?station.size/2+47:100;guide.textContent=waypoint.label+" · "+(d<=arrival?"Arrivée":dir+" "+Math.round(d)+" u");}else guide.hidden=true;
 const flyingAuto=!!world.autopilot;if(previousAuto&&!flyingAuto)report("Pilotage automatique terminé","navigation","info","Auto · terminé");previousAuto=flyingAuto;
 const target=allDeposits(world).find(d=>d.id===world.mining.targetId),autoDistance=waypoint?Math.round(Math.hypot(waypoint.x-p.x,waypoint.y-p.y)):null;
 const event=state.tactical.current(performance.now());
 const fallback=mining?{short:target?.kind==="gas"?"Collecte en cours":"Extraction en cours",text:target?"Extraction · "+getCargoType(target.type).label:"Extraction en cours",priority:"info"}:flyingAuto?{short:"Auto"+(autoDistance!==null?" · "+autoDistance.toLocaleString("fr-FR")+" u":"")+" · 60 %",text:waypoint?"Pilotage automatique : "+waypoint.label:"Pilotage automatique",priority:"info"}:!guide.hidden?{short:guide.textContent,text:guide.textContent,priority:"info"}:null;
 const displayed=event||fallback,displayText=displayed?.short||"";
 if(tacticalEvent.textContent!==displayText)tacticalEvent.textContent=displayText;
 const full=displayed?.text||"";if(tacticalLine.title!==full)tacticalLine.title=full;
 tacticalLine.dataset.priority=displayed?.priority||"idle";autoStop.hidden=!flyingAuto;autoState.hidden=!flyingAuto;autoState.textContent="AUTO · "+Math.floor(shipStats(p).speed*AUTOPILOT_SPEED_RATIO)+" u/s max";document.querySelector("#world").dataset.autopilot=flyingAuto?"active":"idle";
 if(sectorName.textContent!==world.sectorLabel)sectorName.textContent=world.sectorLabel;
 const sec=getSector(world.sectorId),securityEl=document.querySelector("#sector-security");securityEl.textContent=formatOrion(sec.danger);securityEl.style.color=orionColor(sec.danger);sectorName.title=formatOrion(sec.danger);const systemName=document.querySelector("#system-name");if(systemName.textContent!==world.sectorName)systemName.textContent=world.sectorName;
 const readiness=jumpReadiness(world),dr=dockingReadiness(world),near=readiness.gate?.scanned&&readiness.distance<=JUMP_RANGE&&!dr.ok;
 dock.setAttribute("aria-disabled",String(!dr.ok));dock.title=dr.ok?"Amarrer à "+dr.station.label+" (C)":"Scanner, approcher et ralentir";
 dock.hidden=!!world.docking.stationId||!!near||!dr.station?.scanned||dr.distance>DOCK_MARGIN;jump.hidden=!!world.docking.stationId||!near;jump.disabled=!readiness.ok;
 jump.title=near&&readiness.ok?"Sauter vers "+getSector(readiness.gate.destination)?.label+" · "+formatOrion(getSector(readiness.gate.destination)?.danger):"Saut indisponible";if(v!==last){speed.textContent=v+" u/s";document.querySelector("#premium-speed").textContent=v+" u/s";last=v;}const premiumMode=document.querySelector("#premium-mode"),mode=flyingAuto?"AUTO":"MANUEL";if(premiumMode.textContent!==mode)premiumMode.textContent=mode;
 if(p.heading!==previousHeading){radarPlayer.style.transform="rotate("+p.heading+"rad)";previousHeading=p.heading;}
 for(let i=0;i<contacts.length;i++){const d=world.stations[i],el=contacts[i];position(el,radarPoint(p,d));el.className=d.scanned?"blip station-blip":"blip unknown-blip";el.title=d.scanned?d.label:"Contact inconnu";el.dataset.identified=String(d.scanned);}
 for(let i=0;i<rocks.length;i++){const d=world.rocks[i],el=rocks[i];position(el,d.remaining>0?radarPoint(p,d):null);el.className=d.scanned?"blip rock-blip rock-scanned":"blip unknown-blip";el.title=d.scanned?getCargoType(d.type).label:"Contact inconnu";el.dataset.identified=String(d.scanned);el.dataset.generation=String(d.generation||0);}
 for(let i=0;i<gasContacts.length;i++){const d=world.gasClouds[i],e=gasContacts[i];position(e,d.remaining>0?radarPoint(p,d):null);e.className=d.scanned?"blip gas-blip":"blip unknown-blip";e.title=d.scanned?getCargoType(d.type).label:"Contact inconnu";e.dataset.identified=String(d.scanned);e.dataset.generation=String(d.generation||0);if(d.scanned)e.style.setProperty("--gas-color",getCargoType(d.type).color);else e.style.removeProperty("--gas-color");}
 for(let i=0;i<structureContacts.length;i++){const d=world.structures[i],el=structureContacts[i];position(el,radarPoint(p,d));el.className=d.scanned?"blip structure-blip structure-"+d.symbol:"blip unknown-blip";el.title=d.scanned?d.label+(d.explored?" · exploré":""):"Contact inconnu";el.dataset.identified=String(d.scanned);el.dataset.explored=String(!!d.explored);if(d.scanned)el.style.setProperty("--structure-color",d.color);else el.style.removeProperty("--structure-color");}
 const readings=vitalReadings(p);
 const setFlight=(id,value)=>{const e=document.getElementById(id);if(e.textContent!==value)e.textContent=value;};
 const selected=waypoint&&waypoint.sector===world.sectorId?waypoint:world.stations.filter(s=>s.scanned&&Math.hypot(s.x-p.x,s.y-p.y)<=scanRange).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];
 setFlight("flight-target",selected?.label||"—");
 setFlight("flight-distance",selected?Math.round(Math.hypot(selected.x-p.x,selected.y-p.y))+" u":"—");
 setFlight("flight-heading",Math.round((p.heading*180/Math.PI+360)%360)%360+"°");
 if(!displayText&&tacticalEvent.textContent!== (flyingAuto?"Pilotage automatique":"Scanner prêt"))tacticalEvent.textContent=flyingAuto?"Pilotage automatique":"Scanner prêt";
 for(const e of document.querySelectorAll("[data-flight-stat]")){const k=e.dataset.flightStat,r=readings[k],label={shield:"Égide",hull:"Coque",energy:"Noyau",cargo:"Fret"}[k],value=label+" "+(k==="cargo"?r.text+" m³":displayPercent(r.current,r.max)+" %");if(e.textContent!==value)e.textContent=value;}

 for(const el of meterEls){const v=readings[el.key];const ratio=v.max>0?Math.max(0,Math.min(1,v.current/v.max)):0;if(el.ring.dataset.ratio!==String(ratio)){el.ring.dataset.ratio=String(ratio);const n=Number(el.ring.dataset.segments),unit=100/n;for(const seg of el.ring.querySelectorAll("[data-segment]")){const length=Math.max(0,Math.min(unit*.84,ratio*100-Number(seg.dataset.segment)*unit));seg.setAttribute("stroke-dasharray",length+" "+(100-length));}}const alert=String(el.key==="cargo"?ratio>=.9:ratio<=.2);if(el.ring.dataset.alert!==alert)el.ring.dataset.alert=alert;if(el.progress.max!==v.max)el.progress.max=v.max;if(el.progress.value!==v.current)el.progress.value=v.current;if(el.output.value!==v.text)el.output.value=v.text;if(el.progress.getAttribute("aria-valuetext")!==v.detail)el.progress.setAttribute("aria-valuetext",v.detail);const detail=v.detail+(el.key==="cargo"?" · Ouvrir l’inventaire":" · Ouvrir la fiche du vaisseau");if(el.button.title!==detail)el.button.title=detail;if(el.button.getAttribute("aria-label")!==detail)el.button.setAttribute("aria-label",detail);}
 if(v>10)state.flightTested=true;
 },panel};
}
