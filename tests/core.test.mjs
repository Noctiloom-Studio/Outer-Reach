import test from "node:test";import assert from "node:assert/strict";
import {normalize,createWorld,step,cameraFor,advance,directions} from "../src/core/simulation.js";
test("diagonales normalisées et claviers AZERTY/QWERTY",()=>{assert.ok(Math.abs(Math.hypot(...Object.values(normalize(1,1)))-1)<1e-9);assert.deepEqual(directions(new Set(["q","z"])),normalize(-1,-1));assert.deepEqual(directions(new Set(["ArrowLeft","ArrowRight"])),{x:0,y:0});assert.deepEqual(directions(new Set(["w","d"])),normalize(1,-1));});
test("pilotage, inertie, limite de vitesse et arrêt",()=>{const w=createWorld(),x=w.player.x;for(let i=0;i<60;i++)step(w,{x:1,y:0},1/60);assert.ok(w.player.x>x+100);assert.ok(w.player.vx<=220);for(let i=0;i<120;i++)step(w,{x:0,y:0},1/60);assert.ok(Math.abs(w.player.vx)<.01);});
test("bornes et protection des deltas",()=>{const w=createWorld();w.player.x=w.width-17;w.player.vx=220;step(w,{x:1,y:0},999);assert.equal(w.player.x,w.width-16);assert.equal(w.player.vx,0);const x=w.player.x;step(w,{x:1,y:0},NaN);assert.equal(w.player.x,x);step(w,{x:Infinity,y:NaN},.016);assert.ok(Number.isFinite(w.player.x));});
test("caméra centrée et bornée",()=>{const w=createWorld();assert.deepEqual(cameraFor(w,320,640),{x:10640,y:17180});w.player.x=0;w.player.y=w.height;assert.deepEqual(cameraFor(w,320,640),{x:0,y:35360});});
test("pas fixe indépendant du taux de rendu, reprise bornée",()=>{const a=createWorld(),b=createWorld(),ca={accumulator:0},cb={accumulator:0};for(let i=0;i<30;i++)advance(ca,1/30,dt=>step(a,{x:1,y:1},dt));for(let i=0;i<120;i++)advance(cb,1/120,dt=>step(b,{x:1,y:1},dt));assert.ok(Math.abs(a.player.x-b.player.x)<1e-8);assert.ok(Math.abs(a.player.y-b.player.y)<1e-8);assert.equal(advance({accumulator:0},999,()=>{}),6);});

import {radarPoint,displayPercent,createHudState} from "../src/ui/hud-model.js";
test("radar : projection, limite et contacts invalides",()=>{const p={x:100,y:100};assert.deepEqual(radarPoint(p,p),{left:50,top:50});assert.deepEqual(radarPoint(p,{x:700,y:100}),{left:92,top:50});assert.equal(radarPoint(p,{x:701,y:100}),null);assert.equal(radarPoint(p,{x:NaN,y:0}),null);});
test("jauges bornées et état de HUD indépendant",()=>{assert.equal(displayPercent(7,10),70);assert.equal(displayPercent(-1),0);assert.equal(displayPercent(140),100);assert.equal(displayPercent(10,0),0);const a=createHudState(),b=createHudState();a.hull=2;assert.equal(b.hull,100);assert.equal(b.cargo,0);});

import {environmentBlend,tileOffset} from "../src/render/environment-model.js";
test("environnements : transition continue, bornes et valeurs invalides",()=>{assert.equal(environmentBlend(0,3600).mix,0);assert.equal(environmentBlend(1800,3600).first,"blue-nebula");assert.equal(environmentBlend(3600,3600).mix,1);assert.equal(environmentBlend(1799,3600).mix,1);assert.equal(environmentBlend(1801,3600).mix,0);assert.ok(environmentBlend(1200,3600).mix>0&&environmentBlend(1200,3600).mix<1);assert.equal(environmentBlend(NaN,0).first,"blue-nebula");});
test("parallaxe : tuilage sans trou et déplacement borné",()=>{assert.equal(tileOffset(1000,.12,768),-120);assert.equal(tileOffset(6400,.12,768),0);assert.equal(tileOffset(-100,.12,768),-756);assert.equal(tileOffset(100,.12,0),0);});

import {createStations,stationVisible,STATION_TYPES} from "../src/world/stations.js";
test("stations : variantes distinctes, coordonnées historiques et état indépendant",()=>{const a=createWorld(),b=createWorld();assert.equal(a.stations.length,5);assert.equal(new Set(a.stations.map(s=>s.id)).size,5);assert.equal(new Set(a.stations.map(s=>s.type)).size,3);assert.equal(a.station,a.stations[0]);assert.deepEqual([a.station.x,a.station.y],[10500,17500]);assert.equal(STATION_TYPES.length,3);a.stations[0].x=0;assert.equal(b.station.x,10500);for(const s of createStations())assert.ok(s.x>s.size/2&&s.x<2400-s.size/2&&s.y>s.size/2&&s.y<3600-s.size/2);});
test("stations : visibilité avec marge et absence de rendu hors caméra",()=>{const s={x:100,y:100,size:40};assert.equal(stationVisible(s,{x:80,y:80},100,100,0),true);assert.equal(stationVisible(s,{x:120,y:80},100,100,0),true);assert.equal(stationVisible(s,{x:121,y:80},100,100,0),false);assert.equal(stationVisible(s,{x:121,y:80},100,100),true);});

import {SHIP_TYPES,STARTER_SHIP,getShipType,shipFrame,shipFrameRect,propulsionLevel} from "../src/world/ships.js";
test("vaisseaux : catalogue indépendant, modèle initial et fallback",()=>{assert.equal(SHIP_TYPES.length,4);assert.equal(new Set(SHIP_TYPES.map(s=>s.id)).size,4);assert.equal(createWorld().player.shipType,STARTER_SHIP);assert.equal(getShipType("inconnu").id,STARTER_SHIP);assert.ok(Object.isFrozen(SHIP_TYPES[0].nozzles));});
test("vaisseaux : 16 orientations et bouclage des angles",()=>{for(let i=0;i<16;i++){assert.equal(shipFrame(i*Math.PI/8),i);assert.equal(shipFrame((i-16)*Math.PI/8),i);const r=shipFrameRect(i*Math.PI/8);assert.ok(r.x>=0&&r.y>=0&&r.x+r.size<=192&&r.y+r.size<=192);}assert.equal(shipFrame(Math.PI*2),0);assert.equal(shipFrame(NaN),0);assert.deepEqual(shipFrameRect(Math.PI/2),{index:4,x:0,y:48,size:48});});
test("vaisseaux : propulsion visuelle bornée",()=>{assert.equal(propulsionLevel(0,0),0);assert.equal(propulsionLevel(12,0),0);assert.equal(propulsionLevel(220,0),1);assert.equal(propulsionLevel(999,0),1);assert.equal(propulsionLevel(NaN,0),0);});

import {RESOURCE_TYPES,getResourceType,createDeposits,depositVisible} from "../src/world/resources.js";
test("ressources : catalogue, identifiants, coordonnées et indépendance",()=>{const a=createWorld(),b=createWorld();assert.equal(RESOURCE_TYPES.length,6);assert.equal(a.rocks.length,32);assert.equal(new Set(a.rocks.map(r=>r.id)).size,32);assert.deepEqual(a.rocks.slice(0,4).map(r=>[r.x,r.y,r.r]),[[9300,10730,25],[18800,13230,36],[3800,21230,18],[13300,32230,29]]);for(const d of createDeposits())assert.ok(getResourceType(d.type));a.rocks[0].x=0;assert.equal(b.rocks[0].x,9300);assert.equal(getResourceType("unknown"),null);});
test("ressources : visibilité de bord et exclusion hors caméra",()=>{const d={x:100,y:100,r:20};assert.equal(depositVisible(d,{x:120,y:80},100,100,0),true);assert.equal(depositVisible(d,{x:121,y:80},100,100,0),false);assert.equal(depositVisible(d,{x:121,y:80},100,100),true);});

import {STRUCTURE_TYPES,getStructureType,createStructures,structureVisible} from "../src/world/structures.js";
test("structures : catalogue, symboles distincts et état indépendant",()=>{const a=createWorld(),b=createWorld();assert.equal(STRUCTURE_TYPES.length,4);assert.equal(a.structures.length,6);assert.equal(new Set(a.structures.map(s=>s.id)).size,6);assert.equal(new Set(a.structures.map(s=>s.symbol)).size,4);for(const s of createStructures()){assert.ok(getStructureType(s.type));assert.ok(s.x>s.size/2&&s.x<2400-s.size/2&&s.y>s.size/2&&s.y<3600-s.size/2);for(const o of [...a.stations,...a.rocks,...a.structures.filter(o=>o.id!==s.id)])assert.ok(Math.hypot(s.x-o.x,s.y-o.y)>s.size/2+(o.size?o.size/2:o.r));}a.structures[0].x=0;assert.equal(b.structures[0].x,21000);assert.equal(getStructureType("unknown"),null);});
test("structures : visibilité bornée",()=>{const s={x:100,y:100,size:40};assert.equal(structureVisible(s,{x:120,y:80},100,100,0),true);assert.equal(structureVisible(s,{x:121,y:80},100,100,0),false);assert.equal(structureVisible(s,{x:121,y:80},100,100),true);});

import {EFFECT_CYCLE,SCAN_DURATION,SCAN_RANGE,createEffectsState,advanceEffects,pulse,scanVisual,thrustLength} from "../src/render/effects-model.js";
test("effets : temps borné, pause, reprise et bouclage",()=>{const s=createEffectsState(),p={x:1200,y:1800};advanceEffects(s,999,true,0,p);assert.equal(s.time,.1);advanceEffects(s,1,false,0,p);assert.equal(s.time,.1);advanceEffects(s,NaN,true,0,p);assert.equal(s.time,.1);s.time=EFFECT_CYCLE-.05;advanceEffects(s,.1,true,0,p);assert.ok(s.time<.1);assert.equal(pulse(NaN),.5);assert.ok(pulse(.5,2)<=1);});
test("effets : impulsion de scan ancrée, unique et expirée",()=>{const s=createEffectsState(),p={x:100,y:200};assert.equal(scanVisual(s.scanAge),null);advanceEffects(s,.016,true,1,p);assert.equal(s.scanAge,0);assert.equal(scanVisual(s.scanAge).radius,24);p.x=300;advanceEffects(s,.1,true,1,p);assert.equal(s.scanX,100);assert.ok(scanVisual(s.scanAge).radius<SCAN_RANGE);for(let i=0;i<15;i++)advanceEffects(s,.1,true,1,p);assert.equal(s.scanAge,SCAN_DURATION);assert.equal(scanVisual(s.scanAge),null);advanceEffects(s,.016,true,2,p);assert.equal(s.scanX,300);assert.equal(s.scanAge,0);});
test("effets : mouvement réduit et propulsion bornée",()=>{const s=createEffectsState();advanceEffects(s,.1,true,1,{x:10,y:20},true);assert.equal(s.time,0);assert.equal(s.seenScan,1);assert.equal(scanVisual(s.scanAge),null);assert.equal(thrustLength(0,0),0);assert.equal(thrustLength(NaN,0),0);assert.equal(thrustLength(1,0,true),12);assert.ok(thrustLength(99,.04)<=14);assert.equal(thrustLength(1,1,true),thrustLength(1,2,true));});

import {createSector,createLegacySector,START_SECTOR,SECTOR_DEFS} from "../src/world/sectors.js";
import {JUMP_RANGE,JUMP_MAX_SPEED,ARRIVAL_OFFSET,nearestGate,jumpReadiness,travel} from "../src/core/navigation.js";
test("navigation : deux secteurs distincts et liens réciproques",()=>{const a=createSector(START_SECTOR),b=createSector("oree-b");assert.equal(SECTOR_DEFS.length,4);assert.equal(a.structures[0].destination,b.id);assert.equal(b.structures[0].destination,a.id);assert.notEqual(a.structures[0].x,b.structures[0].x);assert.equal(createSector("missing"),null);for(const s of SECTOR_DEFS.map(d=>createSector(d.id))){const objects=[...s.stations,...s.rocks,...s.structures];for(const o of objects){const r=o.r??o.size/2;assert.ok(o.x-r>=0&&o.x+r<=s.width&&o.y-r>=0&&o.y+r<=s.height);for(const other of objects.filter(v=>v!==o))assert.ok(Math.hypot(o.x-other.x,o.y-other.y)>r+(other.r??other.size/2));}}});
test("navigation : refus hors portée et à vitesse excessive, sans mutation",()=>{const w=createWorld(),p=w.player;assert.equal(travel(w).reason,"distance");assert.equal(w.navigationSerial,0);const g=nearestGate(w).gate;p.x=g.x-JUMP_RANGE;p.y=g.y;p.vx=JUMP_MAX_SPEED+1;assert.equal(travel(w).reason,"scan");scanContacts(w);assert.equal(travel(w).reason,"speed");assert.equal(w.sectorId,START_SECTOR);p.vx=JUMP_MAX_SPEED;assert.equal(jumpReadiness(w).ok,true);});
test("navigation : saut, retour, conservation du joueur et de l’état du secteur",()=>{const w=createWorld(),p=w.player,original=w.stations;w.rocks[0].exampleState=7;p.x=w.structures[0].x;p.y=w.structures[0].y;p.vx=0;scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.sectorId,"oree-b");assert.equal(w.player,p);assert.equal(w.navigationSerial,1);const g=nearestGate(w).gate;assert.deepEqual([p.x,p.y,p.vx,p.vy],[g.x+ARRIVAL_OFFSET,g.y,0,0]);assert.equal(travel(w).reason,"distance");p.x=g.x;p.y=g.y;scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.sectorId,START_SECTOR);assert.equal(w.stations,original);assert.equal(w.rocks[0].exampleState,7);assert.equal(w.navigationSerial,2);});

