import {SHIP_SPECS,MODULE_TYPES,getModule,shipStats} from "../world/ship-config.js";
import {cargoUsed} from "./mining.js";
import {dockedStation} from "./station-services.js";
const fail=reason=>({ok:false,reason});
const ok=(reason,id)=>({ok:true,reason,id});
export function shipPurchaseReadiness(world,id){
 const p=world.player;if(!dockedStation(world))return fail("not-docked");
 if(!Object.hasOwn(SHIP_SPECS,id))return fail("unknown");
 if(p.hangar.ownedShips.includes(id))return fail("owned");
 if(p.credits<SHIP_SPECS[id].price)return fail("credits");
 return ok("ready",id);
}
export function buyShip(world,id){
 const r=shipPurchaseReadiness(world,id);if(!r.ok)return r;
 const p=world.player;p.credits-=SHIP_SPECS[id].price;p.hangar.ownedShips.push(id);return ok("bought",id);
}
export function shipSwitchReadiness(world,id){
 const p=world.player;if(!dockedStation(world))return fail("not-docked");
 if(!Object.hasOwn(SHIP_SPECS,id)||!p.hangar.ownedShips.includes(id))return fail("not-owned");
 if(p.shipType===id)return fail("active");
 if(cargoUsed(p.cargo)>shipStats(p,id).capacity)return fail("cargo");
 return ok("ready",id);
}
export function switchShip(world,id){
 const r=shipSwitchReadiness(world,id);if(!r.ok)return r;
 const p=world.player;p.shipType=id;p.shipVisualId=null;p.cargo.capacity=shipStats(p).capacity;p.vx=0;p.vy=0;return ok("switched",id);
}
export function modulePurchaseReadiness(world,id){
 const p=world.player,m=getModule(id);if(!dockedStation(world))return fail("not-docked");
 if(!m)return fail("unknown");if(p.hangar.ownedModules.includes(id))return fail("owned");if(p.credits<m.price)return fail("credits");return ok("ready",id);
}
export function buyModule(world,id){
 const r=modulePurchaseReadiness(world,id);if(!r.ok)return r;
 const p=world.player;p.credits-=getModule(id).price;p.hangar.ownedModules.push(id);return ok("bought",id);
}
export function moduleFitReadiness(world,id,install=true){
 const p=world.player,m=getModule(id);if(!dockedStation(world))return fail("not-docked");
 if(!m||!p.hangar.ownedModules.includes(id))return fail("not-owned");
 const old=p.hangar.equipped[m.slot];if(install&&old===id||!install&&old!==id)return fail("active");
 const next={...p.hangar.equipped,[m.slot]:install?id:null};
 if(cargoUsed(p.cargo)>shipStats(p,p.shipType,next).capacity)return fail("cargo");
 return ok("ready",id);
}
export function fitModule(world,id,install=true){
 const r=moduleFitReadiness(world,id,install);if(!r.ok)return r;
 const p=world.player,m=getModule(id);p.hangar.equipped[m.slot]=install?id:null;p.cargo.capacity=shipStats(p).capacity;return ok(install?"fitted":"removed",id);
}
export function hangarMessage(reason){return ({"fleet-preview":"Coque d’essai actualisée",bought:"Achat effectué",switched:"Vaisseau activé",fitted:"Module installé",removed:"Module retiré",credits:"Crédits insuffisants",cargo:"Videz une partie de la soute avant ce changement",active:"Déjà dans cet état",owned:"Déjà possédé","not-owned":"Équipement non possédé","not-docked":"Amarrage nécessaire",unknown:"Objet inconnu"})[reason]||"Action indisponible";}
