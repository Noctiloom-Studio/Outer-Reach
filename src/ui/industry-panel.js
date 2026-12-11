import {stationSupports} from "../world/sector-layout.js";
import {dockedStation} from "../core/station-services.js";
import {REFINING_RECIPES,ASSEMBLY_RECIPES,getIndustryItem} from "../world/industry.js";
import {stationStock,maxProcessBatches,processMaterials} from "../core/industry.js";
import {renderStorage,materialIcon,materialTiles} from "./ship-panel.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
const selections=new WeakMap();
export function renderIndustry(world,body,update){
 const station=dockedStation(world),stock=stationStock(world)||{},recipes=[...(stationSupports(station,"refining")?REFINING_RECIPES:[]),...(stationSupports(station,"assembly")?ASSEMBLY_RECIPES:[])];
 const prior=selections.get(world),selected=recipes.find(p=>p.id===prior)||recipes.find(p=>maxProcessBatches(world,p.id)>0)||recipes.find(p=>Object.keys(p.inputs).some(id=>(world.player.cargo.items[id]||0)>0||(stock[id]||0)>0))||recipes[0];
 if(!selected)return;
 const wrap=el("section",undefined,"compact-station-section"),tabs=el("div",undefined,"market-filters"),grid=el("div",undefined,"cargo-icon-grid market-grid"),detail=el("section",undefined,"cargo-item-detail");wrap.append(tabs,grid,detail);body.append(wrap);
 const storage=el("div",undefined,"industry-storage");body.append(storage);
 const buttons=[];
 function choose(p){selections.set(world,p.id);for(const b of grid.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.recipeTile===p.id));detail.replaceChildren();detail.dataset.industryItem=p.id;const max=maxProcessBatches(world,p.id),actions=el("div",undefined,"market-sale-actions");detail.append(el("strong",getIndustryItem(p.id).label),el("small","Stock : "+(stock[p.id]||0)+" u"),materialTiles(p.inputs,stock));for(const [mode,label,n] of [["one",p.kind==="refining"?"Raffiner":"Assembler",1],["max","Max ("+max+")",max]]){const b=el("button",label,"oro-button");b.type="button";b.dataset.processId=p.id;b.dataset.processMode=mode;b.disabled=max<n||n<=0;b.setAttribute("aria-label",label+" : "+getIndustryItem(p.id).label);b.addEventListener("click",()=>update(processMaterials(world,p.id,n)));actions.append(b);}detail.append(actions);storage.replaceChildren();const preferred=(stock[p.id]||0)>0?p.id:Object.keys(p.inputs).find(id=>(world.player.cargo.items[id]||0)>0||(stock[id]||0)>0);renderStorage(world,storage,update,preferred);}
 function show(kind,p){grid.replaceChildren();for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.industryKind===kind));const list=recipes.filter(r=>r.kind===kind);for(const r of list){const b=el("button",undefined,"cargo-stack");b.type="button";b.dataset.recipeTile=r.id;b.style.setProperty("--rarity",getIndustryItem(r.id).color||"#8299a8");b.setAttribute("aria-label",getIndustryItem(r.id).label);b.append(materialIcon(r.id),el("strong",String(stock[r.id]||0),"cargo-quantity"));b.addEventListener("click",()=>choose(r));grid.append(b);}choose(p||list[0]);}
 for(const kind of [...new Set(recipes.map(p=>p.kind))]){const b=el("button",kind==="refining"?"Raffinage":"Assemblage","oro-button");b.type="button";b.dataset.industryKind=kind;const im=el("img");im.className="service-icon";im.alt="";im.src=new URL("../../assets/ui/icons/hd-v2/stations/"+kind+".png",import.meta.url).href;const label=el("span",b.textContent);b.replaceChildren(im,label);b.addEventListener("click",()=>show(kind));buttons.push(b);tabs.append(b);}show(selected.kind,selected);
}
