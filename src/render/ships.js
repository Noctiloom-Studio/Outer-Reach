import {shipStats} from "../world/ship-config.js";
import {thrustLength} from "./effects-model.js";
import {SHIP_TYPES,SHIP_FRAME,getShipType,shipFrameRect,propulsionLevel} from "../world/ships.js";
const ROOT=new URL("../../assets/ships/",import.meta.url);
const ready=img=>img.complete&&img.naturalWidth===192&&img.naturalHeight===192;
export function createShipRenderer(canvas){
 const images=new Map(SHIP_TYPES.map(type=>{const img=new Image();img.decoding="async";return [type.id,img];}));
 const status=()=>{canvas.dataset.ships=[...images.values()].every(ready)?"ready":[...images.values()].some(i=>i.complete&&i.src&&!ready(i))?"fallback":"loading";};
 canvas.dataset.ships="loading";for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+"-sheet.png",ROOT).href;}status();
 return {draw(ctx,p,time=0,reduced=false){
 const type=getShipType(p.shipType),frame=shipFrameRect(p.heading),power=propulsionLevel(p.vx,p.vy,shipStats(p).speed),img=images.get(type.id),x=Math.round(p.x),y=Math.round(p.y);
 const a=frame.index*Math.PI/8,cos=Math.cos(a),sin=Math.sin(a);
 if(power>0){for(const nozzle of type.nozzles){const n=thrustLength(power,time,reduced);for(let i=0;i<n;i++){const d=15+i,px=Math.round(x+nozzle*cos-d*sin),py=Math.round(y+nozzle*sin+d*cos);ctx.fillStyle=i<n*.35?"#EDF6FF":type.color;ctx.globalAlpha=(1-i/n)*.85;ctx.fillRect(px-1,py-1,3,3);}ctx.globalAlpha=1;}}
 if(ready(img)){ctx.drawImage(img,frame.x,frame.y,SHIP_FRAME,SHIP_FRAME,x-SHIP_FRAME/2,y-SHIP_FRAME/2,SHIP_FRAME,SHIP_FRAME);canvas.dataset.shipDrawn=type.id;}
 else{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle="#376685";ctx.strokeStyle="#60E1FF";ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(12,10);ctx.lineTo(0,6);ctx.lineTo(-12,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();canvas.dataset.shipDrawn="fallback";}
 canvas.dataset.thrustLength=String(thrustLength(power,time,reduced));canvas.dataset.shipFrame=String(frame.index);canvas.dataset.shipPropulsion=power>0?"active":"idle";
 }};
}
