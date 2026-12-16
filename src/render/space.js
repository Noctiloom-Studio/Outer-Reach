import {shipStats} from "../world/ship-config.js";
import {getSector} from "../world/sectors.js";
import {formatOrion} from "../world/orion.js";
import {cargoUsed} from "../core/mining.js";
import {cameraFor} from "../core/simulation.js";
import {createEnvironment} from "./environment.js";
import {createStationRenderer} from "./stations.js";
import {createShipRenderer} from "./ships.js";
import {createResourceRenderer} from "./resources.js";
import {createStructureRenderer} from "./structures.js";
import {getCargoType,formatVolume,volumeUnits,allDeposits} from "../world/resources.js";
import {createEffects} from "./effects.js";
// World units remain independent of CSS and DPR.
export function createRenderer(canvas,world,hudState){
 const ctx=canvas.getContext("2d",{alpha:false});if(!ctx)throw new Error("Canvas 2D indisponible");
 let width=1,height=1,dpr=1;const environment=createEnvironment(canvas,world),stations=createStationRenderer(canvas,world),ships=createShipRenderer(canvas),resources=createResourceRenderer(canvas,world),structures=createStructureRenderer(canvas,world),effects=createEffects(canvas);
 const pixelRatio=()=>Math.min(2,Math.max(1,window.devicePixelRatio||1));
 function resize(){const r=canvas.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);dpr=pixelRatio();const bw=Math.max(1,Math.round(width*dpr)),bh=Math.max(1,Math.round(height*dpr));if(canvas.width!==bw)canvas.width=bw;if(canvas.height!==bh)canvas.height=bh;}
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
 let previousNavigation=world.navigationSerial;
 function draw(elapsed=0,active=false){
  // La densité peut changer sans redimensionnement CSS (zoom ou changement d’écran).
  if(pixelRatio()!==dpr)resize();
  if(previousNavigation!==world.navigationSerial){previousNavigation=world.navigationSerial;effects.resetScan(hudState.scanSerial);}
  canvas.dataset.capacity=String(world.player.cargo.capacity);canvas.dataset.scanRange=String(shipStats(world.player).scanRange);canvas.dataset.miningYield=String(shipStats(world.player).miningYield);canvas.dataset.docked=world.docking.stationId||"";canvas.dataset.credits=String(world.player.credits);canvas.dataset.mining=world.mining.targetId?"active":"idle";canvas.dataset.cargo=String(cargoUsed(world.player.cargo));canvas.dataset.sector=world.sectorId;canvas.dataset.playerX=String(Math.round(world.player.x));canvas.dataset.playerY=String(Math.round(world.player.y));
  effects.update(elapsed,active,hudState.scanSerial,world.player);
  // Couvrir exactement le tampon physique, y compris les arrondis de DPR fractionnaire.
  ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);ctx.imageSmoothingEnabled=false;
  const c=cameraFor(world,width,height);environment.draw(ctx,c,width,height,effects.time,effects.reduced);ctx.save();ctx.translate(-Math.round(c.x),-Math.round(c.y));
  ctx.strokeStyle="#376685";ctx.lineWidth=2;ctx.strokeRect(1,1,world.width-2,world.height-2);
  // Actual scanner range in world units; decorative ticks do not alter detection.
  if(hudState.markers){
   const p=world.player,r=shipStats(p).scanRange;
   ctx.save();ctx.strokeStyle="#65a8bd";ctx.fillStyle="#a5becb";ctx.globalAlpha=.25;ctx.lineWidth=1;
   ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.stroke();
   ctx.beginPath();ctx.arc(p.x,p.y,r/2,0,Math.PI*2);ctx.stroke();
   for(let i=0;i<72;i++){const a=i*Math.PI/36,d=i%6===0?10:4;ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*(r-d),p.y+Math.sin(a)*(r-d));ctx.lineTo(p.x+Math.cos(a)*(r+2),p.y+Math.sin(a)*(r+2));ctx.stroke();}
   ctx.font="10px system-ui";ctx.textAlign="left";ctx.fillText(r+" u",p.x-r+8,p.y-5);ctx.fillText(Math.round(r/2)+" u",p.x-r/2+8,p.y-5);
   ctx.restore();
  }
  const visibleDeposits=resources.draw(ctx,c,width,height);
  const visibleStations=stations.draw(ctx,c,width,height);
  const visibleStructures=structures.draw(ctx,c,width,height);
  effects.drawStations(ctx,visibleStations.filter(s=>s.scanned));effects.drawStructures(ctx,visibleStructures.filter(s=>s.scanned));
  if(hudState.markers)effects.drawScan(ctx);
  const p=world.player;
  const miningTarget=allDeposits(world).find(d=>d.id===world.mining.targetId);
  if(miningTarget){ctx.save();ctx.globalAlpha=.65;ctx.strokeStyle="#60E1FF";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(miningTarget.x,miningTarget.y);ctx.stroke();ctx.restore();}
  ships.draw(ctx,p,effects.time,effects.reduced);
  if(hudState.markers){
    const corners=(x,y,r)=>{ctx.beginPath();for(const sx of [-1,1])for(const sy of [-1,1]){ctx.moveTo(x+sx*(r-8),y+sy*r);ctx.lineTo(x+sx*r,y+sy*r);ctx.lineTo(x+sx*r,y+sy*(r-8));}ctx.stroke();};
    ctx.strokeStyle="#60E1FF";ctx.lineWidth=1;ctx.globalAlpha=.75;corners(p.x,p.y,Math.max(24,Number(canvas.dataset.shipDrawSize)/2));
    ctx.strokeStyle="#FFCA5C";ctx.font="11px system-ui";ctx.fillStyle="#FFCA5C";for(const st of visibleStations){if(!st.scanned)continue;const r=st.size/2+3;corners(st.x,st.y,r);ctx.textAlign="center";ctx.fillText(st.label,st.x,st.y-r-5);}ctx.textAlign="start";
    for(const r of visibleDeposits){if(r.scanned&&r.remaining>0&&Math.hypot(r.x-p.x,r.y-p.y)<300){const type=r.scanned?getCargoType(r.type):null;ctx.strokeStyle=type?.color||"#9DB5C8";ctx.fillStyle=type?.color||"#9DB5C8";corners(r.x,r.y,r.r+6);ctx.textAlign="center";ctx.fillText(r.remaining===0?"Épuisé":type?type.label+" · "+r.remaining+" u · "+formatVolume(volumeUnits(type))+" m³/u":"Gisement inconnu",r.x,r.y-r.r-10);}}ctx.textAlign="start";
    for(const s of visibleStructures){if(s.scanned&&Math.hypot(s.x-p.x,s.y-p.y)<=400){const r=s.size/2+5;ctx.strokeStyle=s.color;ctx.fillStyle=s.color;corners(s.x,s.y,r);ctx.textAlign="center";ctx.fillText(s.label,s.x,s.y-r-5);if(s.type==="jump-gate"&&s.destination){const dest=getSector(s.destination);if(dest)ctx.fillText(formatOrion(dest.danger),s.x,s.y-r-17);}}}ctx.textAlign="start";
    ctx.globalAlpha=1;
  }
  ctx.restore();
 }
 return {draw,resize};
}
