import {getShipType} from "../world/ships.js";
import {FLEET_ART,activeFleetArt,setFleetTestVisual} from "../world/fleet-art.js";
import {SHIP_SPECS,MODULE_TYPES,shipStats,getModule} from "../world/ship-config.js";
import {SHIP_RECIPES,MODULE_RECIPES,getIndustryItem,REFINED_TYPES,COMPONENT_TYPES,rawEquivalent} from "../world/industry.js";
import {stationStock,moveCargo,stockVolume} from "../core/industry.js";
import {cargoFit} from "../core/mining.js";
import {CARGO_GROUPS,formatVolume,volumeUnits} from "../world/resources.js";
import {VITAL_LABELS} from "./hud-model.js";
import {craftShip,switchShip,craftModule,fitModule,shipCraftReadiness,shipSwitchReadiness,moduleCraftReadiness,moduleFitReadiness,hangarMessage} from "../core/hangar.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function action(label,fn,ready,attr,id,update){const b=el("button",label,"oro-button");b.type="button";b.dataset[attr]=id;b.disabled=!ready.ok;if(!ready.ok)b.title=hangarMessage(ready.reason);b.addEventListener("click",()=>update(fn()));return b;}
function statsLine(s){return VITAL_LABELS.cargo+" "+formatVolume(s.capacity)+" m³ · "+s.speed+" u/s · Scan "+s.scanRange+" u · "+s.miningYield+" u/cycle";}
function recipeText(recipe,stock){return recipe?Object.entries(recipe).map(([id,n])=>getIndustryItem(id).label+" "+(stock?(stock[id]||0)+"/":"")+n).join(" · "):"Offert au départ";}
export function renderStorage(world,body,update){
 const stock=stationStock(world)||{},p=world.player,wrap=el("details",undefined,"fleet-storage");wrap.open=true;
 wrap.append(el("summary","Entrepôt local · "+formatVolume(stockVolume(stock))+" m³"));
 for(const group of CARGO_GROUPS){
 const section=el("details",undefined,"cargo-category");section.open=group.items.some(t=>(p.cargo.items[t.id]||0)>0||(stock[t.id]||0)>0);

 section.append(el("summary",group.label));
 for(const t of group.items){const row=el("div",undefined,"fleet-storage-row"),qty=p.cargo.items[t.id]||0,stored=stock[t.id]||0,n=Math.min(stored,cargoFit(p.cargo,t.id));
 if(!qty&&!stored)continue;const info=el("div");info.append(el("span",t.label),el("small","Soute "+qty+" / stock "+stored+" · "+formatVolume(volumeUnits(t))+" m³/u"));
 row.append(info,action("Déposer",()=>moveCargo(world,t.id,qty,true),{ok:qty>0,reason:"quantity"},"depositOre",t.id,update),action("Retirer",()=>moveCargo(world,t.id,n,false),{ok:n>0,reason:"cargo"},"withdrawOre",t.id,update));section.append(row);}
 if(section.childElementCount>1)wrap.append(section);
 }
 if(wrap.childElementCount===1)wrap.append(el("small","Soute et entrepôt vides"));body.append(wrap);
}
function icon(art,legacyId){const im=el("img");im.src=new URL("../../assets/ships/"+(art?"fleet/"+art.icon:legacyId+".png"),import.meta.url).href;im.alt="";im.width=48;im.height=48;return im;}
function modelName(art){return art.label+" · "+art.grade;}
function testButton(p,art,refresh){const b=el("button","Essayer","oro-button");b.type="button";b.dataset.testFleet=art.id;b.disabled=activeFleetArt(p)?.id===art.id;b.addEventListener("click",()=>{if(setFleetTestVisual(p,art.id))refresh();});return b;}
function testNotice(p,body,refresh){if(!p.fleetTest)return;const box=el("div",undefined,"fleet-test-notice");box.append(el("strong","Mode essai graphique"),el("small","La coque d’essai ne modifie ni les caractéristiques, ni les crédits, ni la propriété."));const b=el("button","Revenir à la coque possédée","oro-button");b.type="button";b.disabled=!p.shipVisualId;b.addEventListener("click",()=>{setFleetTestVisual(p,null);refresh();});box.append(b);body.append(box);}
function groups(body,build,compact=false,initial="astrion"){const corps=["astrion","karvex","meridian","vanth"];if(!compact){for(const corp of corps){const models=FLEET_ART.filter(a=>a.corp===corp);body.append(el("h3",models[0].corporation,"fleet-heading"),build(models));}return;}const bar=el("div",undefined,"fleet-filter"),content=el("div");let active=corps.includes(initial)?initial:"astrion";const btns=[];function show(corp){active=corp;for(const b of btns)b.setAttribute("aria-pressed",String(b.dataset.corp===corp));const models=FLEET_ART.filter(a=>a.corp===corp);content.replaceChildren(build(models));}for(const corp of corps){const b=el("button",FLEET_ART.find(a=>a.corp===corp).corporation,"oro-button");b.type="button";b.dataset.corp=corp;b.addEventListener("click",()=>show(corp));btns.push(b);bar.append(b);}body.append(bar,content);show(active);}
export function renderShipOverview(world,body){
 const p=world.player,s=shipStats(p),type=getShipType(p.shipType),art=activeFleetArt(p);body.replaceChildren();
 const top=el("div",undefined,"ship-current"),info=el("div");
 info.append(el("strong",(art?modelName(art)+" · ":"")+type.label+" · "+type.role),el("small",statsLine(s)),el("small",VITAL_LABELS.hull+" "+s.hull+" · "+VITAL_LABELS.shield+" "+s.shield+" · "+VITAL_LABELS.energy+" "+s.energy+" (capacités maximales)"));top.append(icon(art,type.id),info);body.append(top);
 const mods=el("div",undefined,"ship-loadout");for(const [slot,label] of [["scanner","Scanner"],["mining","Extraction"],["cargo","Soute"]]){const m=getModule(p.hangar.equipped[slot]);mods.append(el("p",label+" : "+(m?m.label:"Standard")));}mods.append(el("p","Emplacements : "+shipStats(p).moduleSlots+" / 5"));body.append(mods);
 const refresh=()=>renderShipOverview(world,body);testNotice(p,body,refresh);
 groups(body,models=>{const grid=el("div",undefined,"ship-gallery");for(const a of models){const id=a.profileId,c=el("div",undefined,"ship-preview");c.dataset.fleetModel=a.id;c.append(icon(a),el("strong",modelName(a)),el("small",a.id===art?.id?"Actuel":p.hangar.ownedShips.includes(id)?"Possédé":"À fabriquer"));c.append(el("small",statsLine(SHIP_SPECS[id])));if(p.fleetTest)c.append(testButton(p,a,refresh));grid.append(c);}return grid;});
 
}
let hangarCorp="astrion";
export function renderHangar(world,body,update){
 const p=world.player,art=activeFleetArt(p),refresh=()=>update({ok:true,reason:"fleet-preview"});
 body.append(el("p","Vaisseau actif : "+(art?modelName(art):getShipType(p.shipType).label),"hangar-heading"));
 testNotice(p,body,refresh);
 groups(body,models=>{const group=el("div");for(const a of models){const id=a.profileId,row=el("div",undefined,"hangar-row"),info=el("div"),buttons=el("div",undefined,"fleet-actions");row.dataset.fleetModel=a.id;
 info.append(el("strong",modelName(a)+" · "+a.role));
 const s=shipStats(p,id),owned=p.hangar.ownedShips.includes(id);info.append(el("small",statsLine(s)),el("small",VITAL_LABELS.hull+" "+s.hull+" · "+VITAL_LABELS.shield+" "+s.shield+" · "+VITAL_LABELS.energy+" "+s.energy),el("small",owned?"Possédé":recipeText(SHIP_RECIPES[id],stationStock(world)||{})));
 buttons.append(id===p.shipType?el("span","Actif","hangar-active"):owned?action("Activer",()=>switchShip(world,id),shipSwitchReadiness(world,id),"activateShip",id,update):action("Fabriquer",()=>craftShip(world,id),shipCraftReadiness(world,id),"craftShip",id,update));
 if(p.fleetTest)buttons.append(testButton(p,a,refresh));row.append(icon(a),info,buttons);group.append(row);}hangarCorp=models[0].corp;return group;},!p.fleetTest,hangarCorp);
}
export function renderModules(world,body,update){
 const p=world.player;body.append(el("p","Modules · "+Object.values(p.hangar.equipped).filter(Boolean).length+"/"+shipStats(p).moduleSlots+" équipés","hangar-heading"));
 for(const m of MODULE_TYPES){const row=el("div",undefined,"module-row"),info=el("div"),owned=p.hangar.ownedModules.includes(m.id),active=p.hangar.equipped[m.slot]===m.id;info.append(el("strong",m.label),el("small",m.description),el("small",active?"Installé":owned?"Possédé":recipeText(MODULE_RECIPES[m.id],stationStock(world)||{})));
 const b=owned?action(active?"Retirer":"Installer",()=>fitModule(world,m.id,!active),moduleFitReadiness(world,m.id,!active),active?"removeModule":"fitModule",m.id,update):action("Fabriquer",()=>craftModule(world,m.id),moduleCraftReadiness(world,m.id),"craftModule",m.id,update);row.append(info,b);body.append(row);}
}
