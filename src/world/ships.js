import {fleetArt} from "./fleet-art.js";
export const SHIP_TYPES=Object.freeze([{"id":"pathfinder","label":"Éclaireur","role":"Exploration","nozzles":[0],"color":"#60E1FF"},{"id":"prospector","label":"Prospecteur","role":"Extraction","nozzles":[-5,6],"color":"#FFCA5C"},{"id":"hauler","label":"Cargo","role":"Transport","nozzles":[-8,8],"color":"#A6E1BE"},{"id":"interceptor","label":"Intercepteur","role":"Combat","nozzles":[0],"color":"#9B65FF"}].map(s=>Object.freeze({...s,nozzles:Object.freeze(s.nozzles)})));
export const STARTER_SHIP="pathfinder";
export const SHIP_FRAME=48,SHIP_DIRECTIONS=16;
export function getShipType(id){const legacy=SHIP_TYPES.find(s=>s.id===id);if(legacy)return legacy;const a=fleetArt(id);return a?{id:a.profileId,label:a.label,role:a.role,nozzles:[0],color:a.color}:SHIP_TYPES[0];}
export function shipFrame(heading){
 if(!Number.isFinite(heading))return 0;
 const index=Math.round((heading%(2*Math.PI))/(2*Math.PI)*SHIP_DIRECTIONS);
 return ((index%SHIP_DIRECTIONS)+SHIP_DIRECTIONS)%SHIP_DIRECTIONS;
}
export function shipFrameRect(heading,size=SHIP_FRAME){if(!Number.isInteger(size)||size<=0)throw new RangeError("Invalid ship cell size");const index=shipFrame(heading);return {index,x:index%4*size,y:Math.floor(index/4)*size,size};}
export function propulsionLevel(vx,vy,maxSpeed=220){const speed=Math.hypot(vx,vy);return Number.isFinite(speed)?Math.max(0,Math.min(1,(speed-12)/Math.max(1,maxSpeed-12))):0;}
