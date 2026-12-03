export const RADAR_RANGE=600;
export function radarPoint(player,target,range=RADAR_RANGE){
 if(!Number.isFinite(range)||range<=0)return null;
 const x=target.x-player.x,y=target.y-player.y;
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)>range)return null;
 return {left:50+x/range*42,top:50+y/range*42};
}
export function displayPercent(value,max=100){
 return Number.isFinite(value)&&Number.isFinite(max)&&max>0?Math.round(Math.max(0,Math.min(1,value/max))*100):0;
}
export function createHudState(){
 return {hull:100,shield:100,cargo:0,energy:100,markers:true,scanSerial:0,flightTested:false};
}
