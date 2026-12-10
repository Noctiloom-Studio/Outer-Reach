import {shipStats} from "../world/ship-config.js";
import {thrustLength} from "./effects-model.js";
import {SHIP_TYPES,SHIP_FRAME,getShipType,shipFrameRect,propulsionLevel} from "../world/ships.js";
import {FLEET_ART_ENABLED,FLEET_ART,activeFleetArt,atlasReady,nozzleOffsets} from "../world/fleet-art.js";
const ROOT=new URL("../../assets/ships/",import.meta.url);
export function createShipRenderer(canvas){
 const images=new Map(),official=new Map();
 const ready=img=>atlasReady(img,SHIP_FRAME);
 const initial=FLEET_ART_ENABLED?FLEET_ART.filter(a=>a.grade==="S"):[];
 function status(){
  const required=[...images.values()].map(img=>[img,SHIP_FRAME]).concat(initial.map(a=>[official.get(a.id),a.cellSize]));
  canvas.dataset.ships=required.every(([img,size])=>atlasReady(img,size))?"ready":required.some(([img,size])=>img?.complete&&img.src&&!atlasReady(img,size))?"fallback":"loading";
 }
 function load(path){const img=new Image();img.decoding="async";img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(path,ROOT).href;return img;}
 function officialImage(art){if(!art)return null;if(!official.has(art.id))official.set(art.id,load("fleet/"+art.atlas));return official.get(art.id);}
 for(const type of SHIP_TYPES)images.set(type.id,load(type.id+"-sheet.png"));
 for(const art of initial)officialImage(art);
 status();
 return {draw(ctx,p,time=0,reduced=false){
 const type=getShipType(p.shipType),art=activeFleetArt(p),asset=officialImage(art),useOfficial=!!art&&atlasReady(asset,art.cellSize);
 const cell=useOfficial?art.cellSize:SHIP_FRAME,drawSize=useOfficial?art.drawSize:SHIP_FRAME,frame=shipFrameRect(p.heading,cell),power=propulsionLevel(p.vx,p.vy,shipStats(p).speed),img=images.get(type.id)||images.get(FLEET_ART.find(a=>a.corp===art?.corp&&a.grade==="S")?.profileId)||images.get("pathfinder"),x=Math.round(p.x),y=Math.round(p.y);
 const a=frame.index*Math.PI/8,cos=Math.cos(a),sin=Math.sin(a);
 const ports=useOfficial?nozzleOffsets(art,a):type.nozzles.map(n=>[n*cos-15*sin,n*sin+15*cos]);
 const length=thrustLength(power,time,reduced),n=Math.round(length*(useOfficial?Math.min(1.7,drawSize/48):1));
 if(n>0){ctx.save();for(const [dx,dy] of ports)for(let i=0;i<n;i++){
  const px=Math.round(x+dx-i*sin),py=Math.round(y+dy+i*cos);
  ctx.fillStyle=i<n*.3?"#EDF6FF":useOfficial?art.color:type.color;
  ctx.globalAlpha=(1-i/n)*.75;ctx.fillRect(px-1,py-1,3,3);
 }ctx.restore();}
 if(useOfficial||ready(img)){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(useOfficial?asset:img,frame.x,frame.y,cell,cell,x-drawSize/2,y-drawSize/2,drawSize,drawSize);ctx.restore();canvas.dataset.shipDrawn=type.id;canvas.dataset.shipArt=useOfficial?art.id:"legacy";}
 else{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle="#376685";ctx.strokeStyle="#60E1FF";ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(12,10);ctx.lineTo(0,6);ctx.lineTo(-12,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();canvas.dataset.shipDrawn="fallback";canvas.dataset.shipArt="fallback";}
 canvas.dataset.shipDrawSize=String(drawSize);canvas.dataset.shipNozzles=String(ports.length);canvas.dataset.thrustLength=String(n);canvas.dataset.shipFrame=String(frame.index);canvas.dataset.shipPropulsion=power>0?"active":"idle";
 }};
}
