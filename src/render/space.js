import {cameraFor} from "../core/simulation.js";
// Geometric placeholder sprites: not final art. World units remain independent of CSS and DPR.
function seeded(n){let v=n>>>0;return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296;};}
export function createRenderer(canvas,world,hudState){
 const ctx=canvas.getContext("2d",{alpha:false});if(!ctx)throw new Error("Canvas 2D indisponible");
 let width=1,height=1,dpr=1;const random=seeded(71);
 const stars=Array.from({length:1900},()=>({x:random()*world.width,y:random()*world.height,size:random()>.92?2:1,shade:random()>.84?"#80c6e8":"#41536f"}));
 function resize(){const r=canvas.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);}
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
 function draw(){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle="#090F1D";ctx.fillRect(0,0,width,height);
  const c=cameraFor(world,width,height);ctx.save();ctx.translate(-Math.round(c.x),-Math.round(c.y));
  for(const s of stars){if(s.x<c.x-3||s.x>c.x+width+3||s.y<c.y-3||s.y>c.y+height+3)continue;ctx.fillStyle=s.shade;ctx.fillRect(Math.floor(s.x),Math.floor(s.y),s.size,s.size);}
  ctx.strokeStyle="#376685";ctx.lineWidth=2;ctx.strokeRect(1,1,world.width-2,world.height-2);
  for(const r of world.rocks){ctx.save();ctx.translate(Math.round(r.x),Math.round(r.y));ctx.fillStyle="#354358";ctx.strokeStyle="#72869a";ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,b=r.r*(i%2?.83:1);const x=Math.round(Math.cos(a)*b),y=Math.round(Math.sin(a)*b);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle="#1e2d40";ctx.fillRect(-r.r/3,-r.r/4,r.r/3,r.r/3);ctx.restore();}
  const st=world.station;ctx.save();ctx.translate(st.x,st.y);ctx.fillStyle="#182c40";ctx.strokeStyle="#60E1FF";ctx.fillRect(-25,-25,50,50);ctx.strokeRect(-25,-25,50,50);ctx.fillStyle="#376685";ctx.fillRect(-37,-6,74,12);ctx.fillRect(-6,-37,12,74);ctx.fillStyle="#FFCA5C";ctx.fillRect(-4,-4,8,8);ctx.restore();
  const p=world.player;ctx.save();ctx.translate(Math.round(p.x),Math.round(p.y));ctx.rotate(p.heading);if(Math.hypot(p.vx,p.vy)>12){ctx.fillStyle="#60E1FF";ctx.fillRect(-3,10,6,9);}ctx.fillStyle="#376685";ctx.strokeStyle="#60E1FF";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(12,10);ctx.lineTo(4,7);ctx.lineTo(0,11);ctx.lineTo(-4,7);ctx.lineTo(-12,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle="#EDF6FF";ctx.fillRect(-2,-6,4,8);ctx.restore();
  if(hudState.markers){
    const corners=(x,y,r)=>{ctx.beginPath();for(const sx of [-1,1])for(const sy of [-1,1]){ctx.moveTo(x+sx*(r-8),y+sy*r);ctx.lineTo(x+sx*r,y+sy*r);ctx.lineTo(x+sx*r,y+sy*(r-8));}ctx.stroke();};
    ctx.strokeStyle="#60E1FF";ctx.lineWidth=1;ctx.globalAlpha=.75;corners(p.x,p.y,22);
    ctx.strokeStyle="#FFCA5C";corners(st.x,st.y,43);ctx.font="11px system-ui";ctx.fillStyle="#FFCA5C";ctx.fillText("Station d’essai",st.x-42,st.y-48);
    ctx.strokeStyle="#60E1FF";ctx.fillStyle="#9DB5C8";for(const r of world.rocks){if(Math.hypot(r.x-p.x,r.y-p.y)<300){corners(r.x,r.y,r.r+6);ctx.fillText("Astéroïde",r.x-r.r,r.y-r.r-10);}}
    ctx.globalAlpha=1;
  }
  ctx.restore();
 }
 return {draw,resize};
}
