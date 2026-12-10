import {getResourceType,getGasType} from "./resources.js";
export const SECTOR_WIDTH=24000,SECTOR_HEIGHT=36000,LAYOUT_VERSION=2;
export const RESOURCE_INFRA_CLEARANCE=1800,BELT_RELOCATION=4500,BELT_PLAYER_CLEARANCE=2000;
export const BELT_SIZE=8,BELT_RADIUS=480;
const offsets=Array.from({length:BELT_SIZE},(_,i)=>({x:Math.round(Math.cos(i*Math.PI/4)*BELT_RADIUS),y:Math.round(Math.sin(i*Math.PI/4)*BELT_RADIUS)}));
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
export function sectorNavigation(world){
 const p=world.player,point=(o,label,kind,approx=false)=>({id:o.id,label,kind,x:approx?Math.round(o.x/500)*500:o.x,y:approx?Math.round(o.y/500)*500:o.y,approx});
 const fixed=[...world.stations.map(s=>point(s,s.label,"station")),...world.structures.filter(s=>s.type==="jump-gate").map(s=>point(s,"Porte : "+s.destination,"gate"))];
 const belts=beltGroups(world).map(group=>point({...beltCenter(group),id:group[0].beltId},"Signal minéral","belt",true));
 const gases=world.gasClouds.filter(g=>g.remaining>0).map(g=>point(g,g.scanned?"Nuage identifié":"Signal gazeux","gas",!g.scanned));
 const science=world.structures.filter(s=>s.siteKind&&!s.explored).map(s=>point(s,s.scanned?s.label:"Signal scientifique","science",!s.scanned));
 return [...fixed,...belts,...gases,...science].map(q=>({...q,distance:Math.round(Math.hypot(q.x-p.x,q.y-p.y))}));
}
