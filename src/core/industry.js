import {stationSupports} from "../world/sector-layout.js";
import {RAW_TYPES,getCargoType,volumeUnits} from "../world/resources.js";
import {INDUSTRY_ITEMS,getIndustryItem,getProcessRecipe} from "../world/industry.js";
import {cargoFit} from "./mining.js";
import {dockedStation} from "./station-services.js";
export function stationStock(world,create=false){
 const s=dockedStation(world);if(!s)return null;
 const stores=world.player.hangar.warehouses,key=world.sectorId+"/"+s.id;
 if(!Object.hasOwn(stores,key)){if(!create)return null;stores[key]=Object.fromEntries(INDUSTRY_ITEMS.map(t=>[t.id,0]));}
 return stores[key];
}
export function moveCargo(world,id,amount,deposit=true){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};
 if(!getCargoType(id)||!Number.isSafeInteger(amount)||amount<=0)return {ok:false,reason:"quantity"};
 const cargo=world.player.cargo,stock=stationStock(world,true),from=deposit?cargo.items:stock,to=deposit?stock:cargo.items;
 if(!Number.isSafeInteger(from[id]??0)||(from[id]??0)<amount)return {ok:false,reason:"quantity"};
 if(!deposit&&cargoFit(cargo,id)<amount)return {ok:false,reason:"cargo"};
 if(!Number.isSafeInteger(to[id]??0)||(to[id]??0)<0||!Number.isSafeInteger((to[id]??0)+amount))return {ok:false,reason:"overflow"};
 from[id]-=amount;to[id]=(to[id]??0)+amount;return {ok:true,reason:deposit?"deposited":"withdrawn"};
}
export function recipeReadiness(world,recipe){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};
 if(!recipe)return {ok:false,reason:"unknown"};
 if(!Object.keys(recipe).length||Object.entries(recipe).some(([id,n])=>!getIndustryItem(id)||!Number.isSafeInteger(n)||n<=0))return {ok:false,reason:"quantity"};
 const stock=stationStock(world);
 if(Object.entries(recipe).some(([id,n])=>(stock?.[id]||0)<n))return {ok:false,reason:"materials"};
 return {ok:true,reason:"ready"};
}
export function consumeRecipe(world,recipe){
 const r=recipeReadiness(world,recipe);if(!r.ok)return r;
 const stock=stationStock(world);for(const [id,n] of Object.entries(recipe))stock[id]-=n;
 return {ok:true,reason:"crafted"};
}
export function stockVolume(stock){return INDUSTRY_ITEMS.reduce((sum,t)=>sum+(stock?.[t.id]||0)*volumeUnits(t),0);}

export function maxProcessBatches(world,id){
 const p=getProcessRecipe(id),stock=stationStock(world);if(!p||!stock||!stationSupports(dockedStation(world),p.kind))return 0;
 const current=stock[p.output??p.id]??0;if(!Number.isSafeInteger(current)||current<0)return 0;
 return Math.min(Number.MAX_SAFE_INTEGER-current,...Object.entries(p.inputs).map(([key,n])=>Number.isSafeInteger(stock[key])&&stock[key]>=0?Math.floor(stock[key]/n):0));
}
export function processReadiness(world,id,batches=1){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};
 const p=getProcessRecipe(id);if(!p)return {ok:false,reason:"unknown"};if(!stationSupports(dockedStation(world),p.kind))return {ok:false,reason:"service"};
 if(!Number.isSafeInteger(batches)||batches<=0)return {ok:false,reason:"quantity"};
 const inputs=Object.fromEntries(Object.entries(p.inputs).map(([key,n])=>[key,n*batches]));
 if(Object.values(inputs).some(n=>!Number.isSafeInteger(n)))return {ok:false,reason:"overflow"};
 const r=recipeReadiness(world,inputs);if(!r.ok)return r;
 const current=stationStock(world)?.[p.output??p.id]??0;if(!Number.isSafeInteger(current)||current<0||!Number.isSafeInteger(current+batches))return {ok:false,reason:"overflow"};
 return {ok:true,reason:"ready",inputs};
}
// Read-only quote: the actual transaction still rechecks the local warehouse.
export function productionQuote(world,id,batches=1){
 const p=getProcessRecipe(id),ready=processReadiness(world,id,batches),max=maxProcessBatches(world,id);
 const base={ok:ready.ok,reason:ready.reason,max,batches,materials:[],inputVolume:null,outputVolume:null};
 if(!p||!Number.isSafeInteger(batches)||batches<=0)return base;
 const stock=stationStock(world)||{},materials=[];
 for(const [key,n] of Object.entries(p.inputs)){
  const required=n*batches;if(!Number.isSafeInteger(required))return base;
  const available=Number.isSafeInteger(stock[key])&&stock[key]>=0?stock[key]:0;
  materials.push({id:key,required,available,missing:Math.max(0,required-available)});
 }
 const inputVolume=materials.reduce((sum,m)=>sum+m.required*volumeUnits(getIndustryItem(m.id)),0);
 const outputVolume=batches*volumeUnits(getIndustryItem(p.output??p.id));
 return {...base,materials,inputVolume:Number.isSafeInteger(inputVolume)?inputVolume:null,outputVolume:Number.isSafeInteger(outputVolume)?outputVolume:null};
}
export function processMaterials(world,id,batches=1){
 const r=processReadiness(world,id,batches);if(!r.ok)return r;
 const stock=stationStock(world),p=getProcessRecipe(id);
 for(const [key,n] of Object.entries(r.inputs))stock[key]-=n;
 const output=p.output??p.id;stock[output]=(stock[output]??0)+batches;
 return {ok:true,reason:p.kind==="refining"?"refined":"assembled",id:output,amount:batches};
}

// Compatibility alias for previous callers.
export const moveOre=moveCargo;
