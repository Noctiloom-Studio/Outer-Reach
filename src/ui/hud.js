import {jumpReadiness} from "../core/navigation.js";
import {getSector} from "../world/sectors.js";
import {SHIP_TYPES,getShipType} from "../world/ships.js";
import {radarPoint,displayPercent} from "./hud-model.js";
const copy={map:["Carte","Zone d’essai des Marches d’Orée. La carte détaillée arrivera au chantier 15."],ship:["Vaisseau","Vaisseau de test. Les caractéristiques et équipements seront définis au chantier 14."],inventory:["Inventaire","Inventaire de démonstration — aucun objet collecté. La gestion arrivera au chantier 14."],missions:["Missions","Aucune mission active. Le système de missions sera développé au chantier 16."],comms:["Comms","Aucun message. Le système de communications sera développé au chantier 16."]};
export function createHud(world,state,onPause,onJump){
 const panel=document.querySelector("#panel"),buttons=[...document.querySelectorAll("[data-window]")],body=document.querySelector("#panel-body"),title=document.querySelector("#panel-title"),speed=document.querySelector("#speed"),contacts=[...document.querySelectorAll("[data-station]")],radarPlayer=document.querySelector("#radar-player"),rocks=[...document.querySelectorAll("[data-rock]")],status=document.querySelector("#status");
 const radar=document.querySelector("#radar");
 let structureContacts=[];
 function rebuildStructureContacts(){for(const el of structureContacts)el.remove();structureContacts=world.structures.map(s=>{const el=document.createElement("span");el.className="blip structure-blip structure-"+s.symbol;el.dataset.structure=s.id;el.style.setProperty("--structure-color",s.color);el.title=s.label;el.hidden=true;radar.append(el);return el;});}
 rebuildStructureContacts();
 const dock=document.querySelector('[data-action="dock"]'),jump=document.querySelector('[data-action="jump"]'),sectorName=document.querySelector("#sector-name");
 jump.addEventListener("click",onJump);
 let previousSector=world.sectorId;
 radar.setAttribute("aria-label","Radar : orientation, stations, astéroïdes et structures proches");
 const meterEls=[...document.querySelectorAll("[data-vital]")].map(el=>({key:el.dataset.vital,progress:el.querySelector("progress"),output:el.querySelector("output")}));
 let active=null;
 for(const b of buttons)b.addEventListener("click",()=>{if(panel.open)return;active=b;const [name,text]=copy[b.dataset.window];title.textContent=name;body.textContent=text;if(b.dataset.window==="map"){const g=jumpReadiness(world);body.textContent=world.sectorName+" · "+world.sectorLabel+". "+(g.gate?"Porte vers "+getSector(g.gate.destination)?.label+" à "+Math.round(g.distance)+" u. Approchez à 90 u et ralentissez, puis utilisez Sauter ou E.":"Aucune porte disponible.");}if(b.dataset.window==="ship"){const current=getShipType(world.player.shipType);body.textContent="Vaisseau actuel : "+current.label+". Les autres modèles sont des aperçus graphiques, non déblocables pour l’instant.";const grid=document.createElement("div");grid.className="ship-gallery";for(const type of SHIP_TYPES){const card=document.createElement("div");card.className="ship-preview";const img=document.createElement("img");img.src=new URL("../../assets/ships/"+type.id+".png",import.meta.url).href;img.alt="";img.width=48;img.height=48;const label=document.createElement("strong");label.textContent=type.label;const role=document.createElement("small");role.textContent=type.id===current.id?"Actuel · "+type.role:"Aperçu · "+type.role;card.append(img,label,role);grid.append(card);}body.append(grid);}b.setAttribute("aria-pressed","true");onPause(true);panel.showModal();});
 document.querySelector("#panel-close").addEventListener("click",()=>panel.close());panel.addEventListener("close",()=>{if(active){active.setAttribute("aria-pressed","false");active.focus();active=null;}onPause(false);});
 const toggle=document.querySelector("#mission-toggle"),content=document.querySelector("#mission-content");toggle.addEventListener("click",()=>{content.hidden=!content.hidden;toggle.setAttribute("aria-expanded",String(!content.hidden));document.querySelector("#mission-chevron").textContent=content.hidden?"+":"−";});
 const scan=document.querySelector('[data-action="scan"]');scan.setAttribute("aria-pressed",String(state.markers));scan.addEventListener("click",()=>{state.markers=!state.markers;if(state.markers)state.scanSerial++;scan.setAttribute("aria-pressed",String(state.markers));status.textContent=state.markers?"Repères visuels activés":"Repères visuels masqués";});
 for(const b of document.querySelectorAll('[aria-disabled="true"][data-action]:not([data-action="jump"])'))b.addEventListener("click",()=>{status.textContent=b.dataset.action==="dock"?"Amarrage prévu au chantier 13":"Extraction prévue au chantier 12";});
 function position(el,point){el.hidden=!point;if(point){el.style.left=point.left+"%";el.style.top=point.top+"%";}}
 let last=-1,previousHeading=null;
 return {render(){
 const p=world.player,v=Math.round(Math.hypot(p.vx,p.vy));
 if(previousSector!==world.sectorId){previousSector=world.sectorId;rebuildStructureContacts();}
 if(sectorName.textContent!==world.sectorLabel)sectorName.textContent=world.sectorLabel;
 const readiness=jumpReadiness(world),near=readiness.gate&&readiness.distance<=90;
 dock.hidden=!!near;jump.hidden=!near;jump.disabled=!readiness.ok;
 jump.title=readiness.ok?"Sauter vers "+getSector(readiness.gate.destination)?.label:"Ralentissez avant le saut";if(v!==last){speed.textContent=v+" u/s";last=v;}
 if(p.heading!==previousHeading){radarPlayer.style.transform="rotate("+p.heading+"rad)";previousHeading=p.heading;}
 for(let i=0;i<contacts.length;i++)position(contacts[i],radarPoint(p,world.stations[i]));for(let i=0;i<rocks.length;i++)position(rocks[i],radarPoint(p,world.rocks[i]));for(let i=0;i<structureContacts.length;i++)position(structureContacts[i],radarPoint(p,world.structures[i]));
 for(const el of meterEls){const value=displayPercent(state[el.key]);if(el.progress.value!==value){el.progress.value=value;el.output.value=value+"%";}}
 if(v>10&&!state.flightTested){state.flightTested=true;document.querySelector("#flight-check").textContent="✓";document.querySelector("#flight-objective").textContent="Commandes testées";document.querySelector("#flight-objective").classList.add("complete");}
 },panel};
}
