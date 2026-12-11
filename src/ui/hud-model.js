import {energyMilli,ENERGY_SCALE} from "../core/energy.js";
import {shipStats} from "../world/ship-config.js";
import {cargoUsed} from "../core/mining.js";
import {formatVolume} from "../world/resources.js";
export const RADAR_RANGE=600;
export function radarPoint(player,target,range=RADAR_RANGE){
 if(!Number.isFinite(range)||range<=0)return null;
 const x=target.x-player.x,y=target.y-player.y;
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)>range)return null;
 return {left:50+x/range*42,top:50+y/range*42};
}
export function displayPercent(value,max=100){
 return Number.isFinite(value)&&Number.isFinite(max)&&max>0?Math.round(Math.max(0,Math.min(1,value/max))*100):0;
}
export function createHudState(){
 return {hull:100,shield:100,cargo:0,energy:100,markers:true,scanSerial:0,flightTested:false,tactical:createTacticalFeed()};
}

export const TACTICAL_PRIORITY=Object.freeze({info:0,notice:1,warning:2,critical:3});
const TTL=Object.freeze({info:4200,notice:5500,warning:7500,critical:10000});
// Presentation-only, bounded event feed. Time is injected for reproducible tests;
// critical/warning events cannot be overwritten by routine lower-priority events.
export function createTacticalFeed(){
 const events=new Map();let sequence=0;
 function prune(now){for(const [id,e] of events)if(e.until<=now)events.delete(id);}
 return {push({text,short=text,channel="general",priority="info"},now){
  if(typeof text!=="string"||!text.trim()||!Number.isFinite(now)||!Object.hasOwn(TACTICAL_PRIORITY,priority))return false;
  prune(now);const existing=events.get(channel);
  if(existing&&TACTICAL_PRIORITY[existing.priority]>TACTICAL_PRIORITY[priority])return false;
  events.set(channel,{text,short:typeof short==="string"&&short.trim()?short:text,priority,until:now+TTL[priority],sequence:++sequence});
  if(events.size>16){const least=[...events.entries()].sort((a,b)=>TACTICAL_PRIORITY[a[1].priority]-TACTICAL_PRIORITY[b[1].priority]||a[1].sequence-b[1].sequence)[0];events.delete(least[0]);}return true;
 },current(now){prune(now);return [...events.values()].sort((a,b)=>TACTICAL_PRIORITY[b.priority]-TACTICAL_PRIORITY[a.priority]||b.sequence-a.sequence)[0]||null;},clear(){events.clear();}};
}

// Working display terminology; the engine's existing stat keys are unchanged.
export const VITAL_LABELS=Object.freeze({hull:"Intégrité",shield:"Égide",cargo:"Fret",energy:"Noyau"});
function compactVolume(units){return formatVolume(units).replace(/,00$/,"").replace(/(,\d)0$/,"$1");}
// Hull and shield remain full until combat. Energy is the real persisted reserve.
// Cargo is the actual physical hold, in integer hundredths internally.
export function vitalReadings(player){
 const stats=shipStats(player),result={};
 for(const key of ["hull","shield","energy"]){
  const max=stats[key],current=key==="energy"?energyMilli(player)/ENERGY_SCALE:max,display=Math.floor(current);
  result[key]={current,max,text:display+"/"+max,detail:VITAL_LABELS[key]+" : "+display+" / "+max+" points"};
 }
 const used=cargoUsed(player.cargo),capacity=player.cargo.capacity,free=capacity-used;
 result.cargo={current:used/100,max:capacity/100,text:compactVolume(used)+"/"+compactVolume(capacity),detail:"Fret : "+formatVolume(used)+" / "+formatVolume(capacity)+" m³ · "+formatVolume(free)+" m³ libres"};
 return result;
}