import {createCargo,cargoUsed,scanDeposits,toggleMining,stepMining,miningReadiness,CARGO_CAPACITY,MINE_CYCLE,MINE_YIELD} from "../src/core/mining.js";
test("extraction : détection dans le rayon et état persistant",()=>{const w=createWorld();assert.equal(miningReadiness(w).reason,"scan");Object.assign(w.player,{x:w.rocks[0].x+150,y:w.rocks[0].y});const s=scanDeposits(w);assert.ok(s.found>=1);assert.equal(s.newly,s.found);assert.equal(scanDeposits(w).newly,0);assert.equal(w.rocks[0].scanned,true);assert.equal(w.rocks[3].scanned,false);assert.equal(toggleMining(w).reason,"distance");});
test("extraction : transfert, arrêt par mouvement et épuisement",()=>{const w=createWorld();const d=w.rocks[0];Object.assign(w.player,{x:d.x,y:d.y});scanDeposits(w);assert.equal(toggleMining(w).ok,true);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(cargoUsed(w.player.cargo),MINE_YIELD*10);assert.equal(d.remaining,d.initial-MINE_YIELD);stepMining(w,1/60,{x:1,y:0});assert.equal(w.mining.targetId,null);assert.equal(toggleMining(w).ok,true);d.remaining=1;for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(d.remaining,0);assert.equal(w.mining.targetId,null);assert.equal(cargoUsed(w.player.cargo),40);});
test("extraction : capacité, arrêt manuel, pas de duplication au saut",()=>{const w=createWorld(),d=w.rocks[0];Object.assign(w.player,{x:d.x,y:d.y});scanDeposits(w);w.player.cargo.items.ferrite=CARGO_CAPACITY/10-1;assert.equal(toggleMining(w).ok,true);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(cargoUsed(w.player.cargo),CARGO_CAPACITY);assert.equal(d.remaining,d.initial-1);assert.equal(toggleMining(w).reason,"full");const cargo=w.player.cargo;Object.assign(w.player,{x:w.structures[0].x,y:w.structures[0].y,vx:0,vy:0});scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.player.cargo,cargo);const g=nearestGate(w).gate;Object.assign(w.player,{x:g.x,y:g.y});scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.rocks[0],d);assert.equal(d.remaining,d.initial-1);});

import {dock,undock,dockingReadiness,sellResource,sellAll,RESOURCE_PRICES} from "../src/core/station-services.js";
test("stations : portée, vitesse, amarrage, blocage du vol et désamarrage",()=>{const w=createWorld(),p=w.player;assert.equal(dock(w).reason,"distance");Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y,vx:31,vy:0});assert.equal(dock(w).reason,"scan");scanContacts(w);assert.equal(dock(w).reason,"speed");p.vx=30;assert.equal(dock(w).ok,true);assert.equal(p.vx,0);const x=p.x;step(w,{x:1,y:0},.1);assert.equal(p.x,x);assert.equal(travel(w).reason,"docked");assert.equal(toggleMining(w).reason,"docked");assert.equal(dock(w).reason,"docked");assert.equal(undock(w).ok,true);assert.equal(undock(w).reason,"not-docked");step(w,{x:1,y:0},.1);assert.ok(p.x>x);});
test("stations : ventes unitaires et lots atomiques, refus hors station",()=>{const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;p.cargo.items.ferrite=5;p.cargo.items.cobalt=2;assert.equal(sellResource(w,"ferrite",1).reason,"not-docked");Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);dock(w);for(const n of [0,-1,1.5,6,NaN])assert.equal(sellResource(w,"ferrite",n).ok,false);assert.equal(sellResource(w,"invalid",1).ok,false);assert.equal(p.credits,0);assert.equal(sellResource(w,"ferrite",1).value,8);assert.equal(p.cargo.items.ferrite,4);const r=sellAll(w);assert.deepEqual(r,{ok:true,amount:6,value:72});assert.equal(p.credits,80);assert.equal(cargoUsed(p.cargo),0);assert.equal(sellAll(w).reason,"empty");assert.equal(p.credits,80);});
test("stations : solde et soute préservés en transit",()=>{const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;p.cargo.items.aetherite=1;Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);dock(w);assert.equal(sellAll(w).value,RESOURCE_PRICES.aetherite);undock(w);Object.assign(p,{x:w.structures[0].x,y:w.structures[0].y});scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(p.credits,100);assert.equal(w.docking.stationId,null);});

import {engageMining,miningOpportunity,miningHint,MINE_RADIUS} from "../src/core/mining.js";
test("minage accessible : refus explicite, acquisition locale et freinage",()=>{const w=createWorld(),d=w.rocks[0];assert.equal(engageMining(w).reason,"scan");assert.match(miningHint(w),/Scannez/);Object.assign(w.player,{x:d.x+MINE_RADIUS,y:d.y,vx:150,vy:20});assert.equal(d.scanned,false);assert.equal(engageMining(w).reason,"scan");assert.equal(d.scanned,false);scanContacts(w);assert.equal(miningOpportunity(w).ok,true);assert.equal(engageMining(w).ok,true);assert.equal(d.scanned,true);assert.deepEqual([w.player.vx,w.player.vy],[0,0]);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(w.player.cargo.items.ferrite,3);assert.equal(engageMining(w).reason,"stopped");assert.equal(w.mining.targetId,null);});
test("minage accessible : pas de transfert hors portée ni soute pleine",()=>{const w=createWorld(),d=w.rocks[0];Object.assign(w.player,{x:d.x+MINE_RADIUS+1,y:d.y});scanContacts(w);assert.equal(engageMining(w).reason,"distance");assert.equal(d.scanned,true);w.player.x=d.x;w.player.cargo.items.cobalt=CARGO_CAPACITY/20;assert.equal(engageMining(w).reason,"full");assert.equal(w.mining.targetId,null);});

import {scanContacts} from "../src/core/scanner.js";
import {updateRespawns,respawnDeposit,isRespawnSafe,RESPAWN_MIN_DISTANCE} from "../src/world/respawns.js";
test("scanner : identité initialement inconnue, portée réelle et découverte persistante",()=>{const w=createWorld();assert.ok([...w.rocks,...w.stations,...w.structures].every(o=>!o.scanned));Object.assign(w.player,{x:w.rocks[0].x,y:w.rocks[0].y});const first=scanContacts(w);assert.ok(first.found>=1&&first.newly===first.found&&first.deposits>=1);assert.equal(scanContacts(w).newly,0);assert.equal(w.stations[2].scanned,false);assert.equal(w.rocks[3].scanned,false);assert.equal(w.structures[0].scanned,false);const g=nearestGate(w).gate;Object.assign(w.player,{x:g.x,y:g.y});scanContacts(w);assert.equal(travel(w).ok,true);assert.ok([...w.rocks,...w.stations,...w.structures].every(o=>!o.scanned));const back=nearestGate(w).gate;Object.assign(w.player,{x:back.x,y:back.y});assert.equal(travel(w).reason,"scan");scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.rocks[0].scanned,true);});
test("réapparition : nouveau lieu sûr, quantité restaurée, identification réinitialisée",()=>{const w=createWorld(),d=w.rocks[0],old={x:d.x,y:d.y};Object.assign(w.player,old);scanContacts(w);d.remaining=1;assert.equal(engageMining(w).ok,true);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(d.remaining,0);assert.equal(cargoUsed(w.player.cargo),10);assert.equal(updateRespawns(w,()=>.5),0);assert.equal(d.remaining,0);for(const rock of w.rocks.filter(r=>r.beltId===d.beltId))rock.remaining=0;assert.equal(updateRespawns(w,()=>.5),1);assert.equal(d.remaining,d.initial);assert.equal(d.scanned,false);assert.equal(d.generation,1);assert.ok(Math.hypot(d.x-old.x,d.y-old.y)>=RESPAWN_MIN_DISTANCE);assert.equal(updateRespawns(w),0);assert.equal(cargoUsed(w.player.cargo),10);for(const o of [...w.rocks,...w.stations,...w.structures].filter(o=>o!==d))assert.ok(Math.hypot(d.x-o.x,d.y-o.y)>=d.r+(o.r??o.size/2)+100);});

import {GAS_TYPES,getCargoType,volumeUnits,formatVolume} from "../src/world/resources.js";
import {DANGER_PROFILES} from "../src/world/sectors.js";
import {cargoFit,cargoFree} from "../src/core/mining.js";
test("progression : deux minerais maximum, rareté croissante et gaz cinq fois plus légers",()=>{
 const a=createSector(START_SECTOR),b=createSector("oree-b");
 assert.deepEqual([...new Set(a.rocks.map(d=>d.type))],["ferrite","cobalt"]);assert.deepEqual([...new Set(b.rocks.map(d=>d.type))],["silica","aetherite"]);
 assert.ok(b.danger>a.danger&&b.depth>a.depth);assert.ok(b.profile.enemy.strength>a.profile.enemy.strength&&b.profile.enemy.aggression>a.profile.enemy.aggression&&b.profile.enemy.eliteChance>a.profile.enemy.eliteChance);
 for(const s of SECTOR_DEFS){assert.ok(s.minerals.length<=2);assert.ok(s.gases.length<=2);const p=DANGER_PROFILES.find(p=>p.level===s.danger);assert.ok(s.minerals.every(id=>p.minerals.includes(id)));assert.ok(s.gases.every(id=>p.gases.includes(id)));}
 for(let i=0;i<RESOURCE_TYPES.length;i++){assert.equal(volumeUnits(RESOURCE_TYPES[i]),volumeUnits(GAS_TYPES[i])*5);if(i)assert.ok(RESOURCE_TYPES[i].price/RESOURCE_TYPES[i].volume>RESOURCE_TYPES[i-1].price/RESOURCE_TYPES[i-1].volume);}
 assert.throws(()=>createDeposits(["ferrite","cobalt","silica"]),RangeError);
 const cargo=createCargo();cargo.items.ferrite=10;cargo.items.cobalt=4;cargo.items.xenon=2;assert.equal(cargoUsed(cargo),192);assert.equal(cargoFree(cargo),108);assert.equal(cargoFit(cargo,"aetherite"),2);assert.equal(cargoFit(cargo,"aether-gas"),13);
});
test("volume : extraction partielle et arrêt avec espace résiduel, puis vente",()=>{
 const w=createWorld(),gate=nearestGate(w).gate;Object.assign(w.player,{x:gate.x,y:gate.y});scanContacts(w);assert.equal(travel(w).ok,true);
 const d=w.rocks.find(r=>r.type==="aetherite");Object.assign(w.player,{x:d.x,y:d.y});scanContacts(w);w.player.cargo.items.ferrite=25;assert.equal(cargoFree(w.player.cargo),50);
 assert.equal(engageMining(w).ok,true);for(let i=0;i<120;i++)stepMining(w,1/60);
 assert.equal(w.player.cargo.items.aetherite,1);assert.equal(cargoUsed(w.player.cargo),290);assert.equal(w.mining.targetId,null);assert.equal(w.mining.event.end,"space");assert.equal(engageMining(w).reason,"space");assert.equal(cargoFit(w.player.cargo,"ferrite"),1);
 const st=w.stations[0];Object.assign(w.player,{x:st.x,y:st.y});scanContacts(w);assert.equal(dock(w).ok,true);assert.equal(sellResource(w,"aetherite",1).value,100);assert.equal(cargoUsed(w.player.cargo),250);
});
test("réapparition : conserve le minerai autorisé et son volume dans le secteur",()=>{const w=createWorld(),d=w.rocks[1],type=d.type;for(const rock of w.rocks.filter(r=>r.beltId===d.beltId))rock.remaining=0;assert.equal(updateRespawns(w,()=>.5),1);assert.equal(d.type,type);assert.equal(w.sectorId,START_SECTOR);assert.equal(new Set(w.rocks.map(r=>r.type)).size,2);});

test("ORION : réseau réciproque, découverte et diversité des cartes hostiles",()=>{
 const defs=SECTOR_DEFS;
 assert.deepEqual(defs.map(s=>s.danger),[1,3,4,5]);
 for(let i=0;i<defs.length;i++){const d=defs[i],s=createSector(d.id);assert.equal(new Set(s.rocks.map(r=>r.type)).size,2);assert.deepEqual([...new Set(s.rocks.map(r=>r.type))],d.minerals);if(i)assert.ok(d.danger>defs[i-1].danger);
 for(const gate of s.structures.filter(o=>o.type==="jump-gate")){const target=createSector(gate.destination);assert.ok(target.structures.some(o=>o.destination===s.id));const arrival={x:gate.x+ARRIVAL_OFFSET,y:gate.y};assert.ok(arrival.x<s.width-16);for(const o of [...s.stations,...s.rocks,...s.structures].filter(o=>o!==gate))assert.ok(Math.hypot(arrival.x-o.x,arrival.y-o.y)>(o.r??o.size/2)+16);}
 }
 assert.deepEqual(defs[2].minerals,["cobalt","noctyrite"]);assert.deepEqual(defs[3].minerals,["silica","vesperite"]);assert.deepEqual(defs[2].gases,["helium","nebulium"]);assert.deepEqual(defs[3].gases,["xenon","umbrium"]);
 const w=createWorld();for(const target of ["oree-b","onyx","vesper","onyx","oree-b",START_SECTOR]){const gate=w.structures.find(s=>s.destination===target);assert.ok(gate);Object.assign(w.player,{x:gate.x,y:gate.y,vx:0,vy:0});scanContacts(w);assert.equal(travel(w).ok,true);assert.equal(w.sectorId,target);}
});
test("volume : unités décimales exactes et capacité des minerais avancés",()=>{
 const cargo=createCargo();assert.equal(formatVolume(cargo.capacity),"3,00");cargo.items.noctyrite=3;cargo.items.vesperite=1;cargo.items.nebulium=1;assert.equal(formatVolume(cargoUsed(cargo)),"2,92");assert.equal(cargoFree(cargo),8);assert.equal(cargoFit(cargo,"ferrite"),0);assert.equal(cargoFit(cargo,"helium"),2);
});

