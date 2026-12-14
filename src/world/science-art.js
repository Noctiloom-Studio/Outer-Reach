import {scienceSiteType} from "./science-sites.js";
export const SCIENCE_TILE=256;
export const SCIENCE_ART_TYPES=Object.freeze(["wreck","anomaly","gravimetric","lost-probe"]);
export function scienceTile(site){
 const kind=scienceSiteType(site)?.id,i=SCIENCE_ART_TYPES.indexOf(kind);
 return i<0?null:{kind,x:i%2*SCIENCE_TILE,y:Math.floor(i/2)*SCIENCE_TILE,size:SCIENCE_TILE};
}
export function scienceOpacity(site,seconds=0,reduced=false){
 if(site.type!=="anomaly")return 1;
 if(site.explored)return .36;
 return reduced?1:.95+.05*Math.sin(seconds*1.1+(site.x||0)*.013);
}
