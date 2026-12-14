import {drawUnknownContact} from "./unknown-contact.js";
import {STRUCTURE_TYPES,structureVisible} from "../world/structures.js";
import {GATE_SPRITES,structureSpriteId} from "../world/structure-skins.js";
import {scienceTile,scienceOpacity} from "../world/science-art.js";
const ROOT=new URL("../../assets/structures/",import.meta.url);
const ready=(img,id)=>{const size=id==="science/atlas-hd"?512:id.startsWith("gates/")?256:128;return !!img&&img.complete&&img.naturalWidth===size&&img.naturalHeight===size;};
export function createStructureRenderer(canvas,world){
 const images=new Map([...STRUCTURE_TYPES.filter(type=>type.id!=="anomaly").map(type=>type.id),...GATE_SPRITES,"science/atlas-hd"].map(id=>{const img=new Image();img.decoding="async";return [id,img];}));
 const status=()=>{canvas.dataset.structures=[...images].every(([id,img])=>ready(img,id))?"ready":[...images].some(([id,img])=>img.complete&&img.src&&!ready(img,id))?"fallback":"loading";};
 canvas.dataset.structures="loading";for(const [id,img] of images){img.addEventListener("load",status);img.addEventListener("error",status);img.src=new URL(id+".png",ROOT).href;}status();
 return {draw(ctx,c,w,h){
 const visible=world.structures.filter(s=>structureVisible(s,c,w,h));let drawn=0;const drawnGates=[],drawnScience=[];const seconds=performance.now()/1000,reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??false;
 for(const s of visible){if(!s.scanned){drawUnknownContact(ctx,s);continue;}const r=s.size/2;let id=structureSpriteId(s,world.sectorId),img=images.get(id);if(!ready(img,id)){id=s.type;img=images.get(id);}const tile=scienceTile(s),atlas=images.get("science/atlas-hd");if(tile&&ready(atlas,"science/atlas-hd")){ctx.save();ctx.globalAlpha*=scienceOpacity(s,seconds,reduced);ctx.drawImage(atlas,tile.x,tile.y,tile.size,tile.size,Math.round(s.x-r),Math.round(s.y-r),s.size,s.size);ctx.restore();drawn++;drawnScience.push(tile.kind);if(s.type==="anomaly")continue;}else if(s.type==="anomaly"){drawAnomaly(ctx,s);drawn++;continue;}else if(ready(img,id)){ctx.drawImage(img,Math.round(s.x-r),Math.round(s.y-r),s.size,s.size);drawn++;if(s.type==="jump-gate")drawnGates.push(id);}
 else {ctx.strokeStyle=s.color;ctx.lineWidth=2;ctx.strokeRect(s.x-r*.65,s.y-r*.65,r*1.3,r*1.3);ctx.lineWidth=1;}if(s.explored){ctx.save();ctx.strokeStyle="#79bdad";ctx.setLineDash([3,5]);ctx.strokeRect(s.x-r,s.y-r,s.size,s.size);ctx.restore();}}
 canvas.dataset.structureSprites=String(drawn);canvas.dataset.gateSprites=drawnGates.join(",");canvas.dataset.scienceTiles=drawnScience.join(",");return visible;
 }};
}

function drawAnomaly(ctx,s){
 ctx.save();const r=s.size/2;ctx.translate(Math.round(s.x),Math.round(s.y));ctx.globalAlpha=s.explored?.36:1;
 for(let k=0;k<4;k++){const a=r-k*8;ctx.strokeStyle=["#7557aa","#aa85e9","#c2aafa","#79dcf1"][k];ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<8;i++){const t=i*Math.PI/4+k*.22,x=Math.round(Math.cos(t)*a),y=Math.round(Math.sin(t)*a*.67);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.stroke();}
 ctx.fillStyle="#e1d7ff";ctx.fillRect(-3,-3,6,6);ctx.restore();
}