import {ORION_GRADES,getOrionGrade,formatOrion,orionColor} from "../src/world/orion.js";
test("ORION : référentiel officiel, profils et suppression de l'indice décimal",()=>{
 assert.deepEqual(ORION_GRADES.map(g=>g.name),["Havre","Vigie","Brèche","Rupture","Abysse"]);
 assert.deepEqual(ORION_GRADES.map(g=>g.roman),["I","II","III","IV","V"]);
 assert.equal(new Set(ORION_GRADES.map(g=>g.color)).size,5);
 assert.equal(getOrionGrade(0),null);
 assert.equal(formatOrion(4),"ORION IV · Rupture");
 assert.equal(orionColor(5),"#f05c77");
 for(const p of DANGER_PROFILES)assert.equal(p.label,getOrionGrade(p.level).name);
 for(const d of SECTOR_DEFS){assert.equal(Object.hasOwn(d,"security"),false);assert.equal(Object.hasOwn(createSector(d.id),"security"),false);}
});

import {SHIP_SPECS,MODULE_TYPES,shipStats} from "../src/world/ship-config.js";
import {craftShip,switchShip,craftModule,fitModule} from "../src/core/hangar.js";
test("hangar : fabrication, propriété, changement de coque et protection des crédits",()=>{
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;assert.equal(p.shipType,"pathfinder");assert.equal(p.cargo.capacity,300);assert.deepEqual(p.hangar.ownedShips,["pathfinder"]);assert.equal(craftShip(w,"prospector").reason,"not-docked");
 Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.equal(dock(w).ok,true);assert.equal(craftShip(w,"prospector").reason,"materials");
 p.credits=500;p.cargo.items.ferrite=12;assert.ok(moveOre(w,"ferrite",12).ok);assert.ok(processMaterials(w,"refined-ferrite",12).ok);assert.ok(processMaterials(w,"hull-plate",6).ok);assert.equal(craftShip(w,"__proto__").reason,"unknown");assert.equal(craftShip(w,"prospector").ok,true);assert.equal(p.credits,500);assert.equal(craftShip(w,"prospector").reason,"owned");assert.equal(p.credits,500);assert.equal(switchShip(w,"hauler").reason,"not-owned");
 assert.equal(switchShip(w,"prospector").ok,true);assert.equal(p.cargo.capacity,600);assert.equal(shipStats(p).miningYield,5);assert.equal(shipStats(p).speed,180);assert.equal(p.credits,500);
 p.cargo.items.ferrite=40;assert.equal(switchShip(w,"pathfinder").reason,"cargo");assert.equal(p.shipType,"prospector");assert.equal(p.cargo.items.ferrite,40);assert.equal(sellResource(w,"ferrite",20).ok,true);assert.equal(switchShip(w,"pathfinder").ok,true);assert.equal(p.cargo.capacity,300);assert.equal(p.cargo.items.ferrite,20);
});
test("modules : effets réels, fabrication unique et retrait sans dépassement de volume",()=>{
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);dock(w);p.credits=150;p.cargo.items.ferrite=24;assert.ok(moveOre(w,"ferrite",24).ok);p.cargo.items.cobalt=4;assert.ok(moveOre(w,"cobalt",4).ok);assert.ok(processMaterials(w,"refined-ferrite",24).ok);assert.ok(processMaterials(w,"hull-plate",12).ok);assert.ok(processMaterials(w,"refined-cobalt",4).ok);assert.ok(processMaterials(w,"control-circuit",4).ok);
 assert.equal(fitModule(w,"scanner-i").reason,"not-owned");for(const m of MODULE_TYPES){assert.equal(craftModule(w,m.id).ok,true);assert.equal(fitModule(w,m.id).ok,true);}assert.equal(p.credits,150);assert.equal(craftModule(w,"scanner-i").reason,"owned");assert.equal(shipStats(p).scanRange,550);assert.equal(shipStats(p).miningYield,5);assert.equal(p.cargo.capacity,500);
 p.cargo.items.ferrite=40;assert.equal(fitModule(w,"cargo-i",false).reason,"cargo");assert.equal(p.cargo.capacity,500);sellResource(w,"ferrite",40);assert.equal(fitModule(w,"cargo-i",false).ok,true);assert.equal(p.cargo.capacity,300);undock(w);
 assert.equal(fitModule(w,"scanner-i",false).reason,"not-docked");const d=w.rocks[3];Object.assign(p,{x:d.x+500,y:d.y});assert.ok(Math.hypot(d.x-p.x,d.y-p.y)>400);scanContacts(w);assert.equal(d.scanned,true);Object.assign(p,{x:d.x,y:d.y});assert.equal(engageMining(w).ok,true);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(p.cargo.items[d.type],5);
});
test("vaisseaux : vitesse réelle et scan visuel adapté",()=>{const w=createWorld(),p=w.player;p.shipType="interceptor";for(let i=0;i<120;i++)step(w,{x:1,y:0},1/60);assert.ok(p.vx>299&&p.vx<=300);const s=createEffectsState();advanceEffects(s,.01,true,1,p,false,550);assert.equal(s.scanRange,550);assert.ok(scanVisual(.55,s.scanRange).radius>scanVisual(.55).radius);});

import {FLEET_ART,fleetArt,atlasReady} from "../src/world/fleet-art.js";
test("flotte officielle : 16 identifiants, classes et atlas variables",()=>{
 assert.equal(FLEET_ART.length,16);assert.equal(new Set(FLEET_ART.map(a=>a.id)).size,16);
 for(const a of FLEET_ART){assert.ok(Object.isFrozen(a));assert.ok([64,96,128,192].includes(a.cellSize));
  for(let i=0;i<16;i++){const rect=shipFrameRect(i*Math.PI/8,a.cellSize);assert.equal(rect.index,i);assert.equal(rect.x,i%4*a.cellSize);assert.equal(rect.y,Math.floor(i/4)*a.cellSize);assert.ok(rect.x+rect.size<=4*a.cellSize&&rect.y+rect.size<=4*a.cellSize);}
  assert.ok(atlasReady({complete:true,naturalWidth:4*a.cellSize,naturalHeight:4*a.cellSize},a.cellSize));assert.ok(!atlasReady({complete:true,naturalWidth:4*a.cellSize,naturalHeight:3*a.cellSize},a.cellSize));
 }
 assert.equal(fleetArt("pathfinder").id,"astrion-vega");assert.equal(fleetArt("vanth-oblivion").cellSize,192);assert.equal(fleetArt("inconnu"),null);assert.throws(()=>shipFrameRect(0,0),RangeError);
});

import {activeFleetArt,setFleetTestVisual,nozzleOffsets} from "../src/world/fleet-art.js";
test("flotte : essai visuel indépendant de la propriété et des statistiques",()=>{
 const w=createWorld(),p=w.player,stats=shipStats(p),credits=p.credits,owned=[...p.hangar.ownedShips];
 assert.equal(activeFleetArt(p).id,"astrion-vega");assert.equal(setFleetTestVisual(p,"vanth-oblivion"),false);
 p.fleetTest=true;
 for(const a of FLEET_ART){assert.ok(setFleetTestVisual(p,a.id));assert.equal(activeFleetArt(p).id,a.id);assert.deepEqual(shipStats(p),stats);assert.equal(p.credits,credits);assert.deepEqual(p.hangar.ownedShips,owned);
 for(const [x,y] of a.nozzles){assert.ok(x>=0&&x<a.cellSize&&y>=0&&y<a.cellSize);}
 for(let i=0;i<16;i++){const offsets=nozzleOffsets(a,i*Math.PI/8);assert.equal(offsets.length,a.nozzles.length);assert.ok(offsets.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)));}}
 assert.equal(setFleetTestVisual(p,"bad"),false);assert.ok(setFleetTestVisual(p,null));assert.equal(activeFleetArt(p).id,"astrion-vega");
});

import {moveOre,stationStock,recipeReadiness} from "../src/core/industry.js";
import {SHIP_RECIPES,MODULE_RECIPES} from "../src/world/industry.js";
test("industrie : 16 profils, 15 recettes, stocks locaux et fabrication atomique",()=>{
 assert.equal(Object.keys(SHIP_SPECS).length,16);assert.equal(Object.keys(SHIP_RECIPES).length,15);assert.equal(Object.keys(MODULE_RECIPES).length,3);assert.ok(!SHIP_RECIPES.pathfinder);
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;assert.equal(moveOre(w,"ferrite",1).reason,"not-docked");
 Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);
 p.cargo.items.ferrite=18;assert.ok(moveOre(w,"ferrite",18).ok);assert.equal(p.cargo.items.ferrite,0);assert.equal(stationStock(w).ferrite,18);
 assert.equal(craftShip(w,"hauler").reason,"materials");assert.equal(stationStock(w).ferrite,18);
 assert.ok(processMaterials(w,"refined-ferrite",18).ok);assert.ok(processMaterials(w,"hull-plate",9).ok);
 assert.ok(craftShip(w,"prospector").ok);assert.ok(craftModule(w,"scanner-i").ok);assert.equal(stationStock(w)["hull-plate"],0);
 assert.equal(craftShip(w,"prospector").reason,"owned");assert.equal(p.credits,0);
 assert.ok(switchShip(w,"prospector").ok);assert.equal(p.cargo.capacity,600);
 const local=stationStock(w);local.ferrite=100;assert.equal(moveOre(w,"ferrite",61,false).reason,"cargo");assert.equal(local.ferrite,100);assert.ok(moveOre(w,"ferrite",60,false).ok);assert.equal(local.ferrite,40);assert.ok(moveOre(w,"ferrite",60).ok);
 const sector=w.sectorId;w.sectorId="another-sector";assert.equal(stationStock(w),null);assert.equal(craftShip(w,"astrion-kepler").reason,"materials");w.sectorId=sector;
 for(const a of FLEET_ART.filter(a=>a.grade!=="S")){for(const [id,n] of Object.entries(SHIP_RECIPES[a.profileId]))local[id]=n;assert.ok(craftShip(w,a.profileId).ok);assert.ok(switchShip(w,a.profileId).ok);assert.equal(activeFleetArt(p).id,a.id);assert.equal(p.cargo.capacity,SHIP_SPECS[a.profileId].capacity);}
});
test("progression : capacité et coût croissants par corporation",()=>{
 for(const corp of ["astrion","karvex","meridian","vanth"]){let cap=0,cost=0;for(const a of FLEET_ART.filter(x=>x.corp===corp)){const s=SHIP_SPECS[a.profileId],n=Object.values(RAW_SHIP_COSTS[a.profileId]||{}).reduce((x,y)=>x+y,0);assert.ok(s.capacity>cap);assert.ok(n>cost||a.profileId==="pathfinder");cap=s.capacity;cost=n;}}
});

import {processMaterials,maxProcessBatches,stockVolume,productionQuote} from "../src/core/industry.js";
import {RAW_SHIP_COSTS,RAW_MODULE_COSTS,rawEquivalent,PROCESS_RECIPES,getIndustryItem} from "../src/world/industry.js";
test("raffinerie : coûts bruts conservés pour chaque coque et module",()=>{
 for(const [id,cost] of Object.entries(SHIP_RECIPES))assert.deepEqual(rawEquivalent(cost),RAW_SHIP_COSTS[id]);
 for(const [id,cost] of Object.entries(MODULE_RECIPES))assert.deepEqual(rawEquivalent(cost),RAW_MODULE_COSTS[id]);
 assert.equal(PROCESS_RECIPES.length,19);
 for(const p of PROCESS_RECIPES){assert.ok(getIndustryItem(p.output??p.id));assert.ok(Object.keys(p.inputs).every(id=>getIndustryItem(id)));}
});
test("industrie : raffinage puis assemblage atomiques et locaux",()=>{
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;assert.equal(processMaterials(w,"refined-ferrite",1).reason,"not-docked");
 Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);
 assert.equal(maxProcessBatches(w,"refined-ferrite"),0);
 p.cargo.items.ferrite=18;assert.ok(moveOre(w,"ferrite",18).ok);const stock=stationStock(w);
 assert.equal(stockVolume(stock),180);assert.equal(craftShip(w,"prospector").reason,"materials");
 for(const [id,n,reason] of [["__proto__",1,"unknown"],["refined-ferrite",0,"quantity"],["refined-ferrite",1.5,"quantity"],["refined-ferrite",19,"materials"],["hull-plate",1,"materials"]]){
  const before={...stock};assert.equal(processMaterials(w,id,n).reason,reason);assert.deepEqual(stock,before);
 }
 assert.equal(maxProcessBatches(w,"refined-ferrite"),18);assert.ok(processMaterials(w,"refined-ferrite",18).ok);assert.equal(stock.ferrite,0);assert.equal(stock["refined-ferrite"],18);assert.equal(stockVolume(stock),180);
 assert.equal(craftShip(w,"prospector").reason,"materials");assert.equal(maxProcessBatches(w,"hull-plate"),9);assert.ok(processMaterials(w,"hull-plate",9).ok);assert.equal(stock["refined-ferrite"],0);assert.equal(stock["hull-plate"],9);assert.equal(stockVolume(stock),180);
 assert.ok(craftShip(w,"prospector").ok);assert.equal(stock["hull-plate"],3);assert.ok(craftModule(w,"scanner-i").ok);assert.equal(stock["hull-plate"],0);assert.equal(p.credits,0);
 stock.ferrite=2;stock["refined-ferrite"]=Number.MAX_SAFE_INTEGER;assert.equal(maxProcessBatches(w,"refined-ferrite"),0);assert.equal(processMaterials(w,"refined-ferrite",1).reason,"overflow");assert.equal(stock.ferrite,2);
 const sector=w.sectorId;w.sectorId="another-sector";assert.equal(maxProcessBatches(w,"refined-ferrite"),0);assert.equal(processMaterials(w,"refined-ferrite",1).reason,"materials");w.sectorId=sector;
 assert.equal(moveOre(w,"hull-plate",1,false).reason,"quantity");
});

