import {STARTER_SHIP} from "./ships.js";
import {FLEET_ART,fleetArt} from "./fleet-art.js";
// Provisional dev balance. Capacity is in integer hundredths of m³.
// capacity m³, speed, scan, mining yield, hull, shield, energy, response rate
const values={
 astrion:[[3,220,400,3,100,100,100,9],[7,205,520,3,150,145,145,8],[15,185,650,4,235,220,210,6],[30,155,800,5,360,330,310,4.5]],
 karvex:[[6,180,400,5,140,90,120,7],[14,165,420,8,220,130,165,6],[32,145,440,12,350,195,230,4.5],[70,120,460,18,560,290,330,3]],
 meridian:[[12,140,350,3,200,120,100,6],[30,130,365,3,310,175,145,5],[75,115,380,4,480,255,200,3.8],[180,95,400,5,750,390,300,2.7]],
 vanth:[[2,300,450,2,85,150,140,11],[5,265,470,2,155,240,200,9],[10,230,490,3,275,390,300,7],[22,185,510,4,475,620,450,5]]
};
const slots=[3,5,7,10]; // separate future fitting budget, not the number of sockets
const sockets=[3,4,5,5];
export const SHIP_SPECS=Object.freeze(Object.fromEntries(FLEET_ART.map(a=>{
 const i=["S","M","L","XL"].indexOf(a.grade),[cap,speed,scanRange,miningYield,hull,shield,energy,response]=values[a.corp][i];
 return [a.profileId,Object.freeze({capacity:cap*100,speed,scanRange,miningYield,hull,shield,energy,response,slotBudget:slots[i],moduleSlots:sockets[i]})];
})));
export const MODULE_TYPES=Object.freeze([
 {id:"scanner-i",slot:"scanner",label:"Scanner amplifié I",bonus:150,stat:"scanRange",description:"Portée de scan +150 u"},
 {id:"extractor-i",slot:"mining",label:"Extracteur optimisé I",bonus:2,stat:"miningYield",description:"Extraction +2 unités/cycle"},
 {id:"cargo-i",slot:"cargo",label:"Extension de soute I",bonus:200,stat:"capacity",description:"Soute +2,00 m³"}
].map(Object.freeze));
export function getModule(id){return MODULE_TYPES.find(m=>m.id===id)||null;}
export function createHangar(){return {ownedShips:[STARTER_SHIP],ownedModules:[],equipped:{scanner:null,mining:null,cargo:null},warehouses:{}};}
export function shipStats(player,shipId=player.shipType,equipped=player.hangar?.equipped){
 const id=fleetArt(shipId)?.profileId||STARTER_SHIP,base=SHIP_SPECS[id]||SHIP_SPECS[STARTER_SHIP],stats={...base};
 for(const id of Object.values(equipped||{})){const m=getModule(id);if(m)stats[m.stat]+=m.bonus;}
 return stats;
}

export const COCKPIT_MODULE_SLOTS=Object.freeze([
 {id:"scanner",label:"Scan",asset:"equipment/scanner.png"},
 {id:"mining",label:"Mine",asset:"equipment/extractor.png"},
 {id:"cargo",label:"Soute",asset:"equipment/cargo-extension.png"},
 {id:"reserve-1",label:"4"},
 {id:"reserve-2",label:"5"}
].map(Object.freeze));
export function cockpitModuleSlots(player){
 const limit=shipStats(player).moduleSlots;
 return COCKPIT_MODULE_SLOTS.map((s,i)=>{
  const module=i<3?getModule(player.hangar?.equipped?.[s.id]):null;
  return {...s,locked:i>=limit,installed:!!module||s.id==="mining",module,state:i>=limit?"locked":s.id==="mining"?"unavailable":module?"passive":i<3?"empty":"reserved"};
 });
}
