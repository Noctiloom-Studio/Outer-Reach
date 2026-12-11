import {inventoryModel} from "./inventory-model.js";
import {formatVolume} from "../world/resources.js";
import {fleetArt} from "../world/fleet-art.js";
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function image(stack){const img=node("img");img.src=new URL("../../assets/resources/icons/"+stack.icon,import.meta.url).href;img.alt="";img.width=32;img.height=32;return img;}
export function renderInventory(world,body){
 const model=inventoryModel(world.player.cargo),art=fleetArt(world.player.shipType);
 body.replaceChildren();body.classList.add("inventory-panel");
 const capacity=node("section",undefined,"cargo-capacity");capacity.setAttribute("aria-label","Capacité du fret");
 const heading=node("div",undefined,"cargo-capacity-heading");heading.append(node("strong","Fret"+(art?.label?" · "+art.label:"")),node("span",model.stacks.length+" pile(s)"));capacity.append(heading);
 const readings=node("div",undefined,"cargo-capacity-values");const used=node("strong",formatVolume(model.used)+" / "+formatVolume(model.capacity)+" m³"),free=node("span",formatVolume(model.free)+" m³ libres");used.dataset.inventoryUsed=String(model.used);free.dataset.inventoryFree=String(model.free);readings.append(used,free);capacity.append(readings);
 const progress=node("progress");progress.max=model.capacity||1;progress.value=model.used;progress.setAttribute("aria-label","Volume de fret occupé");progress.setAttribute("aria-valuetext",used.textContent+" · "+free.textContent);capacity.append(progress);const utilization=node("small",Math.round(model.capacity?model.used/model.capacity*100:0)+" % occupé","premium-utilization");capacity.append(utilization);body.append(capacity);
 const grid=node("div",undefined,"cargo-icon-grid");grid.setAttribute("role","group");grid.setAttribute("aria-label","Marchandises à bord");body.append(grid);
 if(!model.stacks.length){grid.classList.add("cargo-empty");grid.append(node("span","Fret vide"),node("small","Aucune marchandise à bord."));return;}
 const detail=node("section",undefined,"cargo-item-detail");detail.setAttribute("aria-label","Détails de la marchandise");body.append(detail);
 const buttons=new Map();
 function select(stack){
  for(const [id,b] of buttons)b.setAttribute("aria-pressed",String(id===stack.id));
  detail.dataset.selectedResource=stack.id;detail.replaceChildren();
  const head=node("div",undefined,"cargo-detail-head"),copy=node("div",undefined,"cargo-detail-copy");
  const name=node("strong",stack.label),rarity=node("span",stack.rarityLabel,"cargo-rarity");rarity.style.setProperty("--rarity",stack.rarityColor);rarity.dataset.rarity=String(stack.rarity);
  copy.append(name,rarity);head.append(image(stack),copy);detail.append(head,node("p",stack.description,"cargo-description"));
  detail.append(node("small",formatVolume(stack.unit)+" m³/u · "+formatVolume(stack.total)+" m³ au total","cargo-detail-volume"));
 }
 for(const stack of model.stacks){
  const button=node("button",undefined,"cargo-stack");button.type="button";button.dataset.cargoStack=stack.id;button.dataset.rarity=String(stack.rarity);button.style.setProperty("--rarity",stack.rarityColor);button.setAttribute("aria-pressed","false");button.setAttribute("aria-label",stack.label+" · "+stack.quantity+" unité(s) · "+stack.rarityLabel);
  const qty=node("strong",String(stack.quantity),"cargo-quantity");qty.dataset.resource=stack.id;button.append(image(stack),qty);
  button.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&detail.dataset.selectedResource!==stack.id)select(stack);});button.addEventListener("focus",()=>select(stack));button.addEventListener("click",()=>select(stack));buttons.set(stack.id,button);grid.append(button);
 }
 select(model.stacks[0]);
}
