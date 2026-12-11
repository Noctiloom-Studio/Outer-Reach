import {fleetArt} from "../world/fleet-art.js";
export const QUALIFICATION_KEYS=Object.freeze(["investigations","extracted","soldVolume"]);
export const QUALIFICATION_TRACKS=Object.freeze({
 astrion:Object.freeze({label:"Exploration",key:"investigations",unit:"investigations",thresholds:Object.freeze([0,3,12,40])}),
 karvex:Object.freeze({label:"Extraction",key:"extracted",unit:"unités extraites",thresholds:Object.freeze([0,50,250,1000])}),
 meridian:Object.freeze({label:"Logistique",key:"soldVolume",unit:"m³ vendus",thresholds:Object.freeze([0,1000,5000,20000])}),
 vanth:Object.freeze({label:"Combat",key:null,unit:null,thresholds:null})
});
export function createQualifications(){return Object.fromEntries(QUALIFICATION_KEYS.map(k=>[k,0]));}
export function qualificationSnapshot(p){return Object.fromEntries(QUALIFICATION_KEYS.map(k=>[k,p.qualifications?.[k]??0]));}
export function recordQualification(p,key,amount){
 if(p.fleetTest||!QUALIFICATION_KEYS.includes(key)||!Number.isSafeInteger(amount)||amount<=0)return false;
 const q=p.qualifications||(p.qualifications=createQualifications()),old=q[key]??0;
 if(!Number.isSafeInteger(old)||old<0)return false;
 q[key]=old>Number.MAX_SAFE_INTEGER-amount?Number.MAX_SAFE_INTEGER:old+amount;return true;
}
// Advisory until the developer validates the thresholds and unlock rules.
// No restrictions are applied to the ship activation or crafting engine.
export function qualificationFor(p,id){
 const art=fleetArt(id);if(!art)return null;
 const track=QUALIFICATION_TRACKS[art.corp],rank=["S","M","L","XL"].indexOf(art.grade);
 const owned=p.hangar?.ownedShips?.includes(art.profileId)||false;
 const earned=track.key?(p.qualifications?.[track.key]??0):0,target=rank===0?0:track.thresholds?.[rank]??null;
 return {branch:art.corp,label:track.label,grade:art.grade,unit:track.unit,earned,target,completed:target!==null&&earned>=target,owned,advisory:true};
}
