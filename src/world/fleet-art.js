// Art catalogue only: economic availability and ship statistics remain separate.
export const FLEET_ART_ENABLED=false;
const families=[
 ["astrion",["vega","kepler","pulsar","odyssey"],"#60E1FF"],
 ["karvex",["bore","stratum","mantle","titanis"],"#FFCA5C"],
 ["meridian",["relay","transit","caravan","monolith"],"#60D8EF"],
 ["vanth",["raven","spectre","nemesis","oblivion"],"#F34C63"]
];
const grades=["S","M","L","XL"],sizes=[64,96,128,192],display=[48,72,96,144];
export const FLEET_ART=Object.freeze(families.flatMap(([corp,names,color])=>names.map((name,i)=>{
 const id=corp+"-"+name;
 return Object.freeze({id,corp,grade:grades[i],cellSize:sizes[i],drawSize:display[i],color,atlas:corp+"/"+id+"-sheet.png",icon:corp+"/"+id+".png"});
})));
const aliases=Object.freeze({pathfinder:"astrion-vega",prospector:"karvex-bore",hauler:"meridian-relay",interceptor:"vanth-raven"});
export function fleetArt(id){return FLEET_ART.find(a=>a.id===(aliases[id]||id))||null;}
export function atlasReady(img,cellSize){return !!img&&img.complete&&img.naturalWidth===cellSize*4&&img.naturalHeight===cellSize*4;}
