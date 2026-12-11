import {sectorNavigation} from "../world/sector-layout.js";
import {getSector} from "../world/sectors.js";
import {atlasGraph,sectorRoute,routeHasEdge} from "../world/atlas.js";
import {formatOrion,orionColor,getOrionGrade} from "../world/orion.js";
const colors={station:"#84ddf0",gate:"#e9c57b"};
const symbols={station:"■",gate:"◎"};
const categories={all:"Tous",station:"Stations / hubs",gate:"Portes"};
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
 let tab="local",filter="all",selected=current?.sector===world.sectorId?current.id:null,networkTarget=null,zoom=1,atlasScroll={left:0,top:0};const graph=atlasGraph();
 const p=world.player,sec=getSector(world.sectorId);
 const points=sectorNavigation(world).map(q=>{const gate=world.structures.find(s=>s.id===q.id&&s.type==="jump-gate"),target=gate?getSector(gate.destination):null;return {...q,label:target?"Porte : "+target.label:q.label,...(target?{destination:target.id,security:formatOrion(target.danger)}:{})};});
 const sorted=points.slice().sort((a,b)=>a.distance-b.distance);if(!points.some(q=>q.id===selected))selected=null;
 function draw(){
  const previous=body.querySelector(".atlas-frame");if(previous)atlasScroll={left:previous.scrollLeft,top:previous.scrollTop};
  body.replaceChildren();body.classList.add("navigation-map");body.dataset.mapMode=tab;
  const tabs=node("div",undefined,"map-tabs");for(const [id,label] of [["local","Secteur"],["network","Atlas ORION"]]){const b=button(label,()=>{tab=id;draw();});b.dataset.mapTab=id;b.setAttribute("aria-pressed",String(tab===id));tabs.append(b);}body.append(tabs);
  const title=node("div",undefined,"map-heading");title.append(node("strong",tab==="local"?world.sectorLabel:"Atlas ORION"),node("small",tab==="local"?formatOrion(sec.danger):graph.groups.length+" systèmes · "+graph.nodes.length+" secteurs"));body.append(title);
  if(tab==="local"){
   const tools=node("div",undefined,"map-tools"),category=node("select");category.setAttribute("aria-label","Filtrer les contacts");for(const [id,label] of Object.entries(categories)){const option=node("option",label);option.value=id;category.append(option);}category.value=filter;category.addEventListener("change",()=>{filter=category.value;if(!sorted.some(q=>q.id===selected&&(filter==="all"||q.kind===filter)))selected=null;draw();});tools.append(category);
   const contacts=node("select");contacts.setAttribute("aria-label","Destination");contacts.dataset.mapDestination="true";const placeholder=node("option",sorted.length?"Sélectionner":"Aucun contact identifié");placeholder.value="";contacts.append(placeholder);const visible=sorted.filter(q=>filter==="all"||q.kind===filter);for(const q of visible){const op=node("option",q.label+" · "+q.distance.toLocaleString("fr-FR")+" u");op.value=q.id;contacts.append(op);}contacts.value=selected||"";contacts.disabled=!visible.length;contacts.addEventListener("change",()=>{selected=contacts.value||null;draw();});tools.append(contacts);body.append(tools);
   const map=node("div",undefined,"map-field"),stage=node("div",undefined,"map-stage");map.append(stage);
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 240 360");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","map-grid");
   const add=(name,attrs)=>{const e=document.createElementNS(svg.namespaceURI,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));svg.append(e);};
   for(let x=0;x<=240;x+=40)add("line",{x1:x,y1:0,x2:x,y2:360,stroke:"#24404c","stroke-width":.5});
   for(let y=0;y<=360;y+=40)add("line",{x1:0,y1:y,x2:240,y2:y,stroke:"#24465a","stroke-width":.6});
   const q=points.find(q=>q.id===selected);const px=p.x/world.width*240,py=p.y/world.height*360;for(const r of [12,24,48])add("circle",{cx:px,cy:py,r,fill:"none",stroke:"#315967","stroke-width":.6,"stroke-dasharray":"2 3"});if(q)add("line",{x1:p.x/world.width*240,y1:p.y/world.height*360,x2:q.x/world.width*240,y2:q.y/world.height*360,stroke:"#84ddf0","stroke-dasharray":"4 3","stroke-width":1.5});
   stage.append(svg);for(const q of visible){const b=button(symbols[q.kind],()=>{selected=q.id;draw();},"map-pin");b.style.left=(q.x/world.width*100)+"%";b.style.top=(q.y/world.height*100)+"%";b.style.setProperty("--pin",colors[q.kind]);b.dataset.mapPin=q.id;b.dataset.kind=q.kind;b.setAttribute("aria-pressed",String(selected===q.id));b.setAttribute("aria-label",q.label);b.title=q.label;stage.append(b);}
   const pilot=node("span",undefined,"map-pilot");pilot.style.left=(p.x/world.width*100)+"%";pilot.style.top=(p.y/world.height*100)+"%";stage.append(pilot);body.append(map);
   const legend=node("div",undefined,"map-legend");for(const kind of Object.keys(symbols)){const e=node("span",symbols[kind]+" "+categories[kind]);e.style.color=colors[kind];legend.append(e);}body.append(legend);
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
 function destination(q){
  const detail=node("div",undefined,"map-destination");detail.append(node("strong",q?q.label:"Aucune destination"),node("small",q?q.distance.toLocaleString("fr-FR")+" u"+(q.security?" · "+q.security:""):points.length?"—":"Scannez les infrastructures à proximité"));body.append(detail);
  const actions=node("div",undefined,"map-actions");
  const manual=button("Repère",()=>q&&onManual(q));manual.disabled=!q;
  const auto=button("Auto · 60 %",()=>q&&onAuto(q),"oro-button oro-button--primary");auto.disabled=!q;if(q)auto.dataset.autopilot=q.id;const autoIcon=document.createElement("img");autoIcon.className="service-icon";autoIcon.alt="";autoIcon.src=new URL("../../assets/ui/icons/hd-v2/actions/autopilot.png",import.meta.url).href;auto.prepend(autoIcon);
  const clear=button("×",()=>{onClear();selected=null;draw();});clear.setAttribute("aria-label","Effacer le repère");clear.title="Effacer le repère";actions.append(manual,auto,clear);body.append(actions);
 }
 draw();
}