import {RAW_TYPES,getGasType,allDeposits} from "../src/world/resources.js";
test("gaz : secteurs, stocks, scan, collecte, volume et spécialisation",()=>{
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;assert.equal(RAW_TYPES.length,12);assert.equal(w.gasClouds.length,3);
 for(const def of SECTOR_DEFS){const s=createSector(def.id);assert.deepEqual([...new Set(s.gasClouds.map(g=>g.type))],def.gases);for(const g of s.gasClouds){assert.ok(getGasType(g.type));assert.equal(g.scanned,false);for(const o of [...s.rocks,...s.stations,...s.structures,...s.gasClouds].filter(o=>o!==g))assert.ok(Math.hypot(g.x-o.x,g.y-o.y)>g.r+(o.r??o.size/2));}}
 const g=w.gasClouds[0];Object.assign(p,{x:g.x,y:g.y});assert.equal(engageMining(w).reason,"scan");scanContacts(w);assert.ok(g.scanned);assert.ok(engageMining(w).ok);
 for(let i=0;i<120;i++)stepMining(w,1/60);
 assert.equal(p.cargo.items.hydrogen,3);assert.equal(cargoUsed(p.cargo),6);assert.equal(g.remaining,g.initial-3);
 stopMining(w);p.shipType="prospector";p.cargo.capacity=600;assert.ok(engageMining(w).ok);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(p.cargo.items.hydrogen,8);
 stopMining(w);g.remaining=0;assert.equal(updateRespawns(w,()=>.5),1);assert.equal(g.generation,1);assert.equal(g.scanned,false);assert.equal(g.type,"hydrogen");
 Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);assert.ok(moveOre(w,"hydrogen",4).ok);assert.equal(stationStock(w).hydrogen,4);assert.ok(moveOre(w,"hydrogen",4,false).ok);assert.equal(sellResource(w,"hydrogen",8).value,8);assert.equal(cargoUsed(p.cargo),0);
 undock(w);const gate=nearestGate(w).gate;Object.assign(p,{x:gate.x,y:gate.y});scanContacts(w);assert.ok(travel(w).ok);assert.equal(w.gasClouds[0].type,"xenon");const back=nearestGate(w).gate;Object.assign(p,{x:back.x,y:back.y});scanContacts(w);assert.ok(travel(w).ok);assert.equal(w.gasClouds[0],g);
});

import {stopMining} from "../src/core/mining.js";

import {CARGO_TYPES,CARGO_GROUPS} from "../src/world/resources.js";
import {moveCargo} from "../src/core/industry.js";
test("logistique : catalogue commun, volumes et transfert industriel entre stations",()=>{
 assert.equal(CARGO_TYPES.length,32);assert.equal(new Set(CARGO_TYPES.map(t=>t.id)).size,32);assert.equal(CARGO_GROUPS.flatMap(g=>g.items).length,32);
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;assert.equal(moveCargo(w,"hull-plate",1,false).reason,"not-docked");
 Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);
 p.cargo.items.ferrite=18;assert.ok(moveCargo(w,"ferrite",18).ok);assert.ok(processMaterials(w,"refined-ferrite",18).ok);assert.ok(processMaterials(w,"hull-plate",9).ok);
 const source=stationStock(w);assert.equal(source["hull-plate"],9);
 assert.equal(moveCargo(w,"hull-plate",10,false).reason,"quantity");assert.equal(source["hull-plate"],9);
 assert.ok(moveCargo(w,"hull-plate",9,false).ok);assert.equal(cargoUsed(p.cargo),180);assert.equal(source["hull-plate"],0);
 p.cargo.items.cobalt=6;assert.equal(cargoUsed(p.cargo),300);source["refined-cobalt"]=1;assert.equal(moveCargo(w,"refined-cobalt",1,false).reason,"cargo");assert.equal(source["refined-cobalt"],1);
 assert.ok(undock(w).ok);const gate=nearestGate(w).gate;Object.assign(p,{x:gate.x,y:gate.y});scanContacts(w);assert.ok(travel(w).ok);assert.equal(p.cargo.items["hull-plate"],9);
 const st=w.stations[0];delete st.role;Object.assign(p,{x:st.x,y:st.y});scanContacts(w);assert.ok(dock(w).ok);assert.equal(stationStock(w),null);assert.ok(moveCargo(w,"hull-plate",6).ok);assert.equal(stationStock(w)["hull-plate"],6);assert.equal(source["hull-plate"],0);
 assert.ok(craftShip(w,"prospector").ok);assert.equal(stationStock(w)["hull-plate"],0);assert.equal(p.cargo.items["hull-plate"],3);
 assert.equal(sellResource(w,"hull-plate",1).value,24);assert.equal(sellAll(w).value,168);assert.equal(p.credits,192);assert.equal(cargoUsed(p.cargo),0);
});
test("commerce industriel : prix cohérents, refus atomiques et soute pleine",()=>{
 for(const t of CARGO_TYPES){assert.ok(Number.isSafeInteger(t.price)&&t.price>0);assert.ok(volumeUnits(t)>0);if(t.kind==="refined"||t.kind==="component"){const raw=rawEquivalent({[t.id]:1});assert.ok(t.price>Object.entries(raw).reduce((sum,[id,n])=>sum+RESOURCE_PRICES[id]*n,0));}}
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);p.cargo.items["energy-cell"]=1;const stock=stationStock(w,true);stock["hull-plate"]=20;
 assert.equal(moveCargo(w,"hull-plate",14,false).reason,"cargo");assert.equal(stock["hull-plate"],20);assert.equal(moveCargo(w,"hull-plate",1.5,false).reason,"quantity");
 p.credits=Number.MAX_SAFE_INTEGER;const before={...p.cargo.items};assert.equal(sellAll(w).reason,"overflow");assert.deepEqual(p.cargo.items,before);
});

import {snapshot,restoreSnapshot,readSave,createLocalSave,SAVE_KEY} from "../src/core/save.js";
test("sauvegarde solo : aller-retour du monde, entrepôts, cargaison, propriété et découvertes",()=>{
 const w=createWorld(),p=w.player;for(const st of w.stations)delete st.role;Object.assign(p,{x:w.stations[1].x,y:w.stations[1].y});scanContacts(w);assert.ok(dock(w).ok);p.cargo.items.ferrite=18;assert.ok(moveCargo(w,"ferrite",18).ok);assert.ok(processMaterials(w,"refined-ferrite",18).ok);assert.ok(processMaterials(w,"hull-plate",9).ok);assert.ok(craftShip(w,"prospector").ok);assert.ok(switchShip(w,"prospector").ok);assert.ok(moveCargo(w,"hull-plate",2,false).ok);p.credits=72;const stockKey=Object.keys(p.hangar.warehouses)[0];
 undock(w);const gate=nearestGate(w).gate;Object.assign(p,{x:gate.x,y:gate.y});scanContacts(w);assert.ok(travel(w).ok);w.rocks[0].remaining=1;w.gasClouds[0].scanned=true;p.fleetTest=true;p.shipVisualId="vanth-oblivion";
 const saved=snapshot(w),restored=restoreSnapshot(JSON.parse(JSON.stringify(saved)));assert.deepEqual(snapshot(restored),saved);assert.equal(restored.player.hangar.warehouses[stockKey]["hull-plate"],1);assert.equal(restored.player.cargo.items["hull-plate"],2);assert.equal(restored.player.cargo.capacity,600);assert.equal(restored.player.fleetTest,undefined);assert.equal(restored.docking.stationId,null);assert.equal(restored.mining.targetId,null);assert.equal(restored.player.vx,0);assert.equal(restored.rocks,restored.sectors[restored.sectorId].rocks);
});
test("sauvegarde : refus des données corrompues, surcharge et version inconnue",()=>{
 const base=snapshot(createWorld());for(const change of [s=>s.version=999,s=>s.player.credits=-1,s=>s.player.cargo.ferrite=99999,s=>s.player.shipType="__proto__",s=>s.player.hangar.ownedShips=[],s=>s.sectors["oree-a"].rocks[0].remaining=99999,s=>s.player.x=NaN]){const data=structuredClone(base);change(data);assert.throws(()=>restoreSnapshot(data));}
});
test("stockage : écritures atomiques, révision, conflit et protection des données invalides",()=>{
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)},w=createWorld();
 const initial=readSave(storage),a=createLocalSave(storage,initial),b=createLocalSave(storage,initial);assert.equal(initial.world,null);assert.equal(a.write(w,100).revision,1);assert.equal(a.write(w,200).unchanged,true);w.player.credits=42;assert.equal(a.write(w,300).revision,2);assert.equal(readSave(storage).world.player.credits,42);assert.equal(b.write(w,400).reason,"conflict");assert.equal(readSave(storage).envelope.revision,2);
 map.set(SAVE_KEY,"broken");const bad=readSave(storage);assert.equal(bad.ok,false);assert.equal(createLocalSave(storage,bad).write(w).reason,"blocked");assert.equal(map.get(SAVE_KEY),"broken");
 const unavailable={getItem(){throw Error("denied")},setItem(){throw Error("denied")}};assert.equal(readSave(unavailable).ok,false);
});

import {accountKey,accountChoices,decodeCloud,installAccountSave,createCloudSession,CLOUD_GAME_ID} from "../src/core/cloud-save.js";
test("comptes : choix explicite, slots indépendants et sauvegarde précédente",()=>{
 const w=createWorld(),raw=JSON.stringify({revision:1,savedAt:10,data:snapshot(w)}),map=new Map([[SAVE_KEY,raw]]),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const key=accountKey("uid-a"),other=accountKey("uid-b");assert.notEqual(key,other);
 const guest=readSave(storage),local=readSave(storage,key),remote={ok:true,existe:false,uid:"uid-a"};
 assert.deepEqual(accountChoices(local,decodeCloud(remote,"uid-a"),guest),["guest","new"]);
 assert.ok(installAccountSave(storage,key,null,raw).ok);assert.equal(map.get(SAVE_KEY),raw);assert.equal(storage.getItem(other),null);
 w.player.credits=72;const changed=JSON.stringify({revision:2,savedAt:20,data:snapshot(w)});
 assert.throws(()=>installAccountSave(storage,key,null,changed));assert.ok(installAccountSave(storage,key,raw,changed).ok);assert.equal(map.get(key+".backup"),raw);assert.equal(readSave(storage,key).world.player.credits,72);
 assert.throws(()=>decodeCloud({ok:true,existe:true,uid:"uid-a",maj:1,contenu:"broken"},"uid-a"));assert.throws(()=>decodeCloud(remote,"uid-b"));
});
test("cloud : écritures conditionnelles, conflit, hors ligne et changement de compte",async()=>{
 const w=createWorld();let raw=JSON.stringify({revision:1,savedAt:10,data:snapshot(w)}),uid="uid-a",cloud={ok:true,existe:false,uid},writes=0,offline=false;
 const partie={session:async()=>uid,ecrirePrivee:async(game,owner,expected,body)=>{assert.equal(game,CLOUD_GAME_ID);assert.equal(owner,"uid-a");if(offline)return {ok:false,raison:"unavailable"};if(expected.existe!==cloud.existe||expected.maj!==cloud.maj||expected.contenu!==cloud.contenu)return {ok:false,raison:"conflit"};writes++;cloud={ok:true,existe:true,uid:owner,maj:writes,contenu:body};return cloud;}};
 const session=createCloudSession({partie,uid,remote:cloud,getRaw:()=>raw});
 assert.equal((await session.sync()).status,"ok");assert.equal(writes,1);assert.equal((await session.sync()).status,"ok");assert.equal(writes,1);
 w.player.credits=8;raw=JSON.stringify({revision:2,savedAt:20,data:snapshot(w)});offline=true;assert.equal((await session.sync()).status,"error");offline=false;assert.equal((await session.sync()).status,"ok");assert.equal(writes,2);
 cloud={...cloud,maj:99};w.player.credits=16;raw=JSON.stringify({revision:3,savedAt:30,data:snapshot(w)});assert.equal((await session.sync()).status,"conflict");assert.equal(writes,2);assert.equal(session.blocked,true);
 const next=createCloudSession({partie,uid:"uid-a",remote:cloud,getRaw:()=>raw});uid="uid-b";assert.equal((await next.sync()).status,"conflict");assert.equal(writes,2);
});

