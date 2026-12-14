import {drawUnknownContact} from "./unknown-contact.js";
import {STATION_TYPES,stationVisible} from "../world/stations.js";
import {HUB_SPRITES,stationSpriteId} from "../world/station-skins.js";
const ROOT=new URL("../../assets/stations/",import.meta.url);
const ready=(img,id)=>{const size=id.startsWith("hubs/")?256:128;return !!img&&img.complete&&img.naturalWidth===size&&img.naturalHeight===size;};
export function createStationRenderer(canvas,world){
 const images=new Map([...STATION_TYPES.map(type=>type.id),...HUB_SPRITES].map(id=>{const img=new Image();img.decoding="async";return [id,img];}));
 const status=()=>{canvas.dataset.stations=[...images].every(([id,img])=>ready(img,id))?"ready":[...images].some(([id,img])=>img.complete&&img.src&&!ready(img,id))?"fallback":"loading";};
 canvas.dataset.stations="loading";
 for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,camera,width,height){
 const visible=world.stations.filter(st=>stationVisible(st,camera,width,height));let drawn=0;
 for(const st of visible){if(!st.scanned){drawUnknownContact(ctx,st);continue;}let id=stationSpriteId(st,world.sectorId),img=images.get(id);if(!ready(img,id)){id=st.type;img=images.get(id);}if(ready(img,id)){ctx.drawImage(img,Math.round(st.x-st.size/2),Math.round(st.y-st.size/2),st.size,st.size);drawn++;}
 else {ctx.fillStyle="#182c40";ctx.strokeStyle="#60E1FF";ctx.fillRect(st.x-20,st.y-20,40,40);ctx.strokeRect(st.x-20,st.y-20,40,40);}}
 canvas.dataset.stationSprites=String(drawn);return visible;
 }};
}
