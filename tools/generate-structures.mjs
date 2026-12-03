import {mkdir,writeFile} from "node:fs/promises";
const N=128,palette=[[0,0,0],[7,13,22],[16,28,43],[27,46,63],[43,67,86],[65,93,112],[96,129,148],[143,174,187],[205,225,230],[20,59,80],[33,105,135],[64,172,196],[112,226,242],[45,34,23],[104,71,35],[187,128,50],[243,191,83],[255,227,151],[34,49,42],[61,103,84],[97,167,134],[166,225,190],[50,37,77],[96,68,135],[158,112,208],[218,192,248],[91,53,49],[176,83,63],[224,134,91]];
function structure(kind){
 const a=new Uint8Array(N*N);
 const put=(x,y,c)=>{if(x>=0&&y>=0&&x<N&&y<N)a[y*N+x]=c;};
 const rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,c);};
 const poly=(ps,c)=>{const xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++)for(let x=Math.min(...xs);x<=Math.max(...xs);x++){let b=false;for(let i=0,j=ps.length-1;i<ps.length;j=i++){const [xi,yi]=ps[i],[xj,yj]=ps[j];if((yi>y+.5)!=(yj>y+.5)&&x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi)b=!b;}if(b)put(x,y,c);}};
 const oct=(x,y,w,h,k,c)=>poly([[x+k,y],[x+w-k,y],[x+w,y+k],[x+w,y+h-k],[x+w-k,y+h],[x+k,y+h],[x,y+h-k],[x,y+k]],c);
 const line=(x,y,X,Y,c,w=1)=>{let dx=Math.abs(X-x),sx=x<X?1:-1,dy=-Math.abs(Y-y),sy=y<Y?1:-1,e=dx+dy;while(true){rect(x-Math.floor(w/2),y-Math.floor(w/2),w,w,c);if(x===X&&y===Y)break;const z=2*e;if(z>=dy){e+=dy;x+=sx;}if(z<=dx){e+=dx;y+=sy;}}};
 const ring=(x,y,outer,inner,c)=>{for(let j=y-outer;j<=y+outer;j++)for(let i=x-outer;i<=x+outer;i++){const d=(i-x)**2+(j-y)**2;if(d<=outer*outer&&d>=inner*inner)put(i,j,c);}};
 const block=(x,y,w,h,accent=11)=>{oct(x,y,w,h,4,1);oct(x+1,y+1,w-2,h-2,3,4);oct(x+3,y+3,w-6,h-6,2,3);rect(x+5,y+2,w-10,2,7);rect(x+2,y+5,2,h-10,6);rect(x+w-4,y+6,2,h-10,2);rect(x+5,y+h-4,w-10,2,2);if(w>=12&&h>=12){rect(x+5,y+6,w-10,h-12,9);rect(x+6,y+7,w-12,2,5);rect(x+6,y+h-8,w-12,2,accent);}};
 if(kind==="jump-gate"){
   // Open aperture, four external field emitters and stepped concentric armor.
   ring(64,64,55,34,1);ring(64,64,53,36,4);ring(64,64,51,39,5);ring(64,64,47,40,3);ring(64,64,50,49,7);ring(64,64,39,37,10);ring(64,64,36,35,12);
   for(let i=0;i<16;i++){const t=i*Math.PI/8,x=Math.round(64+45*Math.cos(t)),y=Math.round(64+45*Math.sin(t)),xx=Math.round(64+53*Math.cos(t)),yy=Math.round(64+53*Math.sin(t));line(x,y,xx,yy,2,2);rect(x-2,y-2,4,4,6);rect(x-1,y-1,2,2,i%4===0?17:11);}
   for(const [x,y,w,h] of [[53,3,22,22],[103,53,22,22],[53,103,22,22],[3,53,22,22]]){block(x,y,w,h,12);rect(x+8,y+7,6,8,10);rect(x+9,y+8,4,6,12);}
   for(let i=0;i<8;i++){const t=(i+.5)*Math.PI/4;const x=Math.round(64+33*Math.cos(t)),y=Math.round(64+33*Math.sin(t));rect(x-1,y-1,3,3,11);put(x,y,12);}
   // The center stays transparent so the space underneath remains visible.
 }else if(kind==="navigation-beacon"){
   // Broad solar fins and a luminous central transmitter.
   oct(45,28,38,72,8,1);oct(47,30,34,68,7,5);rect(53,34,22,58,3);
   for(const x of [9,87]){block(x,45,32,38,11);rect(x+3,49,26,30,2);for(let y=51;y<78;y+=7)for(let i=0;i<4;i++){rect(x+5+i*6,y,5,5,10);rect(x+5+i*6,y,5,1,11);}}
   rect(36,59,16,10,5);rect(76,59,16,10,5);rect(38,60,11,2,7);rect(78,60,11,2,7);
   oct(52,46,24,36,5,2);oct(55,49,18,30,4,10);oct(58,52,12,24,3,12);rect(61,56,4,16,8);
   line(64,31,64,9,7,2);rect(59,7,10,5,16);rect(62,8,4,3,17);line(64,97,64,119,5,2);rect(59,116,10,5,11);
   ring(64,64,30,28,9); // sparse mechanical collar, no animated glow baked into sprite
 }else{
   // Asymmetric, damaged habitat / cargo module with missing hull sections.
   poly([[21,18],[49,8],[83,18],[94,36],[118,45],[116,72],[94,80],[90,108],[62,119],[40,102],[15,92],[8,60],[15,34]],1);
   poly([[23,21],[49,11],[81,21],[91,38],[115,47],[113,70],[91,78],[87,105],[62,116],[42,99],[18,89],[11,61],[18,35]],4);
   block(29,23,49,41,15);block(49,70,37,35,15);block(90,45,22,28,15);
   for(let i=0;i<6;i++){rect(22+i*5,68,3,16,3);rect(23+i*5,69,2,1,6);}
   rect(36,29,34,5,2);for(let i=0;i<6;i++)rect(38+i*5,30,3,2,i===3?27:6);
   poly([[49,8],[70,19],[58,34],[66,51],[47,60],[55,77],[41,91],[48,108],[40,102],[31,79],[38,61],[30,46],[42,31],[36,17]],2);
   poly([[51,12],[66,21],[54,34],[61,49],[43,59],[51,76],[37,92],[42,104],[37,100],[27,80],[34,60],[26,45],[38,30],[32,19]],1);
   poly([[54,14],[62,21],[50,34],[56,47],[39,59],[47,75],[33,90],[36,97],[32,92],[23,79],[30,60],[23,46],[35,29],[30,21]],0);
   for(const [x,y] of [[15,35],[76,17],[91,77],[69,103],[21,85]]){rect(x,y,7,3,26);rect(x+1,y+1,4,1,27);}
   for(const [x,y] of [[9,13],[104,17],[116,94],[21,111],[101,113]]){poly([[x,y],[x+5,y-2],[x+9,y+2],[x+6,y+7],[x+1,y+5]],3);rect(x+2,y,4,1,6);}
 }
 for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const p=y*N+x,v=a[p];if((v===4||v===5||v===3)&&((x*31+y*73+kind.length*11)%61===0)&&a[p-1]&&a[p+1]&&a[p-N]&&a[p+N])a[p]=v===3?4:6;}
 return a;
}
const uint=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];
function crc(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function png(pixels){const raw=[];for(let y=0;y<N;y++){raw.push(0);for(let x=0;x<N;x++)raw.push(pixels[y*N+x]);}const z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i),inv=(~len)&65535;z.push(i+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8,...raw.slice(i,i+len));}let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521;}z.push(...uint((b<<16)|a));const out=[137,80,78,71,13,10,26,10];const chunk=(name,body)=>{const bytes=[...name].map(x=>x.charCodeAt(0)).concat(body);out.push(...uint(body.length),...bytes,...uint(crc(bytes)));};chunk("IHDR",[...uint(N),...uint(N),8,3,0,0,0]);chunk("PLTE",palette.flat());chunk("tRNS",[0,...Array(palette.length-1).fill(255)]);chunk("IDAT",z);chunk("IEND",[]);return out;}
const root=new URL("../assets/structures/",import.meta.url);await mkdir(root,{recursive:true});for(const id of ["jump-gate","navigation-beacon","derelict"])await writeFile(new URL(id+".png",root),Uint8Array.from(png(structure(id))));
