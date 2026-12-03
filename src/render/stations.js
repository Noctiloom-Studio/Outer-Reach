import {drawUnknownContact} from "./unknown-contact.js";
import {STATION_TYPES,stationVisible} from "../world/stations.js";
const ROOT=new URL("../../assets/stations/",import.meta.url);
const ready=img=>img.complete&&img.naturalWidth===128&&img.naturalHeight===128;
export function createStationRenderer(canvas,world){
 const images=new Map(STATION_TYPES.map(type=>{const img=new Image();img.decoding="async";return [type.id,img];}));
 const status=()=>{canvas.dataset.stations=[...images.values()].every(ready)?"ready":[...images.values()].some(i=>i.complete&&i.src&&!ready(i))?"fallback":"loading";};
 canvas.dataset.stations="loading";
 for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,camera,width,height){
 const visible=world.stations.filter(st=>stationVisible(st,camera,width,height));let drawn=0;
 for(const st of visible){if(!st.scanned){drawUnknownContact(ctx,st);continue;}const img=images.get(st.type);if(ready(img)){ctx.drawImage(img,Math.round(st.x-st.size/2),Math.round(st.y-st.size/2),st.size,st.size);drawn++;}
 else {ctx.fillStyle="#182c40";ctx.strokeStyle="#60E1FF";ctx.fillRect(st.x-20,st.y-20,40,40);ctx.strokeRect(st.x-20,st.y-20,40,40);}}
 canvas.dataset.stationSprites=String(drawn);return visible;
 }};
}
