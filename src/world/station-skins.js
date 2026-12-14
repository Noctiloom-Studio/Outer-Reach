import {systemById,liveSystem} from "./region-registry.js";
// V2: one approved industrial hub architecture, one palette per region.
export const HUB_VARIANTS=Object.freeze({
 oree:Object.freeze(["standard"]),
 onyx:Object.freeze(["standard"]),
 vesper:Object.freeze(["standard"])
});
export const HUB_SPRITES=Object.freeze(Object.entries(HUB_VARIANTS).flatMap(([region,variants])=>variants.map(variant=>"hubs/hub-"+region+"-"+variant)));
export function stationSpriteId(station,sectorId){
 if(station.type!=="orbital-hub")return station.type;
 const system=liveSystem(sectorId)||systemById(sectorId),region=system?.regionId;
 return HUB_VARIANTS[region]?"hubs/hub-"+region+"-standard":station.type;
}
