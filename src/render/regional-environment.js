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
const planetPositions=[[.37,.43,250],[.20,.28,195],[.76,.33,240],[.25,.70,180],[.78,.74,220]];
const nebulaPositions=[[.25,.38,480],[.70,.57,450],[.50,.18,420]];
const starPositions=[[.16,.16,96],[.84,.58,72]];
const moonPositions=[[.40,.41,65],[.29,.72,52]];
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

// Le secteur est une carte de navigation, pas une surface de texture.
// Les images de fond couvrent la fenêtre avec une marge de 8 %, jamais les 24 000 unités du secteur.
const clamp01=v=>Math.max(0,Math.min(1,v));
export function backdropRect(iw,ih,w,h,c,world){
 const scale=Math.max(w/iw,h/ih)*1.08,dw=iw*scale,dh=ih*scale;
 const fx=clamp01(c.x/Math.max(1,world.width-w)),fy=clamp01(c.y/Math.max(1,world.height-h));
 return {x:-(dw-w)*(.2+.6*fx),y:-(dh-h)*(.2+.6*fy),w:dw,h:dh,scale};
}
export function spriteRect(iw,ih,s,c,w,h,world,parallax){
 const scale=Math.min(1,s.size/Math.max(iw,ih),Math.min(w,h)*.8/Math.max(iw,ih));
 const dw=iw*scale,dh=ih*scale;
 return {x:w/2+(s.x*world.width-c.x-w/2)*parallax-dw/2,y:h/2+(s.y*world.height-c.y-h/2)*parallax-dh/2,w:dw,h:dh,scale};
}
