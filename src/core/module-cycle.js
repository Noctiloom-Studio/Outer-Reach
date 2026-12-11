import {payEnergy} from "./energy.js";
// Generic cycle: pay once before any progress; consume the paid cycle
// before the caller applies its effect. Interruptions never refund payment.
export function beginCycle(player,state,spec){if(state.paid||!Number.isFinite(spec.duration)||spec.duration<=0||!payEnergy(player,spec.cost))return false;state.paid=true;state.progress=0;return true;}
export function advanceCycle(state,spec,dt){if(!state.paid||!Number.isFinite(dt)||dt<=0)return false;state.progress+=Math.min(.1,dt);if(state.progress+1e-8<spec.duration)return false;resetCycle(state);return true;}
export function resetCycle(state){state.paid=false;state.progress=0;}
