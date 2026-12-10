import {startAutopilot,cancelAutopilot,AUTOPILOT_SPEED_RATIO} from "../core/autopilot.js";
import {sectorNavigation} from "../world/sector-layout.js";
import {investigation,investigationMessage,INVESTIGATE_RANGE,scienceLog} from "../core/exploration.js";
import {shipStats} from "../world/ship-config.js";
import {renderShipOverview} from "./ship-panel.js";
import {dockingReadiness} from "../core/station-services.js";
import {cargoUsed,miningOpportunity,miningHint,MINE_CYCLE} from "../core/mining.js";
import {CARGO_GROUPS,getCargoType,formatVolume,volumeUnits,resourceIcon,allDeposits} from "../world/resources.js";
import {jumpReadiness} from "../core/navigation.js";
import {getSector} from "../world/sectors.js";
import {formatOrion,orionColor} from "../world/orion.js";
import {SHIP_TYPES,getShipType} from "../world/ships.js";
import {radarPoint,displayPercent} from "./hud-model.js";
const copy={map:["Carte","Zone d’essai des Marches d’Orée. La carte détaillée arrivera au chantier 15."],ship:["Vaisseau","Vaisseau de test. Les caractéristiques et équipements seront définis au chantier 14."],inventory:["Inventaire","Inventaire de démonstration — aucun objet collecté. La gestion arrivera au chantier 14."],missions:["Journal","Exploration scientifique"],comms:["Comms","Aucun message. Le système de communications sera développé au chantier 16."]};
export function createHud(world,state,onPause,onJump,onScan,onMine,onDock){
 const panel=document.querySelector("#panel"),buttons=[...document.querySelectorAll("[data-window]")],body=document.querySelector("#panel-body"),title=document.querySelector("#panel-title"),speed=document.querySelector("#speed"),radarPlayer=document.querySelector("#radar-player"),status=document.querySelector("#status");
 const radar=document.querySelector("#radar");
 for(const e of radar.querySelectorAll("[data-station],[data-rock]"))e.remove();
 const makeContacts=(items,key)=>items.map((_,i)=>{const e=document.createElement("span");e.className="blip unknown-blip";e.dataset[key]=String(i);e.title="Contact inconnu";e.hidden=true;radar.append(e);return e;});
 const contacts=makeContacts(world.stations,"station"),rocks=makeContacts(world.rocks,"rock");
 let waypoint=null;const guide=document.querySelector("#navigation-guide"),autoStop=document.querySelector("#autopilot-stop"),autoState=document.querySelector("#autopilot-state");autoStop.addEventListener("click",()=>{cancelAutopilot(world);status.textContent="Pilotage manuel";});
 function chart(){
  body.textContent=world.sectorName+" · "+world.sectorLabel+" · "+formatOrion(getSector(world.sectorId).danger);
  const pts=sectorNavigation(world),svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 240 360");svg.setAttribute("class","sector-chart");svg.setAttribute("aria-label","Carte du secteur, signaux approximatifs");
  const add=(name,attrs)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e;};
  add("rect",{x:1,y:1,width:238,height:358,fill:"#081522",stroke:"#436780"});
  for(const q of pts){const c={station:"#84ddf0",gate:"#e9c57b",belt:"#bc9368",gas:"#8bbf9d",science:"#bba2f8"}[q.kind];add("circle",{cx:q.x/100,cy:q.y/100,r:q.kind==="station"?4:3,fill:q.approx?"none":c,stroke:c});}
  add("circle",{cx:world.player.x/100,cy:world.player.y/100,r:3,fill:"#fff"});body.append(svg);
  const hint=document.createElement("small");hint.textContent="Stations et portes publiques · signaux approximatifs, identification locale nécessaire. Choisissez un repère manuel ou Auto (60 % de la vitesse maximale).";body.append(hint);
  const list=document.createElement("div");list.className="sector-waypoints";for(const q of pts.sort((a,b)=>a.distance-b.distance)){const b=document.createElement("button");b.type="button";b.className="oro-button";const gate=world.structures.find(s=>s.id===q.id&&s.type==="jump-gate"),target=gate?getSector(gate.destination):null;if(target)q.label="Porte : "+target.label+" · "+formatOrion(target.danger);b.textContent=q.label+" · "+q.distance.toLocaleString("fr-FR")+" u"+(q.approx?" ≈":"");b.dataset.waypoint=q.id;b.addEventListener("click",()=>{cancelAutopilot(world);waypoint={...q,sector:world.sectorId};panel.close();finishPanel();});const row=document.createElement("div");row.className="sector-waypoint-row";const auto=document.createElement("button");auto.type="button";auto.className="oro-button";auto.dataset.autopilot=q.id;auto.textContent="Auto";auto.setAttribute("aria-label","Pilote automatique : "+q.label);auto.title="Vitesse limitée à 60 %";auto.addEventListener("click",()=>{waypoint={...q,sector:world.sectorId};if(startAutopilot(world,waypoint)){panel.close();finishPanel();status.textContent="Pilote automatique · vitesse réduite";}});row.append(b,auto);list.append(row);}
  const clear=document.createElement("button");clear.type="button";clear.className="oro-button";clear.textContent="Effacer le repère";clear.addEventListener("click",()=>{cancelAutopilot(world);waypoint=null;guide.hidden=true;});list.append(clear);body.append(list);
 }
 let structureContacts=[];
 function rebuildStructureContacts(){for(const el of structureContacts)el.remove();structureContacts=world.structures.map(s=>{const el=document.createElement("span");el.className="blip unknown-blip";el.dataset.structure=s.id;el.title="Contact inconnu";el.hidden=true;radar.append(el);return el;});}
 rebuildStructureContacts();
 const gasContacts=(world.gasClouds||[]).map((_,i)=>{const e=document.createElement("span");e.className="blip unknown-blip";e.dataset.gas=String(i);e.title="Contact inconnu";e.hidden=true;radar.append(e);return e;});
 const dock=document.querySelector('[data-action="dock"]'),jump=document.querySelector('[data-action="jump"]'),sectorName=document.querySelector("#sector-name");
 jump.addEventListener("click",onJump);
 const mine=document.querySelector('[data-action="mine"]'),miningLabel=document.querySelector("#mining-label"),miningHintEl=document.querySelector("#mining-hint");mine.addEventListener("click",onMine);
 let previousSector=world.sectorId;
 radar.setAttribute("aria-label","Radar : orientation et contacts proches, scanner pour les identifier");
 const meterEls=[...document.querySelectorAll("[data-vital]")].map(el=>({key:el.dataset.vital,progress:el.querySelector("progress"),output:el.querySelector("output")}));
 let active=null;
 for(const b of buttons)b.addEventListener("click",()=>{if(panel.open)return;active=b;const [name,text]=copy[b.dataset.window];title.textContent=name;body.textContent=text;if(b.dataset.window==="map"){chart();}if(b.dataset.window==="inventory"){const cargo=world.player.cargo;body.textContent="Soute : "+formatVolume(cargoUsed(cargo))+" / "+formatVolume(cargo.capacity)+" m³ · "+world.player.credits+" crédits";const grid=document.createElement("div");grid.className="resource-grid";for(const group of CARGO_GROUPS){const section=document.createElement("details");section.className="cargo-category";section.open=group.label==="Minerais"||group.items.some(t=>(cargo.items[t.id]||0)>0);const title=document.createElement("summary");title.textContent=group.label;section.append(title);for(const t of group.items){const row=document.createElement("div");row.className="resource-row";const img=document.createElement("img");img.src=new URL("../../assets/resources/icons/"+resourceIcon(t),import.meta.url).href;img.alt="";img.width=32;img.height=32;const label=document.createElement("span");label.textContent=t.label+" · "+formatVolume(volumeUnits(t))+" m³/u";const qty=document.createElement("strong");qty.dataset.resource=t.id;qty.textContent=String(cargo.items[t.id]??0);row.append(img,label,qty);section.append(row);}grid.append(section);}body.append(grid);const storage=document.createElement("p");storage.className="inventory-owned";storage.textContent="Hangar : "+world.player.hangar.ownedShips.length+" vaisseau(x) · "+world.player.hangar.ownedModules.length+" module(s) possédé(s)";body.append(storage);}if(b.dataset.window==="missions"){body.textContent="Journal des découvertes";const log=scienceLog(world);for(const entry of log){const line=document.createElement("p");line.className="sector-route";line.textContent=entry.sector+" · "+entry.label+" — "+(entry.count?"Données récupérées : "+entry.count+" investigation(s)"+(entry.scanned&&!entry.explored?" · Nouveau site à étudier":""): "À investiguer");body.append(line);}if(!log.length){const line=document.createElement("p");line.textContent="Scannez des contacts pour découvrir les sites scientifiques.";body.append(line);}}if(b.dataset.window==="ship"){renderShipOverview(world,body);}b.setAttribute("aria-pressed","true");onPause(true);panel.showModal();});
 function finishPanel(){if(panel.open||!active)return;const previous=active;active=null;previous.setAttribute("aria-pressed","false");onPause(false);previous.focus();}
 document.querySelector("#panel-close").addEventListener("click",()=>{panel.close();finishPanel();});panel.addEventListener("close",finishPanel);
 const toggle=document.querySelector("#mission-toggle"),content=document.querySelector("#mission-content");toggle.addEventListener("click",()=>{content.hidden=!content.hidden;toggle.setAttribute("aria-expanded",String(!content.hidden));document.querySelector("#mission-chevron").textContent=content.hidden?"+":"−";});
 const scan=document.querySelector('[data-action="scan"]');scan.addEventListener("click",onScan);
 dock.addEventListener("click",onDock);
 function position(el,point){el.hidden=!point;if(point){el.style.left=point.left+"%";el.style.top=point.top+"%";}}
 let last=-1,previousHeading=null;
 return {render(){
 const p=world.player,v=Math.round(Math.hypot(p.vx,p.vy));
 scan.title="Scanner les contacts à "+shipStats(p).scanRange+" u (R)";
 state.cargo=displayPercent(cargoUsed(p.cargo),p.cargo.capacity);
 const mr=miningOpportunity(world),mining=!!world.mining.targetId,site=investigation(world),explore=!mining&&!mr.ok&&site.target&&site.distance<=INVESTIGATE_RANGE;mine.setAttribute("aria-pressed",String(mining));mine.dataset.ready=String(mining||(explore?site.ok:mr.ok));mine.dataset.mode=explore?"explore":"mining";const hint=explore?investigationMessage(site):miningHint(world);mine.title=hint;miningLabel.textContent=explore?"Étudier":mining?"Arrêter":mr.target?.kind==="gas"?"Collecter":"Miner";if(miningHintEl.textContent!==hint)miningHintEl.textContent=hint;
 const progress=document.querySelector("#mining-progress");progress.hidden=!mining;progress.value=world.mining.progress/MINE_CYCLE;
 if(previousSector!==world.sectorId){previousSector=world.sectorId;cancelAutopilot(world);waypoint=null;rebuildStructureContacts();}if(waypoint&&waypoint.sector===world.sectorId){const dx=waypoint.x-p.x,dy=waypoint.y-p.y,d=Math.hypot(dx,dy),dir=["→","↘","↓","↙","←","↖","↑","↗"][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];guide.hidden=false;const station=world.stations.find(s=>s.id===waypoint.id),arrival=station?station.size/2+47:100;guide.textContent=waypoint.label+" · "+(d<=arrival?"Arrivée":dir+" "+Math.round(d)+" u");}else guide.hidden=true;
 const flyingAuto=!!world.autopilot;autoStop.hidden=!flyingAuto;autoState.hidden=!flyingAuto;autoState.textContent="AUTO · "+Math.floor(shipStats(p).speed*AUTOPILOT_SPEED_RATIO)+" u/s max";document.querySelector("#world").dataset.autopilot=flyingAuto?"active":"idle";
 if(sectorName.textContent!==world.sectorLabel)sectorName.textContent=world.sectorLabel;
 const sec=getSector(world.sectorId),securityEl=document.querySelector("#sector-security");securityEl.textContent=formatOrion(sec.danger);securityEl.style.color=orionColor(sec.danger);sectorName.title=formatOrion(sec.danger);const systemName=document.querySelector("#system-name");if(systemName.textContent!==world.sectorName)systemName.textContent=world.sectorName;
 const readiness=jumpReadiness(world),dr=dockingReadiness(world),near=readiness.gate?.scanned&&readiness.distance<=90&&!dr.ok;
 dock.setAttribute("aria-disabled",String(!dr.ok));dock.title=dr.ok?"Amarrer à "+dr.station.label+" (C)":"Scanner, approcher et ralentir";
 dock.hidden=!!near;jump.hidden=!near;jump.disabled=!readiness.ok;
 jump.title=near&&readiness.ok?"Sauter vers "+getSector(readiness.gate.destination)?.label+" · "+formatOrion(getSector(readiness.gate.destination)?.danger):"Saut indisponible";if(v!==last){speed.textContent=v+" u/s";last=v;}
 if(p.heading!==previousHeading){radarPlayer.style.transform="rotate("+p.heading+"rad)";previousHeading=p.heading;}
 for(let i=0;i<contacts.length;i++){const d=world.stations[i],el=contacts[i];position(el,radarPoint(p,d));el.className=d.scanned?"blip station-blip":"blip unknown-blip";el.title=d.scanned?d.label:"Contact inconnu";el.dataset.identified=String(d.scanned);}
 for(let i=0;i<rocks.length;i++){const d=world.rocks[i],el=rocks[i];position(el,d.remaining>0?radarPoint(p,d):null);el.className=d.scanned?"blip rock-blip rock-scanned":"blip unknown-blip";el.title=d.scanned?getCargoType(d.type).label:"Contact inconnu";el.dataset.identified=String(d.scanned);el.dataset.generation=String(d.generation||0);}
 for(let i=0;i<gasContacts.length;i++){const d=world.gasClouds[i],e=gasContacts[i];position(e,d.remaining>0?radarPoint(p,d):null);e.className=d.scanned?"blip gas-blip":"blip unknown-blip";e.title=d.scanned?getCargoType(d.type).label:"Contact inconnu";e.dataset.identified=String(d.scanned);e.dataset.generation=String(d.generation||0);if(d.scanned)e.style.setProperty("--gas-color",getCargoType(d.type).color);else e.style.removeProperty("--gas-color");}
 for(let i=0;i<structureContacts.length;i++){const d=world.structures[i],el=structureContacts[i];position(el,radarPoint(p,d));el.className=d.scanned?"blip structure-blip structure-"+d.symbol:"blip unknown-blip";el.title=d.scanned?d.label+(d.explored?" · exploré":""):"Contact inconnu";el.dataset.identified=String(d.scanned);el.dataset.explored=String(!!d.explored);if(d.scanned)el.style.setProperty("--structure-color",d.color);else el.style.removeProperty("--structure-color");}
 for(const el of meterEls){const value=displayPercent(state[el.key]);if(el.progress.value!==value){el.progress.value=value;el.output.value=value+"%";}}
 if(v>10&&!state.flightTested){state.flightTested=true;document.querySelector("#flight-check").textContent="✓";document.querySelector("#flight-objective").textContent="Commandes testées";document.querySelector("#flight-objective").classList.add("complete");}
 },panel};
}
