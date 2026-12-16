import {CARGO_TYPES,volumeUnits,resourceIcon} from "../world/resources.js";
import {cargoUsed,cargoFree} from "../core/mining.js";

// Display metadata only: no pricing, rarity or recipe changes.
const rarityColors=Object.freeze({1:"#b9c7d0",2:"#83c9a0",3:"#72b5ef",4:"#c49aee",5:"#ffad78",6:"#e9cf87"});
const descriptions=Object.freeze({
 ferrite:"Minerai brut. Raffiné puis assemblé en plaques structurelles.",
 cobalt:"Minerai brut. Sert à produire des circuits de contrôle après raffinage.",
 silica:"Minerai brut. Sert à produire des blocs optiques après raffinage.",
 aetherite:"Minerai brut. Sert à produire des cellules énergétiques après raffinage.",
 noctyrite:"Minerai brut rare utilisé sous forme raffinée dans la fabrication avancée.",
 vesperite:"Minerai brut légendaire utilisé sous forme raffinée dans la fabrication avancée.",
 hydrogen:"Gaz collecté dans les nuages spatiaux. Utilisé pour la synthèse de cellules énergétiques ou vendu aux hubs.",
 helium:"Gaz collecté dans les nuages spatiaux. Utilisé pour la synthèse de cellules énergétiques ou vendu aux hubs.",
 xenon:"Gaz rare collecté dans les nuages spatiaux. Commercialisable en station.",
 "aether-gas":"Gaz très rare collecté dans les nuages spatiaux. Commercialisable en station.",
 nebulium:"Gaz épique collecté dans les nuages spatiaux. Commercialisable en station.",
 umbrium:"Gaz légendaire collecté dans les nuages spatiaux. Commercialisable en station.",
 "hull-plate":"Composant assemblé à partir de ferrite raffinée pour la fabrication.",
 "control-circuit":"Composant issu du cobalt raffiné, utilisé dans les recettes de fabrication.",
 "optical-array":"Composant obtenu par voie minérale ou étalonnage scientifique.",
 "energy-cell":"Composant obtenu par voie minérale ou synthèse gazeuse.",
 telemetry:"Données brutes recueillies lors d’investigations. Analysables en station de recherche.",
 "wreck-archive":"Archives récupérées lors d’investigations. Analysables en station de recherche.",
 "scientific-data":"Données analysées au relais scientifique, utilisables pour produire des blocs optiques ou revendues."
});
export function inventoryModel(cargo){
 const used=cargoUsed(cargo),capacity=cargo.capacity,free=cargoFree(cargo);
 const stacks=CARGO_TYPES.filter(t=>Number.isSafeInteger(cargo.items[t.id])&&cargo.items[t.id]>0).map(t=>{
  const quantity=cargo.items[t.id],unit=volumeUnits(t);
  return {id:t.id,label:t.label,quantity,unit,total:unit*quantity,icon:resourceIcon(t),rarity:t.rarity||0,rarityLabel:t.rarityLabel||"Non classé",rarityColor:rarityColors[t.rarity]||"#899bab",description:descriptions[t.id]||(t.kind==="refined"?"Matériau obtenu par raffinage du minerai correspondant, utilisable dans l’industrie.":"Marchandise transportable.")};
 });
 return {used,capacity,free,stacks};
}
