import {ENVIRONMENTS,environmentBlend,tileOffset} from "./environment-model.js";
import {regionalScene,regionalPaths,ambianceMix,backdropRect,spriteRect} from "./regional-environment.js";
import {ambientFrame,stellarBrightness} from "./ambient-motion.js";
const REGIONAL_ROOT=new URL("../../assets/space/regional-hd/",import.meta.url);
const ROOT=new URL("../../assets/space/backgrounds/",import.meta.url);
function seeded(n){let v=n>>>0;return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296;};}
function loadImage(name,root=ROOT){const img=new Image();img.decoding="async";img.src=new URL(name+".png",root).href;return img;}
function ready(img){return img.complete&&img.naturalWidth>0;}
function starTile(seed,dense){
 const c=document.createElement("canvas");c.width=512;c.height=512;const ctx=c.getContext("2d");const random=seeded(seed);
 for(let i=0;i<dense;i++){const x=Math.floor(random()*512),y=Math.floor(random()*512),r=random();ctx.fillStyle=r>.96?"#b4d5e8":r>.75?"#6a8cab":"#344965";ctx.fillRect(x,y,r>.96?2:1,1);if(r>.985){ctx.fillStyle="#405c79";ctx.fillRect(x-1,y,4,1);ctx.fillRect(x+1,y-1,1,3);ctx.fillStyle="#d4e5ef";ctx.fillRect(x+1,y,1,1);}}
 return c;
}
// Cached pixel-art celestial sprites. Visual only: no collision or resource mechanics.
function celestial(size,base,kind){
 const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d"),im=g.createImageData(size,size),random=seeded(size*71+base[0]);
 const mid=(size-1)/2,r=size*.44;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const nx=(x-mid)/r,ny=(y-mid)/r,d=nx*nx+ny*ny;if(d>1)continue;
  const z=Math.sqrt(1-d),light=kind==="sun"?(.7+.3*z):Math.max(.09,-nx*.55-ny*.38+z*.55),band=kind==="planet"?Math.sin(ny*24+nx*1.5)*.11:0;
  const grain=(random()-.5)*(kind==="moon"?.23:.12),shade=Math.max(.06,Math.round((light+band+grain)*12)/12),i=(y*size+x)*4;
  for(let k=0;k<3;k++)im.data[i+k]=Math.min(255,base[k]*shade);im.data[i+3]=255;
 }
 g.putImageData(im,0,0);return c;
}
export function createEnvironment(canvas,world){
 const images=new Map(ENVIRONMENTS.map(id=>[id,loadImage(id)])),planet=loadImage("distant-world"),stars=starTile(471,260),near=starTile(1029,90);
 const premium=loadImage("premium-nebula"),dustFar=loadImage("stellar-dust-far"),dustMid=loadImage("stellar-dust-mid"),dustNear=loadImage("stellar-dust-near");
 const sun=celestial(128,[255,212,121],"sun"),gas=celestial(192,[125,181,226],"planet"),moon=celestial(80,[178,188,198],"moon"),rock=celestial(128,[198,148,119],"planet");
 const bodies=[{x:.37,y:.43,size:192,img:gas},{x:.40,y:.41,size:64,img:moon},{x:.16,y:.13,size:96,img:sun,glow:true},{x:.78,y:.73,size:128,img:rock},{x:.82,y:.71,size:52,img:moon}];
 const legacy=[...images.values(),planet,premium,dustFar,dustMid,dustNear],cache=new Map();
 let scene=regionalScene(world.sectorId),sectorId=world.sectorId,active=[];
 function status(){
  const all=[...legacy,...active];canvas.dataset.environment=all.every(ready)?"ready":all.some(i=>i.complete&&!i.naturalWidth)?"fallback":"loading";
  canvas.dataset.regionalRegion=scene.region;canvas.dataset.regionalAssets=String(active.filter(ready).length);
 }
 function selectScene(){
  sectorId=world.sectorId;scene=regionalScene(sectorId);
  active=regionalPaths(scene).map(path=>{
   if(!cache.has(path)){const img=loadImage(path,REGIONAL_ROOT);cache.set(path,img);img.addEventListener("load",status);img.addEventListener("error",status);}
   return cache.get(path);
  });status();
 }
 for(const img of legacy){img.addEventListener("load",status);img.addEventListener("error",status);}selectScene();
 function cover(ctx,img,c,w,h,opacity=1){
  const r=backdropRect(img.naturalWidth,img.naturalHeight,w,h,c,world);
  ctx.save();ctx.imageSmoothingEnabled=r.scale>1;ctx.globalAlpha=opacity;ctx.drawImage(img,r.x,r.y,r.w,r.h);ctx.restore();
  return r.scale;
 }
 function regionalSprite(ctx,s,c,w,h,opacity,parallax){
  const img=cache.get(s.path);if(!ready(img)||opacity<=0)return false;
  const r=spriteRect(img.naturalWidth,img.naturalHeight,s,c,w,h,world,parallax);
  if(r.x+r.w<0||r.y+r.h<0||r.x>w||r.y>h)return false;
  ctx.globalAlpha=opacity;ctx.drawImage(img,Math.round(r.x),Math.round(r.y),r.w,r.h);ctx.globalAlpha=1;return true;
 }
 function tile(ctx,img,c,w,h,size,parallax,opacity=1){if(opacity<=0)return;ctx.globalAlpha=opacity;const x=tileOffset(c.x,parallax,size),y=tileOffset(c.y,parallax,size);for(let top=y;top<h;top+=size)for(let left=x;left<w;left+=size)ctx.drawImage(img,left,top,size,size);ctx.globalAlpha=1;}
 // Rectangular transparent textures repeat independently without distortion.
 function dust(ctx,img,c,w,h,parallax,opacity){if(!ready(img))return;const tw=img.naturalWidth,th=img.naturalHeight;ctx.globalAlpha=opacity;const x=tileOffset(c.x,parallax,tw),y=tileOffset(c.y,parallax,th);for(let top=y;top<h;top+=th)for(let left=x;left<w;left+=tw)ctx.drawImage(img,left,top,tw,th);ctx.globalAlpha=1;}
 return {draw(ctx,c,w,h,time=0,reduced=false){
  const motion=ambientFrame(time,reduced),drift={x:c.x+motion.dustX,y:c.y+motion.dustY};
  canvas.dataset.ambientMotion=reduced?"reduced":"active";canvas.dataset.ambientPhase=String(motion.glint.toFixed(3));
  if(sectorId!==world.sectorId)selectScene();
  ctx.fillStyle="#090F1D";ctx.fillRect(0,0,w,h);ctx.imageSmoothingEnabled=false;
  const bg=cache.get(scene.background),ambiance=cache.get(scene.ambiance);
  canvas.dataset.regionalDrawn="";canvas.dataset.regionalAmbiance="0";
  if(ready(bg)){
   const mix=ready(ambiance)?ambianceMix(c.y+h/2,world.height):0,drawn=[scene.background];
   canvas.dataset.backgroundScale=String(cover(ctx,bg,c,w,h));
   if(mix>0){cover(ctx,ambiance,c,w,h,mix);drawn.push(scene.ambiance);}
   // Atténuer le décor derrière le vaisseau et le HUD sans modifier les sprites de jeu.
   ctx.fillStyle="rgba(3,8,18,.24)";ctx.fillRect(0,0,w,h);
   tile(ctx,stars,c,w,h,512,.35,.40*motion.star);
   for(const s of scene.nebulae)if(regionalSprite(ctx,s,c,w,h,.36*motion.nebula*(1-mix),.07))drawn.push(s.path);
   dust(ctx,dustFar,drift,w,h,.10,.65);
   for(const s of scene.bodies)if(regionalSprite(ctx,s,c,w,h,.78*(1-mix)*(s.path.startsWith("etoiles/")?stellarBrightness(s.path,time,reduced):1),.12))drawn.push(s.path);
   dust(ctx,dustMid,drift,w,h,.35,.75);
   if(ready(dustNear))dust(ctx,dustNear,drift,w,h,.75,.80);else tile(ctx,near,c,w,h,512,.82,.70);
   canvas.dataset.regionalDrawn=drawn.join(",");canvas.dataset.regionalAmbiance=String(mix);
   canvas.dataset.background="regional-hd";canvas.dataset.backgroundAnchor="sector";canvas.dataset.backgroundCameraX=String(Math.round(c.x));canvas.dataset.backgroundCameraY=String(Math.round(c.y));return;
  }
  if(ready(premium)){
   // Même échelle de fenêtre pour le décor de secours.
   canvas.dataset.backgroundScale=String(cover(ctx,premium,c,w,h));
   // Near stars are world-anchored; distant stars move with a slower parallax.
   tile(ctx,stars,c,w,h,512,.35,.50);
   dust(ctx,dustFar,drift,w,h,.10,.65);
   const flipX=world.sectorId==="oree-b"||world.sectorId==="vesper",flipY=world.sectorId==="onyx"||world.sectorId==="vesper";
   for(const body of bodies){
    const x=w/2+((flipX?1-body.x:body.x)*world.width-c.x-w/2)*.12,y=h/2+((flipY?1-body.y:body.y)*world.height-c.y-h/2)*.12,r=body.size/2,extent=body.glow?r*2:r;
    if(x+extent<0||y+extent<0||x-extent>w||y-extent>h)continue;
    ctx.save();ctx.globalAlpha=.72;
    if(body.glow){const halo=ctx.createRadialGradient(x,y,r*.2,x,y,r*2);halo.addColorStop(0,"#ffc77455");halo.addColorStop(1,"#ffc77400");ctx.fillStyle=halo;ctx.fillRect(x-extent,y-extent,extent*2,extent*2);}
    ctx.drawImage(body.img,Math.round(x-r),Math.round(y-r),body.size,body.size);ctx.restore();
   }
   dust(ctx,dustMid,drift,w,h,.35,.75);
   if(ready(dustNear))dust(ctx,dustNear,drift,w,h,.75,.80);else tile(ctx,near,c,w,h,512,.82,.70);
   canvas.dataset.background="premium";canvas.dataset.backgroundAnchor="sector";canvas.dataset.backgroundCameraX=String(Math.round(c.x));canvas.dataset.backgroundCameraY=String(Math.round(c.y));return;
  }
  canvas.dataset.background="fallback";
  const {first,second,mix}=environmentBlend(world.player.y,world.height),a=images.get(first),b=images.get(second);
  if(ready(a))tile(ctx,a,c,w,h,768,.12);
  if(ready(b)&&mix>0)tile(ctx,b,c,w,h,768,.12,ready(a)?mix:1);
  tile(ctx,stars,c,w,h,512,.30,.80);
  dust(ctx,dustFar,drift,w,h,.10,.65);
  if(ready(planet)){const x=Math.round(390-c.x*.20),y=Math.round(600-c.y*.20);ctx.globalAlpha=.72;ctx.drawImage(planet,x-128,y-128,256,256);ctx.globalAlpha=1;}
  dust(ctx,dustMid,drift,w,h,.35,.75);
  if(ready(dustNear))dust(ctx,dustNear,drift,w,h,.75,.80);else tile(ctx,near,c,w,h,512,.62,.75);
 }};
}
