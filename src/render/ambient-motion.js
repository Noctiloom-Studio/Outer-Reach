// Animation visuelle uniquement. Horloge commune des effets (cycle de 24 s).
const tau=Math.PI*2;
const wave=(t,period,phase=0)=>Math.sin(tau*t/period+phase);
export function ambientFrame(time=0,reduced=false){
 const t=Number.isFinite(time)?time:0;
 if(reduced)return {nebula:1,star:1,dustX:0,dustY:0,glint:0};
 return {nebula:1+.08*wave(t,24),star:1+.12*wave(t,8),dustX:Math.round(9*wave(t,24)),dustY:Math.round(6*wave(t,12)),glint:.5+.5*wave(t,6)};
}
export function stellarBrightness(path,time=0,reduced=false){
 if(reduced)return 1;
 let hash=0;for(const c of String(path))hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
 const t=Number.isFinite(time)?time:0;
 return 1+.12*wave(t,hash%2?8:12,hash%360*Math.PI/180);
}
