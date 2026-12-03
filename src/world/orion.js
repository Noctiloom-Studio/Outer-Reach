// ORION — Observatoire des Risques Interstellaires et de l’Organisation Navigationnelle.
export const ORION_GRADES=Object.freeze([
 {level:1,roman:"I",name:"Havre",color:"#43d9a1",threat:"Minimale",description:"Territoire sous protection."},
 {level:2,roman:"II",name:"Vigie",color:"#a8d45c",threat:"Faible",description:"Territoire surveillé."},
 {level:3,roman:"III",name:"Brèche",color:"#ffd166",threat:"Significative",description:"Territoire contesté."},
 {level:4,roman:"IV",name:"Rupture",color:"#ff9254",threat:"Critique",description:"Territoire hors contrôle."},
 {level:5,roman:"V",name:"Abysse",color:"#f05c77",threat:"Extrême",description:"Espace profond non maîtrisé."}
].map(Object.freeze));
export function getOrionGrade(level){return ORION_GRADES.find(g=>g.level===level)||null;}
export function formatOrion(level){const g=getOrionGrade(level);return g?"ORION "+g.roman+" · "+g.name:"ORION non classé";}
export function orionColor(level){return getOrionGrade(level)?.color||"#9DB5C8";}