import {investigation,investigate,analyzeData,scienceLog,scientificYield} from "../src/core/exploration.js";
test("exploration : scan, portée, spécialisation, collecte unique et analyse",()=>{
 const w=createWorld(),p=w.player,site=w.structures.find(s=>s.type==="derelict");Object.assign(p,{x:site.x,y:site.y});
 assert.equal(investigate(w).ok,false);scanContacts(w);assert.equal(scientificYield(w),3);p.vx=50;assert.equal(investigate(w).reason,"speed");p.vx=0;
 p.cargo.items.ferrite=30;assert.equal(investigate(w).reason,"cargo");assert.equal(site.explored,false);p.cargo.items.ferrite=0;
 assert.equal(investigate(w).amount,3);assert.equal(p.cargo.items["wreck-archive"],3);assert.equal(cargoUsed(p.cargo),15);assert.equal(investigate(w).ok,false);assert.equal(scienceLog(w).find(e=>e.label===site.label).explored,true);
 p.shipType="prospector";assert.equal(scientificYield(w),1);p.shipType="pathfinder";
 const a=w.structures.find(s=>s.type==="anomaly");Object.assign(p,{x:a.x,y:a.y});scanContacts(w);assert.equal(investigate(w).amount,3);assert.equal(p.cargo.items.telemetry,3);
 assert.equal(analyzeData(w,"telemetry",1).reason,"research");const research=w.stations.find(s=>s.type==="research-array");Object.assign(p,{x:research.x,y:research.y});scanContacts(w);assert.ok(dock(w).ok);
 assert.equal(analyzeData(w,"telemetry",4).ok,false);assert.equal(analyzeData(w,"telemetry",3).ok,true);assert.equal(analyzeData(w,"wreck-archive",3).ok,true);assert.equal(p.cargo.items["scientific-data"],6);assert.equal(cargoUsed(p.cargo),30);assert.equal(sellResource(w,"scientific-data",1).reason,"service");assert.ok(undock(w).ok);const hub=w.stations[0];Object.assign(p,{x:hub.x,y:hub.y});scanContacts(w);assert.ok(dock(w).ok);assert.equal(sellResource(w,"scientific-data",1).value,32);
 const restored=restoreSnapshot(snapshot(w));assert.equal(restored.player.cargo.items["scientific-data"],5);assert.ok(restored.structures.filter(s=>s.explored).length===2);assert.equal(restored.player.credits,32);
});
test("migration v1 : sauvegardes antérieures au chantier exploration",()=>{
 const w=createWorld();w.player.credits=123;const small=createLegacySector("oree-a");Object.assign(w,{width:small.width,height:small.height,stations:small.stations,structures:small.structures,rocks:small.rocks,gasClouds:small.gasClouds,sectors:{"oree-a":small}});Object.assign(w.player,{x:1200,y:1800});const legacy=snapshot(w);delete legacy.layoutVersion;
 for(const s of Object.values(legacy.sectors)){s.structures=s.structures.filter(x=>!x.id.endsWith("-anomaly")&&!x.id.includes("-science-"));for(const x of s.structures){delete x.explored;delete x.x;delete x.y;delete x.generation;}}
 for(const id of ["telemetry","wreck-archive","scientific-data"])delete legacy.player.cargo[id];
 const restored=restoreSnapshot(legacy);assert.equal(restored.player.credits,123);for(const id of ["telemetry","wreck-archive","scientific-data"])assert.equal(restored.player.cargo.items[id],0);assert.equal(restored.structures.find(x=>x.type==="anomaly").scanned,false);
});

import {SCIENCE_SITE_TYPES} from "../src/world/science-sites.js";
import {respawnScienceSite,updateScienceRespawns} from "../src/world/respawns.js";
test("sites scientifiques : quatre variantes par secteur, renouvellement sécurisé et historique",()=>{
 assert.equal(SCIENCE_SITE_TYPES.length,4);
 for(const def of SECTOR_DEFS){const s=createSector(def.id);assert.equal(new Set(s.structures.filter(x=>x.siteKind).map(x=>x.siteKind)).size,4);}
 const w=createWorld(),p=w.player,site=w.structures.find(x=>x.siteKind==="wreck");Object.assign(p,{x:site.x,y:site.y});scanContacts(w);
 assert.equal(investigate(w).amount,3);const old={x:site.x,y:site.y};assert.equal(respawnScienceSite(w,site,()=>.5),true);
 assert.equal(site.generation,1);assert.equal(site.explored,false);assert.equal(site.scanned,false);assert.ok(Math.hypot(site.x-old.x,site.y-old.y)>=RESPAWN_MIN_DISTANCE);
 for(const o of [...w.rocks,...w.gasClouds,...w.stations,...w.structures].filter(x=>x!==site))assert.ok(Math.hypot(site.x-o.x,site.y-o.y)>=site.size/2+(o.r??o.size/2)+100);
 assert.equal(updateScienceRespawns(w),0);assert.equal(scienceLog(w).find(e=>e.label===site.label).count,1);
 const restored=restoreSnapshot(snapshot(w)),replacement=restored.structures.find(x=>x.id===site.id);assert.deepEqual([replacement.x,replacement.y,replacement.generation,replacement.scanned],[site.x,site.y,1,false]);assert.equal(scienceLog(restored).find(e=>e.label===site.label).count,1);
 Object.assign(restored.player,{x:replacement.x,y:replacement.y});assert.equal(investigate(restored).ok,false);scanContacts(restored);assert.equal(investigate(restored).amount,3);assert.equal(scienceLog(restored).find(e=>e.label===site.label).count,2);
});
test("migration 17.0 : sites déjà étudiés et nouvelles variantes",()=>{
 const w=createWorld(),site=w.structures.find(x=>x.siteKind==="wreck");site.scanned=site.explored=true;
 const data=snapshot(w);for(const sec of Object.values(data.sectors)){sec.structures=sec.structures.filter(s=>!s.id.includes("-science-"));for(const s of sec.structures){delete s.x;delete s.y;delete s.generation;}}
 const restored=restoreSnapshot(data);assert.equal(restored.structures.filter(s=>s.siteKind).length,4);assert.equal(restored.structures.find(s=>s.siteKind==="wreck").explored,true);assert.equal(updateScienceRespawns(restored,()=>.5),1);assert.equal(scienceLog(restored)[0].count,1);
});

import {beltGroups,beltCenter,infrastructureClear,stationSupports,sectorNavigation,SECTOR_WIDTH,SECTOR_HEIGHT} from "../src/world/sector-layout.js";
test("layout 17.2 : quatre secteurs agrandis, cinq stations, ceintures et sécurité",()=>{
 for(const def of SECTOR_DEFS){const s=createSector(def.id);assert.deepEqual([s.width,s.height],[24000,36000]);assert.equal(s.stations.length,5);assert.deepEqual(s.stations.map(t=>t.role),["market","industry","industry","market","refinery"]);assert.equal(s.gasClouds.length,3);
  assert.deepEqual(beltGroups(s).map(g=>g.length),[8,8,8,8]);for(const d of [...s.rocks,...s.gasClouds,...s.structures.filter(x=>x.siteKind)])assert.ok(infrastructureClear(s,d),d.id);
  for(const a of s.stations)for(const b of s.stations.filter(x=>x!==a))assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>3000);
 }
 const w=createWorld();assert.deepEqual(sectorNavigation(w),[]);
 const g=beltGroups(w)[0],old=beltCenter(g);g[0].remaining=0;assert.equal(updateRespawns(w,()=>.5),0);for(const d of g)d.remaining=0;assert.equal(updateRespawns(w,()=>.5),1);assert.ok(Math.hypot(beltCenter(g).x-old.x,beltCenter(g).y-old.y)>=4500);assert.ok(g.every(d=>d.remaining===d.initial&&!d.scanned&&d.generation===1&&infrastructureClear(w,d)));assert.deepEqual(snapshot(restoreSnapshot(snapshot(w))),snapshot(w));
});
test("logistique 17.2 : raffinage, fret local, assemblage, construction et vente aux bons services",()=>{
 const w=createWorld(),p=w.player;
 const at=role=>{if(w.docking.stationId)undock(w);const s=w.stations.find(x=>x.role===role);Object.assign(p,{x:s.x,y:s.y,vx:0,vy:0});scanContacts(w);assert.ok(dock(w).ok);return s;};
 at("refinery");p.cargo.items.ferrite=18;assert.ok(moveCargo(w,"ferrite",18).ok);assert.equal(craftShip(w,"prospector").reason,"service");assert.equal(sellAll(w).reason,"service");assert.equal(processMaterials(w,"hull-plate",1).reason,"service");
 assert.ok(processMaterials(w,"refined-ferrite",18).ok);assert.ok(moveCargo(w,"refined-ferrite",18,false).ok);const refinery=stationStock(w);
 at("industry");assert.equal(stationStock(w),null);assert.equal(processMaterials(w,"refined-ferrite",1).reason,"service");assert.ok(moveCargo(w,"refined-ferrite",18).ok);assert.ok(processMaterials(w,"hull-plate",9).ok);assert.ok(craftShip(w,"prospector").ok);assert.ok(switchShip(w,"prospector").ok);assert.ok(moveCargo(w,"hull-plate",3,false).ok);assert.equal(refinery["refined-ferrite"],0);assert.equal(sellAll(w).reason,"service");
 at("market");assert.equal(craftModule(w,"scanner-i").reason,"service");assert.equal(sellAll(w).value,72);assert.equal(p.credits,72);assert.equal(p.cargo.capacity,600);
});

import {startAutopilot,cancelAutopilot,AUTOPILOT_SPEED_RATIO} from "../src/core/autopilot.js";
test("autopilote : plafond relatif pour chaque coque, reprise manuelle et arrêt",()=>{
 for(const id of Object.keys(SHIP_SPECS)){
  const w=createWorld(),p=w.player;p.shipType=id;p.vx=SHIP_SPECS[id].speed;
  assert.ok(startAutopilot(w,{id:"point",sector:w.sectorId,x:p.x+3000,y:p.y}));
  assert.ok(Math.hypot(p.vx,p.vy)<=SHIP_SPECS[id].speed*AUTOPILOT_SPEED_RATIO+1e-8);
  for(let i=0;i<120;i++){step(w,{x:0,y:0},1/60);assert.ok(Math.hypot(p.vx,p.vy)<=SHIP_SPECS[id].speed*.6+1e-8);}
  assert.ok(w.autopilot);for(let i=0;i<180;i++)step(w,{x:1,y:0},1/60);assert.equal(w.autopilot,null);assert.ok(p.vx>SHIP_SPECS[id].speed*.99);
 }
 const w=createWorld(),p=w.player,station=w.stations[0];assert.equal(startAutopilot(w,{sector:"onyx",x:p.x,y:p.y}),false);
 assert.equal(startAutopilot(w,{id:station.id,sector:w.sectorId,x:station.x,y:station.y}),false);station.scanned=true;assert.ok(startAutopilot(w,{id:station.id,sector:w.sectorId,x:station.x,y:station.y}));
 for(let i=0;i<600&&w.autopilot;i++)step(w,{x:0,y:0},1/60);
 assert.equal(w.autopilot,null);assert.equal(p.vx,0);assert.ok(Math.abs(Math.hypot(p.x-station.x,p.y-station.y)-(station.size/2+45))<=3);assert.equal(w.docking.stationId,null);assert.equal(station.scanned,true);
 assert.ok(startAutopilot(w,{id:"point",sector:w.sectorId,x:p.x+1000,y:p.y}));assert.equal(restoreSnapshot(snapshot(w)).autopilot,null);assert.ok(cancelAutopilot(w));
});

import {cockpitModuleSlots} from "../src/world/ship-config.js";
test("cockpit : cinq emplacements, limites par coque et équipement passif",()=>{
 const w=createWorld(),p=w.player;const limits={S:3,M:4,L:5,XL:5};
 for(const a of FLEET_ART){p.shipType=a.profileId;const s=cockpitModuleSlots(p);assert.equal(s.length,5);assert.equal(s.filter(x=>!x.locked).length,limits[a.grade]);assert.equal(s.filter(x=>x.state==="reserved").length,limits[a.grade]-3);}
 p.shipType="pathfinder";p.hangar.equipped.scanner="scanner-i";assert.equal(cockpitModuleSlots(p)[0].state,"passive");assert.equal(cockpitModuleSlots(p)[3].state,"locked");
 p.fleetTest=true;assert.ok(setFleetTestVisual(p,"vanth-oblivion"));assert.equal(cockpitModuleSlots(p).filter(x=>!x.locked).length,3);
});

import {createTacticalFeed} from "../src/ui/hud-model.js";
test("HUD tactique : priorités, expiration et messages répétés",()=>{
 const f=createTacticalFeed();
 assert.equal(f.current(0),null);
 assert.ok(f.push({text:"Scan A",channel:"scan"},0));
 assert.ok(f.push({text:"Attaque",short:"Danger",channel:"combat",priority:"critical"},100));
 assert.ok(f.push({text:"Scan B",channel:"scan"},200));
 assert.equal(f.current(201).short,"Danger");
 assert.equal(f.push({text:"Calme",channel:"combat",priority:"info"},300),false);
 assert.ok(f.push({text:"Soute pleine",channel:"cargo",priority:"warning"},500));
 assert.equal(f.current(501).priority,"critical");
 assert.ok(f.push({text:"Scan B",channel:"scan"},9900));
 assert.equal(f.current(10101).text,"Scan B");
 f.clear();assert.equal(f.current(10102),null);
 assert.equal(f.push({text:"",channel:"scan"},1),false);
});

