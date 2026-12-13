import {seedDevStation} from "../core/dev-sandbox.js";
import {stationSupports} from "../world/sector-layout.js";
import {renderStorage} from "./ship-panel.js";
import {analyzeData} from "../core/exploration.js";
import {getCargoType} from "../world/resources.js";
import {renderIndustry} from "./industry-panel.js";
import {renderHangar,renderModules} from "./ship-panel.js";
import {hangarMessage} from "../core/hangar.js";
import {cargoUsed} from "../core/mining.js";
import {CARGO_TYPES,CARGO_GROUPS,formatVolume} from "../world/resources.js";
import {inventoryModel} from "./inventory-model.js";
import {dockedStation,sellResource,sellAll,RESOURCE_PRICES,stationMessage} from "../core/station-services.js";
function node(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el;}
function button(text,action,disabled=false){const b=node("button",text,"oro-button");b.type="button";b.disabled=disabled;b.addEventListener("click",action);return b;}
export function createStationPanel(world,onUndock,onChange=()=>{}){
 const dialog=document.querySelector("#station-panel"),body=document.querySelector("#station-body"),heading=document.querySelector("#station-title"),summary=document.querySelector("#station-summary"),feedback=document.querySelector("#station-feedback");
 let tab="market",marketGroup=null,marketSelection=null;const tabs=[...dialog.querySelectorAll("[data-station-tab]")];for(const b of tabs)b.addEventListener("click",()=>{tab=b.dataset.stationTab;feedback.textContent="";refresh();});
 dialog.addEventListener("cancel",e=>e.preventDefault());
 document.querySelector("#station-undock").addEventListener("click",onUndock);
 function refresh(){
  const station=dockedStation(world);if(!station)return;
  const available=key=>key==="industry"?stationSupports(station,"refining")||stationSupports(station,"assembly"):stationSupports(station,key);if(!available(tab))tab="storage";
  if(world.player.devSandbox)seedDevStation(world,station);heading.textContent=station.label;const cargo=world.player.cargo;summary.textContent="Crédits : "+(world.player.devSandbox?"∞":world.player.credits)+" · Soute : "+formatVolume(cargoUsed(cargo))+"/"+formatVolume(cargo.capacity)+" m³";
  summary.dataset.credits=String(world.player.credits);summary.dataset.cargo=String(cargoUsed(cargo));body.replaceChildren();body.classList.toggle("station-market",tab==="market");dialog.dataset.service=tab;for(const b of tabs){b.hidden=!available(b.dataset.stationTab);b.setAttribute("aria-pressed",String(b.dataset.stationTab===tab));}
  const update=r=>{feedback.textContent=hangarMessage(r.reason);if(r.ok)onChange();refresh();};
  if(tab==="storage"){if(world.player.devSandbox){const refill=button("DEV · Ajouter 10 de chaque ressource",()=>{seedDevStation(world,station,true);onChange();refresh();});refill.dataset.devRefill="true";body.append(refill);}renderStorage(world,body,update);return;}
  if(tab==="hangar"){renderHangar(world,body,update);return;}
  if(tab==="modules"){renderModules(world,body,update);return;}
  if(tab==="industry"){renderIndustry(world,body,update);return;}
  if(tab==="research"){for(const id of ["telemetry","wreck-archive"]){const qty=cargo.items[id]??0,row=node("div",undefined,"industry-row"),info=node("div"),btn=button("Analyser le lot",()=>{const r=analyzeData(world,id,qty);feedback.textContent=r.ok?r.amount+" u de données scientifiques produites":stationMessage(r.reason);if(r.ok)onChange();refresh();},qty===0);btn.dataset.analyze=id;info.append(node("strong",getCargoType(id).label),node("small","Soute : "+qty+" u"));row.append(info,btn);body.append(row);}body.append(node("p","Données scientifiques : "+(cargo.items["scientific-data"]??0)+" u en soute"));return;}
  const stacks=inventoryModel(cargo).stacks;
  const groups=CARGO_GROUPS.map((g,i)=>({label:g.label,index:i,stacks:stacks.filter(s=>g.items.some(t=>t.id===s.id))}));
  if(marketGroup===null)marketGroup=groups.find(g=>g.stacks.length)?.index??0;
  const marketHeader=node("div",undefined,"premium-console-heading");marketHeader.append(node("small","TERMINAL COMMERCIAL"),node("strong","Vente de marchandises"),node("span","Cours locaux · ressources en soute"));body.append(marketHeader);const filters=node("nav",undefined,"market-filters");filters.setAttribute("aria-label","Catégories de marchandises");body.append(filters);
  const grid=node("div",undefined,"cargo-icon-grid market-grid");grid.setAttribute("role","group");grid.setAttribute("aria-label","Marchandises à vendre");body.append(grid);
  const detail=node("section",undefined,"cargo-item-detail market-detail");detail.setAttribute("aria-label","Détails de la vente");body.append(detail);
  const tileButtons=new Map(),filterButtons=new Map();
  function icon(stack){const img=node("img");img.src=new URL("../../assets/resources/icons/"+stack.icon,import.meta.url).href;img.alt="";img.width=32;img.height=32;return img;}
  function select(stack){
   marketSelection=stack?.id??null;detail.replaceChildren();detail.dataset.selectedResource=marketSelection??"";
   for(const [id,b] of tileButtons)b.setAttribute("aria-pressed",String(id===marketSelection));
   if(!stack){detail.append(node("strong","Aucune marchandise dans cette catégorie"),node("small","Seules les ressources présentes en soute peuvent être vendues.","cargo-detail-volume"));return;}
   const price=RESOURCE_PRICES[stack.id],head=node("div",undefined,"cargo-detail-head"),copy=node("div",undefined,"cargo-detail-copy");
   const rarity=node("span",stack.rarityLabel,"cargo-rarity");rarity.style.setProperty("--rarity",stack.rarityColor);copy.append(node("strong",stack.label),rarity);head.append(icon(stack),copy);
   const qty=node("small",stack.quantity+" u · "+formatVolume(stack.unit)+" m³/u · "+price+" cr/u","cargo-detail-volume");qty.dataset.stationResource=stack.id;
   const actions=node("div",undefined,"market-sale-actions");
   function sell(amount){const r=sellResource(world,stack.id,amount);feedback.textContent=r.ok?"+"+r.value+" crédits · "+r.amount+" u vendue(s)":stationMessage(r.reason);if(r.ok)onChange();refresh();}
   const one=button("Vendre 1 · "+price+" cr",()=>sell(1)),all=button("Lot · "+stack.quantity*price+" cr",()=>sell(stack.quantity));one.dataset.sellOne=stack.id;all.dataset.sellLot=stack.id;one.setAttribute("aria-label","Vendre une unité de "+stack.label);all.setAttribute("aria-label","Vendre le lot de "+stack.label);actions.append(one,all);detail.append(head,qty,actions);
  }
  function showGroup(index){
   marketGroup=index;grid.replaceChildren();tileButtons.clear();
   for(const [i,b] of filterButtons)b.setAttribute("aria-pressed",String(i===index));
   const items=groups[index].stacks;
   if(!items.length){grid.append(node("small","Aucune ressource à vendre.","market-empty"));}
   for(const stack of items){const b=node("button",undefined,"cargo-stack");b.type="button";b.dataset.marketResource=stack.id;b.dataset.rarity=String(stack.rarity);b.style.setProperty("--rarity",stack.rarityColor);b.setAttribute("aria-label",stack.label+" · "+stack.quantity+" unité(s) · "+stack.rarityLabel);b.append(icon(stack),node("strong",String(stack.quantity),"cargo-quantity"));b.addEventListener("click",()=>select(stack));b.addEventListener("focus",()=>select(stack));tileButtons.set(stack.id,b);grid.append(b);}
   select(items.find(s=>s.id===marketSelection)??items[0]);
  }
  for(const g of groups){const b=button(["Minerais","Gaz","Raffinés","Composants","Données"][g.index]+" · "+g.stacks.length,()=>{marketSelection=null;showGroup(g.index);});b.dataset.marketGroup=String(g.index);b.setAttribute("aria-label",g.label+" · "+g.stacks.length+" pile(s)");filters.append(b);filterButtons.set(g.index,b);}
  showGroup(marketGroup);
  const total=CARGO_TYPES.reduce((sum,t)=>sum+(cargo.items[t.id]??0)*RESOURCE_PRICES[t.id],0);
  const all=button("Tout vendre · "+total+" cr",()=>{const r=sellAll(world);feedback.textContent=r.ok?"+"+r.value+" crédits · "+r.amount+" u vendue(s)":stationMessage(r.reason);if(r.ok)onChange();refresh();},cargoUsed(cargo)===0);
  all.id="station-sell-all";body.append(all);
 }
 return {open(){marketGroup=null;marketSelection=null;const s=dockedStation(world);tab=stationSupports(s,"market")?"market":stationSupports(s,"refining")||stationSupports(s,"assembly")?"industry":"storage";feedback.textContent="";refresh();if(!dialog.open)dialog.showModal();},close(){if(dialog.open)dialog.close();},refresh};
}
