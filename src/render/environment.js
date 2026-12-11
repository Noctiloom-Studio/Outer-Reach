import {ENVIRONMENTS,environmentBlend,tileOffset} from "./environment-model.js";
const ROOT=new URL("../../assets/space/backgrounds/",import.meta.url);
function seeded(n){let v=n>>>0;return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296;};}
function loadImage(name){const img=new Image();img.decoding="async";img.src=new URL(name+".png",ROOT).href;return img;}
function ready(img){return img.complete&&img.naturalWidth>0;}
function starTile(seed,dense){
 const c=document.createElement("canvas");c.width=512;c.height=512;const ctx=c.getContext("2d");const random=seeded(seed);
 for(let i=0;i<dense;i++){const x=Math.floor(random()*512),y=Math.floor(random()*512),r=random();ctx.fillStyle=r>.96?"#b4d5e8":r>.75?"#6a8cab":"#344965";ctx.fillRect(x,y,r>.96?2:1,1);if(r>.985){ctx.fillStyle="#405c79";ctx.fillRect(x-1,y,4,1);ctx.fillRect(x+1,y-1,1,3);ctx.fillStyle="#d4e5ef";ctx.fillRect(x+1,y,1,1);}}
 return c;
}
export function createEnvironment(canvas,world){
 const images=new Map(ENVIRONMENTS.map(id=>[id,loadImage(id)])),planet=loadImage("distant-world"),stars=starTile(471,260),near=starTile(1029,90);
 const premium=loadImage("premium-nebula");
 const all=[...images.values(),planet,premium];
 const status=()=>{canvas.dataset.environment=all.every(ready)?"ready":all.some(i=>i.complete&&!i.naturalWidth)?"fallback":"loading";};
 for(const img of all){img.addEventListener("load",status);img.addEventListener("error",status);}status();
 function tile(ctx,img,c,w,h,size,parallax,opacity=1){if(opacity<=0)return;ctx.globalAlpha=opacity;const x=tileOffset(c.x,parallax,size),y=tileOffset(c.y,parallax,size);for(let top=y;top<h;top+=size)for(let left=x;left<w;left+=size)ctx.drawImage(img,left,top,size,size);ctx.globalAlpha=1;}
 return {draw(ctx,c,w,h){
  ctx.fillStyle="#090F1D";ctx.fillRect(0,0,w,h);ctx.imageSmoothingEnabled=false;
  if(ready(premium)){const scale=Math.max(w/premium.naturalWidth,h/premium.naturalHeight),dw=premium.naturalWidth*scale,dh=premium.naturalHeight*scale;ctx.drawImage(premium,(w-dw)/2,(h-dh)/2,dw,dh);canvas.dataset.background="premium";return;}
  canvas.dataset.background="fallback";
  const {first,second,mix}=environmentBlend(world.player.y,world.height),a=images.get(first),b=images.get(second);
  if(ready(a))tile(ctx,a,c,w,h,768,.12);
  if(ready(b)&&mix>0)tile(ctx,b,c,w,h,768,.12,ready(a)?mix:1);
  tile(ctx,stars,c,w,h,512,.30,.80);
  if(ready(planet)){const x=Math.round(390-c.x*.20),y=Math.round(600-c.y*.20);ctx.globalAlpha=.72;ctx.drawImage(planet,x-128,y-128,256,256);ctx.globalAlpha=1;}
  tile(ctx,near,c,w,h,512,.62,.75);
 }};
}