import {vitalReadings,VITAL_LABELS} from "../src/ui/hud-model.js";
test("17.5B : capacités réelles des 16 coques, pas du sprite de test",()=>{
 const w=createWorld(),p=w.player;
 for(const a of FLEET_ART){
  p.shipType=a.profileId;p.cargo.capacity=shipStats(p).capacity;p.energyMilli=energyMaxMilli(p);
  const specs=SHIP_SPECS[a.profileId],v=vitalReadings(p);
  for(const key of ["hull","shield","energy"]){assert.equal(v[key].max,specs[key]);assert.equal(v[key].current,specs[key]);assert.equal(v[key].text,specs[key]+"/"+specs[key]);}
  assert.equal(v.cargo.max,specs.capacity/100);assert.equal(v.cargo.current,0);
 }
 p.shipType="pathfinder";p.cargo.capacity=300;p.energyMilli=energyMaxMilli(p);p.fleetTest=true;p.shipVisualId="vanth-oblivion";
 assert.equal(vitalReadings(p).shield.max,100);assert.equal(vitalReadings(p).cargo.text,"0/3");
 assert.equal(VITAL_LABELS.shield,"Égide");
});
test("17.5B : fret exact, module de soute et retrait réel",()=>{
 const w=createWorld(),p=w.player;const station=w.stations[0];Object.assign(p,{x:station.x,y:station.y});scanContacts(w);assert.ok(dock(w).ok);
 p.cargo.items.ferrite=3;p.cargo.items.hydrogen=1;
 const used=cargoUsed(p.cargo);let v=vitalReadings(p);
 assert.equal(v.cargo.current,used/100);assert.equal(v.cargo.max,3);assert.equal(v.cargo.text,formatVolume(used).replace(/(,\d)0$/,"$1")+"/3");
 p.hangar.ownedModules.push("cargo-i");assert.ok(fitModule(w,"cargo-i").ok);v=vitalReadings(p);assert.equal(v.cargo.max,5);assert.equal(v.cargo.current,used/100);assert.ok(v.cargo.detail.includes("m³ libres"));
 assert.ok(fitModule(w,"cargo-i",false).ok);assert.equal(vitalReadings(p).cargo.max,3);
});

import {energyMilli,energyMaxMilli,stepEnergy,ENERGY_SCALE} from "../src/core/energy.js";
import {MINING_MODULE} from "../src/core/mining.js";
test("17.5C : débit unique par cycle, interruption sans remboursement ni produit",()=>{
 const w=createWorld(),p=w.player,d=w.rocks[0];Object.assign(p,{x:d.x,y:d.y});scanContacts(w);
 assert.ok(engageMining(w).ok);assert.equal(energyMilli(p),92000);assert.equal(w.mining.cycleSerial,1);
 for(let i=0;i<60;i++)stepMining(w,1/60);
 assert.equal(energyMilli(p),92000);assert.equal(cargoUsed(p.cargo),0);
 stopMining(w);assert.equal(w.mining.paid,false);assert.equal(energyMilli(p),92000);
 assert.ok(engageMining(w).ok);for(let i=0;i<120;i++)stepMining(w,1/60);
 assert.equal(cargoUsed(p.cargo),30);assert.equal(energyMilli(p),84000);
 stepMining(w,1/60);assert.equal(energyMilli(p),76000);assert.equal(w.mining.cycleSerial,3);
 const saved=snapshot(w),restored=restoreSnapshot(saved);assert.equal(energyMilli(restored.player),76000);assert.equal(restored.mining.targetId,null);assert.equal(restored.mining.paid,false);assert.equal(cargoUsed(restored.player.cargo),30);stepMining(restored,.1);assert.equal(cargoUsed(restored.player.cargo),30);
});
test("17.5C : énergie insuffisante, arrêt propre, régénération bornée",()=>{
 const w=createWorld(),p=w.player,d=w.rocks[0];Object.assign(p,{x:d.x,y:d.y,energyMilli:7000});scanContacts(w);
 assert.equal(engageMining(w).reason,"energy");assert.equal(energyMilli(p),7000);
 p.energyMilli=8000;assert.ok(engageMining(w).ok);for(let i=0;i<120;i++){stepEnergy(w,1/60);stepMining(w,1/60);}
 assert.equal(cargoUsed(p.cargo),30);assert.equal(w.mining.targetId,null);assert.equal(w.mining.event.end,"energy");assert.equal(energyMilli(p),4800);
 for(let i=0;i<80;i++)stepEnergy(w,1/60);assert.equal(energyMilli(p),8000);assert.ok(engageMining(w).ok);
 stopMining(w);for(let i=0;i<3000;i++)stepEnergy(w,1/60);assert.equal(energyMilli(p),energyMaxMilli(p));assert.equal(vitalReadings(p).energy.text,"100/100");
 const old=snapshot(w);delete old.player.energyMilli;assert.equal(energyMilli(restoreSnapshot(old).player),100000);old.player.energyMilli=-1;assert.throws(()=>restoreSnapshot(old));
});

test("17.6A : carte sans fuite de positions, découverte persistante",()=>{
 const w=createWorld(),p=w.player,station=w.stations[0],gate=w.structures.find(s=>s.type==="jump-gate");
 assert.deepEqual(sectorNavigation(w),[]);
 Object.assign(p,{x:station.x,y:station.y});const first=scanContacts(w);assert.ok(first.newly>=1);
 assert.equal(scanContacts(w).found,0);assert.equal(sectorNavigation(w).length,1);assert.equal(sectorNavigation(w)[0].id,station.id);
 Object.assign(p,{x:gate.x,y:gate.y});scanContacts(w);assert.equal(sectorNavigation(w).filter(q=>q.kind==="gate").length,1);
 for(const d of [...w.rocks,...w.gasClouds,...w.structures.filter(s=>s.siteKind)])d.scanned=true;
 assert.equal(sectorNavigation(w).length,2);assert.ok(sectorNavigation(w).every(q=>!q.approx&&["station","gate"].includes(q.kind)));
 assert.ok(travel(w).ok);assert.deepEqual(sectorNavigation(w),[]);
 const back=nearestGate(w).gate;Object.assign(p,{x:back.x,y:back.y});scanContacts(w);assert.ok(travel(w).ok);
 assert.deepEqual(sectorNavigation(w).map(q=>q.id),[station.id,gate.id]);
 const restored=restoreSnapshot(snapshot(w));assert.deepEqual(sectorNavigation(restored).map(q=>q.id),[station.id,gate.id]);
});

import {atlasGraph,sectorRoute,routeHasEdge} from "../src/world/atlas.js";
test("17.6B : atlas dérivé du réseau, frontières et itinéraires réels",()=>{
 const g=atlasGraph();assert.equal(g.nodes.length,4);assert.equal(g.groups.length,3);assert.equal(g.edges.length,3);
 assert.deepEqual(sectorRoute("oree-a","vesper"),["oree-a","oree-b","onyx","vesper"]);
 assert.deepEqual(sectorRoute("vesper","oree-a"),["vesper","onyx","oree-b","oree-a"]);
 assert.deepEqual(sectorRoute("onyx","onyx"),["onyx"]);assert.deepEqual(sectorRoute("onyx","missing"),[]);
 assert.equal(g.edges.filter(e=>routeHasEdge(sectorRoute("oree-a","onyx"),e)).length,2);
 for(const n of g.nodes){const group=g.groups.find(x=>x.name===n.name);assert.ok(n.x>group.x&&n.x<group.x+group.width&&n.y>group.y&&n.y<group.y+group.height);}
 for(const edge of g.edges){assert.ok(SECTOR_DEFS.find(d=>d.id===edge.from).destinations.includes(edge.to));assert.ok(edge.reciprocal);}
});

import {inventoryModel} from "../src/ui/inventory-model.js";
test("17.8A : inventaire limité aux piles réelles, volumes et raretés",()=>{
 const w=createWorld(),cargo=w.player.cargo;
 assert.deepEqual(inventoryModel(cargo),{used:0,capacity:300,free:300,stacks:[]});
 cargo.items.ferrite=3;cargo.items.hydrogen=2;cargo.items["scientific-data"]=1;
 w.player.hangar.ownedModules.push("cargo-i");
 const model=inventoryModel(cargo);assert.equal(model.used,39);assert.equal(model.free,261);assert.deepEqual(model.stacks.map(s=>s.id),["ferrite","hydrogen","scientific-data"]);
 assert.equal(model.stacks[0].quantity,3);assert.equal(model.stacks[0].total,30);assert.equal(model.stacks[0].rarityLabel,"Commun");
 assert.equal(model.stacks[1].total,4);assert.equal(model.stacks[2].rarityLabel,"Non classé");
 assert.ok(model.stacks.every(s=>s.description&&s.icon));
 const all=createCargo();all.capacity=18000;for(const type of CARGO_TYPES)all.items[type.id]=1;
 const full=inventoryModel(all);assert.equal(full.stacks.length,32);assert.equal(full.used,cargoUsed(all));assert.equal(full.stacks.reduce((sum,s)=>sum+s.total,0),full.used);
 assert.equal(full.stacks.find(s=>s.id==="vesperite").rarityLabel,"Légendaire");assert.equal(full.stacks.find(s=>s.id==="refined-vesperite").rarityLabel,"Non classé");
 assert.equal(full.stacks.find(s=>s.id==="refined-vesperite").icon,"hd/refined-vesperite.png");
});

import {shipTreeModel} from "../src/ui/ship-tree-model.js";
test("17.7A : quatre branches, seize profils, conditions réelles et distinction essai visuel",()=>{
 const w=createWorld(),p=w.player,tree=shipTreeModel(w);assert.equal(tree.length,4);assert.ok(tree.every(b=>b.ships.map(s=>s.art.grade).join(",")==="S,M,L,XL"));
 const all=tree.flatMap(b=>b.ships);assert.equal(all.length,16);assert.equal(all.filter(s=>s.owned).length,1);assert.equal(all.filter(s=>s.active).length,1);assert.equal(all[0].art.label,"Vega");assert.equal(all[0].current.capacity,300);assert.equal(all[1].craft.reason,"not-docked");assert.ok(all[1].materials.length>0&&all[1].materials.every(m=>m.available===null));
 p.fleetTest=true;p.shipVisualId="vanth-oblivion";assert.equal(shipTreeModel(w).flatMap(b=>b.ships).find(s=>s.active).art.label,"Vega");
 p.hangar.ownedShips.push("prospector");const bore=shipTreeModel(w).flatMap(b=>b.ships).find(s=>s.id==="prospector");assert.equal(bore.owned,true);assert.equal(bore.active,false);assert.equal(bore.base.capacity,600);assert.equal(bore.switch.reason,"not-docked");
});

import {shipSwitchReadiness} from "../src/core/hangar.js";
import {qualificationFor,recordQualification,createQualifications} from "../src/core/qualifications.js";
test("17.7B : certifications consultatives, progression uniquement après actions réussies",()=>{
 const w=createWorld(),p=w.player;assert.deepEqual(p.qualifications,createQualifications());assert.equal(qualificationFor(p,"pathfinder").completed,true);assert.equal(qualificationFor(p,"vanth-oblivion").target,null);assert.equal(qualificationFor(p,"astrion-kepler").target,3);
 const d=w.rocks[0];Object.assign(p,{x:d.x,y:d.y});assert.equal(engageMining(w).ok,false);assert.equal(p.qualifications.extracted,0);scanContacts(w);assert.ok(engageMining(w).ok);for(let i=0;i<60;i++)stepMining(w,1/60);assert.equal(p.qualifications.extracted,0);stopMining(w);
 assert.ok(engageMining(w).ok);for(let i=0;i<120;i++)stepMining(w,1/60);assert.equal(p.qualifications.extracted,3);stopMining(w);
 const site=w.structures.find(s=>s.siteKind==="wreck");Object.assign(p,{x:site.x,y:site.y,vx:0,vy:0});scanContacts(w);assert.ok(investigate(w).ok);assert.equal(p.qualifications.investigations,1);assert.equal(investigate(w).ok,false);assert.equal(p.qualifications.investigations,1);
 const station=w.stations[0];Object.assign(p,{x:station.x,y:station.y});scanContacts(w);assert.ok(dock(w).ok);assert.equal(sellResource(w,"ferrite",99).ok,false);assert.equal(p.qualifications.soldVolume,0);assert.ok(sellResource(w,"ferrite",1).ok);assert.equal(p.qualifications.soldVolume,10);const remaining=cargoUsed(p.cargo);assert.ok(sellAll(w).ok);assert.equal(p.qualifications.soldVolume,10+remaining);
 assert.equal(qualificationFor(p,"karvex-stratum").target,50);assert.equal(recordQualification(p,"extracted",47),true);assert.equal(qualificationFor(p,"karvex-stratum").completed,true);
 p.fleetTest=true;assert.equal(recordQualification(p,"extracted",1),false);p.fleetTest=false;
 p.hangar.ownedShips.push("karvex-titanis");assert.equal(qualificationFor(p,"karvex-titanis").completed,false);assert.ok(shipSwitchReadiness(w,"karvex-titanis").ok);
 const saved=snapshot(w);assert.deepEqual(restoreSnapshot(saved).player.qualifications,p.qualifications);delete saved.player.qualifications;assert.deepEqual(restoreSnapshot(saved).player.qualifications,createQualifications());saved.player.qualifications={investigations:-1,extracted:0,soldVolume:0};assert.throws(()=>restoreSnapshot(saved));
});

import {readFileSync,readdirSync} from "node:fs";
import {resourceIcon} from "../src/world/resources.js";
test("18.2F : catalogue graphique HD complet, PNG RGBA 128x128 et navigation autonome",()=>{
 const resources=CARGO_TYPES.map(t=>resourceIcon(t));assert.equal(resources.length,32);assert.equal(new Set(resources).size,32);
 const eqDir=new URL("../assets/ui/icons/equipment/",import.meta.url),equipment=readdirSync(eqDir).filter(n=>n.endsWith(".png"));assert.equal(equipment.length,24);
 for(const url of [...resources.map(n=>new URL("../assets/resources/icons/"+n,import.meta.url)),...equipment.map(n=>new URL(n,eqDir))]){const data=readFileSync(url);assert.equal(data.subarray(0,8).toString("hex"),"89504e470d0a1a0a",url.pathname);assert.equal(data.readUInt32BE(16),128,url.pathname);assert.equal(data.readUInt32BE(20),128,url.pathname);assert.equal(data[25],6,url.pathname);}
 for(const id of ["map","ship","inventory","journal","comms","dock","jump","stop"]){const svg=readFileSync(new URL("../assets/ui/icons/navigation/"+id+".svg",import.meta.url),"utf8");assert.match(svg,/viewBox="0 0 32 32"/);assert.match(svg,/shape-rendering="crispEdges"/);assert.doesNotMatch(svg,/<image|<script|https?:\/\/(?!www.w3.org\/2000\/svg)/);}
});


