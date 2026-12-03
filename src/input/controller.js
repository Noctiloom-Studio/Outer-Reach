import {normalize,directions} from "../core/simulation.js";
export function createInput(stick,knob,enabled){
 const keys=new Set();let pointer=null,touch={x:0,y:0};
 const accepted=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","z","q"]);
 const key=e=>e.key.length===1?e.key.toLowerCase():e.key;
 function clear(){keys.clear();const previous=pointer;pointer=null;touch={x:0,y:0};knob.style.transform="translate(0px,0px)";if(previous!==null&&stick.hasPointerCapture(previous))stick.releasePointerCapture(previous);}
 function move(e){const r=stick.getBoundingClientRect();const radius=Math.max(1,r.width*.32);const x=(e.clientX-r.left-r.width/2)/radius,y=(e.clientY-r.top-r.height/2)/radius;touch=Math.hypot(x,y)<.12?{x:0,y:0}:normalize(x,y);knob.style.transform="translate("+touch.x*radius+"px,"+touch.y*radius+"px)";}
 window.addEventListener("keydown",e=>{const k=key(e);if(enabled()&&accepted.has(k)&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();keys.add(k);}});
 window.addEventListener("keyup",e=>keys.delete(key(e)));window.addEventListener("blur",clear);document.addEventListener("visibilitychange",()=>{if(document.hidden)clear();});
 stick.addEventListener("pointerdown",e=>{if(!enabled()||pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;stick.setPointerCapture(pointer);move(e);});
 stick.addEventListener("pointermove",e=>{if(e.pointerId===pointer)move(e);});
 for(const type of ["pointerup","pointercancel","lostpointercapture"])stick.addEventListener(type,e=>{if(e.pointerId===pointer)clear();});
 return {clear,read(){if(!enabled())return {x:0,y:0};const k=directions(keys);return normalize(k.x+touch.x,k.y+touch.y);}};
}
