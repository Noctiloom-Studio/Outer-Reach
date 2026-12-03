export const ENVIRONMENTS=Object.freeze(["violet-nebula","blue-nebula","teal-nebula"]);
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{const t=clamp(v);return t*t*(3-2*t);};
export function environmentBlend(y,height){
 const t=Number.isFinite(y)&&Number.isFinite(height)&&height>0?clamp(y/height):.5;
 if(t<.5)return {first:ENVIRONMENTS[0],second:ENVIRONMENTS[1],mix:smooth((t-.18)/.29)};
 return {first:ENVIRONMENTS[1],second:ENVIRONMENTS[2],mix:smooth((t-.53)/.29)};
}
export function tileOffset(camera,parallax,size){
 if(!Number.isFinite(camera)||!Number.isFinite(parallax)||!Number.isFinite(size)||size<=0)return 0;
 const wrapped=((Math.floor(camera*parallax)%size)+size)%size;
 return wrapped===0?0:-wrapped;
}
