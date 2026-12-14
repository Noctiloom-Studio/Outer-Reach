// Six approved gas-cloud sprites. Visual effects do not change simulation or stock.
export const GAS_TILE=192;
export const GAS_ART_TYPES=Object.freeze(["hydrogen","helium","xenon","aether-gas","nebulium","umbrium"]);
export function gasTile(type){
 const i=GAS_ART_TYPES.indexOf(type);
 return i<0?null:{x:(i%3)*GAS_TILE,y:Math.floor(i/3)*GAS_TILE,size:GAS_TILE};
}
export function gasAppearance(deposit,seconds=0,reduced=false){
 const fraction=Math.max(0,Math.min(1,deposit.remaining/Math.max(1,deposit.initial||deposit.remaining||1)));
 const pulse=reduced?0:Math.sin(seconds*1.1+(deposit.x||0)*.013+(deposit.y||0)*.017);
 return {fraction,scale:(.65+.35*fraction)*(1+.025*pulse),alpha:fraction>0?(.62+.34*fraction)*(1+.035*pulse):0};
}
