import {systemById,liveSystem} from "./region-registry.js";
export const GATE_SPRITES=Object.freeze(["local","regional"].flatMap(kind=>["oree","onyx","vesper"].map(region=>"gates/gate-"+kind+"-"+region)));
const regionOf=id=>(liveSystem(id)||systemById(id))?.regionId;
export function structureSpriteId(structure,sectorId){
 if(structure.type!=="jump-gate")return structure.type;
 const from=regionOf(sectorId),to=regionOf(structure.destination);
 if(!from||!to)return structure.type;
 return "gates/gate-"+(from===to?"local":"regional")+"-"+from;
}
