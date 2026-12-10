import {expandSector} from "./sector-layout.js";
import {getOrionGrade} from "./orion.js";
import {createStations} from "./stations.js";
import {createDeposits,createGasClouds,getResourceType,GAS_TYPES} from "./resources.js";
import {decorateScienceSite} from "./science-sites.js";
import {createStructures,getStructureType} from "./structures.js";

export const START_SECTOR="oree-a";
// Profiles contain eligible resources, not the actual per-map pair.
const profile=(level,minerals,gases,enemy)=>Object.freeze({level,label:getOrionGrade(level).name,minerals:Object.freeze(minerals),gases:Object.freeze(gases),enemy:Object.freeze(enemy)});
export const DANGER_PROFILES=Object.freeze([
 profile(1,["ferrite","cobalt"],["hydrogen","helium"],{strength:1,aggression:1,eliteChance:0}),
 profile(2,["ferrite","cobalt","silica"],["hydrogen","helium","xenon"],{strength:1.25,aggression:1.2,eliteChance:.05}),
 profile(3,["cobalt","silica","aetherite"],["helium","xenon","aether-gas"],{strength:1.6,aggression:1.5,eliteChance:.15}),
 profile(4,["ferrite","cobalt","silica","aetherite","noctyrite"],["hydrogen","helium","xenon","aether-gas","nebulium"],{strength:2,aggression:1.9,eliteChance:.3}),
 profile(5,["ferrite","cobalt","silica","aetherite","noctyrite","vesperite"],["hydrogen","helium","xenon","aether-gas","nebulium","umbrium"],{strength:2.5,aggression:2.4,eliteChance:.5})
]);
const def=(id,label,name,danger,depth,minerals,gases,destinations)=>Object.freeze({id,label,name,danger,depth,minerals:Object.freeze(minerals),gases:Object.freeze(gases),destinations:Object.freeze(destinations),destination:destinations[0]});
export const SECTOR_DEFS=Object.freeze([
 def(START_SECTOR,"Zone d’essai A","Les Marches d’Orée",1,0,["ferrite","cobalt"],["hydrogen","helium"],["oree-b"]),
 def("oree-b","Zone d’essai B","Les Marches d’Orée",3,1,["silica","aetherite"],["xenon","aether-gas"],[START_SECTOR,"onyx"]),
 def("onyx","Frontière d’Onyx","Les Failles d’Onyx",4,2,["cobalt","noctyrite"],["helium","nebulium"],["oree-b","vesper"]),
 def("vesper","Profondeurs de Vesper","Le Voile de Vesper",5,3,["silica","vesperite"],["xenon","umbrium"],["onyx"])
]);
export function getSector(id){return SECTOR_DEFS.find(s=>s.id===id)||null;}
const layouts=Object.freeze({
 "oree-b":{stations:[[1000,790],[1250,1120],[760,1500]],rocks:[[480,850],[1120,1300],[900,1580],[620,620]],structures:[[700,1000],[910,1140],[500,1290]],forward:[1450,1900]},
 onyx:{stations:[[1250,800],[650,1700],[1750,2500]],rocks:[[600,700],[1450,1250],[950,2000],[1650,2050]],structures:[[800,1100],[1050,1400],[450,2300]],forward:[1600,2850]},
 vesper:{stations:[[500,800],[1650,1600],[900,2600]],rocks:[[900,600],[1450,1000],[650,2050],[1500,2650]],structures:[[1100,1300],[900,1750],[1850,2100]]}
});
export function createLegacySector(id){
 const def=getSector(id);if(!def)return null;
 const profile=DANGER_PROFILES.find(p=>p.level===def.danger);
 if(!profile||def.minerals.length>2||def.gases.length>2||def.minerals.some(x=>!profile.minerals.includes(x)||!getResourceType(x))||def.gases.some(x=>!profile.gases.includes(x)||!GAS_TYPES.some(g=>g.id===x)))throw new RangeError("Profil ORION invalide : "+id);
 const layout=layouts[id];
 const relocate=(items,kind)=>items.map((item,i)=>{const pos=layout?.[kind]?.[i];return {...item,scanned:false,id:id===START_SECTOR?item.id:id+"-"+item.id,...(pos?{x:pos[0],y:pos[1]}:{})};});
 const stations=relocate(createStations(),"stations"),rocks=relocate(createDeposits(def.minerals),"rocks"),structures=relocate(createStructures(),"structures").map(s=>s.type==="jump-gate"?{...s,destination:def.destinations[0]}:s);
 if(def.destinations[1]){const t=getStructureType("jump-gate"),[x,y]=layout.forward;structures.push({id:id+"-structure-forward",type:t.id,label:t.label,size:t.size,color:t.color,symbol:t.symbol,x,y,scanned:false,destination:def.destinations[1]});}
 // One new scientific anomaly per sector, outside the initial scanner radius.
 const a=getStructureType("anomaly"),wreck=getStructureType("derelict");
 const make=(base,suffix,kind,x,y)=>decorateScienceSite({...base,id:id+"-"+suffix,type:base.id,x,y},kind);
 structures.push(make(a,"anomaly","anomaly",1950,900),make(a,"science-gravimetric","gravimetric",350,2750),make(wreck,"science-probe","lost-probe",2050,350));
 for(let i=0;i<structures.length;i++)if(structures[i].type==="derelict"&&!structures[i].siteKind)structures[i]=decorateScienceSite(structures[i],"wreck");
 return {id:def.id,label:def.label,name:def.name,danger:def.danger,depth:def.depth,profile,minerals:def.minerals,gases:def.gases,width:2400,height:3600,stations,rocks,gasClouds:relocate(createGasClouds(def.gases),"gasClouds"),structures};
}

export function createSector(id){const legacy=createLegacySector(id);return legacy?expandSector(legacy,getSector(id)):null;}
