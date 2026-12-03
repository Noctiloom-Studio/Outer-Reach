// Le navigateur exige une interaction utilisateur pour entrer en plein écran.
// La PWA installée utilise directement le mode fullscreen et l'orientation portrait.
export async function enterFlightFullscreen(doc=document,screenApi=screen){
 if(!doc.fullscreenElement){
  const root=doc.documentElement;
  if(!root.requestFullscreen)return false;
  try{await root.requestFullscreen();}catch{return false;}
 }
 try{await screenApi.orientation?.lock?.('portrait-primary');}catch{/* Orientation gérée par le navigateur. */}
 return true;
}
if(typeof document!=='undefined'&&typeof window!=='undefined'&&window.matchMedia('(pointer:coarse)').matches&&!window.matchMedia('(display-mode:fullscreen)').matches){
 const request=event=>{if(!event.isTrusted||event.target?.closest?.('input,textarea,select,#install-game,button[style*="99999"]'))return;document.removeEventListener('click',request,true);void enterFlightFullscreen();};
 document.addEventListener('click',request,true);
}
