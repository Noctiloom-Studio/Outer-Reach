import {getShipType} from "../world/ships.js";
import {FLEET_ART,activeFleetArt,setFleetTestVisual} from "../world/fleet-art.js";
import {SHIP_SPECS,MODULE_TYPES,shipStats,getModule} from "../world/ship-config.js";
import {formatVolume} from "../world/resources.js";
import {buyShip,switchShip,buyModule,fitModule,shipPurchaseReadiness,shipSwitchReadiness,modulePurchaseReadiness,moduleFitReadiness,hangarMessage} from "../core/hangar.js";
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function action(label,fn,ready,attr,id,update){const b=el("button",label,"oro-button");b.type="button";b.dataset[attr]=id;b.disabled=!ready.ok;if(!ready.ok)b.title=hangarMessage(ready.reason);b.addEventListener("click",()=>update(fn()));return b;}
function statsLine(s){return formatVolume(s.capacity)+" m³ · "+s.speed+" u/s · Scan "+s.scanRange+" u · "+s.miningYield+" u/cycle";}
function icon(art,legacyId){const im=el("img");im.src=new URL("../../assets/ships/"+(art?"fleet/"+art.icon:legacyId+".png"),import.meta.url).href;im.alt="";im.width=48;im.height=48;return im;}
function modelName(art){return art.label+" · "+art.grade;}
function testButton(p,art,refresh){const b=el("button","Essayer","oro-button");b.type="button";b.dataset.testFleet=art.id;b.disabled=activeFleetArt(p)?.id===art.id;b.addEventListener("click",()=>{if(setFleetTestVisual(p,art.id))refresh();});return b;}
function testNotice(p,body,refresh){if(!p.fleetTest)return;const box=el("div",undefined,"fleet-test-notice");box.append(el("strong","Mode essai graphique"),el("small","La coque d’essai ne modifie ni les caractéristiques, ni les crédits, ni la propriété."));const b=el("button","Revenir à la coque possédée","oro-button");b.type="button";b.disabled=!p.shipVisualId;b.addEventListener("click",()=>{setFleetTestVisual(p,null);refresh();});box.append(b);body.append(box);}
function groups(body,build){for(const corp of ["astrion","karvex","meridian","vanth"]){const models=FLEET_ART.filter(a=>a.corp===corp);body.append(el("h3",models[0].corporation,"fleet-heading"));const group=build(models);body.append(group);}}
export function renderShipOverview(world,body){
 const p=world.player,s=shipStats(p),type=getShipType(p.shipType),art=activeFleetArt(p);body.replaceChildren();
 const top=el("div",undefined,"ship-current"),info=el("div");
 info.append(el("strong",(art?modelName(art)+" · ":"")+type.label+" · "+type.role),el("small",statsLine(s)),el("small","Coque "+s.hull+" · Bouclier "+s.shield+" · Énergie "+s.energy+" (réserves pour combat)"));top.append(icon(art,type.id),info);body.append(top);
 const mods=el("div",undefined,"ship-loadout");for(const [slot,label] of [["scanner","Scanner"],["mining","Extraction"],["cargo","Soute"]]){const m=getModule(p.hangar.equipped[slot]);mods.append(el("p",label+" : "+(m?m.label:"Standard")));}body.append(mods);
 const refresh=()=>renderShipOverview(world,body);testNotice(p,body,refresh);
 groups(body,models=>{const grid=el("div",undefined,"ship-gallery");for(const a of models){const id=a.profileId,c=el("div",undefined,"ship-preview");c.dataset.fleetModel=a.id;c.append(icon(a),el("strong",modelName(a)),el("small",a.id===art?.id?"Actuel":id&&p.hangar.ownedShips.includes(id)?"Possédé":id?SHIP_SPECS[id].price+" CR":"Fabrication à venir"));if(p.fleetTest)c.append(testButton(p,a,refresh));grid.append(c);}return grid;});
 body.append(el("small","Achats provisoires des quatre modèles S et équipements en station. Fabrication des autres coques à venir."));
}
export function renderHangar(world,body,update){
 const p=world.player,art=activeFleetArt(p),refresh=()=>update({ok:true,reason:"fleet-preview"});
 body.append(el("p","Vaisseau actif : "+(art?modelName(art):getShipType(p.shipType).label),"hangar-heading"));
 testNotice(p,body,refresh);
 groups(body,models=>{const group=el("div");for(const a of models){const id=a.profileId,row=el("div",undefined,"hangar-row"),info=el("div"),buttons=el("div",undefined,"fleet-actions");row.dataset.fleetModel=a.id;
 info.append(el("strong",modelName(a)+" · "+a.role));
 if(id){const s=shipStats(p,id),owned=p.hangar.ownedShips.includes(id);info.append(el("small",statsLine(s)),el("small",owned?"Possédé":s.price+" CR"));buttons.append(id===p.shipType?el("span","Actif","hangar-active"):owned?action("Activer",()=>switchShip(world,id),shipSwitchReadiness(world,id),"activateShip",id,update):action("Acheter",()=>buyShip(world,id),shipPurchaseReadiness(world,id),"buyShip",id,update));}
 else{info.append(el("small","Fabrication à venir"),el("small","Caractéristiques à définir"));buttons.append(el("span","Indisponible","hangar-active"));}
 if(p.fleetTest)buttons.append(testButton(p,a,refresh));row.append(icon(a),info,buttons);group.append(row);}return group;});
}
export function renderModules(world,body,update){
 const p=world.player;body.append(el("p","Trois emplacements · modules transférés au vaisseau actif.","hangar-heading"));
 for(const m of MODULE_TYPES){const row=el("div",undefined,"module-row"),info=el("div"),owned=p.hangar.ownedModules.includes(m.id),active=p.hangar.equipped[m.slot]===m.id;info.append(el("strong",m.label),el("small",m.description),el("small",active?"Installé":owned?"Possédé":m.price+" CR"));
 const b=owned?action(active?"Retirer":"Installer",()=>fitModule(world,m.id,!active),moduleFitReadiness(world,m.id,!active),active?"removeModule":"fitModule",m.id,update):action("Acheter",()=>buyModule(world,m.id),modulePurchaseReadiness(world,m.id),"buyModule",m.id,update);row.append(info,b);body.append(row);}
}
