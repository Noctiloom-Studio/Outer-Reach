import {recordQualification} from "./qualifications.js";
import {stationSupports} from "../world/sector-layout.js";
import {cargoUsed,stopMining} from "./mining.js";
import {CARGO_TYPES,getCargoType,volumeUnits} from "../world/resources.js";
export const DOCK_MARGIN=65,DOCK_MAX_SPEED=30,UNDOCK_MARGIN=85;
export const RESOURCE_PRICES=Object.freeze(Object.fromEntries(CARGO_TYPES.map(t=>[t.id,t.price])));
export function createStationState(){return {stationId:null};}
export function dockedStation(world){return world.stations.find(s=>s.id===world.docking.stationId)||null;}
export function dockingReadiness(world){
 if(world.docking.stationId)return {ok:false,reason:"docked",station:dockedStation(world)};
 const p=world.player;let station=null,distance=Infinity;
 for(const s of world.stations){const d=Math.hypot(s.x-p.x,s.y-p.y)-s.size/2;if(d<distance){station=s;distance=d;}}
 if(!station||distance>DOCK_MARGIN)return {ok:false,reason:"distance",station,distance};
 if(!station.scanned)return {ok:false,reason:"scan",station,distance};
 if(!Number.isFinite(Math.hypot(p.vx,p.vy))||Math.hypot(p.vx,p.vy)>DOCK_MAX_SPEED)return {ok:false,reason:"speed",station,distance};
 return {ok:true,reason:"ready",station,distance};
}
export function dock(world){
 const r=dockingReadiness(world);if(!r.ok)return r;
 stopMining(world);world.docking.stationId=r.station.id;world.player.vx=0;world.player.vy=0;
 return r;
}
export function undock(world){
 const station=dockedStation(world);if(!station)return {ok:false,reason:"not-docked"};
 // Keep the original approach position; do not teleport through nearby objects.
 world.docking.stationId=null;world.player.vx=0;world.player.vy=0;
 return {ok:true,station};
}
export function saleQuote(world,id,amount){
 const price=RESOURCE_PRICES[id],cargo=world.player.cargo;
 if(!getCargoType(id)||!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(price)||!Number.isSafeInteger(cargo.items[id])||amount>cargo.items[id])return null;
 const value=price*amount;return Number.isSafeInteger(value)?{id,amount,value}:null;
}
export function sellResource(world,id,amount){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};if(!stationSupports(dockedStation(world),"market"))return {ok:false,reason:"service"};
 const quote=saleQuote(world,id,amount);if(!quote)return {ok:false,reason:"quantity"};
 const balance=world.player.credits+quote.value;if(!Number.isSafeInteger(balance))return {ok:false,reason:"overflow"};
 world.player.cargo.items[id]-=amount;world.player.credits=balance;recordQualification(world.player,"soldVolume",amount*volumeUnits(getCargoType(id)));return {ok:true,...quote};
}
export function sellAll(world){
 if(!dockedStation(world))return {ok:false,reason:"not-docked"};if(!stationSupports(dockedStation(world),"market"))return {ok:false,reason:"service"};
 const cargo=world.player.cargo,quotes=[];
 for(const type of CARGO_TYPES){const qty=cargo.items[type.id]??0;if(qty===0)continue;const q=saleQuote(world,type.id,qty);if(!q)return {ok:false,reason:"quantity"};quotes.push(q);}
 if(!quotes.length)return {ok:false,reason:"empty"};
 const value=quotes.reduce((sum,q)=>sum+q.value,0),amount=quotes.reduce((sum,q)=>sum+q.amount,0),balance=world.player.credits+value;
 if(!Number.isSafeInteger(value)||!Number.isSafeInteger(amount)||!Number.isSafeInteger(balance))return {ok:false,reason:"overflow"};
 for(const q of quotes)cargo.items[q.id]-=q.amount;
 world.player.credits=balance;recordQualification(world.player,"soldVolume",quotes.reduce((sum,q)=>sum+q.amount*volumeUnits(getCargoType(q.id)),0));return {ok:true,amount,value};
}
export function stationMessage(reason){return ({scan:"Scannez les contacts avant d’amarrer",distance:"Approchez d’une station",speed:"Ralentissez pour amarrer",docked:"Déjà amarré","not-docked":"Amarrage nécessaire",empty:"Soute vide",quantity:"Quantité indisponible",overflow:"Solde maximal atteint",service:"Ce service est réservé aux hubs commerciaux"})[reason]||"Service indisponible";}
