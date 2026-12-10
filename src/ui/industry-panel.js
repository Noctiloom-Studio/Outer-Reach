import {stationSupports} from "../world/sector-layout.js";
import {dockedStation} from "../core/station-services.js";
import {REFINING_RECIPES,ASSEMBLY_RECIPES,getIndustryItem} from "../world/industry.js";
import {stationStock,maxProcessBatches,processMaterials} from "../core/industry.js";
import {renderStorage} from "./ship-panel.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function renderGroup(world,body,update,heading,recipes){
 body.append(el("h3",heading,"fleet-heading"));const stock=stationStock(world)||{};
 for(const p of recipes){
  const row=el("div",undefined,"industry-row"),info=el("div"),buttons=el("div",undefined,"industry-actions"),max=maxProcessBatches(world,p.id);
  row.dataset.industryItem=p.id;
  info.append(el("strong",getIndustryItem(p.id).label),el("small","Stock : "+(stock[p.id]||0)+" u"),el("small",Object.entries(p.inputs).map(([id,n])=>n+" × "+getIndustryItem(id).label+" ("+(stock[id]||0)+" dispo.)").join(" + ")+" → 1 u"));
  for(const [mode,label,n] of [["one",p.kind==="refining"?"Raffiner":"Assembler",1],["max","Max ("+max+")",max]]){
   const b=el("button",label,"oro-button");b.type="button";b.dataset.processId=p.id;b.dataset.processMode=mode;b.disabled=max<n||n<=0;b.setAttribute("aria-label",label+" : "+getIndustryItem(p.id).label);b.addEventListener("click",()=>update(processMaterials(world,p.id,n)));buttons.append(b);
  }row.append(info,buttons);body.append(row);
 }
}
export function renderIndustry(world,body,update){
 body.append(el("p","Minerais bruts → matériaux raffinés → composants → fabrication.","hangar-heading"),el("small","Les services industriels dépendent de la station. Les produits sont déposés dans cet entrepôt ; retirez-les en soute pour les transporter ou les vendre."));
 const station=dockedStation(world);renderStorage(world,body,update);if(stationSupports(station,"refining"))renderGroup(world,body,update,"01 · Raffinage",REFINING_RECIPES);if(stationSupports(station,"assembly"))renderGroup(world,body,update,"02 · Assemblage",ASSEMBLY_RECIPES);
 body.append(el("small","Utilisez les composants dans les services Hangar et Modules."));
}
