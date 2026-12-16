import {shipStats} from "../world/ship-config.js";
import {stopMining} from "./mining.js";
export const AUTOPILOT_SPEED_RATIO=.60;
export function startAutopilot(world,target){
 if(world.docking.stationId||!target||target.sector!==world.sectorId||!Number.isFinite(target.x)||!Number.isFinite(target.y)||target.x<16||target.y<16||target.x>world.width-16||target.y>world.height-16)return false;
 const station=world.stations.find(s=>s.id===target.id),gate=world.structures.find(s=>s.id===target.id&&s.type==="jump-gate");
 if(world.auditMap!==true&&((station&&!station.scanned)||(gate&&!gate.scanned)))return false;
 const stopRadius=station?station.size/2+45:gate?70:60;
 stopMining(world);world.autopilot={id:target.id,sector:target.sector,x:target.x,y:target.y,stopRadius};
 const p=world.player,cap=shipStats(p).speed*AUTOPILOT_SPEED_RATIO,v=Math.hypot(p.vx,p.vy);if(v>cap){p.vx*=cap/v;p.vy*=cap/v;}
 return true;
}
export function cancelAutopilot(world){if(!world.autopilot)return false;world.autopilot=null;return true;}
export function autopilotInput(world,manual){
 const a=world.autopilot;
 if(!a)return {movement:manual,ratio:1};
 if(Math.hypot(manual.x,manual.y)>0||world.docking.stationId||a.sector!==world.sectorId){cancelAutopilot(world);return {movement:manual,ratio:1};}
 const p=world.player,dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy),remaining=d-a.stopRadius;
 if(remaining<=2){cancelAutopilot(world);p.vx=p.vy=0;return {movement:{x:0,y:0},ratio:1};}
 const cap=shipStats(p).speed*AUTOPILOT_SPEED_RATIO,factor=Math.min(1,remaining*2/cap);
 return {movement:{x:dx/d*factor,y:dy/d*factor},ratio:AUTOPILOT_SPEED_RATIO};
}
