import {travel} from "./core/navigation.js";
import {createWorld,step,advance} from "./core/simulation.js";
import {createInput} from "./input/controller.js";
import {createRenderer} from "./render/space.js";
import {createHud} from "./ui/hud.js";
import {createHudState} from "./ui/hud-model.js";
const world=createWorld(),hudState=createHudState(),clock={accumulator:0};let started=false,paused=false;
const canvas=document.querySelector("#world"),launch=document.querySelector("#launch"),controls=document.querySelector("#controls"),nav=document.querySelector("#nav");
const enabled=()=>started&&!paused&&!document.hidden;
const input=createInput(document.querySelector("#stick"),document.querySelector("#stick-knob"),enabled);
const renderer=createRenderer(canvas,world,hudState);
function requestJump(){
 if(!enabled())return;
 const result=travel(world);
 if(result.ok){input.clear();clock.accumulator=0;document.querySelector("#status").textContent="Arrivée : "+result.label;canvas.focus();}
 else document.querySelector("#status").textContent=result.reason==="speed"?"Ralentissez avant le saut":result.reason==="distance"?"Approchez-vous de la porte":"Saut indisponible";
}
const hud=createHud(world,hudState,value=>{paused=value;input.clear();clock.accumulator=0;},requestJump);
window.addEventListener("keydown",event=>{if(enabled()&&!event.repeat&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&event.key.toLowerCase()==="e"){event.preventDefault();requestJump();}});
const overlays=[controls,nav,document.querySelector("#mission"),document.querySelector("#actions")];
for(const el of overlays)el.inert=true;
document.querySelector("#play").addEventListener("click",()=>{started=true;launch.hidden=true;for(const el of overlays)el.inert=false;document.querySelector("#status").textContent="Pilotez librement";canvas.tabIndex=-1;canvas.focus();});
let last=null;
document.addEventListener("visibilitychange",()=>{last=null;clock.accumulator=0;input.clear();});
function frame(now){const elapsed=last===null?0:(now-last)/1000;last=now;if(enabled())advance(clock,elapsed,dt=>step(world,input.read(),dt));else clock.accumulator=0;renderer.draw(elapsed,enabled());hud.render();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
