// Catalogue visuel du lot 19.4G.07. Les positions sont décoratives et stables.
const definitions={
 oree:{planets:["terrestre","oceanique","tropicale","desertique","rocheuse"],nebulae:["azur","cyan","or"],stars:["jaune","orange"],moons:["grise","ocre"]},
 onyx:{planets:["lave","rouge","obscure","volcanique","minerale"],nebulae:["cuivre","carmin","cendre"],stars:["rouge","blanche"],moons:["ardoise","volcanique"]},
 vesper:{planets:["anneaux","gazeuse","violette","cristal","glace"],nebulae:["indigo","violet","turquoise"],stars:["bleue","cyan"],moons:["lilas","glace"]}
};
export function regionForSector(id){
 const prefix=String(id??"").split("-")[0];
 return Object.hasOwn(definitions,prefix)?prefix:"oree";
}
const planetPositions=[[.45,.49,1800],[.20,.28,1450],[.76,.33,1600],[.25,.70,1250],[.78,.74,1500]];
const nebulaPositions=[[.25,.38,6200],[.70,.57,5700],[.50,.18,5100]];
const starPositions=[[.16,.16,1600],[.84,.58,1200]];
const moonPositions=[[.50,.47,380],[.29,.72,320]];
function sprites(names,folder,positions,regionPrefix=""){
 return names.map((name,i)=>({path:folder+"/"+regionPrefix+name,x:positions[i][0],y:positions[i][1],size:positions[i][2]}));
}
export function regionalScene(sectorId){
 const region=regionForSector(sectorId),d=definitions[region],flip=sectorId==="oree-b";
 const nebulae=sprites(d.nebulae,"nebuleuses",nebulaPositions,region+"-");
 const bodies=[...sprites(d.stars,"etoiles",starPositions),...sprites(d.planets,"planetes",planetPositions,region+"-"),...sprites(d.moons,"lunes",moonPositions)];
 const position=a=>({...a,x:flip?1-a.x:a.x});
 return {region,background:"fonds-regionaux/"+region,ambiance:"ambiances-regionales/"+region,nebulae:nebulae.map(position),bodies:bodies.map(position)};
}
export function regionalPaths(scene){
 return [scene.background,scene.ambiance,...scene.nebulae.map(a=>a.path),...scene.bodies.map(a=>a.path)];
}
// Les fonds composés occupent la frange sud. Pas de doublon d'astres à pleine opacité.
export function ambianceMix(y,height){
 if(!Number.isFinite(y)||!Number.isFinite(height)||height<=0)return 0;
 const t=Math.max(0,Math.min(1,(y/height-.83)/.10));
 return t*t*(3-2*t);
}
