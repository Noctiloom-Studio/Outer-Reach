import {RESOURCE_TYPES,getResourceType,volumeUnits} from "../world/resources.js";
import {cargoFit} from "./mining.js";
import {dockedStation} from "./station-services.js";
export function stationStock(world,create=false){
 const s=dockedStation(world);if(!s)return null;
 const stores=world.player.hangar.warehouses,key=world.sectorId+"/"+s.id;
 if(!Object.hasOwn(stores,key)){if(!create)return null;stores[key]=Object.fromEntries(RESOURCE_TYPES.map(t=>[t.id,0]));}
 return stores[key];
}
export function moveOre(world,id,amount,deposit=true){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};
 if(!getResourceType(id)||!Number.isSafeInteger(amount)||amount<=0)return {ok:false,reason:"quantity"};
 const cargo=world.player.cargo,stock=stationStock(world,true),from=deposit?cargo.items:stock,to=deposit?stock:cargo.items;
 if(!Number.isSafeInteger(from[id])||from[id]<amount)return {ok:false,reason:"quantity"};
 if(!deposit&&cargoFit(cargo,id)<amount)return {ok:false,reason:"cargo"};
 if(!Number.isSafeInteger(to[id]+amount))return {ok:false,reason:"overflow"};
 from[id]-=amount;to[id]+=amount;return {ok:true,reason:deposit?"deposited":"withdrawn"};
}
export function recipeReadiness(world,recipe){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};
 if(!recipe)return {ok:false,reason:"unknown"};
 const stock=stationStock(world);
 if(Object.entries(recipe).some(([id,n])=>(stock?.[id]||0)<n))return {ok:false,reason:"materials"};
 return {ok:true,reason:"ready"};
}
export function consumeRecipe(world,recipe){
 const r=recipeReadiness(world,recipe);if(!r.ok)return r;
 const stock=stationStock(world);for(const [id,n] of Object.entries(recipe))stock[id]-=n;
 return {ok:true,reason:"crafted"};
}
export function stockVolume(stock){return RESOURCE_TYPES.reduce((sum,t)=>sum+(stock?.[t.id]||0)*volumeUnits(t),0);}
