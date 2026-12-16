import {getResourceType,getGasType} from "./resources.js";
export const SECTOR_WIDTH=24000,SECTOR_HEIGHT=36000,LAYOUT_VERSION=2;
export const RESOURCE_INFRA_CLEARANCE=1800,BELT_RELOCATION=4500,BELT_PLAYER_CLEARANCE=2000;
export const BELT_SIZE=8,BELT_RADIUS=480;
const legacyOffsets=Array.from({length:BELT_SIZE},(_,i)=>({x:Math.round(Math.cos(i*Math.PI/4)*BELT_RADIUS),y:Math.round(Math.sin(i*Math.PI/4)*BELT_RADIUS)}));
// Eight unevenly spaced deposits in an open, flattened half-ellipse. Center the arc on its centroid.
const arc=[[-620,-35],[-558,-158],[-390,-325],[-125,-380],[125,-350],[390,-310],[565,-160],[620,15]];
const meanY=Math.round(arc.reduce((sum,p)=>sum+p[1],0)/BELT_SIZE);
export const beltOffsets=Object.freeze(arc.map(([x,y])=>Object.freeze({x,y:y-meanY})));
const offsets=beltOffsets;

const stationPositions=[[10500,17500],[15300,19500],[6000,26000],[18500,28500],[7500,12500]];
const beltPositions=[[10000,10500],[19500,13000],[4500,21000],[14000,32000]];
const gasPositions=[[4000,5000],[18000,5500],[20000,21000]];
const sciencePositions=[[6000,8500],[14500,8500],[6000,33000],[21000,33500]];
const roleNames={market:"Hub commercial",industry:"Station industrielle",refinery:"Station minière"};
export function stationSupports(station,service){
 if(!station)return false;
 if(!station.role)return true; // legacy fixture / previous layout only
 return service==="storage"||service==="hangar"||service==="modules"||
 service==="market"&&station.role==="market"||
 ["craft","assembly"].includes(service)&&station.role==="industry"||
 service==="refining"&&station.role==="refinery"||
 service==="research"&&station.research===true;
}
export function beltGroups(sector){
 const groups=new Map();for(const rock of sector.rocks){if(!rock.beltId)continue;if(!groups.has(rock.beltId))groups.set(rock.beltId,[]);groups.get(rock.beltId).push(rock);}
 return [...groups.values()];
}
export function beltCenter(group){return {x:Math.round(group.reduce((sum,d)=>sum+d.x,0)/group.length),y:Math.round(group.reduce((sum,d)=>sum+d.y,0)/group.length)};}
// Convert only an exact old ring (including translated respawn rings); preserve stock, IDs and scans.
export function reflowLegacyBelts(sector,player=null){
 for(const group of beltGroups(sector)){
  if(group.length!==BELT_SIZE)continue;
  const center=beltCenter(group);
  if(!group.every((d,i)=>d.x-center.x===legacyOffsets[i].x&&d.y-center.y===legacyOffsets[i].y))continue;
  const members=new Set(group),obstacles=[...sector.rocks,...sector.gasClouds,...sector.stations,...sector.structures].filter(o=>!members.has(o));
  const placements=group.map((d,i)=>({d,x:center.x+beltOffsets[i].x,y:center.y+beltOffsets[i].y}));
  if(placements.some(({d,x,y})=>x<120+d.r||y<120+d.r||x>sector.width-120-d.r||y>sector.height-120-d.r||!infrastructureClear(sector,d,x,y)||obstacles.some(o=>Math.hypot(x-o.x,y-o.y)<d.r+(o.r??o.size/2)+100)||(player&&Math.hypot(x-player.x,y-player.y)<d.r+32)))continue;
  for(const {d,x,y} of placements)Object.assign(d,{x,y});
 }
}
export function infrastructureClear(sector,obj,x=obj.x,y=obj.y){
 const radius=obj.r??obj.size/2;
 return [...sector.stations,...sector.structures.filter(s=>s.type==="jump-gate")].every(o=>Math.hypot(x-o.x,y-o.y)>=radius+o.size/2+RESOURCE_INFRA_CLEARANCE);
}
export function expandSector(legacy,def){
 const flipX=def.depth%2===1,flipY=def.depth>=2;
 const transform=([x,y])=>({x:flipX?SECTOR_WIDTH-x:x,y:flipY?SECTOR_HEIGHT-y:y});
 const prefix=def.depth===0?"":def.id+"-";
 const station=(i,type,role,size,research=false)=>({id:prefix+"station-"+(i+1),type,role,size,research,label:roleNames[role]+" "+(role==="market"?(i===0?"A":"B"):role==="industry"?(i===1?"A":"B"):""),...transform(stationPositions[i]),scanned:false});
 const stations=[station(0,"orbital-hub","market",224),station(1,"industrial-outpost","industry",144),station(2,"research-array","industry",144,true),station(3,"orbital-hub","market",224),station(4,"industrial-outpost","refinery",160)];
 let gateIndex=0,scienceIndex=0;
 const structures=legacy.structures.map(s=>({...s,...transform(s.type==="jump-gate"?[[21000,4000],[3000,32000]][gateIndex++]:s.type==="navigation-beacon"?[12000,18000]:sciencePositions[scienceIndex++])}));
 const rocks=[];
 // Preserve the four historical IDs/types and use them as the first rock of each belt.
 for(let i=0;i<4;i++){const type=getResourceType(def.minerals[i%def.minerals.length]),center=transform(beltPositions[i]);for(let k=0;k<BELT_SIZE;k++){const id=k===0?prefix+"deposit-"+(i+1):prefix+"belt-"+(i+1)+"-rock-"+(k+1),r=[25,36,18,29][(i+k)%4];rocks.push({id,beltId:prefix+"belt-"+(i+1),type:type.id,x:center.x+offsets[k].x,y:center.y+offsets[k].y,r,scanned:false,generation:0,remaining:type.stock,initial:type.stock});}}
 // Legacy IDs retain their old array ordering for migration and UI conventions.
 rocks.sort((a,b)=>{const index=x=>x.id.includes("deposit-")?Number(x.id.split("deposit-")[1])-1:4+Number(x.id.split("belt-")[1].split("-")[0])*8+Number(x.id.split("rock-")[1]);return index(a)-index(b);});
 const gasClouds=gasPositions.map((pos,i)=>{const t=getGasType(def.gases[i%def.gases.length]);return {id:prefix+"gas-"+(i+1),kind:"gas",type:t.id,...transform(pos),r:42,scanned:false,generation:0,remaining:t.stock,initial:t.stock};});
 return {...legacy,width:SECTOR_WIDTH,height:SECTOR_HEIGHT,layoutVersion:LAYOUT_VERSION,stations,rocks,gasClouds,structures,spawn:{...transform([10800,17500])}};
}
// Normal navigation shows identified infrastructure; opt-in audit reveals positions without scanning.
export function sectorNavigation(world){
 const p=world.player,point=(o,label,kind)=>({id:o.id,label,kind,x:o.x,y:o.y,approx:false,distance:Math.round(Math.hypot(o.x-p.x,o.y-p.y))});
 return [...world.stations.filter(s=>s.scanned||world.auditMap===true).map(s=>point(s,s.label,"station")),...world.structures.filter(s=>s.type==="jump-gate"&&(s.scanned||world.auditMap===true)).map(s=>point(s,"Porte : "+s.destination,"gate"))];
}
