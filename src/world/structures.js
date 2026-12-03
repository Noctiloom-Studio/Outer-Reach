export const STRUCTURE_TYPES=Object.freeze([{"id":"jump-gate","label":"Porte de saut","size":112,"color":"#60E1FF","symbol":"ring"},{"id":"navigation-beacon","label":"Balise de navigation","size":48,"color":"#A6E1BE","symbol":"triangle"},{"id":"derelict","label":"Structure abandonnée","size":96,"color":"#9DB5C8","symbol":"square"}].map(Object.freeze));
const placements=[{"type":"jump-gate","x":1405,"y":1745},{"type":"navigation-beacon","x":1250,"y":1740},{"type":"derelict","x":985,"y":1825}];
export function getStructureType(id){return STRUCTURE_TYPES.find(s=>s.id===id)||null;}
export function createStructures(){return placements.map((p,i)=>{const t=getStructureType(p.type);return {...p,id:"structure-"+(i+1),label:t.label,size:t.size,color:t.color,symbol:t.symbol};});}
export function structureVisible(s,c,w,h,margin=24){const r=s.size/2+margin;return s.x+r>=c.x&&s.x-r<=c.x+w&&s.y+r>=c.y&&s.y-r<=c.y+h;}
