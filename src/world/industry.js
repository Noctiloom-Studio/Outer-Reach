import {FLEET_ART} from "./fleet-art.js";
// Temporary ore-only recipes: gas, data, loot and refining are not collectible yet.
const ore=(ferrite,cobalt=0,silica=0,aetherite=0,noctyrite=0,vesperite=0)=>Object.freeze(Object.fromEntries(Object.entries({ferrite,cobalt,silica,aetherite,noctyrite,vesperite}).filter(([,n])=>n>0)));
const recipes={
 astrion:[null,ore(42,14,8),ore(150,45,24,10,5),ore(480,140,80,32,20,8)],
 karvex:[ore(12),ore(48,18,6),ore(180,60,20,8,6),ore(600,180,64,28,24,8)],
 meridian:[ore(18,3),ore(72,20,8),ore(270,75,30,10,7),ore(900,220,96,36,26,10)],
 vanth:[ore(10,4),ore(40,20,8),ore(150,70,26,12,9),ore(500,210,84,40,30,12)]
};
export const SHIP_RECIPES=Object.freeze(Object.fromEntries(FLEET_ART.filter(a=>a.profileId!=="pathfinder").map(a=>[a.profileId,recipes[a.corp][["S","M","L","XL"].indexOf(a.grade)]])));
export const MODULE_RECIPES=Object.freeze({"scanner-i":ore(6),"extractor-i":ore(8,2),"cargo-i":ore(10,2)});
