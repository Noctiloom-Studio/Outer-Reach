import {SHIP_TYPES,getShipType} from "../world/ships.js";
import {SHIP_SPECS,MODULE_TYPES,shipStats,getModule} from "../world/ship-config.js";
import {formatVolume} from "../world/resources.js";
import {buyShip,switchShip,buyModule,fitModule,shipPurchaseReadiness,shipSwitchReadiness,modulePurchaseReadiness,moduleFitReadiness,hangarMessage} from "../core/hangar.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function action(label,fn,ready,attr,id,update){const b=el("button",label,"oro-button");b.type="button";b.dataset[attr]=id;b.disabled=!ready.ok;if(!ready.ok)b.title=hangarMessage(ready.reason);b.addEventListener("click",()=>update(fn()));return b;}
function statsLine(s){return formatVolume(s.capacity)+" m³ · "+s.speed+" u/s · Scan "+s.scanRange+" u · "+s.miningYield+" u/cycle";}
export function renderShipOverview(world,body){
 const p=world.player,s=shipStats(p),type=getShipType(p.shipType);body.textContent="";
 const top=el("div",undefined,"ship-current"),image=el("img");image.src=new URL("../../assets/ships/"+type.id+".png",import.meta.url).href;image.alt="";image.width=48;image.height=48;
 const info=el("div");info.append(el("strong",type.label+" · "+type.role),el("small",statsLine(s)),el("small","Coque "+s.hull+" · Bouclier "+s.shield+" · Énergie "+s.energy+" (réserves pour combat)"));top.append(image,info);body.append(top);
 const mods=el("div",undefined,"ship-loadout");for(const [slot,label] of [["scanner","Scanner"],["mining","Extraction"],["cargo","Soute"]]){const m=getModule(p.hangar.equipped[slot]);mods.append(el("p",label+" : "+(m?m.label:"Standard")));}body.append(mods);
 const grid=el("div",undefined,"ship-gallery");for(const t of SHIP_TYPES){const c=el("div",undefined,"ship-preview"),im=el("img");im.src=new URL("../../assets/ships/"+t.id+".png",import.meta.url).href;im.alt="";im.width=48;im.height=48;c.append(im,el("strong",t.label),el("small",t.id===p.shipType?"Actuel":p.hangar.ownedShips.includes(t.id)?"Possédé":SHIP_SPECS[t.id].price+" CR"),el("small",formatVolume(SHIP_SPECS[t.id].capacity)+" m³ · "+SHIP_SPECS[t.id].speed+" u/s"));grid.append(c);}body.append(grid,el("small","Achats et modifications dans le hangar d’une station."));
}
export function renderHangar(world,body,update){
 const p=world.player;
 body.append(el("p","Vaisseau actif : "+getShipType(p.shipType).label,"hangar-heading"));
 for(const t of SHIP_TYPES){const s=shipStats(p,t.id),owned=p.hangar.ownedShips.includes(t.id),row=el("div",undefined,"hangar-row"),im=el("img");im.src=new URL("../../assets/ships/"+t.id+".png",import.meta.url).href;im.alt="";im.width=48;im.height=48;
 const info=el("div");info.append(el("strong",t.label+" · "+t.role),el("small",statsLine(s)),el("small",owned?"Possédé":s.price+" CR"));
 const b=t.id===p.shipType?el("span","Actif","hangar-active"):owned?action("Activer",()=>switchShip(world,t.id),shipSwitchReadiness(world,t.id),"activateShip",t.id,update):action("Acheter",()=>buyShip(world,t.id),shipPurchaseReadiness(world,t.id),"buyShip",t.id,update);
 row.append(im,info,b);body.append(row);}
}
export function renderModules(world,body,update){
 const p=world.player;body.append(el("p","Trois emplacements · modules transférés au vaisseau actif.","hangar-heading"));
 for(const m of MODULE_TYPES){const row=el("div",undefined,"module-row"),info=el("div"),owned=p.hangar.ownedModules.includes(m.id),active=p.hangar.equipped[m.slot]===m.id;info.append(el("strong",m.label),el("small",m.description),el("small",active?"Installé":owned?"Possédé":m.price+" CR"));
 const b=owned?action(active?"Retirer":"Installer",()=>fitModule(world,m.id,!active),moduleFitReadiness(world,m.id,!active),active?"removeModule":"fitModule",m.id,update):action("Acheter",()=>buyModule(world,m.id),modulePurchaseReadiness(world,m.id),"buyModule",m.id,update);row.append(info,b);body.append(row);}
}
