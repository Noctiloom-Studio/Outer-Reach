import {SECTOR_DEFS,getSector} from "./sectors.js";
// Schematic coordinates are presentation data, never physical sector coordinates.
export function sectorRoute(from,to){
 if(!getSector(from)||!getSector(to))return [];
 const queue=[[from]],seen=new Set([from]);
 for(let i=0;i<queue.length;i++){
  const path=queue[i],last=path.at(-1);if(last===to)return path;
  for(const id of getSector(last).destinations){if(!getSector(id)||seen.has(id))continue;seen.add(id);queue.push([...path,id]);}
 }
 return [];
}
export function atlasGraph(defs=SECTOR_DEFS){
 const groups=[],byName=new Map(),nodes=[],byId=new Map(),edges=[];
 let top=6;
 for(const d of defs){if(!byName.has(d.name)){const g={name:d.name,members:[]};byName.set(d.name,g);groups.push(g);}byName.get(d.name).members.push(d);}
 for(const g of groups){
  const rows=Math.ceil(g.members.length/2),height=29+rows*58;
  Object.assign(g,{x:8,y:top,width:304,height});
  g.members.forEach((d,i)=>{const count=Math.min(2,g.members.length-Math.floor(i/2)*2),n={...d,x:count===1?160:i%2===0?85:235,y:top+45+Math.floor(i/2)*58};nodes.push(n);byId.set(n.id,n);});
  top+=height+13;
 }
 const seen=new Set();
 for(const a of nodes)for(const id of a.destinations){const b=byId.get(id);if(!b)continue;const reciprocal=b.destinations.includes(a.id),key=reciprocal?[a.id,b.id].sort().join("/"):a.id+">"+b.id;if(seen.has(key))continue;seen.add(key);edges.push({id:key,from:a.id,to:b.id,reciprocal});}
 return {width:320,height:top-7,groups,nodes,edges};
}
export function routeHasEdge(route,edge){return route.some((id,i)=>i>0&&(route[i-1]===edge.from&&id===edge.to||edge.reciprocal&&route[i-1]===edge.to&&id===edge.from));}
