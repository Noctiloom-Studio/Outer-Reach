export const RESOURCE_TYPES=Object.freeze([{"id":"ferrite","label":"Ferrite","color":"#c38c5d"},{"id":"cobalt","label":"Cobalt","color":"#72b5ef"},{"id":"silica","label":"Silice","color":"#c8d6a8"},{"id":"aetherite","label":"Aéthérite","color":"#c49aee"}].map(Object.freeze));
const placements=[{x:1000,y:1580,r:25,type:"ferrite"},{x:1510,y:1920,r:36,type:"cobalt"},{x:850,y:2130,r:18,type:"silica"},{x:1340,y:2250,r:29,type:"aetherite"}];
export function getResourceType(id){return RESOURCE_TYPES.find(r=>r.id===id)||null;}
export function createDeposits(){return placements.map((p,i)=>({...p,id:"deposit-"+(i+1),scanned:false,generation:0,remaining:[18,15,12,9][i],initial:[18,15,12,9][i]}));}
export function depositVisible(d,camera,w,h,margin=24){const r=d.r+margin;return d.x+r>=camera.x&&d.x-r<=camera.x+w&&d.y+r>=camera.y&&d.y-r<=camera.y+h;}
