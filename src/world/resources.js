// Volumes in m³; the cargo engine uses integer hundredths of m³.
export const RESOURCE_TYPES=Object.freeze([
 {id:"ferrite",label:"Ferrite",color:"#c38c5d",rarity:1,rarityLabel:"Commun",volume:.10,price:8,stock:18},
 {id:"cobalt",label:"Cobalt",color:"#72b5ef",rarity:2,rarityLabel:"Peu commun",volume:.20,price:20,stock:15},
 {id:"silica",label:"Silice",color:"#c8d6a8",rarity:3,rarityLabel:"Rare",volume:.30,price:48,stock:12},
 {id:"aetherite",label:"Aéthérite",color:"#c49aee",rarity:4,rarityLabel:"Très rare",volume:.40,price:100,stock:9},
 {id:"noctyrite",label:"Noctyrite",color:"#ff9360",rarity:5,rarityLabel:"Épique",volume:.60,price:210,stock:7},
 {id:"vesperite",label:"Vespérite",color:"#8df8e8",rarity:6,rarityLabel:"Légendaire",volume:1.00,price:450,stock:5}
].map(Object.freeze));
export const GAS_TYPES=Object.freeze([
 {id:"hydrogen",label:"Hydrogène",rarity:1,rarityLabel:"Commun",volume:.02},
 {id:"helium",label:"Hélium",rarity:2,rarityLabel:"Peu commun",volume:.04},
 {id:"xenon",label:"Xénon",rarity:3,rarityLabel:"Rare",volume:.06},
 {id:"aether-gas",label:"Gaz éthérique",rarity:4,rarityLabel:"Très rare",volume:.08},
 {id:"nebulium",label:"Nébulium",rarity:5,rarityLabel:"Épique",volume:.12},
 {id:"umbrium",label:"Umbrium",rarity:6,rarityLabel:"Légendaire",volume:.20}
].map(Object.freeze));
export const VOLUME_SCALE=100;
export function volumeUnits(type){return Math.round(type.volume*VOLUME_SCALE);}
export function formatVolume(units){return (units/VOLUME_SCALE).toFixed(2).replace(".",",");}
export function getCargoType(id){return getResourceType(id)||GAS_TYPES.find(g=>g.id===id)||null;}
const placements=[{x:1000,y:1580,r:25,type:"ferrite"},{x:1510,y:1920,r:36,type:"cobalt"},{x:850,y:2130,r:18,type:"silica"},{x:1340,y:2250,r:29,type:"aetherite"}];
export function getResourceType(id){return RESOURCE_TYPES.find(r=>r.id===id)||null;}
export function createDeposits(types=["ferrite","cobalt"]){
 if(!Array.isArray(types)||types.length<1||types.length>2||new Set(types).size!==types.length||types.some(id=>!getResourceType(id)))throw new RangeError("Un secteur doit contenir un ou deux minerais valides");
 return placements.map((p,i)=>{const type=getResourceType(types[i%types.length]);return {...p,type:type.id,id:"deposit-"+(i+1),scanned:false,generation:0,remaining:type.stock,initial:type.stock};});
}
export function depositVisible(d,camera,w,h,margin=24){const r=d.r+margin;return d.x+r>=camera.x&&d.x-r<=camera.x+w&&d.y+r>=camera.y&&d.y-r<=camera.y+h;}
