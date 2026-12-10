// Art catalogue: legacy S profile IDs retained for compatibility; all 16 have functional profiles.
export const FLEET_ART_ENABLED=true;
const families=[
 ["astrion","Astrion Dynamics","Exploration",["vega","kepler","pulsar","odyssey"],"#60E1FF"],
 ["karvex","Karvex Industries","Extraction",["bore","stratum","mantle","titanis"],"#FFCA5C"],
 ["meridian","Meridian Logistics","Transport",["relay","transit","caravan","monolith"],"#60D8EF"],
 ["vanth","Vanth Defense Systems","Combat",["raven","spectre","nemesis","oblivion"],"#F34C63"]
];
const grades=["S","M","L","XL"],sizes=[64,96,128,192],display=[48,72,96,144];
// Provisional nozzle positions, in north-facing atlas cell pixels. Inspect in flight before release.
const ports={
 "astrion-vega":[[32,53]],"astrion-kepler":[[35,72],[48,80],[61,72]],"astrion-pulsar":[[64,115]],"astrion-odyssey":[[96,175]],
 "karvex-bore":[[23,51],[32,55],[41,51]],"karvex-stratum":[[48,82]],"karvex-mantle":[[64,114]],"karvex-titanis":[[45,168],[96,177],[147,168]],
 "meridian-relay":[[32,57]],"meridian-transit":[[48,85]],"meridian-caravan":[[46,115],[64,117],[82,115]],"meridian-monolith":[[69,173],[96,176],[123,173]],
 "vanth-raven":[[32,57]],"vanth-spectre":[[48,85]],"vanth-nemesis":[[64,117]],"vanth-oblivion":[[62,171],[96,174],[130,171]]
};
const aliases=Object.freeze({pathfinder:"astrion-vega",prospector:"karvex-bore",hauler:"meridian-relay",interceptor:"vanth-raven"});
export const FLEET_ART=Object.freeze(families.flatMap(([corp,corporation,role,names,color])=>names.map((name,i)=>{
 const id=corp+"-"+name;
 return Object.freeze({id,corp,corporation,role,label:name[0].toUpperCase()+name.slice(1),grade:grades[i],cellSize:sizes[i],drawSize:display[i],color,atlas:corp+"/"+id+"-sheet.png",icon:corp+"/"+id+".png",profileId:Object.keys(aliases).find(key=>aliases[key]===id)||id,nozzles:Object.freeze(ports[id].map(p=>Object.freeze(p)))});
})));
export function fleetArt(id){return FLEET_ART.find(a=>a.id===(Object.hasOwn(aliases,id)?aliases[id]:id))||null;}
export function atlasReady(img,cellSize){return !!img&&img.complete&&img.naturalWidth===cellSize*4&&img.naturalHeight===cellSize*4;}
export function activeFleetArt(player){return FLEET_ART_ENABLED?fleetArt((player.fleetTest&&player.shipVisualId)||player.shipType):null;}
export function setFleetTestVisual(player,id){
 if(!player.fleetTest||!(id===null||FLEET_ART.some(a=>a.id===id)))return false;
 player.shipVisualId=id;return true;
}
export function nozzleOffsets(art,heading){
 const s=art.drawSize/art.cellSize,c=Math.cos(heading),n=Math.sin(heading);
 return art.nozzles.map(([x,y])=>{const a=(x-art.cellSize/2)*s,b=(y-art.cellSize/2)*s;return [a*c-b*n,a*n+b*c];});
}
