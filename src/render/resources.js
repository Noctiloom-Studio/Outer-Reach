import {drawUnknownContact} from "./unknown-contact.js";
import {RESOURCE_TYPES,depositVisible,allDeposits,getGasType,GAS_VISUAL_SCALE} from "../world/resources.js";
import {asteroidTile} from "../world/asteroid-art.js";
import {gasTile,gasAppearance} from "../world/gas-art.js";
const ROOT=new URL("../../assets/resources/deposits/",import.meta.url);
const ready=(img,id)=>!!img&&img.complete&&img.naturalWidth===(id==="gas-atlas-hd"?576:id==="atlas-hd"?384:96)&&img.naturalHeight===(id==="gas-atlas-hd"?384:id==="atlas-hd"?768:96);
export function createResourceRenderer(canvas,world){
 const images=new Map([...RESOURCE_TYPES.map(type=>type.id),"atlas-hd","gas-atlas-hd"].map(id=>{const img=new Image();img.decoding="async";return [id,img];}));
 const status=()=>{canvas.dataset.resources=[...images].every(([id,img])=>ready(img,id))?"ready":[...images].some(([id,img])=>img.complete&&img.src&&!ready(img,id))?"fallback":"loading";};
 canvas.dataset.resources="loading";for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,camera,width,height){
 const visible=allDeposits(world).filter(d=>depositVisible(d,camera,width,height));let drawn=0,gases=0;const drawnTiles=[],drawnGas=[];const seconds=performance.now()/1000,reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??false;
 for(const d of visible){if(d.remaining<=0)continue;if(!d.scanned){drawUnknownContact(ctx,d);continue;}ctx.save();if(d.kind==="gas"){const atlas=images.get("gas-atlas-hd"),tile=gasTile(d.type);if(tile&&ready(atlas,"gas-atlas-hd")){drawGasHD(ctx,d,atlas,tile,seconds,reduced);drawnGas.push(d.type);}else drawGas(ctx,d);gases++;ctx.restore();continue;}if(d.remaining===0)ctx.globalAlpha=.35;const img=images.get(d.type);const size=Math.round(d.r*2/.86);const tile=asteroidTile(d),atlas=images.get("atlas-hd");if(tile&&ready(atlas,"atlas-hd")){ctx.drawImage(atlas,tile.x,tile.y,tile.size,tile.size,Math.round(d.x-size/2),Math.round(d.y-size/2),size,size);drawn++;drawnTiles.push(d.type+":"+tile.x/tile.size);}else if(ready(img,d.type)){ctx.drawImage(img,Math.round(d.x-size/2),Math.round(d.y-size/2),size,size);drawn++;}
 else {ctx.fillStyle="#354358";ctx.strokeStyle="#72869a";ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,b=d.r*(i%2?.83:1),x=d.x+Math.round(Math.cos(a)*b),y=d.y+Math.round(Math.sin(a)*b);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();}
 canvas.dataset.depositSprites=String(drawn);canvas.dataset.asteroidTiles=drawnTiles.join(",");canvas.dataset.gasSprites=String(gases);canvas.dataset.gasTiles=drawnGas.join(",");return visible;
 }};
}

 // Deliberately pixelated procedural cloud, no external art or animated noise.
 function drawGas(ctx,d){
  const type=getGasType(d.type),r=d.r*GAS_VISUAL_SCALE;ctx.fillStyle=type.color;
  for(let y=-r;y<=r;y+=4)for(let x=-r;x<=r;x+=4){
   const q=Math.hypot(x/r,y/r),noise=Math.sin(x*.27+y*.17)*Math.cos(y*.31-x*.13);
   if(q>.95||q+noise*.17>.91)continue;
   ctx.globalAlpha=Math.max(.08,Math.min(.62,(1-q)*.65+noise*.13));
   ctx.fillRect(Math.round(d.x+x),Math.round(d.y+y),4,4);
  }
  ctx.globalAlpha=.85;ctx.strokeStyle=type.color;ctx.setLineDash([4,5]);ctx.beginPath();ctx.arc(d.x,d.y,r+2,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 }

 // A single atlas draw plus five tiny particles per visible scanned cloud.
 function drawGasHD(ctx,d,atlas,tile,seconds,reduced){
  const appearance=gasAppearance(d,seconds,reduced),size=Math.min(tile.size,Math.round(d.r*2/.90*appearance.scale*GAS_VISUAL_SCALE));
  ctx.globalAlpha=appearance.alpha;
  ctx.drawImage(atlas,tile.x,tile.y,tile.size,tile.size,Math.round(d.x-size/2),Math.round(d.y-size/2),size,size);
  const type=getGasType(d.type);
  if(!reduced){
   ctx.fillStyle=type.color;ctx.globalAlpha=.40*appearance.fraction;
   for(let i=0;i<5;i++){
    const angle=i*2.39996+seconds*.12+(d.x||0)*.01;
    const r=d.r*GAS_VISUAL_SCALE*appearance.scale*(.68+.12*Math.sin(i+seconds*.35));
    ctx.fillRect(Math.round(d.x+Math.cos(angle)*r),Math.round(d.y+Math.sin(angle)*r),2,2);
   }
  }
  ctx.globalAlpha=.28;ctx.strokeStyle=type.color;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(d.x,d.y,d.r+2,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 }
