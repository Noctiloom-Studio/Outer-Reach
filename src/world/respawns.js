import {beltGroups,beltCenter,beltOffsets,infrastructureClear,BELT_RELOCATION,BELT_PLAYER_CLEARANCE} from "./sector-layout.js";
import {isScientificSite} from "./science-sites.js";
import {allDeposits} from "./resources.js";
// Replacement deposits retain the resource distribution, not the discovery.
export const RESPAWN_CLEARANCE=100,RESPAWN_MIN_DISTANCE=450,RESPAWN_EDGE=120;
export function isRespawnSafe(world,d,x,y){
 if(world.width>=24000&&!infrastructureClear(world,d,x,y))return false;
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<RESPAWN_EDGE||y<RESPAWN_EDGE||x>world.width-RESPAWN_EDGE||y>world.height-RESPAWN_EDGE)return false;
 if(Math.hypot(x-world.player.x,y-world.player.y)<(world.width>=24000?1800:RESPAWN_MIN_DISTANCE)||Math.hypot(x-d.x,y-d.y)<(world.width>=24000?4500:RESPAWN_MIN_DISTANCE))return false;
 for(const o of [...allDeposits(world),...world.stations,...world.structures]){
  if(o===d)continue;
  if(Math.hypot(x-o.x,y-o.y)<(d.r??d.size/2)+(o.r??o.size/2)+RESPAWN_CLEARANCE)return false;
  if(o.type==="jump-gate"&&Math.hypot(x-o.x-110,y-o.y)<(d.r??d.size/2)+RESPAWN_CLEARANCE)return false;
 }
 return true;
}
export function respawnDeposit(world,d,random=Math.random){
 if(d.beltId||d.remaining!==0||world.mining.targetId===d.id)return false;
 const place=(x,y)=>{if(!isRespawnSafe(world,d,x,y))return false;Object.assign(d,{x,y,remaining:d.initial,scanned:false,generation:(d.generation||0)+1});return true;};
 for(let i=0;i<32;i++){const x=Math.round(RESPAWN_EDGE+random()*(world.width-2*RESPAWN_EDGE)),y=Math.round(RESPAWN_EDGE+random()*(world.height-2*RESPAWN_EDGE));if(place(x,y))return true;}
 // Deterministic fallback guarantees a bounded search even with unlucky RNG.
 for(let y=RESPAWN_EDGE;y<=world.height-RESPAWN_EDGE;y+=120)for(let x=RESPAWN_EDGE;x<=world.width-RESPAWN_EDGE;x+=120)if(place(x,y))return true;
 return false;
}
export function updateRespawns(world,random=Math.random){
 let count=0;for(const group of beltGroups(world))if(respawnBelt(world,group,random))count++;for(const d of allDeposits(world))if(respawnDeposit(world,d,random))count++;return count;
}

export function respawnScienceSite(world,site,random=Math.random){
 if(!isScientificSite(site)||!site.explored||!world.structures.includes(site)||!Number.isSafeInteger(site.generation)||site.generation>=Number.MAX_SAFE_INTEGER)return false;
 const place=(x,y)=>{if(!isRespawnSafe(world,site,x,y))return false;Object.assign(site,{x,y,scanned:false,explored:false,generation:site.generation+1});return true;};
 for(let i=0;i<32;i++){const x=Math.round(RESPAWN_EDGE+random()*(world.width-2*RESPAWN_EDGE)),y=Math.round(RESPAWN_EDGE+random()*(world.height-2*RESPAWN_EDGE));if(place(x,y))return true;}
 for(let y=RESPAWN_EDGE;y<=world.height-RESPAWN_EDGE;y+=120)for(let x=RESPAWN_EDGE;x<=world.width-RESPAWN_EDGE;x+=120)if(place(x,y))return true;
 return false;
}
export function updateScienceRespawns(world,random=Math.random){let count=0;for(const site of world.structures)if(respawnScienceSite(world,site,random))count++;return count;}

export function respawnBelt(world,group,random=Math.random){
 if(group.length<5||group.length>10||group.some(d=>d.remaining!==0||world.mining.targetId===d.id))return false;
 const old=beltCenter(group),members=new Set(group),obstacles=[...allDeposits(world),...world.stations,...world.structures].filter(o=>!members.has(o));
 const tryPlace=(x,y)=>{
 if(Math.hypot(x-old.x,y-old.y)<BELT_RELOCATION||Math.hypot(x-world.player.x,y-world.player.y)<BELT_PLAYER_CLEARANCE+600)return false;
 const placements=group.map((d,i)=>({d,x:x+(group.length===beltOffsets.length?beltOffsets[i].x:d.x-old.x),y:y+(group.length===beltOffsets.length?beltOffsets[i].y:d.y-old.y)}));
 if(placements.some(({d,x,y})=>x<RESPAWN_EDGE+d.r||y<RESPAWN_EDGE+d.r||x>world.width-RESPAWN_EDGE-d.r||y>world.height-RESPAWN_EDGE-d.r||!infrastructureClear(world,d,x,y)||obstacles.some(o=>Math.hypot(x-o.x,y-o.y)<d.r+(o.r??o.size/2)+RESPAWN_CLEARANCE)))return false;
 const generation=Math.max(...group.map(d=>d.generation||0))+1;if(!Number.isSafeInteger(generation))return false;
 for(const {d,x,y} of placements)Object.assign(d,{x,y,remaining:d.initial,scanned:false,generation});return true;
 };
 for(let i=0;i<48;i++)if(tryPlace(Math.round(1000+random()*(world.width-2000)),Math.round(1000+random()*(world.height-2000))))return true;
 for(let y=1000;y<world.height-1000;y+=1500)for(let x=1000;x<world.width-1000;x+=1500)if(tryPlace(x,y))return true;
 return false;
}
