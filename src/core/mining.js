import {recordQualification} from "./qualifications.js";
import {canPayEnergy} from "./energy.js";
import {beginCycle,advanceCycle,resetCycle} from "./module-cycle.js";
import {shipStats} from "../world/ship-config.js";
import {CARGO_TYPES,getCargoType,volumeUnits,allDeposits} from "../world/resources.js";
export const CARGO_CAPACITY=300,SCAN_RADIUS=400,MINE_RADIUS=95,MINE_MAX_SPEED=30,MINE_CYCLE=2,MINE_YIELD=3;
export const MINING_MODULE=Object.freeze({id:"standard-extraction",label:"Laser d’extraction standard",duration:MINE_CYCLE,cost:8});
export function createCargo(){return {capacity:CARGO_CAPACITY,items:Object.fromEntries(CARGO_TYPES.map(r=>[r.id,0]))};}
export function cargoUsed(cargo){return Object.entries(cargo.items).reduce((sum,[id,n])=>sum+n*(getCargoType(id)?volumeUnits(getCargoType(id)):0),0);}
export function cargoFree(cargo){return Math.max(0,cargo.capacity-cargoUsed(cargo));}
export function cargoFit(cargo,id){const t=getCargoType(id);return t?Math.floor(cargoFree(cargo)/volumeUnits(t)):0;}
export function cargoBlock(cargo,id){return cargoFree(cargo)===0?"full":cargoFit(cargo,id)<1?"space":null;}
export function createMining(){return {targetId:null,progress:0,paid:false,cycleSerial:0,event:null,serial:0};}
function notify(world,kind,amount=0,type=null){world.mining.event={kind,amount,type};world.mining.serial++;}
export function stopMining(world,reason="stopped"){if(!world.mining.targetId)return false;world.mining.targetId=null;resetCycle(world.mining);notify(world,reason);return true;}
export function scanDeposits(world){if(world.docking.stationId)return {found:0,newly:0};let found=0,newly=0;for(const d of allDeposits(world)){if(d.remaining>0&&Math.hypot(d.x-world.player.x,d.y-world.player.y)<=shipStats(world.player).scanRange){found++;if(!d.scanned){d.scanned=true;newly++;}}}return {found,newly};}
export function miningReadiness(world,id=null){
 if(world.docking.stationId)return {ok:false,reason:"docked",target:null,distance:Infinity};
 const p=world.player,candidates=allDeposits(world).filter(d=>d.scanned&&d.remaining>0&&(!id||d.id===id)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)||a.id.localeCompare(b.id));
 const target=candidates[0]||null,distance=target?Math.hypot(target.x-p.x,target.y-p.y):Infinity;
 const result={target,distance};
 if(!target)return {...result,ok:false,reason:"scan"};
 if(distance>MINE_RADIUS)return {...result,ok:false,reason:"distance"};
 if(Math.hypot(p.vx,p.vy)>MINE_MAX_SPEED)return {...result,ok:false,reason:"speed"};
 const block=cargoBlock(p.cargo,target.type);if(block)return {...result,ok:false,reason:block};
 return {...result,ok:true,reason:"ready"};
}
export function toggleMining(world){
 if(world.mining.targetId){stopMining(world);return {ok:true,reason:"stopped"};}
 const r=miningReadiness(world);if(!r.ok)return r;
 if(!beginCycle(world.player,world.mining,MINING_MODULE))return {...r,ok:false,reason:"energy"};
 world.mining.cycleSerial++;world.mining.targetId=r.target.id;notify(world,"started",0,r.target.type);return r;
}
export function stepMining(world,dt,input={x:0,y:0}){
 const m=world.mining;if(!m.targetId||!Number.isFinite(dt)||dt<=0)return;
 if(Math.hypot(input.x,input.y)>.05){stopMining(world,"movement");return;}
 const r=miningReadiness(world,m.targetId);if(!r.ok){stopMining(world,r.reason);return;}
 if(!m.paid){if(!beginCycle(world.player,m,MINING_MODULE)){stopMining(world,"energy");return;}m.cycleSerial++;}
 if(!advanceCycle(m,MINING_MODULE,dt))return;
 const d=r.target,cargo=world.player.cargo,amount=Math.min(shipStats(world.player).miningYield,d.remaining,cargoFit(cargo,d.type));
 if(amount<=0){stopMining(world,cargoBlock(cargo,d.type)||"space");return;}
 cargo.items[d.type]+=amount;d.remaining-=amount;recordQualification(world.player,"extracted",amount);notify(world,"collected",amount,d.type);
 const end=d.remaining===0?"depleted":cargoBlock(cargo,d.type)||(!canPayEnergy(world.player,MINING_MODULE.cost)?"energy":null);if(end){m.event.end=end;m.targetId=null;}
}
export function miningMessage(reason){return ({energy:"Noyau insuffisant · extraction arrêtée",docked:"Quittez la station pour miner",scan:"Scannez un gisement",distance:"Approchez à 95 u",speed:"Ralentissez pour miner",full:"Soute pleine",space:"Volume libre insuffisant pour cette ressource",movement:"Extraction interrompue : déplacement",stopped:"Extraction arrêtée",started:"Extraction en cours"})[reason]||"Extraction interrompue";}
export function miningEventText(world){const e=world.mining.event;if(!e)return "";if(e.kind==="collected"){return "+"+e.amount+" "+getCargoType(e.type).label+(e.end==="depleted"?" · Gisement épuisé":e.end==="full"?" · Soute pleine":e.end==="space"?" · Volume libre insuffisant":e.end==="energy"?" · Noyau insuffisant":"");}return miningMessage(e.kind);}

 // A prior explicit scan is mandatory. The automatic brake is retained.
