import {createStations} from "./stations.js";
import {createDeposits} from "./resources.js";
import {createStructures} from "./structures.js";

export const START_SECTOR="oree-a";
export const SECTOR_DEFS=Object.freeze([
 Object.freeze({id:START_SECTOR,label:"Zone d’essai A",name:"Les Marches d’Orée",destination:"oree-b"}),
 Object.freeze({id:"oree-b",label:"Zone d’essai B",name:"Les Marches d’Orée",destination:START_SECTOR})
]);
export function getSector(id){return SECTOR_DEFS.find(s=>s.id===id)||null;}
const alternate=Object.freeze({
 stations:[[1000,790],[1250,1120],[760,1500]],
 rocks:[[480,850],[1120,1300],[900,1580],[620,620]],
 structures:[[700,1000],[910,1140],[500,1290]]
});
export function createSector(id){
 const def=getSector(id);if(!def)return null;
 const relocate=(items,kind)=>items.map((item,i)=>{const pos=id===START_SECTOR?null:alternate[kind][i];return {...item,scanned:false,id:id===START_SECTOR?item.id:id+"-"+item.id,...(pos?{x:pos[0],y:pos[1]}:{})};});
 const stations=relocate(createStations(),"stations"),rocks=relocate(createDeposits(),"rocks"),structures=relocate(createStructures(),"structures").map(s=>s.type==="jump-gate"?{...s,destination:def.destination}:s);
 return {id:def.id,label:def.label,name:def.name,width:2400,height:3600,stations,rocks,structures};
}
