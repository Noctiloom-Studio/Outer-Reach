import {shipStats} from "../world/ship-config.js";
import {SCAN_DURATION,createEffectsState,advanceEffects,pulse,scanVisual} from "./effects-model.js";
export function createEffects(canvas){
 const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
 const state=createEffectsState();let reduced=preference.matches;
 function update(elapsed,active,scanSerial,player){reduced=preference.matches;advanceEffects(state,elapsed,active,scanSerial,player,reduced,shipStats(player).scanRange);canvas.dataset.effects=reduced?"reduced":active?"active":"paused";canvas.dataset.scanEffect=scanVisual(state.scanAge,state.scanRange)?"active":"idle";}
 function ring(ctx,x,y,r,color,alpha){ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.arc(Math.round(x),Math.round(y),r,0,Math.PI*2);ctx.stroke();}
 function drawStructures(ctx,visible){ctx.save();for(const s of visible){const r=s.size/2,x=Math.round(s.x),y=Math.round(s.y);
  if(s.type==="jump-gate"){
   const phase=reduced?0:state.time*Math.PI/3;
   ctx.strokeStyle="#60E1FF";ctx.globalAlpha=reduced?.26:.18+.14*pulse(state.time,3);ctx.lineWidth=2;
   for(let i=0;i<4;i++){const a=phase+i*Math.PI/2;ctx.beginPath();ctx.arc(x,y,r*.54,a,a+.48);ctx.stroke();}
   ctx.globalAlpha=.6;ctx.fillStyle="#A8F0FF";for(let i=0;i<4;i++){const a=phase+i*Math.PI/2;ctx.fillRect(Math.round(x+Math.cos(a)*r*.54)-1,Math.round(y+Math.sin(a)*r*.54)-1,2,2);}
  }else if(s.type==="navigation-beacon"){
   const phase=reduced?0:(state.time%2.4)/2.4;
   if(!reduced)ring(ctx,x,y,9+phase*18,"#A6E1BE",.24*(1-phase));
   ctx.globalAlpha=reduced?.38:.22+.32*pulse(state.time,2.4);ctx.fillStyle="#A6E1BE";ctx.fillRect(x-2,y-2,4,4);
  }
 }ctx.restore();}
 function drawStations(ctx,visible){ctx.save();for(const s of visible){const r=s.size/2;ctx.globalAlpha=reduced?.5:.28+.35*pulse(state.time,2);ctx.fillStyle="#FFCA5C";ctx.fillRect(Math.round(s.x)-1,Math.round(s.y-r*.79)-1,3,3);}ctx.restore();}
 function drawScan(ctx){if(reduced)return;const v=scanVisual(state.scanAge,state.scanRange);if(!v)return;ctx.save();ring(ctx,state.scanX,state.scanY,v.radius,"#60E1FF",v.alpha);ctx.restore();}
 return {resetScan(serial){state.seenScan=serial;state.scanAge=SCAN_DURATION;},update,drawStructures,drawStations,drawScan,get time(){return state.time;},get reduced(){return reduced;}};
}