export function miningOpportunity(world){
 const p=world.player;
 if(world.docking.stationId)return {ok:false,reason:"docked",target:null,distance:Infinity};
 if(cargoUsed(p.cargo)>=p.cargo.capacity)return {ok:false,reason:"full",target:null,distance:Infinity};
 const target=allDeposits(world).filter(d=>d.scanned&&d.remaining>0).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)||a.id.localeCompare(b.id))[0]||null;
 const distance=target?Math.hypot(target.x-p.x,target.y-p.y):Infinity;
 const reason=!target?"scan":distance>MINE_RADIUS?"distance":cargoBlock(p.cargo,target.type)||(!canPayEnergy(p,MINING_MODULE.cost)?"energy":"ready");return {ok:reason==="ready",reason,target,distance};
}
export function engageMining(world){
 if(world.mining.targetId)return toggleMining(world);
 const r=miningOpportunity(world);if(!r.ok)return r;
 if(!beginCycle(world.player,world.mining,MINING_MODULE))return {...r,ok:false,reason:"energy"};
 world.mining.cycleSerial++;world.player.vx=0;world.player.vy=0;
 world.mining.targetId=r.target.id;notify(world,"started",0,r.target.type);
 return r;
}
export function miningHint(world){
 if(world.mining.targetId){const d=allDeposits(world).find(x=>x.id===world.mining.targetId);return d?"Extraction : "+getCargoType(d.type).label+" · "+d.remaining+" u":"Extraction en cours";}
 const r=miningOpportunity(world);
 if(r.reason==="energy")return "Noyau insuffisant · recharge en cours";
 if(r.reason==="distance")return "Gisement à "+Math.ceil(r.distance)+" u · portée "+MINE_RADIUS+" u";
 if(r.reason==="scan")return "Scannez les contacts proches";
 if(r.reason==="full")return "Soute pleine · vendre ou déposer en station";
 if(r.reason==="space")return "Volume libre insuffisant · vendre ou déposer en station";
 if(r.reason==="docked")return "Quittez la station pour miner";
 return "Prêt : "+getCargoType(r.target.type).label+(r.target.kind==="gas"?" · Collecter":" · Miner");
}
