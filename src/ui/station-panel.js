import {stationSupports} from "../world/sector-layout.js";
import {renderStorage} from "./ship-panel.js";
import {analyzeData} from "../core/exploration.js";
import {getCargoType} from "../world/resources.js";
import {renderIndustry} from "./industry-panel.js";
import {renderHangar,renderModules} from "./ship-panel.js";
import {hangarMessage} from "../core/hangar.js";
import {cargoUsed} from "../core/mining.js";
import {CARGO_TYPES,CARGO_GROUPS,formatVolume,volumeUnits,resourceIcon} from "../world/resources.js";
import {dockedStation,sellResource,sellAll,RESOURCE_PRICES,stationMessage} from "../core/station-services.js";
function node(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;}
function button(text,action,disabled=false){const b=node("button",text,"oro-button");b.type="button";b.disabled=disabled;b.addEventListener("click",action);return b;}
export function createStationPanel(world,onUndock,onChange=()=>{}){
 const dialog=document.querySelector("#station-panel"),body=document.querySelector("#station-body"),heading=document.querySelector("#station-title"),summary=document.querySelector("#station-summary"),feedback=document.querySelector("#station-feedback");
 let tab="market";const tabs=[...dialog.querySelectorAll("[data-station-tab]")];for(const b of tabs)b.addEventListener("click",()=>{tab=b.dataset.stationTab;feedback.textContent="";refresh();});
 dialog.addEventListener("cancel",e=>e.preventDefault());
 document.querySelector("#station-undock").addEventListener("click",onUndock);
 function refresh(){
  const station=dockedStation(world);if(!station)return;
  const available=key=>key==="industry"?stationSupports(station,"refining")||stationSupports(station,"assembly"):stationSupports(station,key);if(!available(tab))tab="storage";
  heading.textContent=station.label;const cargo=world.player.cargo;summary.textContent="Crédits : "+world.player.credits+" · Soute : "+formatVolume(cargoUsed(cargo))+"/"+formatVolume(cargo.capacity)+" m³";
  summary.dataset.credits=String(world.player.credits);summary.dataset.cargo=String(cargoUsed(cargo));body.replaceChildren();for(const b of tabs){b.hidden=!available(b.dataset.stationTab);b.setAttribute("aria-pressed",String(b.dataset.stationTab===tab));}
  const update=r=>{feedback.textContent=hangarMessage(r.reason);if(r.ok)onChange();refresh();};
  if(tab==="storage"){renderStorage(world,body,update);return;}
  if(tab==="hangar"){renderHangar(world,body,update);return;}
  if(tab==="modules"){renderModules(world,body,update);return;}
  if(tab==="industry"){renderIndustry(world,body,update);return;}
  if(tab==="research"){body.append(node("p","Laboratoire scientifique · analyse gratuite des données en soute.","hangar-heading"),node("small","Une unité brute devient une unité de données scientifiques. Le volume reste identique."));for(const id of ["telemetry","wreck-archive"]){const qty=cargo.items[id]??0,row=node("div",undefined,"industry-row"),info=node("div"),btn=button("Analyser le lot",()=>{const r=analyzeData(world,id,qty);feedback.textContent=r.ok?r.amount+" u de données scientifiques produites":stationMessage(r.reason);if(r.ok)onChange();refresh();},qty===0);btn.dataset.analyze=id;info.append(node("strong",getCargoType(id).label),node("small","Soute : "+qty+" u"));row.append(info,btn);body.append(row);}body.append(node("p","Données scientifiques : "+(cargo.items["scientific-data"]??0)+" u en soute"));return;}
  for(const group of CARGO_GROUPS){const section=node("details",undefined,"cargo-category");section.open=group.label==="Minerais"||group.items.some(t=>(cargo.items[t.id]||0)>0);section.append(node("summary",group.label));for(const type of group.items){
   const quantity=cargo.items[type.id]??0,row=node("div",undefined,"station-resource"),img=node("img");
   img.src=new URL("../../assets/resources/icons/"+resourceIcon(type),import.meta.url).href;img.alt="";img.width=32;img.height=32;
   const details=node("div",undefined,"station-resource-details"),label=node("strong",type.label),qty=node("small",quantity+" u · "+formatVolume(volumeUnits(type))+" m³/u · "+RESOURCE_PRICES[type.id]+" cr/u");qty.dataset.stationResource=type.id;
   details.append(label,qty);
   const actions=node("div",undefined,"station-sale-actions");
   const sell=(amount)=>{const r=sellResource(world,type.id,amount);feedback.textContent=r.ok?"+"+r.value+" crédits · "+r.amount+" u vendue(s)":stationMessage(r.reason);if(r.ok)onChange();refresh();};
   const one=button("1 u",()=>sell(1),quantity===0);one.dataset.sellOne=type.id;one.setAttribute("aria-label","Vendre une unité de "+type.label);
   const all=button("Lot",()=>sell(quantity),quantity===0);all.dataset.sellLot=type.id;all.setAttribute("aria-label","Vendre le lot de "+type.label);
   actions.append(one,all);row.append(img,details,actions);section.append(row);
  }body.append(section);}
  const total=CARGO_TYPES.reduce((sum,t)=>sum+(cargo.items[t.id]??0)*RESOURCE_PRICES[t.id],0);
  const all=button("Tout vendre · "+total+" cr",()=>{const r=sellAll(world);feedback.textContent=r.ok?"+"+r.value+" crédits · "+r.amount+" u vendue(s)":stationMessage(r.reason);if(r.ok)onChange();refresh();},cargoUsed(cargo)===0);
  all.id="station-sell-all";body.append(all);
 }
 return {open(){const s=dockedStation(world);tab=stationSupports(s,"market")?"market":stationSupports(s,"refining")||stationSupports(s,"assembly")?"industry":"storage";feedback.textContent="Entrepôt local · services selon le type de station.";refresh();if(!dialog.open)dialog.showModal();},close(){if(dialog.open)dialog.close();},refresh};
}
