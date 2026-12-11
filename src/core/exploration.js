import {recordQualification} from "./qualifications.js";
import {isScientificSite,scienceSiteType} from "../world/science-sites.js";
import {fleetArt} from "../world/fleet-art.js";
import {getSector} from "../world/sectors.js";
import {getCargoType} from "../world/resources.js";
import {cargoFit,stopMining} from "./mining.js";
import {dockedStation} from "./station-services.js";
export const INVESTIGATE_RANGE=100,INVESTIGATE_SPEED=30;
export {isScientificSite};
export function scientificYield(world){
 const art=fleetArt(world.player.shipType),grade=["S","M","L","XL"].indexOf(art?.grade);
 return 1+Math.max(0,grade)+(art?.corp==="astrion"?2:0)+getSector(world.sectorId).depth;
}
export function investigation(world){
 const p=world.player,target=world.structures.filter(s=>isScientificSite(s)&&s.scanned&&!s.explored).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)||a.id.localeCompare(b.id))[0]||null;
 const distance=target?Math.hypot(target.x-p.x,target.y-p.y):Infinity;
 const variant=scienceSiteType(target),type=variant?.data||"telemetry",amount=scientificYield(world)+(variant?.bonus||0),result={target,distance,type,amount};
 if(world.docking.stationId)return {...result,ok:false,reason:"docked"};
 if(!target||distance>INVESTIGATE_RANGE)return {...result,ok:false,reason:"distance"};
 if(!Number.isFinite(Math.hypot(p.vx,p.vy))||Math.hypot(p.vx,p.vy)>INVESTIGATE_SPEED)return {...result,ok:false,reason:"speed"};
 if(cargoFit(p.cargo,type)<amount)return {...result,ok:false,reason:"cargo"};
 return {...result,ok:true,reason:"ready"};
}
export function investigate(world){
 const r=investigation(world);if(!r.ok)return r;
 const p=world.player,qty=(p.cargo.items[r.type]??0)+r.amount;if(!Number.isSafeInteger(qty))return {...r,ok:false,reason:"overflow"};
 stopMining(world);p.vx=p.vy=0;p.cargo.items[r.type]=qty;r.target.explored=true;recordQualification(p,"investigations",1);
 return {...r,reason:"investigated"};
}
export function investigationMessage(r){
 if(r.ok)return r.reason==="investigated"?r.amount+" u · "+getCargoType(r.type).label+" récupérée(s)":"Prêt : "+r.target.label+" · "+r.amount+" u de données";
 return ({speed:"Ralentissez pour investiguer",cargo:"Soute insuffisante pour les données",distance:"Approchez à 100 u du site identifié",docked:"Quittez la station",overflow:"Limite atteinte"})[r.reason]||"Investigation indisponible";
}
export function analyzeData(world,id,amount){
 if(dockedStation(world)?.type!=="research-array")return {ok:false,reason:"research"};
 const items=world.player.cargo.items;
 if(!["telemetry","wreck-archive"].includes(id)||!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(items[id])||items[id]<amount)return {ok:false,reason:"quantity"};
 const next=(items["scientific-data"]??0)+amount;if(!Number.isSafeInteger(next))return {ok:false,reason:"overflow"};
 // All three data carriers share the same volume; conversion is atomic.
 items[id]-=amount;items["scientific-data"]=next;return {ok:true,reason:"analyzed",amount};
}
export function scienceLog(world){
 return Object.values(world.sectors).flatMap(s=>s.structures.filter(x=>isScientificSite(x)&&(x.scanned||x.generation>0)).map(x=>({sector:s.label,label:x.label,explored:!!x.explored,scanned:!!x.scanned,count:(x.generation||0)+(x.explored?1:0)})));
}
