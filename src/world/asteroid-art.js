// One approved sprite atlas: six rows in canonical resource order, three variants per row.
export const ASTEROID_TILE=128;
export const ASTEROID_TYPES=Object.freeze(["ferrite","cobalt","silica","aetherite","noctyrite","vesperite"]);
export function asteroidTile(deposit){
 const row=ASTEROID_TYPES.indexOf(deposit.type);
 if(row<0)return null;
 // Deterministic per deposit and generation, without changing save data or game RNG.
 let hash=0;for(const c of String(deposit.id||""))hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
 const variant=(hash+(deposit.generation||0))%3;
 return {x:variant*ASTEROID_TILE,y:row*ASTEROID_TILE,size:ASTEROID_TILE};
}
