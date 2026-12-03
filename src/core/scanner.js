import {SCAN_RADIUS,scanDeposits} from "./mining.js";
export function scanContacts(world){
 if(world.docking.stationId)return {found:0,newly:0,deposits:0};
 const deposits=scanDeposits(world);let found=deposits.found,newly=deposits.newly;
 for(const object of [...world.stations,...world.structures]){
  if(Math.hypot(object.x-world.player.x,object.y-world.player.y)>SCAN_RADIUS)continue;
  found++;if(!object.scanned){object.scanned=true;newly++;}
 }
 return {found,newly,deposits:deposits.found};
}
