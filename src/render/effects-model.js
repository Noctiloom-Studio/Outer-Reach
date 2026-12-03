export const EFFECT_CYCLE=24,SCAN_DURATION=1.1,SCAN_RANGE=400,MAX_EFFECT_DELTA=.1;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function createEffectsState(){return {time:0,scanAge:SCAN_DURATION,seenScan:0,scanX:0,scanY:0,scanRange:SCAN_RANGE};}
export function advanceEffects(state,elapsed,active,scanSerial,player,reduced=false,range=SCAN_RANGE){
 if(!active)return;
 const dt=Number.isFinite(elapsed)?clamp(elapsed,0,MAX_EFFECT_DELTA):0;
 if(reduced){state.scanAge=SCAN_DURATION;state.seenScan=scanSerial;return;}
 state.time=(state.time+dt)%EFFECT_CYCLE;
 if(scanSerial!==state.seenScan){state.seenScan=scanSerial;state.scanAge=0;state.scanX=player.x;state.scanY=player.y;state.scanRange=range;}
 else state.scanAge=Math.min(SCAN_DURATION,state.scanAge+dt);
}
export function pulse(time,period=2){if(!Number.isFinite(time)||!Number.isFinite(period)||period<=0)return .5;return .5+.5*Math.sin(time/period*Math.PI*2);}
export function scanVisual(age,range=SCAN_RANGE){if(!Number.isFinite(age)||age<0||age>=SCAN_DURATION)return null;const p=age/SCAN_DURATION;return {radius:24+(range-24)*p,alpha:.34*(1-p)};}
export function thrustLength(power,time,reduced=false){if(!Number.isFinite(power)||power<=0)return 0;const p=clamp(power,0,1);return Math.round(3+9*p+(reduced?0:2*p*pulse(time,.16)));}
