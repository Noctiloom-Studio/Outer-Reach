import {mkdir,writeFile} from "node:fs/promises";
const N=48,S=192,palette=[[0,0,0],[7,13,22],[16,28,43],[27,46,63],[43,67,86],[65,93,112],[96,129,148],[143,174,187],[205,225,230],[20,59,80],[33,105,135],[64,172,196],[112,226,242],[45,34,23],[104,71,35],[187,128,50],[243,191,83],[255,227,151],[34,49,42],[61,103,84],[97,167,134],[166,225,190],[50,37,77],[96,68,135],[158,112,208],[218,192,248]];
function hull(kind){
 const a=new Uint8Array(N*N);
 const put=(x,y,c)=>{if(x>=0&&y>=0&&x<N&&y<N)a[y*N+x]=c;};
 const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,c);};
 const poly=(ps,c)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){let b=false;for(let i=0,j=ps.length-1;i<ps.length;j=i++){const [xi,yi]=ps[i],[xj,yj]=ps[j];if((yi>y+.5)!=(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)b=!b;}if(b)put(x,y,c);}};
 const line=(x,y,X,Y,c)=>{let dx=Math.abs(X-x),sx=x<X?1:-1,dy=-Math.abs(Y-y),sy=y<Y?1:-1,e=dx+dy;while(true){put(x,y,c);if(x===X&&y===Y)break;const z=2*e;if(z>=dy){e+=dy;x+=sx;}if(z<=dx){e+=dx;y+=sy;}}};
 const engine=(x,y,w,accent=12)=>{rect(x,y,w,7,1);rect(x+1,y+1,w-2,4,5);rect(x+1,y+4,w-2,2,10);rect(x+2,y+5,w-4,1,accent);};
 const cockpit=(x,y,w,h)=>{poly([[x+w/2,y],[x+w,y+4],[x+w-1,y+h],[x+1,y+h],[x,y+4]],1);poly([[x+w/2,y+1],[x+w-1,y+5],[x+w-2,y+h-1],[x+2,y+h-1],[x+1,y+5]],10);rect(x+2,y+5,2,Math.max(1,h-7),12);};
 if(kind==="pathfinder"){
  poly([[24,4],[30,12],[32,19],[38,27],[39,35],[31,34],[28,39],[20,39],[17,34],[9,35],[10,27],[16,19],[18,12]],1);
  poly([[24,6],[29,14],[30,22],[36,28],[37,32],[30,30],[27,37],[21,37],[18,30],[11,32],[12,28],[18,22],[19,14]],5);
  poly([[24,7],[27,17],[27,30],[24,35],[21,30],[21,17]],7);poly([[13,27],[18,21],[19,28],[16,30],[12,31]],4);poly([[35,27],[30,21],[29,28],[32,30],[36,31]],3);
  cockpit(20,14,8,11);line(20,11,17,23,7);line(29,12,32,25,3);rect(14,29,3,2,11);rect(31,29,3,2,11);engine(18,33,12);rect(23,7,2,3,8);
 }else if(kind==="prospector"){
  poly([[17,8],[31,8],[35,14],[35,18],[40,21],[40,34],[34,39],[14,39],[8,34],[8,21],[13,18],[13,14]],1);
  poly([[18,10],[30,10],[33,15],[33,20],[38,22],[38,33],[33,37],[15,37],[10,33],[10,22],[15,20],[15,15]],5);
  rect(15,13,18,18,3);rect(16,14,16,2,7);cockpit(20,12,8,9);
  for(const x of [10,32]){rect(x,23,6,10,14);rect(x+1,24,4,2,16);rect(x+1,28,4,1,16);rect(x+1,31,4,1,15);}
  for(const x of [11,33]){rect(x,16,4,7,2);rect(x+1,15,2,6,16);}
  rect(19,24,10,8,9);rect(20,25,8,2,12);engine(14,32,9,16);engine(25,32,9,16);
 }else if(kind==="hauler"){
  poly([[18,5],[30,5],[33,10],[33,14],[38,14],[41,19],[41,34],[36,40],[12,40],[7,34],[7,19],[10,14],[15,14],[15,10]],1);
  poly([[19,7],[29,7],[31,11],[31,16],[37,16],[39,20],[39,33],[35,38],[13,38],[9,33],[9,20],[11,16],[17,16],[17,11]],5);
  rect(18,10,12,28,3);cockpit(20,9,8,8);rect(21,19,6,13,6);rect(23,20,2,11,8);
  for(const x of [10,30]){rect(x,19,8,15,2);for(let y=20;y<34;y+=5){rect(x+1,y,6,4,19);rect(x+1,y,6,1,21);rect(x+6,y+1,1,3,18);}}
  engine(11,33,9,21);engine(28,33,9,21);rect(23,34,2,3,16);
 }else{
  poly([[24,3],[29,11],[30,17],[37,21],[40,30],[39,35],[31,32],[29,39],[19,39],[17,32],[9,35],[8,30],[11,21],[18,17],[19,11]],1);
  poly([[24,5],[27,12],[28,18],[36,23],[38,30],[37,32],[30,28],[27,37],[21,37],[18,28],[11,32],[10,30],[12,23],[20,18],[21,12]],5);
  poly([[24,6],[27,17],[26,33],[22,33],[21,17]],7);
  poly([[13,23],[18,19],[17,28],[11,30]],23);poly([[35,23],[30,19],[31,28],[37,30]],23);line(12,24,11,29,24);line(36,24,37,29,24);
  cockpit(20,12,8,10);engine(17,33,14,24);rect(22,25,4,3,24);rect(23,26,2,1,25);
 }
 return a;
}
function sheet(kind){const base=hull(kind),out=new Uint8Array(S*S);for(let k=0;k<16;k++){const t=k*Math.PI/8,cos=Math.cos(t),sin=Math.sin(t),ox=k%4*N,oy=Math.floor(k/4)*N;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x-23.5,v=y-23.5,sx=Math.round(cos*u+sin*v+23.5),sy=Math.round(-sin*u+cos*v+23.5);if(sx>=0&&sx<N&&sy>=0&&sy<N)out[(oy+y)*S+ox+x]=base[sy*N+sx];}}return out;}
const uint=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];
function crc(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function png(pixels,w,h){const raw=[];for(let y=0;y<h;y++){raw.push(0);for(let x=0;x<w;x++)raw.push(pixels[y*w+x]);}const z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i),inv=(~len)&65535;z.push(i+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8,...raw.slice(i,i+len));}let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521;}z.push(...uint((b<<16)|a));const out=[137,80,78,71,13,10,26,10];const chunk=(name,body)=>{const bytes=[...name].map(x=>x.charCodeAt(0)).concat(body);out.push(...uint(body.length),...bytes,...uint(crc(bytes)));};chunk("IHDR",[...uint(w),...uint(h),8,3,0,0,0]);chunk("PLTE",palette.flat());chunk("tRNS",[0,...Array(palette.length-1).fill(255)]);chunk("IDAT",z);chunk("IEND",[]);return out;}
const root=new URL("../assets/ships/",import.meta.url);await mkdir(root,{recursive:true});for(const id of ["pathfinder","prospector","hauler","interceptor"]){await writeFile(new URL(id+".png",root),Uint8Array.from(png(hull(id),N,N)));await writeFile(new URL(id+"-sheet.png",root),Uint8Array.from(png(sheet(id),S,S)));}
