import {drawUnknownContact} from "./unknown-contact.js";
import {STRUCTURE_TYPES,structureVisible} from "../world/structures.js";
const ROOT=new URL("../../assets/structures/",import.meta.url);
const ready=img=>img.complete&&img.naturalWidth===128&&img.naturalHeight===128;
export function createStructureRenderer(canvas,world){
 const images=new Map(STRUCTURE_TYPES.map(type=>{const img=new Image();img.decoding="async";return [type.id,img];}));
 const status=()=>{canvas.dataset.structures=[...images.values()].every(ready)?"ready":[...images.values()].some(i=>i.complete&&i.src&&!ready(i))?"fallback":"loading";};
 canvas.dataset.structures="loading";for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,c,w,h){
 const visible=world.structures.filter(s=>structureVisible(s,c,w,h));let drawn=0;
 for(const s of visible){if(!s.scanned){drawUnknownContact(ctx,s);continue;}const img=images.get(s.type),r=s.size/2;if(img&&ready(img)){ctx.drawImage(img,Math.round(s.x-r),Math.round(s.y-r),s.size,s.size);drawn++;}
 else {ctx.strokeStyle=s.color;ctx.lineWidth=2;ctx.strokeRect(s.x-r*.65,s.y-r*.65,r*1.3,r*1.3);ctx.lineWidth=1;}}
 canvas.dataset.structureSprites=String(drawn);return visible;
 }};
}
