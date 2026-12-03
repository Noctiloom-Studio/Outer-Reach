import {drawUnknownContact} from "./unknown-contact.js";
import {RESOURCE_TYPES,depositVisible} from "../world/resources.js";
const ROOT=new URL("../../assets/resources/deposits/",import.meta.url);
const ready=img=>img.complete&&img.naturalWidth===96&&img.naturalHeight===96;
export function createResourceRenderer(canvas,world){
 const images=new Map(RESOURCE_TYPES.map(type=>{const img=new Image();img.decoding="async";return [type.id,img];}));
 const status=()=>{canvas.dataset.resources=[...images.values()].every(ready)?"ready":[...images.values()].some(i=>i.complete&&i.src&&!ready(i))?"fallback":"loading";};
 canvas.dataset.resources="loading";for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,camera,width,height){
 const visible=world.rocks.filter(d=>depositVisible(d,camera,width,height));let drawn=0;
 for(const d of visible){if(d.remaining<=0)continue;if(!d.scanned){drawUnknownContact(ctx,d);continue;}ctx.save();if(d.remaining===0)ctx.globalAlpha=.35;const img=images.get(d.type);const size=Math.round(d.r*2/.86);if(img&&ready(img)){ctx.drawImage(img,Math.round(d.x-size/2),Math.round(d.y-size/2),size,size);drawn++;}
 else {ctx.fillStyle="#354358";ctx.strokeStyle="#72869a";ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,b=d.r*(i%2?.83:1),x=d.x+Math.round(Math.cos(a)*b),y=d.y+Math.round(Math.sin(a)*b);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();}
 canvas.dataset.depositSprites=String(drawn);return visible;
 }};
}