test("DEV sandbox seeds all ships and station resources, refills in batches of ten",async()=>{const {prepareDevWorld,seedDevStation,refreshDevCredits,DEV_CREDITS}=await import("../src/core/dev-sandbox.js");const {createWorld}=await import("../src/core/simulation.js");const {CARGO_TYPES}=await import("../src/world/resources.js");const w=createWorld();prepareDevWorld(w);assert.equal(w.player.hangar.ownedShips.length,16);assert.equal(w.player.credits,DEV_CREDITS);for(const s of w.stations){const stock=seedDevStation(w,s);for(const t of CARGO_TYPES)assert.equal(stock[t.id],10);}const stock=seedDevStation(w,w.stations[0],true);for(const t of CARGO_TYPES)assert.equal(stock[t.id],20);w.player.credits=0;refreshDevCredits(w);assert.equal(w.player.credits,DEV_CREDITS);});


test("Atlas canonique : 30 systèmes, 41 liaisons et routes accessibles",async()=>{const {REGIONS,SYSTEMS,INTERREGIONAL_LINKS,catalogRoute}=await import("../src/world/region-registry.js");assert.equal(REGIONS.length,3);assert.equal(SYSTEMS.length,30);assert.equal(SYSTEMS.reduce((n,s)=>n+s.destinations.length,0)/2+INTERREGIONAL_LINKS.length,41);for(const s of SYSTEMS){assert.ok(catalogRoute("oree-solearis",s.id).length);for(const id of s.destinations)assert.ok(SYSTEMS.find(t=>t.id===id).destinations.includes(s.id));}});

import {HUB_VARIANTS,HUB_SPRITES,stationSpriteId} from "../src/world/station-skins.js";
import {readFileSync as readHubFile} from "node:fs";
import {createHash as hubHash} from "node:crypto";
test("hubs régionaux V2 : trois PNG RGBA originaux de 256 px et affectation déterministe",()=>{
 const expected={"oree-standard":"ed0d930f4075170e2d7208c27ecce4f5e8f57312","onyx-standard":"7dc2dfe02371ceff10a48fc1b89264f474452eb6","vesper-standard":"6e2aa014591948261595c4ad953f2291d4d95579"};
 assert.equal(HUB_SPRITES.length,3);
 for(const id of HUB_SPRITES){
  const bytes=readHubFile(new URL("../assets/stations/"+id+".png",import.meta.url));
  assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  assert.equal(bytes.readUInt32BE(16),256);assert.equal(bytes.readUInt32BE(20),256);assert.equal(bytes[25],6);
  assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),expected[id.replace("hubs/hub-","")]);
 }
 const market={type:"orbital-hub",role:"market",id:"station-1"};
 for(const [sector,region] of [["oree-a","oree"],["oree-b","oree"],["onyx","onyx"],["vesper","vesper"],["oree-solearis","oree"],["onyx-kharon","onyx"],["vesper-nymeris","vesper"]]){
  assert.deepEqual(HUB_VARIANTS[region],["standard"]);
  assert.equal(stationSpriteId(market,sector),"hubs/hub-"+region+"-standard");
  assert.equal(stationSpriteId({...market,id:sector+"-station-4"},sector),"hubs/hub-"+region+"-standard");
 }
 assert.equal(stationSpriteId({...market,type:"industrial-outpost"},"onyx"),"industrial-outpost");
 assert.equal(stationSpriteId({...market,type:"research-array"},"vesper"),"research-array");
 assert.equal(stationSpriteId(market,"unknown"),"orbital-hub");
});

import {GATE_SPRITES,structureSpriteId} from "../src/world/structure-skins.js";
test("portes : six PNG RGBA originaux et sélection régionale sans modifier les liaisons",()=>{
 const expected={"local-oree":"0b9be72b80125ffc27145085bbfb30cc83acbe99","regional-oree":"6f5bc64d6370fab0e39f1cceb34928864ded9e77","regional-onyx":"6929ea6034c1d328dee0eb003a6daa48305d6ff8","local-vesper":"1f2236f938dd026a814a384be811d5ec1a1965fd","local-onyx":"4b86c5cad78214fdaa0a9bd5685b80f9adca7929","regional-vesper":"9e9ba22f5f364387a52f5bcb71ec4491e604b33a"};
 assert.equal(GATE_SPRITES.length,6);
 for(const id of GATE_SPRITES){
  const bytes=readFileSync(new URL("../assets/structures/"+id+".png",import.meta.url));
  assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  assert.equal(bytes.readUInt32BE(16),256);assert.equal(bytes.readUInt32BE(20),256);assert.equal(bytes[25],6);
  assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),expected[id.replace("gates/gate-","")]);
 }
 const gate=destination=>({type:"jump-gate",destination});
 const live=[["oree-a","oree-b","local-oree"],["oree-b","oree-a","local-oree"],["oree-b","onyx","regional-oree"],["onyx","oree-b","regional-onyx"],["onyx","vesper","regional-onyx"],["vesper","onyx","regional-vesper"]];
 for(const [from,to,id] of live)assert.equal(structureSpriteId(gate(to),from),"gates/gate-"+id);
 for(const def of SECTOR_DEFS)for(const g of createSector(def.id).structures.filter(s=>s.type==="jump-gate")){
  assert.equal(g.size,112);assert.ok(live.some(([from,to,id])=>def.id===from&&g.destination===to&&structureSpriteId(g,def.id)==="gates/gate-"+id));
 }
 for(const [from,to,id] of [["onyx-kharon","onyx-vulkar","local-onyx"],["vesper-nymeris","vesper-astrea","local-vesper"],["oree-erevan","onyx-kharon","regional-oree"],["onyx-obsidia","vesper-nymeris","regional-onyx"]])assert.equal(structureSpriteId(gate(to),from),"gates/gate-"+id);
 assert.equal(structureSpriteId(gate("unknown"),"oree-a"),"jump-gate");
 assert.equal(structureSpriteId({type:"derelict"},"onyx"),"derelict");
});

import {ASTEROID_TYPES,ASTEROID_TILE,asteroidTile} from "../src/world/asteroid-art.js";
test("astéroïdes HD : atlas original, six familles et trois variantes déterministes",()=>{
 const bytes=readFileSync(new URL("../assets/resources/deposits/atlas-hd.png",import.meta.url));
 assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.equal(bytes.readUInt32BE(16),384);assert.equal(bytes.readUInt32BE(20),768);assert.equal(bytes[25],6);
 assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),"d76567fdfdf0c24aae776edfffa8bde5c270f4d3");
 assert.equal(ASTEROID_TILE,128);assert.equal(ASTEROID_TYPES.length,6);
 for(const [row,type] of ASTEROID_TYPES.entries()){
  const d={type,id:"deposit-1",generation:0};
  const cells=[0,1,2].map(generation=>asteroidTile({...d,generation}));
  assert.deepEqual(cells.map(c=>c.x).sort((a,b)=>a-b),[0,128,256]);
  assert.ok(cells.every(c=>c.y===row*128&&c.size===128));
  assert.deepEqual(asteroidTile(d),asteroidTile(d));
 }
 assert.equal(asteroidTile({type:"hydrogen"}),null);
});

import {GAS_TILE,GAS_ART_TYPES,gasTile,gasAppearance} from "../src/world/gas-art.js";
test("nuages HD : six cellules RGBA, apparence progressive et mouvement réduit",()=>{
 const bytes=readFileSync(new URL("../assets/resources/deposits/gas-atlas-hd.png",import.meta.url));
 assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.equal(bytes.readUInt32BE(16),576);assert.equal(bytes.readUInt32BE(20),384);assert.equal(bytes[25],6);
 assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),"10141d792e914366bf60ea67fa4e9f7a501b2414");
 assert.equal(GAS_TILE,192);assert.equal(GAS_ART_TYPES.length,6);
 for(const [i,id] of GAS_ART_TYPES.entries()){assert.ok(getGasType(id));assert.deepEqual(gasTile(id),{x:i%3*192,y:Math.floor(i/3)*192,size:192});}
 assert.equal(gasTile("ferrite"),null);
 const full={remaining:30,initial:30,x:100,y:100},half={...full,remaining:15};
 const a=gasAppearance(full,0,true),b=gasAppearance(half,0,true);
 assert.equal(a.scale,1);assert.ok(b.scale<a.scale&&b.alpha<a.alpha);
 assert.equal(gasAppearance({...full,remaining:0},0,true).alpha,0);
 assert.deepEqual(gasAppearance(full,0,true),gasAppearance(full,10,true));
 assert.notDeepEqual(gasAppearance(full,0),gasAppearance(full,10));
});

import {SCIENCE_TILE,SCIENCE_ART_TYPES,scienceTile,scienceOpacity} from "../src/world/science-art.js";
test("sites scientifiques HD : quatre cellules, types existants, mouvement réduit",()=>{
 const bytes=readFileSync(new URL("../assets/structures/science/atlas-hd.png",import.meta.url));
 assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.equal(bytes.readUInt32BE(16),512);assert.equal(bytes.readUInt32BE(20),512);assert.equal(bytes[25],6);
 assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),"f772d7942ee13a0357a23366c80bc79341521f87");
 assert.equal(SCIENCE_TILE,256);
 assert.deepEqual([...SCIENCE_ART_TYPES].sort(),SCIENCE_SITE_TYPES.map(t=>t.id).sort());
 for(const [i,kind] of SCIENCE_ART_TYPES.entries()){
  const type=SCIENCE_SITE_TYPES.find(t=>t.id===kind);
  assert.deepEqual(scienceTile({type:type.family,siteKind:kind}),{kind,x:i%2*256,y:Math.floor(i/2)*256,size:256});
 }
 assert.equal(scienceTile({type:"jump-gate"}),null);
 assert.equal(scienceTile({type:"derelict"}).kind,"wreck");assert.equal(scienceTile({type:"anomaly"}).kind,"anomaly");
 assert.equal(scienceOpacity({type:"anomaly"},10,true),1);
 assert.equal(scienceOpacity({type:"anomaly",explored:true},10),.36);
 assert.equal(scienceOpacity({type:"derelict",explored:true},10),1);
 for(const def of SECTOR_DEFS){const sites=createSector(def.id).structures.filter(s=>s.siteKind);assert.equal(sites.length,4);for(const s of sites){assert.ok(scienceTile(s));assert.equal(s.size,s.type==="anomaly"?80:96);}}
});

import {SPECIALIZED_TILE,SPECIALIZED_REGIONS,SPECIALIZED_ROLES,specializedStationTile} from "../src/world/station-art.js";
test("stations spécialisées HD : atlas original, neuf variantes, services préservés",()=>{
 const bytes=readFileSync(new URL("../assets/stations/specialized/atlas-hd.png",import.meta.url));
 assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.equal(bytes.readUInt32BE(16),768);assert.equal(bytes.readUInt32BE(20),768);assert.equal(bytes[25],6);
 assert.equal(hubHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),"e960ecc4b177b2b9c46456642a5a07dbc84279f8");
 assert.equal(SPECIALIZED_TILE,256);
 assert.deepEqual(SPECIALIZED_REGIONS,["oree","onyx","vesper"]);assert.deepEqual(SPECIALIZED_ROLES,["industry","refinery","research"]);
 for(const [sector,region] of [["oree-a","oree"],["oree-b","oree"],["onyx","onyx"],["vesper","vesper"]]){
  const col=SPECIALIZED_REGIONS.indexOf(region),s=createSector(sector);
  const [hub,industry,research,hub2,refinery]=s.stations;
  assert.equal(specializedStationTile(hub,sector),null);assert.equal(specializedStationTile(hub2,sector),null);
  for(const [row,st] of [industry,refinery,research].entries())assert.deepEqual(specializedStationTile(st,sector),{id:SPECIALIZED_ROLES[row]+"-"+region,x:col*256,y:row*256,size:256});
  assert.deepEqual(s.stations.map(st=>st.size),[224,144,144,224,160]);
  assert.ok(stationSupports(industry,"craft")&&stationSupports(industry,"assembly"));
  assert.ok(stationSupports(refinery,"refining")&&!stationSupports(refinery,"craft"));
  assert.ok(stationSupports(research,"research")&&stationSupports(research,"craft"));
  assert.equal(stationSpriteId(hub,sector),"hubs/hub-"+region+"-standard");
 }
 assert.equal(specializedStationTile({type:"industrial-outpost"},"unknown"),null);
 assert.equal(specializedStationTile({type:"unknown"},"oree-a"),null);
});

