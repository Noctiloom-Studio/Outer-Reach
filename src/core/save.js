import {isScientificSite} from "../world/science-sites.js";
import {createWorld} from "./simulation.js";
import {cargoUsed} from "./mining.js";
import {createSector,SECTOR_DEFS} from "../world/sectors.js";
import {CARGO_TYPES} from "../world/resources.js";
import {SHIP_SPECS,getModule,shipStats} from "../world/ship-config.js";
import {STARTER_SHIP} from "../world/ships.js";
export const SAVE_VERSION=1,SAVE_KEY="oro.solo.save.v1";
const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const integer=v=>Number.isSafeInteger(v)&&v>=0;
const finite=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
const check=(condition,message)=>{if(!condition)throw new Error(message);};
const ids=CARGO_TYPES.map(t=>t.id),slots=["scanner","mining","cargo"];
function items(input){
 check(object(input),"Inventaire invalide");const result={};
 for(const id of ids){const n=Object.hasOwn(input,id)?input[id]:0;check(integer(n),"Quantité invalide : "+id);result[id]=n;}
 check(Object.keys(input).every(k=>ids.includes(k)),"Ressource inconnue");
 return result;
}
function list(input,valid){
 check(Array.isArray(input)&&new Set(input).size===input.length&&input.every(valid),"Propriété invalide");return [...input];
}
function scanned(entries){return entries.map(o=>({id:o.id,scanned:!!o.scanned,...(isScientificSite(o)?{explored:!!o.explored,x:o.x,y:o.y,generation:o.generation||0}:{})}));}
function deposits(entries){return entries.map(o=>({id:o.id,type:o.type,x:o.x,y:o.y,remaining:o.remaining,generation:o.generation,scanned:!!o.scanned}));}
export function snapshot(world){
 const p=world.player;
 return {version:SAVE_VERSION,sectorId:world.sectorId,player:{x:p.x,y:p.y,heading:p.heading,credits:p.credits,shipType:p.shipType,cargo:{...p.cargo.items},hangar:{ownedShips:[...p.hangar.ownedShips],ownedModules:[...p.hangar.ownedModules],equipped:{...p.hangar.equipped},warehouses:Object.fromEntries(Object.entries(p.hangar.warehouses).map(([k,v])=>[k,{...v}]))}},sectors:Object.fromEntries(Object.entries(world.sectors).map(([id,s])=>[id,{stations:scanned(s.stations),structures:scanned(s.structures),rocks:deposits(s.rocks),gasClouds:deposits(s.gasClouds)}]))};
}
function restoreContacts(target,source,deposit=false){
 check(Array.isArray(source),"Contacts invalides");
 const byId=new Map(source.map(o=>[o?.id,o]));check(byId.size===source.length&&source.every(o=>target.some(t=>t.id===o.id)),"Contacts inconnus ou dupliqués");
 const optional=t=>t.siteKind==="anomaly"||t.siteKind==="gravimetric"||t.siteKind==="lost-probe";
 check(target.every(t=>byId.has(t.id)||optional(t)),"Contacts manquants");
 for(const t of target){const s=byId.get(t.id);if(!s&&optional(t))continue;check(object(s)&&typeof s.scanned==="boolean","Contact inconnu");t.scanned=s.scanned;if(isScientificSite(t)){check(s.explored===undefined||typeof s.explored==="boolean","Exploration invalide");check(!s.explored||s.scanned,"Site non identifié");t.explored=!!s.explored;const legacy=s.x===undefined&&s.y===undefined&&s.generation===undefined;if(!legacy){check(finite(s.x,t.size/2,2400-t.size/2)&&finite(s.y,t.size/2,3600-t.size/2)&&integer(s.generation),"Position scientifique invalide");Object.assign(t,{x:s.x,y:s.y,generation:s.generation});}}
 if(deposit){check(s.type===t.type&&finite(s.x,t.r,2400-t.r)&&finite(s.y,t.r,3600-t.r)&&integer(s.remaining)&&s.remaining<=t.initial&&integer(s.generation),"Gisement invalide");Object.assign(t,{x:s.x,y:s.y,remaining:s.remaining,generation:s.generation});}}
}
export function restoreSnapshot(data){
 check(object(data)&&data.version===SAVE_VERSION,"Version de sauvegarde non compatible");
 check(object(data.player)&&object(data.sectors),"Sauvegarde incomplète");
 const w=createWorld(),p=w.player,d=data.player,h=d.hangar;
 check(object(h)&&Object.hasOwn(SHIP_SPECS,d.shipType)&&integer(d.credits)&&finite(d.heading,-Math.PI*2,Math.PI*2),"Pilote invalide");
 const ships=list(h.ownedShips,id=>typeof id==="string"&&Object.hasOwn(SHIP_SPECS,id));
 check(ships.includes(STARTER_SHIP)&&ships.includes(d.shipType),"Vaisseau non possédé");
 const modules=list(h.ownedModules,id=>typeof id==="string"&&!!getModule(id));
 check(object(h.equipped)&&object(h.warehouses),"Hangar invalide");
 const equipped={};for(const slot of slots){const id=h.equipped[slot]??null;check(id===null||modules.includes(id)&&getModule(id).slot===slot,"Module incompatible");equipped[slot]=id;}
 const sectors={};for(const [id,s] of Object.entries(data.sectors)){
 const target=createSector(id);check(target&&object(s),"Secteur inconnu");
 restoreContacts(target.stations,s.stations);restoreContacts(target.structures,s.structures);restoreContacts(target.rocks,s.rocks,true);restoreContacts(target.gasClouds,s.gasClouds,true);sectors[id]=target;}
 check(Object.hasOwn(sectors,data.sectorId)&&Object.hasOwn(sectors,"oree-a"),"Position inconnue");
 const sector=sectors[data.sectorId];check(finite(d.x,16,sector.width-16)&&finite(d.y,16,sector.height-16),"Position invalide");
 const warehouses={};for(const [key,stock] of Object.entries(h.warehouses)){const [sid,stid,...rest]=key.split("/");check(!rest.length&&Object.hasOwn(sectors,sid)&&sectors[sid].stations.some(s=>s.id===stid),"Entrepôt inconnu");warehouses[key]=items(stock);}
 Object.assign(p,{x:d.x,y:d.y,heading:d.heading,credits:d.credits,shipType:d.shipType,hangar:{ownedShips:ships,ownedModules:modules,equipped,warehouses}});
 p.cargo.items=items(d.cargo);p.cargo.capacity=shipStats(p).capacity;
 check(cargoUsed(p.cargo)<=p.cargo.capacity,"Soute surchargée");
 Object.assign(w,{sectors,sectorId:sector.id,sectorLabel:sector.label,sectorName:sector.name,width:sector.width,height:sector.height,stations:sector.stations,station:sector.stations[0],rocks:sector.rocks,gasClouds:sector.gasClouds,structures:sector.structures});
 // No active mining, speed, docking or visual-test state is restored.
 return w;
}
export function readSave(storage,key=SAVE_KEY){
 try{const raw=storage.getItem(key);if(raw===null)return {ok:true,world:null,raw:null};const envelope=JSON.parse(raw);
 check(object(envelope)&&integer(envelope.revision)&&envelope.revision>0&&integer(envelope.savedAt),"Enveloppe invalide");
 return {ok:true,world:restoreSnapshot(envelope.data),raw,envelope};
 }catch(error){return {ok:false,reason:error.message};}
}
export function createLocalSave(storage,initial,key=SAVE_KEY){
 let baseline=initial?.ok?initial.raw:null,revision=initial?.envelope?.revision||0,blocked=!initial?.ok;
 return {get blocked(){return blocked;},get raw(){return baseline;},write(world,now=Date.now()){
 if(blocked)return {ok:false,reason:"blocked"};
 try{
 if(storage.getItem(key)!==baseline){blocked=true;return {ok:false,reason:"conflict"};}
 const data=snapshot(world),body=JSON.stringify(data);
 if(baseline!==null&&body===JSON.stringify(JSON.parse(baseline).data))return {ok:true,unchanged:true};
 const next={revision:revision+1,savedAt:now,data};check(integer(next.revision)&&integer(now),"Révision invalide");
 const raw=JSON.stringify(next);storage.setItem(key,raw);baseline=raw;revision=next.revision;
 return {ok:true,savedAt:now,revision};
 }catch(error){return {ok:false,reason:"storage",message:error.message};}
 },block(){blocked=true;}};
}
