import {shipStats} from "../world/ship-config.js";
// Thousandths of a point. Fixed-step regeneration, no offline earnings.
export const ENERGY_SCALE=1000,ENERGY_REGEN_PER_SECOND=2400;
export function energyMaxMilli(p){return shipStats(p).energy*ENERGY_SCALE;}
export function energyMilli(p){const max=energyMaxMilli(p);return Number.isSafeInteger(p.energyMilli)?Math.max(0,Math.min(max,p.energyMilli)):max;}
export function clampEnergy(p){p.energyMilli=energyMilli(p);return p.energyMilli;}
export function canPayEnergy(p,points){return Number.isSafeInteger(points)&&points>0&&energyMilli(p)>=points*ENERGY_SCALE;}
export function payEnergy(p,points){if(!canPayEnergy(p,points))return false;p.energyMilli=energyMilli(p)-points*ENERGY_SCALE;return true;}
export function stepEnergy(world,dt){if(world.docking.stationId||!Number.isFinite(dt)||dt<=0)return;const p=world.player;p.energyMilli=Math.min(energyMaxMilli(p),energyMilli(p)+Math.round(Math.min(.1,dt)*ENERGY_REGEN_PER_SECOND));}
