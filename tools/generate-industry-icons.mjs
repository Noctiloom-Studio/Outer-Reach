// IND-03b: reproducible original pixel-art working icons. Run from repository root.
import {writeFileSync} from "node:fs";
function renderIcon(id){
 const S=128,data=new Uint8Array(S*S*4);
 const palettes={steel:["#b5c5d5","#71879b","#394d61"],cyan:["#a5eff4","#369db8","#23536b"],amber:["#ffe0a2","#b47b31","#704623"],red:["#fba0a7","#b34c61","#642f47"],violet:["#d5c7ff","#8d74bf","#493c73"],teal:["#b8f5d6","#50a990","#276259"],copper:["#f5bb87","#ad6945","#68432f"],dark:["#758b9d","#405364","#263544"]};
 const outline="#111d2c",rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 const px=(x,y,c,a=255)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=S||y>=S)return;let k=(y*S+x)*4;data.set([...rgb(c),a],k);};
 const line=(a,b,c)=>{let [x,y]=a.map(Math.round),[u,v]=b.map(Math.round),dx=Math.abs(u-x),sx=x<u?1:-1,dy=-Math.abs(v-y),sy=y<v?1:-1,e=dx+dy;for(;;){px(x,y,c);if(x===u&&y===v)break;const ee=2*e;if(ee>=dy){e+=dy;x+=sx;}if(ee<=dx){e+=dx;y+=sy;}}};
 const poly=(ps,c,edge=outline)=>{const [mnx,mxx]=[Math.floor(Math.min(...ps.map(p=>p[0]))),Math.ceil(Math.max(...ps.map(p=>p[0])))], [mny,mxy]=[Math.floor(Math.min(...ps.map(p=>p[1]))),Math.ceil(Math.max(...ps.map(p=>p[1])))];for(let y=mny;y<=mxy;y++)for(let x=mnx;x<=mxx;x++){let inside=false;for(let i=0,j=ps.length-1;i<ps.length;j=i++){const [a,b]=ps[i],[u,v]=ps[j];if((b>y+.5)!=(v>y+.5)&&x+.5<(u-a)*(y+.5-b)/(v-b)+a)inside=!inside;}if(inside)px(x,y,c);}if(edge)for(let i=0;i<ps.length;i++)line(ps[i],ps[(i+1)%ps.length],edge);};
 const P=(x,y,z)=>[64+1.9*(x-y),77+.95*(x+y)-2*z];
 const top=(x,y,z,w,d,c,edge=outline)=>poly([P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z)],c,edge);
 const box=(x,y,z,w,d,h,p="steel")=>{const [a,b,c]=palettes[p],A=P(x,y,z+h),B=P(x+w,y,z+h),C=P(x+w,y+d,z+h),D=P(x,y+d,z+h);poly([B,C,P(x+w,y+d,z),P(x+w,y,z)],c);poly([D,C,P(x+w,y+d,z),P(x,y+d,z)],b);poly([A,B,C,D],a);line(A,B,"#d1dce4");line(A,D,"#d1dce4");};
 const bolt=(x,y,z)=>{let [a,b]=P(x,y,z);px(a,b,"#263644");px(a+1,b,"#263644");px(a,b+1,"#e4e9e9");};
 const base=(w,d,p="steel")=>{box(-w/2,-d/2,0,w,d,4,"dark");box(-w/2+1,-d/2+1,4,w-2,d-2,3,p);for(const x of [-w/2+3,w/2-3])for(const y of [-d/2+3,d/2-3])bolt(x,y,7);};
 const vent=(x,y,z,w,d)=>{top(x,y,z,w,d,"#263544");for(let i=1;i<w;i+=2)line(P(x+i,y+.5,z),P(x+i,y+d-.5,z),"#71879b");};
 const stripes=(x,y,z,w,d,p)=>{for(let i=0;i<w;i+=4)top(x+i,y,z,Math.min(2,w-i),d,p,null);};
 switch(id){
 case "sensor-core":
  base(29,25);box(-11,-9,7,22,18,6,"dark");box(-9,-7,13,18,14,4,"steel");top(-7,-5,17,14,10,"#21536b");box(-5,-4,17,10,8,2,"cyan");top(-3,-2,19,6,4,"#e4ffff");box(-13,-3,7,4,6,4,"cyan");box(9,-3,7,4,6,4,"cyan");vent(-9,6,13,12,2);break;
 case "extraction-head":
  base(29,25,"amber");box(-11,-8,7,16,16,8,"dark");box(-10,-7,15,14,14,3,"amber");box(4,-6,7,7,12,6,"steel");box(11,-5,8,6,10,4,"steel");box(17,-3,9,4,6,2,"amber");for(let i=0;i<3;i++)box(9,-8+i*6,7,5,3,7,"steel");stripes(-9,-6,18,12,3,"#252b33");vent(-9,1,18,12,4);break;
 case "cargo-frame":
  base(30,28,"dark");box(-14,-13,7,28,4,7,"steel");box(-14,9,7,28,4,7,"steel");box(-14,-9,7,4,18,7,"cyan");box(10,-9,7,4,18,7,"cyan");for(let x=-8;x<=4;x+=6)box(x,-9,7,2,18,2,"dark");box(-12,-11,14,4,4,2,"amber");box(8,7,14,4,4,2,"amber");break;
 case "defense-unit":
  base(27,27,"dark");box(-10,-10,7,20,20,7,"steel");box(-8,-8,14,16,16,4,"red");top(-6,-6,18,12,12,"#4c3247");box(-4,-4,18,8,8,3,"red");top(-2,-2,21,4,4,"#ffd0cd");for(const x of [-12,9])box(x,-5,7,3,10,7,"steel");stripes(-7,7,14,14,2,"#f3997b");break;
 case "propulsion-coupler":
  base(31,23,"dark");for(const x of [-13,-5,3,11])box(x,-9,7,3,18,12,"steel");box(-10,-6,9,20,12,7,"violet");box(-8,-4,16,16,8,3,"cyan");top(-5,-2,19,10,4,"#e0e6ff");for(const x of [-10,-2,6])top(x,5,16,2,3,"#c4b8ff");break;
 case "alloy-brace":
  base(32,26,"copper");box(-14,-11,7,28,5,9,"steel");box(-14,6,7,28,5,9,"steel");box(-11,-6,7,6,12,5,"copper");box(5,-6,7,6,12,5,"copper");box(-5,-6,7,10,12,2,"dark");for(const x of [-12,8])for(const y of [-9,8])bolt(x,y,16);stripes(-9,-10,16,18,2,"#efab65");stripes(-9,7,16,18,2,"#efab65");break;
 case "density-core":
  base(28,28,"dark");box(-10,-10,7,20,20,6,"steel");box(-8,-8,13,16,16,7,"teal");box(-6,-6,20,12,12,3,"dark");box(-4,-4,23,8,8,3,"teal");top(-2,-2,26,4,4,"#effff2");for(const x of [-12,9])box(x,-6,7,3,12,9,"steel");for(const y of [-12,9])box(-6,y,7,12,3,9,"steel");break;
 default:throw Error(id);
 }
 // Sparse material grain on opaque surfaces, deterministic and without anti-aliasing.
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){let k=(y*S+x)*4;if(data[k+3]!==255)continue;const lum=data[k]+data[k+1]+data[k+2];if(lum<180)continue;const h=(x*73+y*131+x*y*17)%47;if(h===0||h===1)for(let j=0;j<3;j++)data[k+j]=Math.max(0,Math.min(255,data[k+j]+(h===0?10:-12)));}
 return data;
}
function pngBytes(pixels){
 const u32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255],crc=a=>{let c=0xffffffff;for(let b of a){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
 const chunk=(type,data)=>{const body=[...type.split("").map(c=>c.charCodeAt(0)),...data];return [...u32(data.length),...body,...u32(crc(body))];};
 const raw=[];for(let y=0;y<128;y++){raw.push(0);for(let x=0;x<512;x++)raw.push(pixels[y*512+x]);}
 let a=1,b=0;for(let x of raw){a=(a+x)%65521;b=(b+a)%65521;}
 const z=[0x78,0x01];for(let i=0;i<raw.length;i+=65535){const block=raw.slice(i,i+65535),n=block.length;z.push(i+n===raw.length?1:0,n&255,n>>>8,(~n)&255,((~n)>>>8)&255,...block);}z.push(...u32((b<<16)|a));
 return Uint8Array.from([137,80,78,71,13,10,26,10,...chunk("IHDR",[...u32(128),...u32(128),8,6,0,0,0]),...chunk("IDAT",z),...chunk("IEND",[])]);
}
for(const id of ["sensor-core","extraction-head","cargo-frame","defense-unit","propulsion-coupler","alloy-brace","density-core"])writeFileSync(new URL("../assets/resources/icons/hd/"+id+".png",import.meta.url),pngBytes(renderIcon(id)));
