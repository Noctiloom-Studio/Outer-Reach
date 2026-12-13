import {SHIP_SPECS,MODULE_TYPES} from "../world/ship-config.js";
import {CARGO_TYPES} from "../world/resources.js";
export const DEV_SAVE_KEY="oro.dev.sandbox.v1";
export const DEV_CREDITS=1_000_000_000;
export function seedDevStation(world,station,add=false){
 const key=world.sectorId+"/"+station.id,stores=world.player.hangar.warehouses;
 if(!stores[key]){stores[key]=Object.fromEntries(CARGO_TYPES.map(t=>[t.id,10]));return stores[key];}
 if(add)for(const t of CARGO_TYPES)stores[key][t.id]=Math.min(Number.MAX_SAFE_INTEGER,(stores[key][t.id]||0)+10);
 return stores[key];
}
export function prepareDevWorld(world){
 world.player.devSandbox=true;
 world.player.hangar.ownedShips=Object.keys(SHIP_SPECS);
 world.player.hangar.ownedModules=MODULE_TYPES.map(m=>m.id);
 refreshDevCredits(world);
 for(const station of world.stations)seedDevStation(world,station);
}
export function refreshDevCredits(world){if(world.player.devSandbox)world.player.credits=DEV_CREDITS;}
