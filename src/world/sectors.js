import {createStations} from "./stations.js";
import {createDeposits} from "./resources.js";
import {createStructures} from "./structures.js";

export const START_SECTOR="oree-a";
export const DANGER_PROFILES=Object.freeze([
 Object.freeze({level:1,label:"Faible",minerals:Object.freeze(["ferrite","cobalt"]),gases:Object.freeze(["hydrogen","helium"]),enemy:Object.freeze({strength:1,aggression:1,eliteChance:0})}),
 Object.freeze({level:2,label:"Modéré",minerals:Object.freeze(["cobalt","silica"]),gases:Object.freeze(["helium","xenon"]),enemy:Object.freeze({strength:1.25,aggression:1.2,eliteChance:.05})}),
 Object.freeze({level:3,label:"Élevé",minerals:Object.freeze(["silica","aetherite"]),gases:Object.freeze(["xenon","aether-gas"]),enemy:Object.freeze({strength:1.6,aggression:1.5,eliteChance:.15})}),
 Object.freeze({level:4,label:"Très élevé",minerals:Object.freeze(["aetherite"]),gases:Object.freeze(["aether-gas"]),enemy:Object.freeze({strength:2,aggression:1.9,eliteChance:.3})}),
 Object.freeze({level:5,label:"Extrême",minerals:Object.freeze(["aetherite"]),gases:Object.freeze(["aether-gas"]),enemy:Object.freeze({strength:2.5,aggression:2.4,eliteChance:.5})})
]);
export const SECTOR_DEFS=Object.freeze([
 Object.freeze({id:START_SECTOR,danger:1,depth:0,label:"Zone d’essai A",name:"Les Marches d’Orée",destination:"oree-b"}),
 Object.freeze({id:"oree-b",danger:3,depth:1,label:"Zone d’essai B",name:"Les Marches d’Orée",destination:START_SECTOR})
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
 const profile=DANGER_PROFILES.find(p=>p.level===def.danger);
 const stations=relocate(createStations(),"stations"),rocks=relocate(createDeposits(profile.minerals),"rocks"),structures=relocate(createStructures(),"structures").map(s=>s.type==="jump-gate"?{...s,destination:def.destination}:s);
 return {id:def.id,label:def.label,name:def.name,danger:def.danger,depth:def.depth,profile,width:2400,height:3600,stations,rocks,structures};
}
