import {regionById,systemById,liveSystem} from "./region-registry.js";
export const HUB_VARIANTS=Object.freeze({
 oree:Object.freeze(["standard","azur","emeraude"]),
 onyx:Object.freeze(["standard","obsidienne","carmin"]),
 vesper:Object.freeze(["standard","celeste","ethere"])
});
export const HUB_SPRITES=Object.freeze(Object.entries(HUB_VARIANTS).flatMap(([region,variants])=>variants.map(variant=>"hubs/hub-"+region+"-"+variant)));
export function stationSpriteId(station,sectorId){
 if(station.type!=="orbital-hub")return station.type;
 const system=liveSystem(sectorId)||systemById(sectorId),region=system?.regionId;
 if(!HUB_VARIANTS[region])return station.type;
 // Primary market hub: regional standard; secondary hub: alternating canonical system index.
 const index=regionById(region).systems.findIndex(s=>s.id===system.id);
 const secondary=station.role==="market"&&/(?:^|-)station-4$/.test(station.id);
 return "hubs/hub-"+region+"-"+HUB_VARIANTS[region][secondary?1+Math.max(0,index)%2:0];
}
