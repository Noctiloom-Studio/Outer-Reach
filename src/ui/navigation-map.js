import {REGIONS,SYSTEMS,regionById,systemById,liveSystem,INTERREGIONAL_LINKS,catalogRoute} from "../world/region-registry.js";
import {allDeposits,getCargoType} from "../world/resources.js";
import {isScientificSite} from "../world/science-sites.js";
import {sectorNavigation} from "../world/sector-layout.js";
import {getSector} from "../world/sectors.js";
import {atlasGraph,sectorRoute,routeHasEdge} from "../world/atlas.js";
import {formatOrion,orionColor,getOrionGrade} from "../world/orion.js";
const colors={station:"#84ddf0",gate:"#e9c57b",belt:"#d6ad82",gas:"#8ed5c9",science:"#b7a0ed"};
const symbols={station:"◇",gate:"◎",belt:"◆",gas:"◌",science:"✧"};
const atlasMemory=new WeakMap();
const categories={all:"Tous les contacts",station:"Stations",gate:"Portes",belt:"Minerais",gas:"Gaz",science:"Exploration"};
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function button(text,action,cls="oro-button"){const e=node("button",text,cls);e.type="button";e.addEventListener("click",action);return e;}
export function nextSectorOnRoute(from,to){return sectorRoute(from,to)[1]||null;}
function renderAtlas(graph,world,target,route,onSelect,zoom){
 const frame=node("div",undefined,"atlas-frame");frame.tabIndex=0;frame.setAttribute("aria-label","Carte schématique des systèmes ORION, défilement possible");
 const stage=node("div",undefined,"atlas-stage");stage.style.setProperty("--atlas-zoom",String(zoom));stage.style.setProperty("--atlas-min-height",Math.round(graph.height*.80*zoom)+"px");frame.append(stage);
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 "+graph.width+" "+graph.height);svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","atlas-lines");stage.append(svg);
 const add=(name,attrs)=>{const e=document.createElementNS(svg.namespaceURI,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e;};
 for(const [i,g] of graph.groups.entries()){const tint=["#5cbaa9","#d3a66c","#c77b9d"][i%3];add("rect",{x:g.x,y:g.y,width:g.width,height:g.height,rx:3,fill:tint,"fill-opacity":.035,stroke:tint,"stroke-opacity":.66,"stroke-width":1,"stroke-dasharray":"5 3","data-atlas-boundary":String(i)});const label=node("span",g.name,"atlas-system");label.style.left=(g.x+10)/graph.width*100+"%";label.style.top=(g.y+7)/graph.height*100+"%";label.style.color=tint;stage.append(label);}
 for(const edge of graph.edges){const a=graph.nodes.find(n=>n.id===edge.from),b=graph.nodes.find(n=>n.id===edge.to),active=routeHasEdge(route,edge);add("path",{d:"M"+a.x+" "+a.y+" L"+b.x+" "+b.y,stroke:active?"#e2ad62":"#496878","stroke-width":active?2.8:1.6,"stroke-dasharray":active?"5 2":"none",fill:"none","data-atlas-edge":edge.id,"data-route":String(active)});}
 for(const d of graph.nodes){
  const b=button("",()=>onSelect(d.id),"atlas-node");b.dataset.region=d.id;b.dataset.current=String(d.id===world.sectorId);b.setAttribute("aria-pressed",String(d.id===target.id));b.style.left=d.x/graph.width*100+"%";b.style.top=d.y/graph.height*100+"%";b.style.setProperty("--region",orionColor(d.danger));
  b.setAttribute("aria-label",d.label+" · "+d.name+" · "+formatOrion(d.danger)+(d.id===world.sectorId?" · Position actuelle":""));b.title=b.getAttribute("aria-label");
  b.append(node("strong",(d.id===world.sectorId?"● ":"")+d.label),node("small",formatOrion(d.danger)));stage.append(b);
 }
 return frame;
}
export function renderNavigationMap(world,body,{onManual,onAuto,onClear,current}){
 const saved=atlasMemory.get(world);let tab=saved?.sector===world.sectorId?saved.tab:"local",filter="all",selected=current?.sector===world.sectorId?current.id:null,networkTarget=null,zoom=1,atlasScroll={left:0,top:0};const graph=atlasGraph();let regionId=liveSystem(world.sectorId)?.regionId||"oree",catalogTarget=liveSystem(world.sectorId)?.id||"oree-solearis";if(saved?.sector===world.sectorId&&saved.tab!=="network"){regionId=saved.regionId;catalogTarget=saved.catalogTarget;}else if(tab==="network")tab="region";
 const p=world.player,sec=getSector(world.sectorId);
 const points=sectorNavigation(world).map(q=>{const gate=world.structures.find(s=>s.id===q.id&&s.type==="jump-gate"),target=gate?getSector(gate.destination):null;return {...q,label:target?"Porte : "+target.label:q.label,...(target?{destination:target.id,security:formatOrion(target.danger)}:{})};});
 const point=(o,label,kind)=>({id:o.id,label,kind,x:o.x,y:o.y,distance:Math.round(Math.hypot(o.x-p.x,o.y-p.y))});
 for(const d of allDeposits(world))if(d.scanned&&d.remaining>0)points.push(point(d,getCargoType(d.type).label+" · "+d.remaining+" u",d.kind==="gas"?"gas":"belt"));
 for(const s of world.structures)if(isScientificSite(s)&&s.scanned&&!s.explored)points.push(point(s,s.label,"science"));
 const sorted=points.slice().sort((a,b)=>a.distance-b.distance);if(!points.some(q=>q.id===selected))selected=null;
 function draw(){
  const previous=body.querySelector(".atlas-frame");if(previous)atlasScroll={left:previous.scrollLeft,top:previous.scrollTop};
  atlasMemory.set(world,{sector:world.sectorId,tab,regionId,catalogTarget});body.replaceChildren();body.classList.add("navigation-map");body.dataset.mapMode=tab;
  const tabs=node("div",undefined,"map-tabs");for(const [id,label] of [["universe","Univers"],["region","Régions"],["local","Systèmes"]]){const b=button(label,()=>{tab=id;zoom=1;atlasScroll={left:0,top:0};draw();});b.dataset.mapTab=id;b.setAttribute("aria-pressed",String(tab===id||tab==="network"&&id==="region"));tabs.append(b);}body.append(tabs);
  const title=node("div",undefined,"map-heading");const emblem=node("img",undefined,"atlas-emblem");emblem.src=new URL("../../assets/ui/icons/ship.svg",import.meta.url).href;emblem.alt="";const headingCopy=node("div");headingCopy.append(node("strong","Atlas interstellaire"),node("small",tab==="local"?(liveSystem(world.sectorId)?.label||world.sectorLabel)+" · "+formatOrion(sec.danger):tab==="region"?regionById(regionId).name:"Cartographie · Navigation · Exploration"));title.append(emblem,headingCopy);body.prepend(title);
  if(tab==="universe"||tab==="region"){catalog();return;}
  if(tab==="local"){
   const tools=node("div",undefined,"map-tools"),category=node("select");category.setAttribute("aria-label","Filtrer les contacts");for(const [id,label] of Object.entries(categories)){const option=node("option",label);option.value=id;category.append(option);}category.value=filter;category.addEventListener("change",()=>{filter=category.value;if(!sorted.some(q=>q.id===selected&&(filter==="all"||q.kind===filter)))selected=null;draw();});tools.append(category);
   const contacts=node("select");contacts.setAttribute("aria-label","Destination");contacts.dataset.mapDestination="true";const placeholder=node("option",sorted.length?"Sélectionner":"Aucun contact identifié");placeholder.value="";contacts.append(placeholder);const visible=sorted.filter(q=>filter==="all"||q.kind===filter);for(const q of visible){const op=node("option",q.label+" · "+q.distance.toLocaleString("fr-FR")+" u");op.value=q.id;contacts.append(op);}contacts.value=selected||"";contacts.disabled=!visible.length;contacts.addEventListener("change",()=>{selected=contacts.value||null;draw();});tools.append(contacts);body.append(tools);
   const map=node("div",undefined,"map-field"),stage=node("div",undefined,"map-stage");map.append(stage);stage.style.setProperty("--local-zoom",String(zoom));
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 240 360");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","map-grid");
   const add=(name,attrs)=>{const e=document.createElementNS(svg.namespaceURI,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);};
   for(let x=0;x<=240;x+=40)add("line",{x1:x,y1:0,x2:x,y2:360,stroke:"#24404c","stroke-width":.5});
   for(let y=0;y<=360;y+=40)add("line",{x1:0,y1:y,x2:240,y2:y,stroke:"#24465a","stroke-width":.6});
   const q=points.find(q=>q.id===selected);const px=p.x/world.width*240,py=p.y/world.height*360;for(const r of [12,24,48])add("circle",{cx:px,cy:py,r,fill:"none",stroke:"#315967","stroke-width":.6,"stroke-dasharray":"2 3"});if(q)add("line",{x1:p.x/world.width*240,y1:p.y/world.height*360,x2:q.x/world.width*240,y2:q.y/world.height*360,stroke:"#84ddf0","stroke-dasharray":"4 3","stroke-width":1.5});
   stage.append(svg);for(const q of visible){const b=button(symbols[q.kind],()=>{selected=q.id;draw();},"map-pin");b.style.left=(q.x/world.width*100)+"%";b.style.top=(q.y/world.height*100)+"%";b.style.setProperty("--pin",colors[q.kind]);b.dataset.mapPin=q.id;b.dataset.kind=q.kind;b.setAttribute("aria-pressed",String(selected===q.id));b.setAttribute("aria-label",q.label);b.title=q.label;stage.append(b);}
   const pilot=node("span",undefined,"map-pilot");pilot.style.setProperty("--heading",p.heading+"rad");pilot.style.left=(p.x/world.width*100)+"%";pilot.style.top=(p.y/world.height*100)+"%";stage.append(pilot);body.append(map);const localTools=node("div",undefined,"atlas-local-tools");for(const [label,delta] of [["−",-.25],["+",.25],["⌖",0]]){const b=button(label,()=>{zoom=delta?Math.min(3,Math.max(1,zoom+delta)):1;draw();});b.setAttribute("aria-label",delta<0?"Réduire":delta>0?"Agrandir":"Recentrer la carte");localTools.append(b);}map.append(localTools);
   const legend=node("div",undefined,"map-legend");for(const kind of Object.keys(symbols).filter(k=>k==="station"||k==="gate"||points.some(q=>q.kind===k))){const e=node("span",symbols[kind]+" "+categories[kind]);e.style.color=colors[kind];legend.append(e);}body.append(legend);
   destination(q);
  }else{
   const target=getSector(networkTarget||world.sectorId),route=sectorRoute(world.sectorId,target.id),next=route[1],gate=points.find(q=>q.destination===next);
   const tools=node("div",undefined,"atlas-tools");const destinationSelect=node("select");destinationSelect.setAttribute("aria-label","Destination de l’atlas");destinationSelect.dataset.atlasDestination="true";for(const d of graph.nodes){const op=node("option",d.label+" · "+getOrionGrade(d.danger).roman);op.value=d.id;destinationSelect.append(op);}destinationSelect.value=target.id;destinationSelect.addEventListener("change",()=>{networkTarget=destinationSelect.value;draw();});tools.append(destinationSelect);
   const minus=button("−",()=>{zoom=Math.max(1,zoom-.25);draw();}),plus=button("+",()=>{zoom=Math.min(2,zoom+.25);draw();});minus.disabled=zoom<=1;plus.disabled=zoom>=2;minus.setAttribute("aria-label","Réduire le zoom de l’atlas");plus.setAttribute("aria-label","Agrandir le zoom de l’atlas");minus.dataset.atlasZoom="out";plus.dataset.atlasZoom="in";tools.append(minus,plus);body.append(tools);
   const atlas=renderAtlas(graph,world,target,route,id=>{networkTarget=id;draw();},zoom);body.append(atlas);atlas.scrollLeft=atlasScroll.left;atlas.scrollTop=atlasScroll.top;
   const legend=node("div",undefined,"atlas-legend");legend.append(node("span","● Vous"),node("span","┄ Trajet"),node("span","┈ Limites schématiques"));body.append(legend);
   const desc=node("div",undefined,"map-destination atlas-destination");
   desc.append(node("strong",target.id===world.sectorId?"Secteur actuel":target.label),node("small",formatOrion(target.danger)+(route.length>1?" · "+(route.length-1)+" saut(s)":"")));
   if(route.length>1){const risk=Math.max(...route.map(id=>getSector(id).danger));const path=node("small",route.map(id=>getSector(id).label).join(" → "),"atlas-route-copy");path.title=path.textContent;desc.append(path,node("small","Risque maximal : "+formatOrion(risk)));if(!gate)desc.append(node("small","Prochaine porte non identifiée · découverte par scan"));else desc.append(node("small","Prochaine : "+gate.label));}
   if(!route.length)desc.append(node("small","Aucune connexion disponible"));
   body.append(desc);
   const action=button(target.id===world.sectorId?"Carte locale":gate?"Vers la prochaine porte":next?"Porte à découvrir":"Route indisponible",()=>{if(gate){selected=gate.id;filter="gate";}tab="local";draw();});action.disabled=target.id!==world.sectorId&&!gate;action.dataset.regionRoute="true";body.append(action);
  }
 }
 function catalog(){
  const universe=tab==="universe",r=regionById(regionId),target=systemById(catalogTarget),route=catalogRoute(liveSystem(world.sectorId)?.id,catalogTarget),positions=[[75,85],[250,186],[105,310]],w=340,h=380;
  const tools=node("div",undefined,"atlas-tools");const pick=node("select");pick.setAttribute("aria-label",universe?"Région":"Système");
  for(const item of universe?REGIONS:r.systems){const o=node("option",item.name||item.label);o.value=item.id;pick.append(o);}
  pick.value=universe?regionId:catalogTarget;pick.addEventListener("change",()=>{if(universe){regionId=pick.value;catalogTarget=regionById(regionId).systems[0].id;}else catalogTarget=pick.value;draw();});
  const minus=button("−",()=>{zoom=Math.max(1,zoom-.25);draw();}),plus=button("+",()=>{zoom=Math.min(2,zoom+.25);draw();});minus.dataset.atlasZoom="out";plus.dataset.atlasZoom="in";minus.disabled=zoom<=1;plus.disabled=zoom>=2;tools.append(pick,minus,plus);if(!universe)body.append(tools);
  const frame=node("div",undefined,"atlas-frame atlas-catalog"),stage=node("div",undefined,"atlas-stage");stage.style.setProperty("--atlas-zoom",String(zoom));stage.style.setProperty("--atlas-min-height",Math.round(300*zoom)+"px");frame.append(stage);
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 340 380");svg.setAttribute("preserveAspectRatio","none");svg.classList.add("atlas-lines");svg.setAttribute("aria-hidden","true");stage.append(svg);
  const add=(name,attrs)=>{const e=document.createElementNS(svg.namespaceURI,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e;};
  for(let i=0;i<120;i++)add("circle",{cx:i*137.39%w,cy:i*83.71%h,r:i%13===0?1:.4,fill:"#a3c8de",opacity:.45});
  const pos=(b,x,y)=>{b.style.left=x/w*100+"%";b.style.top=y/h*100+"%";stage.append(b);};
  if(universe){
   frame.classList.add("atlas-universe");stage.style.setProperty("--atlas-min-height","0px");
   // Territory outlines are cartographic artwork, while stars and links are canonical data.
   const territories=[
    {box:[13,17,184,150],label:[110,9],path:"M8 80 L20 65 20 55 34 47 43 47 43 35 62 35 69 28 89 28 99 25 109 25 118 26 132 26 132 39 150 39 161 32 175 32 187 45 190 58 206 58 216 72 211 87 211 99 196 111 183 111 183 124 163 124 154 139 132 139 117 151 100 151 91 166 75 169 66 155 48 155 48 142 30 142 30 123 17 114 17 99 8 94 Z"},
    {box:[202,111,118,138],label:[265,80],path:"M186 159 L199 148 211 148 211 137 225 128 240 128 240 115 252 108 267 108 275 96 289 96 289 117 301 126 316 126 316 139 330 147 336 164 331 180 336 190 324 206 324 222 308 229 296 229 289 245 272 245 261 255 245 249 230 249 220 234 203 234 196 222 182 218 188 202 201 189 185 183 Z"},
    {box:[36,253,153,100],label:[106,205],path:"M10 294 L22 280 22 264 40 256 49 240 65 240 76 222 88 232 103 232 103 246 123 246 123 258 145 258 153 270 173 270 173 282 190 282 190 296 210 305 219 316 214 332 196 332 184 348 165 348 158 360 138 360 126 369 106 364 91 373 75 362 57 362 49 349 32 349 32 337 17 330 17 314 8 308 Z"}
   ];
   const defs=document.createElementNS(svg.namespaceURI,"defs");svg.append(defs);
   const coords=new Map();
   REGIONS.forEach((g,i)=>{
    const t=territories[i],clip=document.createElementNS(svg.namespaceURI,"clipPath"),shape=document.createElementNS(svg.namespaceURI,"path");clip.id="atlas-clip-"+g.id;shape.setAttribute("d",t.path);clip.append(shape);defs.append(clip);
    const gradient=document.createElementNS(svg.namespaceURI,"radialGradient");gradient.id="atlas-glow-"+g.id;
    for(const [offset,opacity] of [["0%",".27"],["100%",".06"]]){const stop=document.createElementNS(svg.namespaceURI,"stop");stop.setAttribute("offset",offset);stop.setAttribute("stop-color",g.color);stop.setAttribute("stop-opacity",opacity);gradient.append(stop);}defs.append(gradient);
    const outline=add("path",{d:t.path,fill:"url(#"+gradient.id+")",stroke:g.color,"stroke-width":1.1,"stroke-linejoin":"round","data-universe-territory":g.id,"data-selected":String(g.id===regionId)});
    outline.style.pointerEvents="auto";outline.style.cursor="pointer";outline.addEventListener("click",()=>{if(frame.dataset.dragging==="true")return;regionId=g.id;catalogTarget=g.systems[0].id;draw();});
    for(let x=0;x<=340;x+=15)add("line",{x1:x,y1:0,x2:x,y2:380,stroke:g.color,"stroke-opacity":.12,"stroke-width":.5,"clip-path":"url(#"+clip.id+")"});
    for(let y=0;y<=380;y+=15)add("line",{x1:0,y1:y,x2:340,y2:y,stroke:g.color,"stroke-opacity":.12,"stroke-width":.5,"clip-path":"url(#"+clip.id+")"});
    const [bx,by,bw,bh]=t.box;
    for(const s of g.systems){
      let x=bx+(s.x/340)*bw,y=by+(s.y/380)*bh;
      const center=[bx+bw/2,by+bh/2];
      // Polygon containment is independent of browser layout.
      const vertices=t.path.match(/\d+\s+\d+/g).map(pair=>pair.split(/\s+/).map(Number));
      const contains=(px,py)=>{let hit=false;for(let i=0,j=vertices.length-1;i<vertices.length;j=i++){const [xi,yi]=vertices[i],[xj,yj]=vertices[j];if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)hit=!hit;}return hit;};
      const clear=()=>[[0,0],[-6,0],[6,0],[0,-6],[0,6],[-4,-4],[4,4],[-4,4],[4,-4]].every(([dx,dy])=>contains(x+dx,y+dy));
      for(let n=0;n<40&&!clear();n++){x+=(center[0]-x)*.12;y+=(center[1]-y)*.12;}
      coords.set(s.id,[x,y]);
    }
    const seen=new Set();for(const s of g.systems)for(const id of s.destinations){const key=[s.id,id].sort().join("/");if(seen.has(key)||!coords.has(id))continue;seen.add(key);const [x,y]=coords.get(s.id),[xx,yy]=coords.get(id);add("line",{x1:x,y1:y,x2:xx,y2:yy,stroke:g.color,"stroke-opacity":.42,"stroke-width":.8,"clip-path":"url(#"+clip.id+")","data-universe-internal":key});}
    for(const s of g.systems){const [x,y]=coords.get(s.id);add("circle",{cx:x,cy:y,r:2.6,fill:orionColor(s.danger),stroke:g.color,"stroke-width":.5,"data-universe-system":s.id});}
    const b=button("",()=>{if(frame.dataset.dragging==="true")return;regionId=g.id;catalogTarget=g.systems[0].id;draw();},"atlas-region-label");b.dataset.catalogRegion=g.id;b.setAttribute("aria-pressed",String(g.id===regionId));b.style.setProperty("--territory-color",g.color);b.setAttribute("aria-label",g.name);b.append(node("strong",g.name));pos(b,...t.label);
   });
   for(const [a,b] of INTERREGIONAL_LINKS){const x=coords.get(a),y=coords.get(b);add("line",{x1:x[0],y1:x[1],x2:y[0],y2:y[1],stroke:"#d7b16e","stroke-width":1.3,"stroke-dasharray":"5 4","data-universe-link":a+"/"+b});}
   // Wheel and pinch zoom the map only; dragging never changes the selected region.
   let scale=1,drag=null,swallow=false;const pointers=new Map();
   const resize=(value,x,y)=>{const old=scale;scale=Math.max(1,Math.min(3,value));if(old===scale)return;const rect=frame.getBoundingClientRect(),px=x-rect.left,py=y-rect.top,left=(frame.scrollLeft+px)/old,top=(frame.scrollTop+py)/old;stage.style.setProperty("--atlas-zoom",String(scale));frame.scrollLeft=left*scale-px;frame.scrollTop=top*scale-py;};
   frame.addEventListener("wheel",e=>{e.preventDefault();resize(scale*(e.deltaY<0?1.12:1/1.12),e.clientX,e.clientY);},{passive:false});
   frame.addEventListener("pointerdown",e=>{if(e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1){drag={x:e.clientX,y:e.clientY,left:frame.scrollLeft,top:frame.scrollTop};swallow=false;frame.dataset.dragging="false";}else{drag=null;swallow=true;frame.dataset.dragging="true";}});
   frame.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;const previous=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)[1],before=Math.hypot(previous.x-other.x,previous.y-other.y),after=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(before>0)resize(scale*after/before,(e.clientX+other.x)/2,(e.clientY+other.y)/2);return;}if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5){swallow=true;frame.dataset.dragging="true";frame.setPointerCapture(e.pointerId);frame.scrollLeft=drag.left+drag.x-e.clientX;frame.scrollTop=drag.top+drag.y-e.clientY;}});
   const release=e=>{pointers.delete(e.pointerId);if(!pointers.size)drag=null;};frame.addEventListener("pointerup",release);frame.addEventListener("pointercancel",release);
   frame.addEventListener("click",e=>{if(swallow){e.stopImmediatePropagation();e.preventDefault();swallow=false;frame.dataset.dragging="false";}},true);
  }else{
   const seen=new Set();for(const s of r.systems)for(const id of s.destinations){const d=systemById(id),key=[s.id,id].sort().join("/");if(seen.has(key))continue;seen.add(key);add("line",{x1:s.x,y1:s.y,x2:d.x,y2:d.y,stroke:route.some((id,i)=>i>0&&[route[i-1],id].sort().join("/")===key)?"#e2ad62":"#7096ab","stroke-width":route.some((id,i)=>i>0&&[route[i-1],id].sort().join("/")===key)?2.4:1.4,"data-catalog-edge":key});}
   for(const s of r.systems){const b=button("",()=>{catalogTarget=s.id;draw();},"atlas-star-node");b.dataset.catalogSystem=s.id;b.dataset.current=String(s.liveId===world.sectorId);b.setAttribute("aria-pressed",String(s.id===catalogTarget));b.style.setProperty("--region",orionColor(s.danger));b.append(node("i"),node("strong",s.label),node("small","ORION "+getOrionGrade(s.danger).roman));pos(b,s.x,s.y);}
   for(const pair of INTERREGIONAL_LINKS){const own=pair.find(id=>systemById(id).regionId===r.id);if(!own)continue;const s=systemById(own),other=systemById(pair.find(id=>id!==own)),y=s.y<150?8:367;add("line",{x1:s.x,y1:s.y,x2:s.x,y2:y,stroke:"#e2ad62","stroke-dasharray":"4 3"});const b=button("↔ "+other.label,()=>{regionId=other.regionId;catalogTarget=other.id;draw();},"atlas-bridge");pos(b,s.x,y);}
  }
  body.append(frame);frame.scrollLeft=atlasScroll.left;frame.scrollTop=atlasScroll.top;
  const detail=node("div",undefined,"map-destination atlas-destination");
  if(universe){detail.append(node("strong",r.name),node("small","10 systèmes · 50 stations prévues · ORION "+getOrionGrade(Math.min(...r.systems.map(s=>s.danger))).roman+" à "+getOrionGrade(Math.max(...r.systems.map(s=>s.danger))).roman));body.append(detail);}
  else{detail.append(node("strong",target.label),node("small",formatOrion(target.danger)),node("small",target.liveId?"Système jouable · réseau actuel":"Cartographié · ouverture future"),node("small",route.length>1?"Route ORION : "+(route.length-1)+" saut(s) · "+route.map(id=>systemById(id).label).join(" → "):"Position actuelle","atlas-route-copy"));body.append(detail);const action=button(target.liveId===world.sectorId?"Voir le système actuel":target.liveId?"Itinéraire disponible":"Système non ouvert",()=>{if(target.liveId===world.sectorId){tab="local";filter="all";}else{networkTarget=target.liveId;tab="network";}draw();});action.disabled=!target.liveId;body.append(action);}
  const legend=node("div",undefined,"atlas-legend");for(let i=1;i<=5;i++){const e=node("span","● "+getOrionGrade(i).roman);e.style.color=orionColor(i);legend.append(e);}if(!universe)body.append(legend);
 }
 function destination(q){
  const detail=node("div",undefined,"map-destination");detail.append(node("strong",q?q.label:"Aucune destination"),node("small",q?q.distance.toLocaleString("fr-FR")+" u"+(q.security?" · "+q.security:""):points.length?"—":"Scannez les infrastructures à proximité"));body.append(detail);
  const actions=node("div",undefined,"map-actions");
  const manual=button("Repère",()=>q&&onManual(q));manual.disabled=!q;
  const auto=button("Auto · 60 %",()=>q&&onAuto(q),"oro-button oro-button--primary");auto.disabled=!q;if(q)auto.dataset.autopilot=q.id;const autoIcon=document.createElement("img");autoIcon.className="service-icon";autoIcon.alt="";autoIcon.src=new URL("../../assets/ui/icons/hd-v2/actions/autopilot.png",import.meta.url).href;auto.prepend(autoIcon);
  const clear=button("×",()=>{onClear();selected=null;draw();});clear.setAttribute("aria-label","Effacer le repère");clear.title="Effacer le repère";actions.append(manual,auto,clear);body.append(actions);
 }
 draw();
}
