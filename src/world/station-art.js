import {systemById,liveSystem} from "./region-registry.js";
export const SPECIALIZED_TILE=256;
export const SPECIALIZED_REGIONS=Object.freeze(["oree","onyx","vesper"]);
export const SPECIALIZED_ROLES=Object.freeze(["industry","refinery","research"]);
export function specializedStationTile(station,sectorId){
 const region=(liveSystem(sectorId)||systemById(sectorId))?.regionId;
 const col=SPECIALIZED_REGIONS.indexOf(region);
 if(col<0||station.type==="orbital-hub")return null;
 const kind=station.type==="research-array"?"research":station.type==="industrial-outpost"?(station.role==="refinery"?"refinery":"industry"):null;
 const row=SPECIALIZED_ROLES.indexOf(kind);
 return row<0?null:{id:kind+"-"+region,x:col*SPECIALIZED_TILE,y:row*SPECIALIZED_TILE,size:SPECIALIZED_TILE};
}
