import {mkdir,writeFile} from "node:fs/promises";
const N=128,palette=[[0,0,0],[6,12,22],[12,23,36],[23,40,58],[38,61,81],[54,83,104],[78,112,133],[115,150,166],[168,192,201],[25,57,79],[38,100,130],[65,171,199],[117,225,240],[37,32,28],[87,58,31],[160,104,43],[232,175,75],[255,224,145],[22,49,47],[36,100,92],[68,164,143],[134,232,197],[47,37,74],[89,68,124],[143,116,188],[204,181,238],[91,53,49],[176,83,63]];
function raster(kind){
 const a=new Uint8Array(N*N);
 const put=(x,y,c)=>{if(x>=0&&y>=0&&x<N&&y<N)a[y*N+x]=c;};
 const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,c);};
 const poly=(points,c)=>{const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++)for(let x=Math.min(...xs);x<=Math.max(...xs);x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [xi,yi]=points[i],[xj,yj]=points[j];if((yi>y+.5)!=(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)inside=!inside;}if(inside)put(x,y,c);}};
 const oct=(x,y,w,h,k,c)=>poly([[x+k,y],[x+w-k,y],[x+w,y+k],[x+w,y+h-k],[x+w-k,y+h],[x+k,y+h],[x,y+h-k],[x,y+k]],c);
 const line=(x,y,X,Y,c,w=1)=>{let dx=Math.abs(X-x),sx=x<X?1:-1,dy=-Math.abs(Y-y),sy=y<Y?1:-1,e=dx+dy;while(true){rect(x-Math.floor(w/2),y-Math.floor(w/2),w,w,c);if(x===X&&y===Y)break;const z=2*e;if(z>=dy){e+=dy;x+=sx;}if(z<=dx){e+=dx;y+=sy;}}};
 const ring=(x,y,outer,inner,c)=>{for(let j=y-outer;j<=y+outer;j++)for(let i=x-outer;i<=x+outer;i++){const d=(i-x)**2+(j-y)**2;if(d<=outer*outer&&d>=inner*inner)put(i,j,c);}};
 const block=(x,y,w,h,accent=11)=>{oct(x,y,w,h,4,1);oct(x+1,y+1,w-2,h-2,3,4);oct(x+3,y+3,w-6,h-6,2,3);rect(x+5,y+2,w-10,2,7);rect(x+2,y+5,2,h-10,6);rect(x+w-4,y+6,2,h-10,2);rect(x+5,y+h-4,w-10,2,2);if(w>=12&&h>=12){rect(x+5,y+6,w-10,h-12,9);rect(x+6,y+7,w-12,2,5);rect(x+6,y+h-8,w-12,2,accent);}};
 const windows=(x,y,count,dx,dy,c=12)=>{for(let i=0;i<count;i++){rect(x+i*dx,y+i*dy,2,2,2);put(x+i*dx,y+i*dy,c);}};
 const beam=(x,y,w,h)=>{rect(x,y,w,h,1);rect(x+1,y+1,w-2,h-2,4);if(w>h){rect(x+2,y+1,w-4,2,7);rect(x+2,y+h-3,w-4,1,2);for(let i=x+4;i<x+w-3;i+=5)rect(i,y+4,2,Math.max(1,h-7),3);}else{rect(x+1,y+2,2,h-4,7);rect(x+w-3,y+2,1,h-4,2);for(let j=y+4;j<y+h-3;j+=5)rect(x+4,j,Math.max(1,w-7),2,3);}};
 const hatch=(x,y,accent)=>{block(x-7,y-7,14,14,accent);rect(x-4,y-4,8,8,1);rect(x-3,y-3,6,6,9);rect(x-3,y-3,6,1,accent);rect(x-3,y+2,6,1,accent);};
 if(kind==="orbital-hub"){
  // Four docking spokes, layered habitat ring, segmented armor and central command core.
  beam(58,5,12,118);beam(5,58,118,12);
  ring(64,64,47,26,1);ring(64,64,45,28,5);ring(64,64,42,30,3);ring(64,64,39,33,9);ring(64,64,44,43,7);ring(64,64,30,29,6);
  for(let i=0;i<16;i++){const angle=i*Math.PI/8,x=Math.round(64+37*Math.cos(angle)),y=Math.round(64+37*Math.sin(angle));const x2=Math.round(64+45*Math.cos(angle)),y2=Math.round(64+45*Math.sin(angle));line(x,y,x2,y2,2,2);rect(x-2,y-2,5,5,4);rect(x-1,y-1,3,2,i%4===0?16:11);put(x-1,y-1,i%4===0?17:12);}
  for(const [x,y] of [[64,13],[115,64],[64,115],[13,64]]){hatch(x,y,16);}
  block(47,47,34,34,11);oct(52,52,24,24,6,2);oct(54,54,20,20,5,10);oct(57,57,14,14,4,11);rect(60,60,8,8,12);rect(61,61,3,3,8);windows(49,52,5,0,5);windows(76,52,5,0,5);
 }else if(kind==="industrial-outpost"){
  beam(9,53,110,22);beam(52,8,24,112);block(35,25,58,78,16);
  for(const x of [13,95])for(const y of [26,76]){beam(x+6,y-7,14,39);block(x,y,22,25,16);for(let k=0;k<3;k++){rect(x+4,y+5+k*5,14,3,14);rect(x+4,y+5+k*5,3,3,16);}}
  for(const x of [40,76]){block(x,36,13,51,16);for(let j=40;j<80;j+=7){rect(x+3,j,7,3,2);rect(x+4,j,5,1,15);}}
  block(55,40,18,48,11);rect(59,46,10,26,2);for(let y=48;y<72;y+=5){rect(60,y,8,2,10);put(61,y,12);}
  for(const y of [15,112]){hatch(64,y,16);}
  for(const x of [10,118]){rect(x-3,60,6,8,2);rect(x-2,61,4,6,16);}
  for(let i=0;i<5;i++){line(37+i*3,93,42+i*3,88,16);line(76+i*3,93,81+i*3,88,16);}
 }else{
  // Science platform: three major arms, segmented solar panels, violet instrument core.
  beam(57,9,14,110);beam(7,57,114,14);
  for(const x of [7,91])for(const y of [25,75]){beam(x+10,y-9,11,45);block(x,y,30,24,11);rect(x+3,y+3,24,18,2);for(let j=0;j<3;j++)for(let i=0;i<5;i++){rect(x+4+i*4,y+4+j*5,3,4,10);rect(x+4+i*4,y+4+j*5,3,1,11);}}
  ring(64,64,30,19,1);ring(64,64,28,21,6);ring(64,64,25,23,11);
  for(let i=0;i<8;i++){const t=i*Math.PI/4,x=Math.round(64+25*Math.cos(t)),y=Math.round(64+25*Math.sin(t));rect(x-2,y-2,5,5,3);rect(x-1,y-1,3,3,12);}
  block(46,46,36,36,23);oct(51,51,26,26,6,22);oct(54,54,20,20,5,23);oct(58,58,12,12,3,24);rect(61,61,6,6,25);
  for(const y of [13,115]){block(55,y-7,18,14,11);rect(61,y-3,6,6,12);}
  for(const [x,y,s] of [[64,5,1],[64,122,-1]]){line(x,y,x,y+s*8,6);rect(x-2,y,5,2,12);}
 }
 // Sparse, deterministic panel seams and hull highlights, preserving exterior transparency.
 for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const p=y*N+x,v=a[p];if((v===4||v===5||v===3)&&((x*31+y*73+kind.length*11)%67===0)&&a[p-1]&&a[p+1]&&a[p-N]&&a[p+N])a[p]=v===3?4:6;}
 return a;
}
const uint=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];
function crc(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function png(pixels){const raw=[];for(let y=0;y<N;y++){raw.push(0);for(let x=0;x<N;x++)raw.push(pixels[y*N+x]);}const z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i),inv=(~len)&65535;z.push(i+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8,...raw.slice(i,i+len));}let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521;}z.push(...uint((b<<16)|a));const out=[137,80,78,71,13,10,26,10];const chunk=(name,body)=>{const bytes=[...name].map(x=>x.charCodeAt(0)).concat(body);out.push(...uint(body.length),...bytes,...uint(crc(bytes)));};chunk("IHDR",[...uint(N),...uint(N),8,3,0,0,0]);chunk("PLTE",palette.flat());chunk("tRNS",[0,...Array(palette.length-1).fill(255)]);chunk("IDAT",z);chunk("IEND",[]);return out;}
const root=new URL("../assets/stations/",import.meta.url);await mkdir(root,{recursive:true});for(const id of ["orbital-hub","industrial-outpost","research-array"])await writeFile(new URL(id+".png",root),Uint8Array.from(png(raster(id))));
