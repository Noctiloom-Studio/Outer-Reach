// All masses are integer kilograms; one gas unit weighs 1/5 of its mineral tier.
export const RESOURCE_TYPES=Object.freeze([
 {id:"ferrite",label:"Ferrite",color:"#c38c5d",rarity:1,rarityLabel:"Commun",mass:5,price:8,stock:18},
 {id:"cobalt",label:"Cobalt",color:"#72b5ef",rarity:2,rarityLabel:"Peu commun",mass:10,price:20,stock:15},
 {id:"silica",label:"Silice",color:"#c8d6a8",rarity:3,rarityLabel:"Rare",mass:15,price:48,stock:12},
 {id:"aetherite",label:"Aéthérite",color:"#c49aee",rarity:4,rarityLabel:"Très rare",mass:20,price:100,stock:9}
].map(Object.freeze));
export const GAS_TYPES=Object.freeze([
 {id:"hydrogen",label:"Hydrogène",rarity:1,rarityLabel:"Commun",mass:1},
 {id:"helium",label:"Hélium",rarity:2,rarityLabel:"Peu commun",mass:2},
 {id:"xenon",label:"Xénon",rarity:3,rarityLabel:"Rare",mass:3},
 {id:"aether-gas",label:"Gaz éthérique",rarity:4,rarityLabel:"Très rare",mass:4}
].map(Object.freeze));
export function getCargoType(id){return getResourceType(id)||GAS_TYPES.find(g=>g.id===id)||null;}
const placements=[{x:1000,y:1580,r:25,type:"ferrite"},{x:1510,y:1920,r:36,type:"cobalt"},{x:850,y:2130,r:18,type:"silica"},{x:1340,y:2250,r:29,type:"aetherite"}];
export function getResourceType(id){return RESOURCE_TYPES.find(r=>r.id===id)||null;}
export function createDeposits(types=["ferrite","cobalt"]){
 if(!Array.isArray(types)||types.length<1||types.length>2||new Set(types).size!==types.length||types.some(id=>!getResourceType(id)))throw new RangeError("Un secteur doit contenir un ou deux minerais valides");
 return placements.map((p,i)=>{const type=getResourceType(types[i%types.length]);return {...p,type:type.id,id:"deposit-"+(i+1),scanned:false,generation:0,remaining:type.stock,initial:type.stock};});
}
export function depositVisible(d,camera,w,h,margin=24){const r=d.r+margin;return d.x+r>=camera.x&&d.x-r<=camera.x+w&&d.y+r>=camera.y&&d.y-r<=camera.y+h;}
