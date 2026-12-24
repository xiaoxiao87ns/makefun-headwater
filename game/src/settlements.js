(function(root){'use strict';var HW=root.HW=root.HW||{};

// 48 named settlements. Water state transforms kind/prices/errand flavour.
var NAMES=['Millpond Row','Beehive Steps','Tern Landing','Pinewatch','Mirrorfall','Cinder Rest','Cloudstep','Terrace Nine','Rain Ledger','Aurora Camp','Frost Lantern','Basin Market','Stonefruit','Rootbridge End','Orchard Gate','Old Millrace','Fenlight','Reed Chapel','Lantern Yard','Mudlark Row','Emberford','Ashen Steps','Gorge Toll','Spark Market','Delta Mouth','Reedwheel','Silt Garden','Bellshore','Deepwater Row','Bell Divers','Salt Pan Town','White Causeway','Steppe Well','Dry Garden','Glass Flats','Heron Post','Willow Ferry','Sluice Keeper Row','Barge Hollow','Honey Market','Fish Lantern','Causeway End','Salt Treasure Camp','Petal Port','Root Market','Drydock','Bloom Town','Headwater Gate'];
var NPC=['Mara the miller','Old Fenwick','Bee-keeper Sella','Barge captain Rho','Tern fisher Ivo','Lantern maker Jun','Root gardener Pia','Salt trader Vey','Bell diver Noor','Map seller Tam','Orchard aunt Lise','Causeway warden Kit'];
var LINES=['The river decides what this town becomes.','Bring water and we will bring lanterns.','Dry feet or wet sails - both pay, warden.','Cinder was here. She left a shortcut.','Chart the marks and the bell will answer.','Prices follow the water, always.'];
HW.SETTLEMENTS=NAMES.map(function(name,i){
 var region=i%9, per=Math.floor(i/9), c=HW.regionCenter(region);
 var ang=i*2.39996, rad=5+per*2.1;
 var x=HW.clamp(c.x+Math.cos(ang)*rad,3,104), y=HW.clamp(c.y+Math.sin(ang)*rad*0.62,3,68);
 return{id:i,name:name,region:region,x:x,y:y,npc:NPC[i%NPC.length],line:LINES[i%LINES.length],
  basePrice:8+(i*7)%40,roof:['#c75146','#e0a458','#4a90a4','#7fb069','#9b5de5','#ef476f'][i%6],houses:3+(i%4)};});
HW.settlementKind=function(state,s){
 var near=HW.nearestSluice(s.x,s.y);
 if(near&&state.sluices[near.id]==='flood'&&HW.dist(s.x,s.y,near.x,near.y)<17)return'PORT';
 if(near&&state.sluices[near.id]==='feed'&&HW.dist(s.x,s.y,near.x,near.y)<17)return'GARDEN TOWN';
 if(near&&state.cinder[near.id]&&HW.dist(s.x,s.y,near.x,near.y)<17)return'CAUSEWAY TOWN';
 return s.houses>=5?'MARKET TOWN':'VILLAGE';};
HW.settlementPrice=function(state,s){var k=HW.settlementKind(state,s);
 var m=k==='PORT'?0.7:k==='GARDEN TOWN'?0.8:k==='CAUSEWAY TOWN'?1.25:1;return Math.max(2,Math.round(s.basePrice*m));};
})(typeof window!=='undefined'?window:globalThis);
