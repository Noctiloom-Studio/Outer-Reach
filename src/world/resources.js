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
 {id:"hydrogen",label:"Hydrogène",rarity:1,rarityLabel:"Commun",volume:.02,color:"#85C8E8",price:1,stock:30,kind:"gas"},
 {id:"helium",label:"Hélium",rarity:2,rarityLabel:"Peu commun",volume:.04,color:"#F2CF8A",price:3,stock:26,kind:"gas"},
 {id:"xenon",label:"Xénon",rarity:3,rarityLabel:"Rare",volume:.06,color:"#A9A2EE",price:8,stock:22,kind:"gas"},
 {id:"aether-gas",label:"Gaz éthérique",rarity:4,rarityLabel:"Très rare",volume:.08,color:"#E39BE5",price:18,stock:18,kind:"gas"},
 {id:"nebulium",label:"Nébulium",rarity:5,rarityLabel:"Épique",volume:.12,color:"#F19C70",price:40,stock:14,kind:"gas"},
 {id:"umbrium",label:"Umbrium",rarity:6,rarityLabel:"Légendaire",volume:.20,color:"#88DABF",price:85,stock:10,kind:"gas"}
].map(Object.freeze));
export const VOLUME_SCALE=100;
export function volumeUnits(type){return Math.round(type.volume*VOLUME_SCALE);}
export function formatVolume(units){return (units/VOLUME_SCALE).toFixed(2).replace(".",",");}
export function getCargoType(id){return CARGO_TYPES.find(t=>t.id===id)||null;}
const placements=[{x:1000,y:1580,r:25,type:"ferrite"},{x:1510,y:1920,r:36,type:"cobalt"},{x:850,y:2130,r:18,type:"silica"},{x:1340,y:2250,r:29,type:"aetherite"}];
export function getResourceType(id){return RESOURCE_TYPES.find(r=>r.id===id)||null;}
export function createDeposits(types=["ferrite","cobalt"]){
 if(!Array.isArray(types)||types.length<1||types.length>2||new Set(types).size!==types.length||types.some(id=>!getResourceType(id)))throw new RangeError("Un secteur doit contenir un ou deux minerais valides");
 return placements.map((p,i)=>{const type=getResourceType(types[i%types.length]);return {...p,type:type.id,id:"deposit-"+(i+1),scanned:false,generation:0,remaining:type.stock,initial:type.stock};});
}
export const GAS_VISUAL_SCALE=1.65;
export function depositVisible(d,camera,w,h,margin=24){const r=d.r*(d.kind==="gas"?GAS_VISUAL_SCALE/.90:1)+margin;return d.x+r>=camera.x&&d.x-r<=camera.x+w&&d.y+r>=camera.y&&d.y-r<=camera.y+h;}

export const RAW_TYPES=Object.freeze([...RESOURCE_TYPES,...GAS_TYPES]);
export function getGasType(id){return GAS_TYPES.find(t=>t.id===id)||null;}
export function createGasClouds(types){
 if(!Array.isArray(types)||types.length!==2||new Set(types).size!==2||types.some(id=>!getGasType(id)))throw new RangeError("Deux gaz distincts par secteur");
 return types.map((id,i)=>{const t=getGasType(id),[x,y]=[[650,1150],[2100,3150]][i];return {id:"gas-"+(i+1),kind:"gas",type:id,x,y,r:42,scanned:false,generation:0,remaining:t.stock,initial:t.stock};});
}
export function allDeposits(world){return [...world.rocks,...(world.gasClouds||[])];}
export function resourceIcon(type){return "hd/"+type.id+".png";}

 // Shared catalogue: all transportable goods use integer hundredths of m³.
export const REFINED_TYPES=Object.freeze(RESOURCE_TYPES.map(t=>Object.freeze({id:"refined-"+t.id,label:t.label+" (raffiné)",volume:t.volume,ore:t.id,price:Math.ceil(t.price*1.2),kind:"refined",color:t.color})));
export const COMPONENT_TYPES=Object.freeze([{"id":"hull-plate","label":"Plaque structurelle","volume":0.2,"price":24,"color":"#aebac7","kind":"component"},{"id":"control-circuit","label":"Circuit de contrôle","volume":0.2,"price":30,"color":"#72b5ef","kind":"component"},{"id":"optical-array","label":"Bloc optique","volume":0.3,"price":72,"color":"#c8d6a8","kind":"component"},{"id":"energy-cell","label":"Cellule énergétique","volume":0.4,"price":150,"color":"#c49aee","kind":"component"},{"id":"sensor-core","label":"Cœur de capteurs","volume":0.45,"price":120,"color":"#63dbe9","kind":"component"},{"id":"extraction-head","label":"Tête d’extraction","volume":0.35,"price":65,"color":"#ffc35e","kind":"component"},{"id":"cargo-frame","label":"Châssis de fret","volume":0.5,"price":92,"color":"#64b6c4","kind":"component"},{"id":"defense-unit","label":"Unité de défense","volume":0.5,"price":100,"color":"#ed6a7c","kind":"component"},{"id":"propulsion-coupler","label":"Coupleur de propulsion","volume":0.55,"price":240,"color":"#a6a2ee","kind":"component"},{"id":"alloy-brace","label":"Renfort d’alliage","volume":0.9,"price":450,"color":"#f19c70","kind":"component"},{"id":"density-core","label":"Noyau haute densité","volume":1.4,"price":1000,"color":"#88dabf","kind":"component"}].map(Object.freeze));
export const DATA_TYPES=Object.freeze([
 {id:"telemetry",label:"Télémétrie brute",volume:.05,price:12,kind:"data",color:"#9ed8f1"},
 {id:"wreck-archive",label:"Archives récupérées",volume:.05,price:18,kind:"data",color:"#d4be91"},
 {id:"scientific-data",label:"Données scientifiques",volume:.05,price:32,kind:"data",color:"#baa4f6"}
].map(Object.freeze));
export const CARGO_TYPES=Object.freeze([...RAW_TYPES,...REFINED_TYPES,...COMPONENT_TYPES,...DATA_TYPES]);
export const CARGO_GROUPS=Object.freeze([
 {label:"Minerais",items:RESOURCE_TYPES},{label:"Gaz",items:GAS_TYPES},{label:"Matériaux raffinés",items:REFINED_TYPES},{label:"Composants",items:COMPONENT_TYPES},{label:"Données",items:DATA_TYPES}
].map(Object.freeze));
