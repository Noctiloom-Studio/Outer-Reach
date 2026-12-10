import {SAVE_KEY,readSave} from "./save.js";
export const CLOUD_GAME_ID="outer-reach";
export function accountKey(uid){
 if(typeof uid!=="string"||!uid||uid.length>128||uid.includes("/"))throw Error("Compte invalide");
 return SAVE_KEY+".account."+uid;
}
export function decodeCloud(remote,uid){
 if(!remote?.ok||remote.uid!==uid||typeof remote.existe!=="boolean")throw Error("Lecture du compte impossible.");
 if(!remote.existe)return null;
 if(typeof remote.contenu!=="string"||remote.contenu.length>900000||!Number.isSafeInteger(remote.maj)||remote.maj<0)throw Error("Sauvegarde cloud invalide.");
 const decoded=readSave({getItem:()=>remote.contenu});
 if(!decoded.ok||!decoded.world)throw Error("Sauvegarde cloud incompatible, conservée sans modification.");
 return decoded;
}
export function accountChoices(local,cloud,guest){
 const choices=[];
 if(local.ok&&local.world)choices.push("local");
 if(cloud)choices.push("cloud");
 if(guest.ok&&guest.world)choices.push("guest");
 if(local.ok&&!local.world&&!cloud)choices.push("new");
 return choices;
}
export function installAccountSave(storage,key,observedRaw,selectedRaw){
 if(storage.getItem(key)!==observedRaw)throw Error("Sauvegarde locale modifiée ailleurs.");
 if(selectedRaw!==null){const decoded=readSave({getItem:()=>selectedRaw});if(!decoded.ok||!decoded.world)throw Error("Sauvegarde sélectionnée invalide.");}
 if(observedRaw!==null&&observedRaw!==selectedRaw)storage.setItem(key+".backup",observedRaw);
 if(selectedRaw!==null&&selectedRaw!==observedRaw)storage.setItem(key,selectedRaw);
 return readSave(storage,key);
}
// Cloud updates are conditional transactions against the exact document last seen.
// No client timestamp decides which progress wins.
export function createCloudSession({partie,uid,remote,getRaw,onChange=()=>{}}){
 let baseline=remote,busy=false,blocked=false;
 const report=(status,message,raw)=>{onChange({status,message,raw});return {status,message};};
 return {
 get blocked(){return blocked;},
 async sync(){
  if(blocked||busy)return {status:blocked?"conflict":"busy"};
  busy=true;
  try{
   const raw=getRaw();if(raw===null)return {status:"empty"};
   if(await partie.session()!==uid){blocked=true;return report("conflict","Compte changé : cloud suspendu. Votre partie reste sur cet appareil.");}
   if(baseline.existe&&baseline.contenu===raw)return report("ok","Sauvegarde cloud synchronisée",raw);
   const result=await partie.ecrirePrivee(CLOUD_GAME_ID,uid,baseline,raw);
   if(!result?.ok){
    if(["conflit","compte"].includes(result?.raison)){blocked=true;return report("conflict","Une autre sauvegarde existe : cloud suspendu. Revenez à l’accueil pour choisir.");}
    return report("error","Cloud indisponible : sauvegarde locale conservée.");
   }
   if(result.uid!==uid||result.contenu!==raw||result.existe!==true||!Number.isSafeInteger(result.maj)){blocked=true;return report("conflict","Réponse cloud incohérente : envoi suspendu.");}
   baseline=result;
   return report("ok","Sauvegarde cloud synchronisée",raw);
  }catch{return report("error","Cloud indisponible : sauvegarde locale conservée.");}
  finally{busy=false;}
 },
 block(){blocked=true;report("conflict","Synchronisation suspendue : rechargez le jeu.")}
 };
}
