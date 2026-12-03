import {STARTER_SHIP} from "./ships.js";
// Capacity and equipment volume bonuses use integer hundredths of m³.
export const SHIP_SPECS=Object.freeze({
 pathfinder:Object.freeze({price:0,capacity:300,speed:220,scanRange:400,miningYield:3,hull:100,shield:100,energy:100}),
 prospector:Object.freeze({price:100,capacity:600,speed:180,scanRange:400,miningYield:5,hull:140,shield:90,energy:120}),
 hauler:Object.freeze({price:220,capacity:1200,speed:140,scanRange:350,miningYield:3,hull:200,shield:120,energy:100}),
 interceptor:Object.freeze({price:180,capacity:200,speed:300,scanRange:450,miningYield:2,hull:85,shield:150,energy:140})
});
export const MODULE_TYPES=Object.freeze([
 {id:"scanner-i",slot:"scanner",label:"Scanner amplifié I",price:40,bonus:150,stat:"scanRange",description:"Portée de scan +150 u"},
 {id:"extractor-i",slot:"mining",label:"Extracteur optimisé I",price:60,bonus:2,stat:"miningYield",description:"Extraction +2 unités/cycle"},
 {id:"cargo-i",slot:"cargo",label:"Extension de soute I",price:50,bonus:200,stat:"capacity",description:"Soute +2,00 m³"}
].map(Object.freeze));
export function getModule(id){return MODULE_TYPES.find(m=>m.id===id)||null;}
export function createHangar(){return {ownedShips:[STARTER_SHIP],ownedModules:[],equipped:{scanner:null,mining:null,cargo:null}};}
export function shipStats(player,shipId=player.shipType,equipped=player.hangar?.equipped){
 const base=SHIP_SPECS[shipId]||SHIP_SPECS[STARTER_SHIP],stats={...base};
 for(const id of Object.values(equipped||{})){const m=getModule(id);if(m)stats[m.stat]+=m.bonus;}
 return stats;
}
