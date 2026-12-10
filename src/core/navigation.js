import {stopMining} from "./mining.js";
import {createSector,getSector} from "../world/sectors.js";
export const JUMP_RANGE=90,JUMP_MAX_SPEED=40,ARRIVAL_OFFSET=110;
export function nearestGate(world){
 const p=world.player;let gate=null,distance=Infinity;
 for(const s of world.structures){if(s.type!=="jump-gate"||!s.destination)continue;const d=Math.hypot(s.x-p.x,s.y-p.y);if(d<distance){gate=s;distance=d;}}
 return {gate,distance};
}
export function jumpReadiness(world){
 const {gate,distance}=nearestGate(world),speed=Math.hypot(world.player.vx,world.player.vy);
 if(!gate||!getSector(gate.destination)||gate.destination===world.sectorId)return {ok:false,reason:"unavailable",gate,distance};
 if(distance>JUMP_RANGE)return {ok:false,reason:"distance",gate,distance};
 if(!gate.scanned)return {ok:false,reason:"scan",gate,distance};
 if(!Number.isFinite(speed)||speed>JUMP_MAX_SPEED)return {ok:false,reason:"speed",gate,distance};
 return {ok:true,reason:"ready",gate,distance};
}
export function travel(world){
 if(world.docking.stationId)return {ok:false,reason:"docked"};
 const ready=jumpReadiness(world);if(!ready.ok)return ready;
 const target=createSector(ready.gate.destination);
 const entry=target?.structures.find(s=>s.type==="jump-gate"&&s.destination===world.sectorId);
 if(!entry)return {...ready,ok:false,reason:"unavailable"};
 const x=entry.x+ARRIVAL_OFFSET,y=entry.y;
 if(x<16||x>target.width-16||y<16||y>target.height-16)return {...ready,ok:false,reason:"unavailable"};
 // Retain the sector instances on return, and preserve the player and future gameplay state.
 const sector=world.sectors[target.id]||target;
 stopMining(world,"stopped");
 world.sectors[target.id]=sector;
 Object.assign(world,{sectorId:sector.id,sectorLabel:sector.label,sectorName:sector.name,width:sector.width,height:sector.height,stations:sector.stations,station:sector.stations[0],rocks:sector.rocks,gasClouds:sector.gasClouds,structures:sector.structures,navigationSerial:world.navigationSerial+1});
 Object.assign(world.player,{x,y,vx:0,vy:0,heading:Math.PI/2});
 return {ok:true,reason:"ready",sectorId:sector.id,label:sector.label};
}
