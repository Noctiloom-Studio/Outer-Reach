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
  const minus=button("−",()=>{zoom=Math.max(1,zoom-.25);draw();}),plus=button("+",()=>{zoom=Math.min(2,zoom+.25);draw();});minus.dataset.atlasZoom="out";plus.dataset.atlasZoom="in";minus.disabled=zoom<=1;plus.disabled=zoom>=2;tools.append(pick,minus,plus);body.append(tools);
  const frame=node("div",undefined,"atlas-frame atlas-catalog"),stage=node("div",undefined,"atlas-stage");stage.style.setProperty("--atlas-zoom",String(zoom));stage.style.setProperty("--atlas-min-height",Math.round(300*zoom)+"px");frame.append(stage);
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 340 380");svg.setAttribute("preserveAspectRatio","none");svg.classList.add("atlas-lines");svg.setAttribute("aria-hidden","true");stage.append(svg);
  const add=(name,attrs)=>{const e=document.createElementNS(svg.namespaceURI,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);return e;};
  for(let i=0;i<120;i++)add("circle",{cx:i*137.39%w,cy:i*83.71%h,r:i%13===0?1:.4,fill:"#a3c8de",opacity:.45});
  const pos=(b,x,y)=>{b.style.left=x/w*100+"%";b.style.top=y/h*100+"%";stage.append(b);};
  if(universe){
   for(const [a,b] of INTERREGIONAL_LINKS){const x=positions[REGIONS.findIndex(r=>r.id===systemById(a).regionId)],y=positions[REGIONS.findIndex(r=>r.id===systemById(b).regionId)];add("line",{x1:x[0],y1:x[1],x2:y[0],y2:y[1],stroke:"#d7b16e","stroke-dasharray":"5 4","data-universe-link":a+"/"+b});}
   REGIONS.forEach((g,i)=>{const [x,y]=positions[i];add("ellipse",{cx:x,cy:y,rx:70,ry:45,fill:g.color,"fill-opacity":.1,stroke:g.color,"stroke-dasharray":"4 3"});g.systems.forEach((s,j)=>add("circle",{cx:x+Math.sin(j*2.4)*52,cy:y+Math.cos(j*1.7)*31,r:2.5,fill:orionColor(s.danger)}));const b=button("",()=>{regionId=g.id;catalogTarget=g.systems[0].id;draw();},"atlas-region-label");b.dataset.catalogRegion=g.id;b.setAttribute("aria-pressed",String(g.id===regionId));b.append(node("strong",g.name),node("small","10 systèmes"));pos(b,x,y);});
  }else{
   const seen=new Set();for(const s of r.systems)for(const id of s.destinations){const d=systemById(id),key=[s.id,id].sort().join("/");if(seen.has(key))continue;seen.add(key);add("line",{x1:s.x,y1:s.y,x2:d.x,y2:d.y,stroke:route.some((id,i)=>i>0&&[route[i-1],id].sort().join("/")===key)?"#e2ad62":"#7096ab","stroke-width":route.some((id,i)=>i>0&&[route[i-1],id].sort().join("/")===key)?2.4:1.4,"data-catalog-edge":key});}
   for(const s of r.systems){const b=button("",()=>{catalogTarget=s.id;draw();},"atlas-star-node");b.dataset.catalogSystem=s.id;b.dataset.current=String(s.liveId===world.sectorId);b.setAttribute("aria-pressed",String(s.id===catalogTarget));b.style.setProperty("--region",orionColor(s.danger));b.append(node("i"),node("strong",s.label),node("small","ORION "+getOrionGrade(s.danger).roman));pos(b,s.x,s.y);}
   for(const pair of INTERREGIONAL_LINKS){const own=pair.find(id=>systemById(id).regionId===r.id);if(!own)continue;const s=systemById(own),other=systemById(pair.find(id=>id!==own)),y=s.y<150?8:367;add("line",{x1:s.x,y1:s.y,x2:s.x,y2:y,stroke:"#e2ad62","stroke-dasharray":"4 3"});const b=button("↔ "+other.label,()=>{regionId=other.regionId;catalogTarget=other.id;draw();},"atlas-bridge");pos(b,s.x,y);}
  }
  body.append(frame);frame.scrollLeft=atlasScroll.left;frame.scrollTop=atlasScroll.top;
  const detail=node("div",undefined,"map-destination atlas-destination");
  if(universe){detail.append(node("strong",r.name),node("small","10 systèmes · 50 stations prévues · ORION "+getOrionGrade(Math.min(...r.systems.map(s=>s.danger))).roman+" à "+getOrionGrade(Math.max(...r.systems.map(s=>s.danger))).roman));body.append(detail,button("Explorer la région",()=>{tab="region";zoom=1;draw();}));}
  else{detail.append(node("strong",target.label),node("small",formatOrion(target.danger)),node("small",target.liveId?"Système jouable · réseau actuel":"Cartographié · ouverture future"),node("small",route.length>1?"Route ORION : "+(route.length-1)+" saut(s) · "+route.map(id=>systemById(id).label).join(" → "):"Position actuelle","atlas-route-copy"));body.append(detail);const action=button(target.liveId===world.sectorId?"Voir le système actuel":target.liveId?"Itinéraire disponible":"Système non ouvert",()=>{if(target.liveId===world.sectorId){tab="local";filter="all";}else{networkTarget=target.liveId;tab="network";}draw();});action.disabled=!target.liveId;body.append(action);}
  const legend=node("div",undefined,"atlas-legend");for(let i=1;i<=5;i++){const e=node("span","● "+getOrionGrade(i).roman);e.style.color=orionColor(i);legend.append(e);}body.append(legend);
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
