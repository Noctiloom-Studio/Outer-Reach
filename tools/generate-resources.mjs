import {mkdir,writeFile} from "node:fs/promises";
const defs=[{"id":"ferrite","label":"Ferrite","color":"#c38c5d","seed":173,"base":[[13,19,29],[27,35,45],[44,54,63],[64,75,82],[87,97,103],[116,126,129],[149,158,158]],"ore":[[84,53,35],[133,83,49],[187,128,76],[238,177,112]]},{"id":"cobalt","label":"Cobalt","color":"#72b5ef","seed":391,"base":[[11,20,34],[23,36,55],[39,54,74],[57,74,95],[78,97,117],[107,127,144],[142,162,174]],"ore":[[29,65,112],[48,108,172],[83,168,224],[156,219,249]]},{"id":"silica","label":"Silice","color":"#c8d6a8","seed":523,"base":[[17,23,26],[31,42,42],[48,58,56],[68,80,74],[94,105,95],[125,138,121],[159,173,148]],"ore":[[73,91,69],[113,139,92],[171,195,131],[223,238,188]]},{"id":"aetherite","label":"Aéthérite","color":"#c49aee","seed":817,"base":[[17,15,30],[33,28,47],[48,43,65],[70,60,88],[95,81,113],[123,108,144],[153,137,174]],"ore":[[67,37,110],[111,62,162],[166,112,215],[221,180,251]]},{"id":"noctyrite","label":"Noctyrite","color":"#ff9360","seed":1103,"base":[[19,15,27],[37,25,36],[58,39,47],[81,58,61],[111,78,76],[141,104,96],[176,135,118]],"ore":[[112,38,36],[179,62,34],[237,119,51],[255,207,129]]},{"id":"vesperite","label":"Vespérite","color":"#8df8e8","seed":1367,"base":[[10,19,30],[20,35,48],[32,53,66],[48,75,83],[71,100,105],[100,130,133],[137,165,161]],"ore":[[25,91,99],[46,162,165],[91,219,203],[197,255,234]]}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hash(x,y,s){let n=Math.imul(x+197,374761393)^Math.imul(y+101,668265263)^Math.imul(s,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function noise(x,y,s){const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy,a=u*u*(3-2*u),b=v*v*(3-2*v);return (hash(ix,iy,s)*(1-a)+hash(ix+1,iy,s)*a)*(1-b)+(hash(ix,iy+1,s)*(1-a)+hash(ix+1,iy+1,s)*a)*b;}
function rock(d,n,icon=false){
 const a=new Uint8Array(n*n),rad=n*.43,mid=(n-1)/2;
 const lobes=Array.from({length:12},(_,i)=>.85+hash(i,0,d.seed)*.21);
 const veins=Array.from({length:icon?3:6},(_,i)=>({x:(hash(i,11,d.seed)-.5)*rad*1.25,y:(hash(i,21,d.seed)-.5)*rad*1.25,r:rad*(.11+hash(i,31,d.seed)*.12)}));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const dx=x-mid,dy=y-mid,angle=Math.atan2(dy,dx),t=(angle+Math.PI)/(2*Math.PI)*12,k=Math.floor(t)%12,m=t-Math.floor(t),r=rad*(lobes[k]*(1-m)+lobes[(k+1)%12]*m);
 const distance=Math.hypot(dx,dy);if(distance>r)continue;
 const u=dx/rad,v=dy/rad,z=Math.sqrt(Math.max(0,1-u*u-v*v));const light=clamp(.42-u*.38-v*.42+z*.18,0,1);
 const tex=noise(x/(n/8),y/(n/8),d.seed)*.58+noise(x/(n/19),y/(n/19),d.seed+1)*.27+hash(x,y,d.seed)*.15;
 const fissure=Math.abs(noise(x/(n/6),y/(n/6),d.seed+63)-.5)<.027&&tex<.51;
 let c=1+Math.floor(clamp(light*.65+tex*.35,0,.999)*7);
 if(distance>r-1.6)c=light>.65?5:1;else if(fissure)c=Math.max(1,c-2);
 const vhit=veins.some(q=>Math.hypot(dx-q.x,dy-q.y)<q.r*(.64+tex*.65));
 if(vhit&&distance<r-2){const edge=veins.some(q=>Math.hypot(dx-q.x,dy-q.y)<q.r*.40);c=8+Math.floor(clamp(light*.48+tex*.42+(edge?.17:0),0,.999)*4);}
 a[y*n+x]=c;
 }
 return a;
}
const uint=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];
function crc(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function png(pixels,n,palette){const raw=[];for(let y=0;y<n;y++){raw.push(0);for(let x=0;x<n;x++)raw.push(pixels[y*n+x]);}const z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const len=Math.min(65535,raw.length-i),inv=(~len)&65535;z.push(i+len===raw.length?1:0,len&255,len>>8,inv&255,inv>>8,...raw.slice(i,i+len));}let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521;}z.push(...uint((b<<16)|a));const out=[137,80,78,71,13,10,26,10];const chunk=(name,body)=>{const bytes=[...name].map(x=>x.charCodeAt(0)).concat(body);out.push(...uint(body.length),...bytes,...uint(crc(bytes)));};chunk("IHDR",[...uint(n),...uint(n),8,3,0,0,0]);chunk("PLTE",palette.flat());chunk("tRNS",[0,...Array(palette.length-1).fill(255)]);chunk("IDAT",z);chunk("IEND",[]);return out;}
for(const [role,n] of [["deposits",96],["icons",32]]){const root=new URL("../assets/resources/"+role+"/",import.meta.url);await mkdir(root,{recursive:true});for(const d of defs)await writeFile(new URL(d.id+".png",root),Uint8Array.from(png(rock(d,n,role==="icons"),n,[[0,0,0],...d.base,...d.ore])));}
