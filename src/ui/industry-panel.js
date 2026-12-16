import {stationSupports} from "../world/sector-layout.js";
import {dockedStation} from "../core/station-services.js";
import {REFINING_RECIPES,ASSEMBLY_RECIPES,ALTERNATIVE_RECIPES,getIndustryItem} from "../world/industry.js";
import {stationStock,maxProcessBatches,processMaterials,productionQuote} from "../core/industry.js";
import {formatVolume} from "../world/resources.js";
import {renderStorage,materialIcon,materialTiles} from "./ship-panel.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
const selections=new WeakMap();
export function renderIndustry(world,body,update){
 const station=dockedStation(world),stock=stationStock(world)||{},recipes=[...(stationSupports(station,"refining")?REFINING_RECIPES:[]),...(stationSupports(station,"assembly")?ASSEMBLY_RECIPES:[])];
 const routes=[...recipes,...(stationSupports(station,"assembly")?ALTERNATIVE_RECIPES:[])],prior=selections.get(world),selected=routes.find(p=>p.id===prior)||routes.find(p=>maxProcessBatches(world,p.id)>0)||routes.find(p=>Object.keys(p.inputs).some(id=>(world.player.cargo.items[id]||0)>0||(stock[id]||0)>0))||recipes[0];
 if(!selected)return;
 const wrap=el("section",undefined,"compact-station-section"),tabs=el("div",undefined,"market-filters"),grid=el("div",undefined,"cargo-icon-grid market-grid"),detail=el("section",undefined,"cargo-item-detail");wrap.append(tabs,grid,detail);body.append(wrap);
 const storage=el("div",undefined,"industry-storage");body.append(storage);
 const buttons=[];
 function choose(p){
  const product=p.output??p.id;selections.set(world,p.id);for(const b of grid.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.recipeTile===product));
  detail.replaceChildren();detail.dataset.industryItem=product;detail.dataset.recipeRoute=p.id;const max=maxProcessBatches(world,p.id),item=getIndustryItem(product),actions=el("div",undefined,"market-sale-actions");
  detail.append(el("strong",item.label),el("small","Stock : "+(stock[product]||0)+" u"));
  const variants=routes.filter(r=>(r.output??r.id)===product);
  if(variants.length>1){
   const routeBar=el("div",undefined,"market-filters");routeBar.setAttribute("role","group");routeBar.setAttribute("aria-label","Filière de production");
   for(const v of variants){const b=el("button",v.label??"Filière minérale","oro-button");b.type="button";b.dataset.productionRoute=v.id;b.setAttribute("aria-pressed",String(v.id===p.id));b.addEventListener("click",()=>choose(v));routeBar.append(b);}
   detail.append(routeBar);
  }
  const flow=el("div",undefined,"premium-production-flow"),input=el("div",undefined,"premium-production-input"),output=el("div",undefined,"premium-production-output"),materials=el("div"),amount=el("strong");
  input.append(el("small","MATÉRIAUX"),materials);output.append(el("small","PRODUCTION"),materialIcon(product),amount);flow.append(input,el("span","→","premium-flow-arrow"),output);detail.append(flow);
  const label=el("label","Quantité à produire"),field=el("input");field.type="number";field.min="1";field.step="1";field.inputMode="numeric";field.value="1";field.dataset.productionQuantity=p.id;field.setAttribute("aria-label","Quantité à produire : "+item.label);field.style.cssText="display:block;width:100%;min-width:0;box-sizing:border-box;margin:4px 0;padding:8px;color:inherit;background:#101d29;border:1px solid #456274;border-radius:4px;font:inherit";label.append(field);
  const preview=el("small",undefined,"cargo-detail-volume");preview.dataset.productionQuote=p.id;preview.setAttribute("aria-live","polite");preview.style.display="block";detail.append(label,preview);
  const exact=el("button","Produire le lot","oro-button");exact.type="button";exact.dataset.processId=p.id;exact.dataset.processMode="exact";exact.addEventListener("click",()=>update(processMaterials(world,p.id,field.valueAsNumber)));actions.append(exact);
  function refreshQuote(){
   const q=productionQuote(world,p.id,field.valueAsNumber);materials.replaceChildren(materialTiles(q.materials.length?Object.fromEntries(q.materials.map(m=>[m.id,m.required])):p.inputs,stock));amount.textContent=Number.isSafeInteger(q.batches)&&q.batches>0?q.batches+" u":"—";exact.disabled=!q.ok;preview.dataset.ready=String(q.ok);
   const missing=q.materials.filter(m=>m.missing>0).map(m=>getIndustryItem(m.id).label+" : "+m.missing+" u");
   const volumes=q.inputVolume!==null&&q.outputVolume!==null?" · "+formatVolume(q.inputVolume)+" → "+formatVolume(q.outputVolume)+" m³":"";
   preview.textContent="Max : "+max+" u"+volumes+" · "+(q.ok?"Production disponible":missing.length?"Manque "+missing.join(", "):q.reason==="quantity"?"Quantité entière positive requise":"Production indisponible");
  }
  field.addEventListener("input",refreshQuote);refreshQuote();
  for(const [mode,label,n] of [["one",p.kind==="refining"?"Raffiner 1":"Assembler 1",1],["max","Max ("+max+")",max]]){
   const b=el("button",label,"oro-button");b.type="button";b.dataset.processId=p.id;b.dataset.processMode=mode;b.disabled=max<n||n<=0;b.setAttribute("aria-label",label+" : "+item.label);b.addEventListener("click",()=>update(processMaterials(world,p.id,n)));actions.append(b);
  }
  detail.append(actions);storage.replaceChildren();const preferred=(stock[product]||0)>0?product:Object.keys(p.inputs).find(id=>(world.player.cargo.items[id]||0)>0||(stock[id]||0)>0);renderStorage(world,storage,update,preferred);
 }
 function show(kind,p){grid.replaceChildren();for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.industryKind===kind));const list=recipes.filter(r=>r.kind===kind);for(const r of list){const b=el("button",undefined,"cargo-stack");b.type="button";b.dataset.recipeTile=r.id;b.style.setProperty("--rarity",getIndustryItem(r.id).color||"#8299a8");b.setAttribute("aria-label",getIndustryItem(r.id).label);b.append(materialIcon(r.id),el("strong",String(stock[r.id]||0),"cargo-quantity"));b.addEventListener("click",()=>choose(r));grid.append(b);}choose(p||list[0]);}
 for(const kind of [...new Set(recipes.map(p=>p.kind))]){const b=el("button",kind==="refining"?"Raffinage":"Assemblage","oro-button");b.type="button";b.dataset.industryKind=kind;const im=el("img");im.className="service-icon";im.alt="";im.src=new URL("../../assets/ui/icons/hd-v2/stations/"+kind+".png",import.meta.url).href;const label=el("span",b.textContent);b.replaceChildren(im,label);b.addEventListener("click",()=>show(kind));buttons.push(b);tabs.append(b);}show(selected.kind,selected);
}
