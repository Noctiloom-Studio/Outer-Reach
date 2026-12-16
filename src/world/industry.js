import {FLEET_ART} from "./fleet-art.js";
import {RAW_TYPES,CARGO_TYPES,REFINED_TYPES,COMPONENT_TYPES,getCargoType} from "./resources.js";
// Provisional ship/module costs; alternative process routes use gas and science data.
const ore=(ferrite,cobalt=0,silica=0,aetherite=0,noctyrite=0,vesperite=0)=>Object.freeze(Object.fromEntries(Object.entries({ferrite,cobalt,silica,aetherite,noctyrite,vesperite}).filter(([,n])=>n>0)));
const recipes={
 astrion:[null,ore(42,14,8),ore(150,45,24,10,5),ore(480,140,80,32,20,8)],
 karvex:[ore(12),ore(48,18,6),ore(180,60,20,8,6),ore(600,180,64,28,24,8)],
 meridian:[ore(18,3),ore(72,20,8),ore(270,75,30,10,7),ore(900,220,96,36,26,10)],
 vanth:[ore(10,4),ore(40,20,8),ore(150,70,26,12,9),ore(500,210,84,40,30,12)]
};
export const RAW_SHIP_COSTS=Object.freeze(Object.fromEntries(FLEET_ART.filter(a=>a.profileId!=="pathfinder").map(a=>[a.profileId,recipes[a.corp][["S","M","L","XL"].indexOf(a.grade)]])));
export const RAW_MODULE_COSTS=Object.freeze({"scanner-i":ore(6),"extractor-i":ore(8,2),"cargo-i":ore(10,2)});

const freeze=Object.freeze;
export {REFINED_TYPES,COMPONENT_TYPES};
export const INDUSTRY_ITEMS=CARGO_TYPES;
export function getIndustryItem(id){return INDUSTRY_ITEMS.find(t=>t.id===id)||null;}
const recipe=(id,inputs,kind)=>freeze({id,inputs:freeze(inputs),kind});
export const REFINING_RECIPES=freeze(REFINED_TYPES.map(t=>recipe(t.id,{[t.ore]:1},"refining")));
export const ASSEMBLY_RECIPES=freeze([
 recipe("hull-plate",{"refined-ferrite":2},"assembly"),
 recipe("control-circuit",{"refined-cobalt":1},"assembly"),
 recipe("optical-array",{"refined-silica":1},"assembly"),
 recipe("energy-cell",{"refined-aetherite":1},"assembly"),
 recipe("sensor-core",{"control-circuit":1,"optical-array":1},"assembly"),
 recipe("extraction-head",{"hull-plate":1,"control-circuit":1},"assembly"),
 recipe("cargo-frame",{"hull-plate":2,"control-circuit":1},"assembly"),
 recipe("defense-unit",{"hull-plate":1,"control-circuit":2},"assembly"),
 recipe("propulsion-coupler",{"energy-cell":1,"xenon":2,"aether-gas":2},"assembly"),
 recipe("alloy-brace",{"hull-plate":2,"refined-noctyrite":1,"nebulium":2},"assembly"),
 recipe("density-core",{"energy-cell":1,"refined-vesperite":1,"umbrium":2},"assembly")
]);
// Alternative recipes consume different inputs, but produce the same existing cargo item.
export const ALTERNATIVE_RECIPES=freeze([
 freeze({...recipe("energy-cell-gas",{"hydrogen":20,"helium":20,"refined-ferrite":4},"assembly"),output:"energy-cell",label:"Synthèse gazeuse"}),
 freeze({...recipe("optical-array-science",{"scientific-data":1,"refined-ferrite":3},"assembly"),output:"optical-array",label:"Étalonnage scientifique"})
]);
export const PROCESS_RECIPES=freeze([...REFINING_RECIPES,...ASSEMBLY_RECIPES,...ALTERNATIVE_RECIPES]);
export function getProcessRecipe(id){return PROCESS_RECIPES.find(p=>p.id===id)||null;}
function industrialCost(raw){
 const out={};const add=(id,n)=>{if(n>0)out[id]=n;};
 add("hull-plate",Math.floor((raw.ferrite||0)/2));add("refined-ferrite",(raw.ferrite||0)%2);
 add("control-circuit",raw.cobalt||0);add("optical-array",raw.silica||0);add("energy-cell",raw.aetherite||0);
 add("refined-noctyrite",raw.noctyrite||0);add("refined-vesperite",raw.vesperite||0);
 return freeze(out);
}
const convert=raw=>freeze(Object.fromEntries(Object.entries(raw).map(([id,cost])=>[id,industrialCost(cost)])));
export const SHIP_RECIPES=convert(RAW_SHIP_COSTS),MODULE_RECIPES=convert(RAW_MODULE_COSTS);
export function rawEquivalent(cost){
 const total={};
 function expand(id,n){if(RAW_TYPES.some(t=>t.id===id)||getCargoType(id)?.kind==="data"){total[id]=(total[id]||0)+n;return;}const p=getProcessRecipe(id);if(!p)throw new RangeError("Unknown industrial item: "+id);for(const [k,v] of Object.entries(p.inputs))expand(k,v*n);}
 for(const [id,n] of Object.entries(cost||{}))expand(id,n);
 return total;
}
