import {qualificationFor} from "../core/qualifications.js";
import {FLEET_ART} from "../world/fleet-art.js";
import {SHIP_SPECS,shipStats} from "../world/ship-config.js";
import {SHIP_RECIPES} from "../world/industry.js";
import {shipCraftReadiness,shipSwitchReadiness} from "../core/hangar.js";
import {stationStock} from "../core/industry.js";
export function shipTreeModel(world){
 const p=world.player,stock=stationStock(world),branches=[];
 for(const a of FLEET_ART){
  let branch=branches.find(b=>b.id===a.corp);if(!branch){branch={id:a.corp,label:a.corporation,role:a.role,ships:[]};branches.push(branch);}
  const id=a.profileId,owned=p.hangar.ownedShips.includes(id),active=p.shipType===id,recipe=SHIP_RECIPES[id]||null;
  branch.ships.push({art:a,id,owned,active,qualification:qualificationFor(p,id),craft:shipCraftReadiness(world,id),switch:shipSwitchReadiness(world,id),base:SHIP_SPECS[id],current:active?shipStats(p):null,recipe,materials:Object.entries(recipe||{}).map(([id,required])=>({id,required,available:stock?stock[id]||0:null}))});
 }
 return branches;
}
