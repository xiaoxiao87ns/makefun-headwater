(function(root){'use strict';var HW=root.HW=root.HW||{};

// Nine connected regions in a 3x3 valley; each owns palette + horizon landmark.
HW.REGIONS=[
 {name:'Pine Mirror',biome:'pine lake',landmark:'Mirror Spire',ground:'#1d4a38',ground2:'#27634a',accent:'#7fe3c0',tree:'#123d2c',sky:'#0b2e3a'},
 {name:'Cloud Terraces',biome:'terraced hills',landmark:'Cloud Stair',ground:'#4a6b35',ground2:'#5d8440',accent:'#ffe9a3',tree:'#2e5426',sky:'#173a4d'},
 {name:'Aurora Basin',biome:'aurora tundra',landmark:'Aurora Arch',ground:'#2c4a63',ground2:'#3a6282',accent:'#8ff5d2',tree:'#1c3a4a',sky:'#101d3d'},
 {name:'Stone Orchard',biome:'stone orchard',landmark:'Grandmother Tree',ground:'#5c5a33',ground2:'#74703e',accent:'#ffb3c8',tree:'#4a5a28',sky:'#2e2a3d'},
 {name:'Lantern Fen',biome:'lantern marsh',landmark:'Fen Lighthouse',ground:'#274d3d',ground2:'#33654e',accent:'#ffd166',tree:'#173d2e',sky:'#0d2b33'},
 {name:'Ember Gorge',biome:'ember gorge',landmark:'Ember Chimney',ground:'#5a3826',ground2:'#75492e',accent:'#ff8c42',tree:'#3d2a1c',sky:'#33191f'},
 {name:'Reed Delta',biome:'reed delta',landmark:'Delta Wheel',ground:'#2f6b4f',ground2:'#3d8a63',accent:'#a7f3d0',tree:'#1f5138',sky:'#0f3540'},
 {name:'Sunken Bell Lake',biome:'sunken lake',landmark:'Sunken Bell',ground:'#24506b',ground2:'#2f688a',accent:'#ffe9a3',tree:'#173d4d',sky:'#12283d'},
 {name:'Saltsteppe',biome:'salt steppe',landmark:'Salt Obelisk',ground:'#8a7a52',ground2:'#a3905f',accent:'#fff3d6',tree:'#6b5d3a',sky:'#3d2f24'}];
HW.regionAt=function(x,y){var cx=HW.clamp(Math.floor(x/HW.CONFIG.REGION_W),0,2),cy=HW.clamp(Math.floor(y/HW.CONFIG.REGION_H),0,2);return cy*3+cx;};
HW.regionCenter=function(i){return{x:(i%3)*36+18,y:Math.floor(i/3)*24+12};};
})(typeof window!=='undefined'?window:globalThis);
