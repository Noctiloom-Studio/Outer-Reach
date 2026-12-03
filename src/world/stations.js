export const STATION_TYPES=Object.freeze([{"id":"orbital-hub","label":"Station orbitale","size":128},{"id":"industrial-outpost","label":"Avant-poste industriel","size":112},{"id":"research-array","label":"Relais scientifique","size":112}].map(Object.freeze));
const placements=[{"type":"orbital-hub","x":1410,"y":1520},{"type":"industrial-outpost","x":1085,"y":1915},{"type":"research-array","x":1570,"y":2130}];
export function createStations(){return placements.map((p,i)=>{const type=STATION_TYPES.find(t=>t.id===p.type);return {id:"station-"+(i+1),type:p.type,x:p.x,y:p.y,label:type.label,size:type.size};});}
export function stationVisible(station,camera,width,height,margin=24){
 const r=station.size/2+margin;return station.x+r>=camera.x&&station.x-r<=camera.x+width&&station.y+r>=camera.y&&station.y-r<=camera.y+height;
}
