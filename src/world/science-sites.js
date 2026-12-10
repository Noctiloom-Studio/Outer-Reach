// Scientific site variants: existing visual families and data types, provisional balance.
export const SCIENCE_SITE_TYPES=Object.freeze([
 {id:"wreck",family:"derelict",label:"Épave abandonnée",data:"wreck-archive",bonus:0},
 {id:"anomaly",family:"anomaly",label:"Anomalie spatiale",data:"telemetry",bonus:0},
 {id:"gravimetric",family:"anomaly",label:"Anomalie gravimétrique",data:"telemetry",bonus:1},
 {id:"lost-probe",family:"derelict",label:"Sonde scientifique perdue",data:"wreck-archive",bonus:1}
].map(Object.freeze));
export function scienceType(id){return SCIENCE_SITE_TYPES.find(s=>s.id===id)||null;}
export function isScientificSite(s){return !!s&&!!scienceType(s.siteKind|| (s.type==="derelict"?"wreck":s.type==="anomaly"?"anomaly":""));}
export function decorateScienceSite(s,kind){
 const t=scienceType(kind);if(!t||s.type!==t.family)throw Error("Site scientifique invalide");
 return {...s,siteKind:t.id,label:t.label,scanned:false,explored:false,generation:0};
}
export function scienceSiteType(s){return scienceType(s?.siteKind||(s?.type==="derelict"?"wreck":s?.type==="anomaly"?"anomaly":""));}
