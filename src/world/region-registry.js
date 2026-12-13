// Approved editorial geography. Live IDs explicitly bridge the four existing save-compatible sectors.
export const REGIONS=[
  {
    "id": "oree",
    "name": "Les Marches d’Orée",
    "color": "#67b9de",
    "systems": [
      {
        "id": "oree-solearis",
        "label": "Soléaris",
        "danger": 1,
        "minerals": [
          "Ferrite",
          "Cobalt"
        ],
        "gases": [
          "Hydrogène",
          "Hélium"
        ],
        "liveId": "oree-a",
        "x": 170,
        "y": 48,
        "destinations": [
          "oree-asterion",
          "oree-elaris"
        ]
      },
      {
        "id": "oree-asterion",
        "label": "Asterion",
        "danger": 1,
        "minerals": [
          "Ferrite",
          "Cobalt"
        ],
        "gases": [
          "Hydrogène",
          "Hélium"
        ],
        "liveId": null,
        "x": 80,
        "y": 100,
        "destinations": [
          "oree-solearis",
          "oree-caelora",
          "oree-nerion"
        ]
      },
      {
        "id": "oree-elaris",
        "label": "Elaris",
        "danger": 1,
        "minerals": [
          "Ferrite",
          "Cobalt"
        ],
        "gases": [
          "Hydrogène",
          "Hélium"
        ],
        "liveId": null,
        "x": 260,
        "y": 100,
        "destinations": [
          "oree-solearis",
          "oree-lysara",
          "oree-valtheris"
        ]
      },
      {
        "id": "oree-caelora",
        "label": "Caelora",
        "danger": 2,
        "minerals": [
          "Ferrite",
          "Silice"
        ],
        "gases": [
          "Hélium",
          "Xénon"
        ],
        "liveId": null,
        "x": 42,
        "y": 180,
        "destinations": [
          "oree-asterion",
          "oree-oryn"
        ]
      },
      {
        "id": "oree-nerion",
        "label": "Nérion",
        "danger": 2,
        "minerals": [
          "Cobalt",
          "Silice"
        ],
        "gases": [
          "Hydrogène",
          "Xénon"
        ],
        "liveId": null,
        "x": 127,
        "y": 174,
        "destinations": [
          "oree-asterion",
          "oree-lysara",
          "oree-oryn"
        ]
      },
      {
        "id": "oree-lysara",
        "label": "Lysara",
        "danger": 2,
        "minerals": [
          "Ferrite",
          "Cobalt"
        ],
        "gases": [
          "Hélium",
          "Xénon"
        ],
        "liveId": null,
        "x": 213,
        "y": 174,
        "destinations": [
          "oree-elaris",
          "oree-nerion",
          "oree-thaleon"
        ]
      },
      {
        "id": "oree-valtheris",
        "label": "Valtheris",
        "danger": 2,
        "minerals": [
          "Ferrite",
          "Silice"
        ],
        "gases": [
          "Hydrogène",
          "Hélium"
        ],
        "liveId": null,
        "x": 298,
        "y": 180,
        "destinations": [
          "oree-elaris",
          "oree-thaleon"
        ]
      },
      {
        "id": "oree-oryn",
        "label": "Oryn",
        "danger": 3,
        "minerals": [
          "Cobalt",
          "Aéthérite"
        ],
        "gases": [
          "Hélium",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 80,
        "y": 260,
        "destinations": [
          "oree-caelora",
          "oree-nerion",
          "oree-erevan"
        ]
      },
      {
        "id": "oree-thaleon",
        "label": "Thaléon",
        "danger": 3,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": "oree-b",
        "x": 260,
        "y": 260,
        "destinations": [
          "oree-lysara",
          "oree-valtheris",
          "oree-erevan"
        ]
      },
      {
        "id": "oree-erevan",
        "label": "Erevan",
        "danger": 3,
        "minerals": [
          "Cobalt",
          "Silice"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 170,
        "y": 320,
        "destinations": [
          "oree-oryn",
          "oree-thaleon"
        ]
      }
    ]
  },
  {
    "id": "onyx",
    "name": "Les Failles d’Onyx",
    "color": "#dc9163",
    "systems": [
      {
        "id": "onyx-kharon",
        "label": "Kharon",
        "danger": 2,
        "minerals": [
          "Ferrite",
          "Cobalt"
        ],
        "gases": [
          "Hydrogène",
          "Hélium"
        ],
        "liveId": null,
        "x": 160,
        "y": 42,
        "destinations": [
          "onyx-vulkar",
          "onyx-kardis"
        ]
      },
      {
        "id": "onyx-vulkar",
        "label": "Vulkar",
        "danger": 2,
        "minerals": [
          "Ferrite",
          "Silice"
        ],
        "gases": [
          "Hydrogène",
          "Xénon"
        ],
        "liveId": null,
        "x": 70,
        "y": 100,
        "destinations": [
          "onyx-kharon",
          "onyx-kardis",
          "onyx-noxar"
        ]
      },
      {
        "id": "onyx-kardis",
        "label": "Kardis",
        "danger": 2,
        "minerals": [
          "Cobalt",
          "Silice"
        ],
        "gases": [
          "Hélium",
          "Xénon"
        ],
        "liveId": null,
        "x": 250,
        "y": 95,
        "destinations": [
          "onyx-kharon",
          "onyx-vulkar",
          "onyx-sideris",
          "onyx-dravon"
        ]
      },
      {
        "id": "onyx-noxar",
        "label": "Noxar",
        "danger": 3,
        "minerals": [
          "Cobalt",
          "Aéthérite"
        ],
        "gases": [
          "Hélium",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 42,
        "y": 175,
        "destinations": [
          "onyx-vulkar",
          "onyx-mordane"
        ]
      },
      {
        "id": "onyx-sideris",
        "label": "Sideris",
        "danger": 3,
        "minerals": [
          "Cobalt",
          "Silice"
        ],
        "gases": [
          "Hélium",
          "Xénon"
        ],
        "liveId": null,
        "x": 165,
        "y": 155,
        "destinations": [
          "onyx-kardis",
          "onyx-mordane",
          "onyx-kryos"
        ]
      },
      {
        "id": "onyx-dravon",
        "label": "Dravon",
        "danger": 3,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 288,
        "y": 175,
        "destinations": [
          "onyx-kardis",
          "onyx-kryos"
        ]
      },
      {
        "id": "onyx-mordane",
        "label": "Mordane",
        "danger": 3,
        "minerals": [
          "Cobalt",
          "Silice"
        ],
        "gases": [
          "Hélium",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 100,
        "y": 235,
        "destinations": [
          "onyx-noxar",
          "onyx-sideris",
          "onyx-varkh"
        ]
      },
      {
        "id": "onyx-kryos",
        "label": "Kryos",
        "danger": 4,
        "minerals": [
          "Silice",
          "Noctyrite"
        ],
        "gases": [
          "Xénon",
          "Nébulium"
        ],
        "liveId": null,
        "x": 250,
        "y": 240,
        "destinations": [
          "onyx-sideris",
          "onyx-dravon",
          "onyx-obsidia"
        ]
      },
      {
        "id": "onyx-varkh",
        "label": "Varkh",
        "danger": 4,
        "minerals": [
          "Cobalt",
          "Noctyrite"
        ],
        "gases": [
          "Hélium",
          "Nébulium"
        ],
        "liveId": "onyx",
        "x": 80,
        "y": 315,
        "destinations": [
          "onyx-mordane",
          "onyx-obsidia"
        ]
      },
      {
        "id": "onyx-obsidia",
        "label": "Obsidia",
        "danger": 4,
        "minerals": [
          "Aéthérite",
          "Noctyrite"
        ],
        "gases": [
          "Gaz éthérique",
          "Nébulium"
        ],
        "liveId": null,
        "x": 245,
        "y": 320,
        "destinations": [
          "onyx-kryos",
          "onyx-varkh"
        ]
      }
    ]
  },
  {
    "id": "vesper",
    "name": "Le Voile de Vesper",
    "color": "#ae91e6",
    "systems": [
      {
        "id": "vesper-nymeris",
        "label": "Nymeris",
        "danger": 3,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 165,
        "y": 42,
        "destinations": [
          "vesper-astrea",
          "vesper-selenis"
        ]
      },
      {
        "id": "vesper-astrea",
        "label": "Astréa",
        "danger": 3,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 70,
        "y": 100,
        "destinations": [
          "vesper-nymeris",
          "vesper-vael"
        ]
      },
      {
        "id": "vesper-selenis",
        "label": "Sélénis",
        "danger": 3,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Gaz éthérique"
        ],
        "liveId": null,
        "x": 260,
        "y": 100,
        "destinations": [
          "vesper-nymeris",
          "vesper-neborys",
          "vesper-umbrael"
        ]
      },
      {
        "id": "vesper-vael",
        "label": "Vael",
        "danger": 4,
        "minerals": [
          "Aéthérite",
          "Noctyrite"
        ],
        "gases": [
          "Gaz éthérique",
          "Nébulium"
        ],
        "liveId": null,
        "x": 70,
        "y": 175,
        "destinations": [
          "vesper-astrea",
          "vesper-neborys",
          "vesper-eidolon"
        ]
      },
      {
        "id": "vesper-neborys",
        "label": "Néborys",
        "danger": 4,
        "minerals": [
          "Silice",
          "Noctyrite"
        ],
        "gases": [
          "Xénon",
          "Nébulium"
        ],
        "liveId": null,
        "x": 180,
        "y": 165,
        "destinations": [
          "vesper-selenis",
          "vesper-vael",
          "vesper-neanthe"
        ]
      },
      {
        "id": "vesper-umbrael",
        "label": "Umbrael",
        "danger": 4,
        "minerals": [
          "Aéthérite",
          "Noctyrite"
        ],
        "gases": [
          "Gaz éthérique",
          "Nébulium"
        ],
        "liveId": null,
        "x": 300,
        "y": 175,
        "destinations": [
          "vesper-selenis",
          "vesper-vesperis"
        ]
      },
      {
        "id": "vesper-eidolon",
        "label": "Eidolon",
        "danger": 4,
        "minerals": [
          "Silice",
          "Aéthérite"
        ],
        "gases": [
          "Xénon",
          "Nébulium"
        ],
        "liveId": null,
        "x": 50,
        "y": 250,
        "destinations": [
          "vesper-vael",
          "vesper-neanthe",
          "vesper-vesperis"
        ]
      },
      {
        "id": "vesper-neanthe",
        "label": "Néanthe",
        "danger": 5,
        "minerals": [
          "Noctyrite",
          "Vespérite"
        ],
        "gases": [
          "Nébulium",
          "Umbrium"
        ],
        "liveId": null,
        "x": 155,
        "y": 270,
        "destinations": [
          "vesper-neborys",
          "vesper-eidolon",
          "vesper-terminus"
        ]
      },
      {
        "id": "vesper-vesperis",
        "label": "Vesperis",
        "danger": 5,
        "minerals": [
          "Silice",
          "Vespérite"
        ],
        "gases": [
          "Xénon",
          "Umbrium"
        ],
        "liveId": "vesper",
        "x": 285,
        "y": 260,
        "destinations": [
          "vesper-umbrael",
          "vesper-eidolon",
          "vesper-terminus"
        ]
      },
      {
        "id": "vesper-terminus",
        "label": "Terminus",
        "danger": 5,
        "minerals": [
          "Aéthérite",
          "Vespérite"
        ],
        "gases": [
          "Gaz éthérique",
          "Umbrium"
        ],
        "liveId": null,
        "x": 220,
        "y": 335,
        "destinations": [
          "vesper-neanthe",
          "vesper-vesperis"
        ]
      }
    ]
  }
];
export const SYSTEMS=REGIONS.flatMap(r=>r.systems.map(s=>({...s,regionId:r.id}))); 
export const regionById=id=>REGIONS.find(r=>r.id===id);
export const systemById=id=>SYSTEMS.find(s=>s.id===id);
export const liveSystem=id=>SYSTEMS.find(s=>s.liveId===id);
export const INTERREGIONAL_LINKS=[["oree-erevan","onyx-kharon"],["onyx-obsidia","vesper-nymeris"]];

// Route on the approved chart, independent from the currently available flight network.
export function catalogRoute(from,to){
 if(!systemById(from)||!systemById(to))return [];
 const queue=[[from]],seen=new Set([from]);
 for(let i=0;i<queue.length;i++){const path=queue[i],id=path.at(-1);if(id===to)return path;
 const links=[...systemById(id).destinations,...INTERREGIONAL_LINKS.filter(p=>p.includes(id)).map(p=>p.find(x=>x!==id))];
 for(const next of links)if(!seen.has(next)){seen.add(next);queue.push([...path,next]);}}
 return [];
}
