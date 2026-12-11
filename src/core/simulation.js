import {createQualifications} from "./qualifications.js";
import {energyMaxMilli,stepEnergy} from "./energy.js";
import {autopilotInput} from "./autopilot.js";
import {createHangar,shipStats} from "../world/ship-config.js";
import {createStationState} from "./station-services.js";
import {createCargo,createMining} from "./mining.js";
import {STARTER_SHIP} from "../world/ships.js";
import {START_SECTOR,createSector} from "../world/sectors.js";
export function normalize(x,y){const n=Math.hypot(x,y);return n>1?{x:x/n,y:y/n}:{x,y};}

export function createWorld(){const sector=createSector(START_SECTOR);return {width:sector.width,height:sector.height,sectorId:sector.id,sectorLabel:sector.label,sectorName:sector.name,sectors:{[sector.id]:sector},navigationSerial:0,autopilot:null,docking:createStationState(),mining:createMining(),player:{credits:0,qualifications:createQualifications(),cargo:createCargo(),shipType:STARTER_SHIP,energyMilli:energyMaxMilli({shipType:STARTER_SHIP}),hangar:createHangar(),x:sector.spawn.x,y:sector.spawn.y,vx:0,vy:0,heading:0},station:sector.stations[0],stations:sector.stations,rocks:sector.rocks,gasClouds:sector.gasClouds,structures:sector.structures};}

export function step(world,input,dt){if(world.docking.stationId)return;if(!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,.1);stepEnergy(world,dt);const manual=normalize(Number.isFinite(input.x)?input.x:0,Number.isFinite(input.y)?input.y:0),auto=autopilotInput(world,manual),p=world.player,d=auto.movement,stats=shipStats(p),max=stats.speed*auto.ratio,blend=1-Math.exp(-stats.response*dt);p.vx+=(d.x*max-p.vx)*blend;p.vy+=(d.y*max-p.vy)*blend;if(auto.ratio<1){const v=Math.hypot(p.vx,p.vy);if(v>max){p.vx*=max/v;p.vy*=max/v;}}if(Math.hypot(p.vx,p.vy)>.5)p.heading=Math.atan2(p.vy,p.vx)+Math.PI/2;const nx=p.x+p.vx*dt,ny=p.y+p.vy*dt;p.x=Math.max(16,Math.min(world.width-16,nx));p.y=Math.max(16,Math.min(world.height-16,ny));if(p.x!==nx)p.vx=0;if(p.y!==ny)p.vy=0;}

export function cameraFor(world,w,h){const p=world.player;return {x:Math.max(0,Math.min(Math.max(0,world.width-w),p.x-w/2)),y:Math.max(0,Math.min(Math.max(0,world.height-h),p.y-h/2))};}

export function advance(clock,elapsed,update){const fixed=1/60;clock.accumulator+=Math.max(0,Math.min(Number.isFinite(elapsed)?elapsed:0,.1));let count=0;while(clock.accumulator+1e-10>=fixed&&count<6){update(fixed);clock.accumulator=Math.max(0,clock.accumulator-fixed);count++;}return count;}

export function directions(keys){const has=(...k)=>k.some(x=>keys.has(x));return normalize(Number(has("ArrowRight","d"))-Number(has("ArrowLeft","a","q")),Number(has("ArrowDown","s"))-Number(has("ArrowUp","w","z")));}