import {regionalScene,regionalPaths,regionForSector,ambianceMix} from "../src/render/regional-environment.js";
import {readFileSync as readRegionalFile} from "node:fs";
import {createHash as regionalHash} from "node:crypto";
test("Décors régionaux : les 42 fichiers du manifeste sont référencés, intacts et propres à chaque région",()=>{
 const root=new URL("../assets/space/regional-hd/",import.meta.url),manifest=JSON.parse(readRegionalFile(new URL("manifest.json",root),"utf8"));
 const paths=["oree-a","onyx","vesper"].flatMap(id=>regionalPaths(regionalScene(id)).map(p=>p+".png"));
 assert.equal(paths.length,42);assert.equal(new Set(paths).size,42);
 assert.deepEqual(paths.sort(),manifest.assets.map(a=>a.path).sort());
 for(const a of manifest.assets){const bytes=readRegionalFile(new URL(a.path,root));assert.equal(bytes.length,a.size);assert.equal(regionalHash("sha256").update(bytes).digest("hex"),a.sha256);}
 assert.equal(regionForSector("oree-b"),"oree");assert.equal(regionForSector("vesper"),"vesper");
 assert.deepEqual(regionalPaths(regionalScene("oree-a")),regionalPaths(regionalScene("oree-b")));
 assert.equal(ambianceMix(0,36000),0);assert.equal(ambianceMix(36000,36000),1);assert.ok(ambianceMix(32000,36000)>0&&ambianceMix(32000,36000)<1);
});

import {backdropRect,spriteRect} from "../src/render/regional-environment.js";
test("Décor HD : échelle écran, couverture sans vide, astres à taille native maximum et parallaxe",()=>{
 const world={width:24000,height:36000};
 for(const [w,h] of [[320,568],[390,844],[768,1024],[1080,1920]]){
  for(const c of [{x:0,y:0},{x:12000,y:18000},{x:world.width-w,y:world.height-h}]){
   const b=backdropRect(468,1069,w,h,c,world);
   assert.ok(b.x<=0&&b.y<=0&&b.x+b.w>=w&&b.y+b.h>=h);
   assert.ok(b.scale<3);
  }
  const s={x:.45,y:.49,size:250},c={x:10000,y:17000};
  const a=spriteRect(271,271,s,c,w,h,world,.12),b=spriteRect(271,271,s,{...c,x:c.x+100},w,h,world,.12);
  assert.ok(a.w<=250&&a.h<=250&&a.scale<=1);assert.ok(Math.abs(a.x-b.x-12)<1e-8);
 }
});

import {ambientFrame,stellarBrightness} from "../src/render/ambient-motion.js";
test("Animation ambiante : bornée, cyclique et neutralisée en mouvement réduit",()=>{
 const a=ambientFrame(0,true);
 assert.deepEqual(a,{nebula:1,star:1,dustX:0,dustY:0,glint:0});
 assert.deepEqual(ambientFrame(9,true),a);
 for(let t=0;t<24;t+=.25){
  const f=ambientFrame(t),next=ambientFrame(t+24);
  assert.ok(f.nebula>=.92&&f.nebula<=1.08&&f.star>=.88&&f.star<=1.12);
  assert.ok(Math.abs(f.dustX)<=9&&Math.abs(f.dustY)<=6);
  assert.ok(Math.abs(f.nebula-next.nebula)<1e-10&&Math.abs(f.star-next.star)<1e-10);
  const x=stellarBrightness("etoiles/jaune",t);assert.ok(x>=.88&&x<=1.12);
 }
 assert.equal(stellarBrightness("etoiles/jaune",10,true),1);
 assert.notEqual(ambientFrame(0).nebula,ambientFrame(6).nebula);
});


test("Carte de recette : révèle l’infrastructure sans modifier les découvertes ni la sauvegarde",()=>{const w=createWorld(),before=snapshot(w),s=w.stations[1],target={id:s.id,sector:w.sectorId,x:s.x,y:s.y};assert.deepEqual(sectorNavigation(w),[]);assert.equal(startAutopilot(w,target),false);w.auditMap=true;assert.equal(sectorNavigation(w).length,6);assert.ok(startAutopilot(w,target));assert.equal(s.scanned,false);assert.deepEqual(snapshot(w),before);const restored=restoreSnapshot(snapshot(w));assert.notEqual(restored.auditMap,true);assert.deepEqual(sectorNavigation(restored),[]);});


import {beltOffsets,reflowLegacyBelts} from "../src/world/sector-layout.js";
import {GAS_VISUAL_SCALE} from "../src/world/resources.js";
test("Recette : ceintures ouvertes et conversion sûre des anciens anneaux",()=>{const w=createWorld(),group=beltGroups(w)[0],center=beltCenter(group);assert.equal(beltOffsets.length,8);assert.ok(group.every((d,i)=>Math.abs(d.x-center.x-beltOffsets[i].x)<=2&&Math.abs(d.y-center.y-beltOffsets[i].y)<=2));assert.ok(beltOffsets[0].x<0&&beltOffsets[7].x>0&&beltOffsets[3].y<beltOffsets[0].y);for(const d of group)for(const o of group.filter(x=>x!==d))assert.ok(Math.hypot(d.x-o.x,d.y-o.y)>=d.r+o.r+100);for(const [i,d] of group.entries()){d.x=center.x+Math.round(Math.cos(i*Math.PI/4)*480);d.y=center.y+Math.round(Math.sin(i*Math.PI/4)*480);}group[0].scanned=true;group[0].remaining--;const stock=group[0].remaining;const restored=restoreSnapshot(snapshot(w)),g=beltGroups(restored)[0];assert.equal(g[0].remaining,stock);assert.equal(g[0].scanned,true);assert.ok(g[0].x<g[7].x);assert.deepEqual(snapshot(restoreSnapshot(snapshot(restored))),snapshot(restored));});
test("Recette : gaz agrandi mais rayon logique inchangé",()=>{const d=createWorld().gasClouds[0];assert.equal(d.r,42);assert.ok(GAS_VISUAL_SCALE>1&&d.r*2/.90*GAS_VISUAL_SCALE<192);});

test("IND-01 : devis de lot exact, stock local et refus sans mutation",()=>{
 const w=createWorld(),p=w.player;
 const at=role=>{if(w.docking.stationId)undock(w);const s=w.stations.find(t=>t.role===role);Object.assign(p,{x:s.x,y:s.y});scanContacts(w);assert.ok(dock(w).ok);};
 assert.equal(productionQuote(w,"refined-ferrite",1).reason,"not-docked");
 at("refinery");assert.equal(stationStock(w),null);assert.equal(productionQuote(w,"refined-ferrite",3).max,0);assert.equal(stationStock(w),null);
 p.cargo.items.ferrite=18;assert.ok(moveCargo(w,"ferrite",18).ok);
 const stock=stationStock(w),before={...stock};
 const q=productionQuote(w,"refined-ferrite",7);
 assert.deepEqual(q,{ok:true,reason:"ready",max:18,batches:7,materials:[{id:"ferrite",required:7,available:18,missing:0}],inputVolume:70,outputVolume:70});
 const lacking=productionQuote(w,"refined-ferrite",19);assert.equal(lacking.reason,"materials");assert.equal(lacking.materials[0].missing,1);
 for(const n of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.equal(productionQuote(w,"refined-ferrite",n).reason,"quantity");
 assert.equal(productionQuote(w,"hull-plate",1).reason,"service");assert.equal(productionQuote(w,"__proto__",1).reason,"unknown");assert.deepEqual(stock,before);
 assert.ok(processMaterials(w,"refined-ferrite",7).ok);assert.equal(stock.ferrite,11);assert.equal(stock["refined-ferrite"],7);
 assert.equal(productionQuote(w,"refined-ferrite",12).materials[0].missing,1);
 assert.ok(moveCargo(w,"refined-ferrite",7,false).ok);at("industry");
 assert.equal(productionQuote(w,"hull-plate",3).materials[0].missing,6);assert.ok(moveCargo(w,"refined-ferrite",7).ok);
 const plate=productionQuote(w,"hull-plate",3);assert.equal(plate.max,3);assert.equal(plate.inputVolume,60);assert.equal(plate.outputVolume,60);assert.ok(plate.ok);
 assert.ok(processMaterials(w,"hull-plate",3).ok);assert.equal(stationStock(w)["hull-plate"],3);assert.equal(stationStock(w)["refined-ferrite"],1);assert.equal(stock.ferrite,11);
 assert.equal(productionQuote(w,"hull-plate",Number.MAX_SAFE_INTEGER).reason,"overflow");
});

test("IND-02 : deux routes multifilières, même produit, coûts et stocks locaux",()=>{
 const w=createWorld(),p=w.player,at=role=>{if(w.docking.stationId)undock(w);const s=w.stations.find(t=>t.role===role);Object.assign(p,{x:s.x,y:s.y});scanContacts(w);assert.ok(dock(w).ok);};
 at("refinery");assert.equal(processMaterials(w,"energy-cell-gas",1).reason,"service");assert.equal(stationStock(w),null);
 at("industry");p.cargo.items.hydrogen=20;p.cargo.items.helium=20;p.cargo.items["refined-ferrite"]=7;p.cargo.items["scientific-data"]=1;
 for(const [id,n] of [["hydrogen",20],["helium",20],["refined-ferrite",7],["scientific-data",1]])assert.ok(moveCargo(w,id,n).ok);
 const stock=stationStock(w),before={...stock};const q=productionQuote(w,"energy-cell-gas",1);
 assert.ok(q.ok);assert.equal(q.max,1);assert.equal(q.inputVolume,160);assert.equal(q.outputVolume,40);assert.deepEqual(stock,before);
 assert.equal(processMaterials(w,"energy-cell-gas",2).reason,"materials");assert.deepEqual(stock,before);
 assert.deepEqual(processMaterials(w,"energy-cell-gas",1),{ok:true,reason:"assembled",id:"energy-cell",amount:1});
 assert.equal(stock["energy-cell"],1);assert.equal(stock.hydrogen,0);assert.equal(stock.helium,0);assert.equal(stock["refined-ferrite"],3);assert.ok(!Object.hasOwn(stock,"energy-cell-gas"));
 const science=productionQuote(w,"optical-array-science",1);assert.ok(science.ok);assert.equal(science.inputVolume,35);assert.equal(science.outputVolume,30);
 assert.ok(processMaterials(w,"optical-array-science",1).ok);assert.equal(stock["optical-array"],1);assert.equal(stock["scientific-data"],0);assert.equal(stock["refined-ferrite"],0);assert.ok(!Object.hasOwn(stock,"optical-array-science"));
 for(const recipe of PROCESS_RECIPES.filter(r=>r.output)){
  const cost=Object.entries(recipe.inputs).reduce((sum,[id,n])=>sum+RESOURCE_PRICES[id]*n,0);
  assert.ok(cost<RESOURCE_PRICES[recipe.output]);assert.ok(Object.values(recipe.inputs).every(Number.isSafeInteger));
 }
 const key=w.sectorId+"/"+w.docking.stationId,restored=restoreSnapshot(JSON.parse(JSON.stringify(snapshot(w))));assert.equal(restored.player.hangar.warehouses[key]["energy-cell"],1);assert.equal(restored.player.hangar.warehouses[key]["optical-array"],1);assert.ok(!Object.hasOwn(restored.player.hangar.warehouses[key],"energy-cell-gas"));
 assert.ok(moveCargo(w,"energy-cell",1,false).ok);assert.ok(moveCargo(w,"optical-array",1,false).ok);assert.equal(p.cargo.items["energy-cell"],1);assert.equal(p.cargo.items["optical-array"],1);
 at("market");assert.equal(processMaterials(w,"optical-array-science",1).reason,"service");assert.equal(sellAll(w).value,222);
});


test("IND-03b : sept composants, devis, marge, refus atomiques et persistance",()=>{
 const ids=["sensor-core","extraction-head","cargo-frame","defense-unit","propulsion-coupler","alloy-brace","density-core"];
 for(const id of ids){
  const w=createWorld(),s=w.stations.find(t=>t.role==="industry");Object.assign(w.player,{x:s.x,y:s.y});scanContacts(w);assert.ok(dock(w).ok);
  const r=PROCESS_RECIPES.find(p=>p.id===id),stock=stationStock(w,true),item=getIndustryItem(id);assert.ok(r&&item&&item.kind==="component");
  for(const [key,n] of Object.entries(r.inputs))stock[key]=n;
  const before={...stock},quote=productionQuote(w,id,1);assert.ok(quote.ok);assert.equal(quote.max,1);assert.deepEqual(stock,before);
  const inputPrice=Object.entries(r.inputs).reduce((sum,[key,n])=>sum+getIndustryItem(key).price*n,0);assert.ok(item.price>inputPrice);assert.ok(quote.outputVolume<quote.inputVolume);assert.equal(quote.outputVolume,volumeUnits(item));
  assert.equal(processMaterials(w,id,2).reason,"materials");assert.deepEqual(stock,before);assert.ok(processMaterials(w,id,1).ok);assert.equal(stock[id],1);for(const key of Object.keys(r.inputs))assert.equal(stock[key],0);
  const key=w.sectorId+"/"+s.id,restored=restoreSnapshot(JSON.parse(JSON.stringify(snapshot(w))));assert.equal(restored.player.hangar.warehouses[key][id],1);
  assert.ok(moveCargo(w,id,1,false).ok);assert.equal(cargoUsed(w.player.cargo),volumeUnits(item));assert.ok(undock(w).ok);const hub=w.stations.find(t=>t.role==="market");Object.assign(w.player,{x:hub.x,y:hub.y});scanContacts(w);assert.ok(dock(w).ok);assert.equal(sellResource(w,id,1).value,item.price);assert.equal(cargoUsed(w.player.cargo),0);
 }
 const legacy=snapshot(createWorld());for(const id of ids)delete legacy.player.cargo[id];const restored=restoreSnapshot(legacy);for(const id of ids)assert.equal(restored.player.cargo.items[id],0);
 assert.deepEqual(rawEquivalent({"propulsion-coupler":1}),{aetherite:1,xenon:2,"aether-gas":2});assert.deepEqual(rawEquivalent({"density-core":1}),{aetherite:1,vesperite:1,umbrium:2});
});
