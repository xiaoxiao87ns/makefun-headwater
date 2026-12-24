(function(root){'use strict';var HW=root.HW=root.HW||{};

var SN=['Millpond Sluice','Orchard Sluice','Fenlight Sluice','Mirror Sluice','Terrace Sluice','Aurora Sluice','Gorge Sluice','Delta Sluice','Bell Sluice','Salt Sluice','Root Sluice','Headwater Sluice'];
var POS=[[54,36],[63,30],[45,42],[18,12],[54,12],[90,12],[90,36],[18,60],[54,60],[90,60],[30,48],[78,48]];
HW.SLUICES=SN.map(function(name,i){return{id:i,name:name,x:POS[i][0],y:POS[i][1],
 flood:{label:i===0?'FLOOD THE MILLPOND':'FLOOD THE BASIN',bonus:240-(i%4)*10,
  text:'barge route opens \u00b7 3 settlements become ports \u00b7 fish market'},
 feed:{label:i===0?'FEED THE ORCHARD':'FEED THE ROOTS',bonus:210-(i%4)*10,
  text:'root-bridge grows \u00b7 bee market \u00b7 shortcut over the gorge'}};});
HW.nearestSluice=function(x,y){var best=null,bd=1e9;HW.SLUICES.forEach(function(s){var d=HW.dist(x,y,s.x,s.y);if(d<bd){bd=d;best=s;}});return best;};
HW.choiceCard=function(sluice){sluice=sluice||HW.SLUICES[0];return[
 {n:1,key:'flood',title:sluice.flood.label,bonus:sluice.flood.bonus,text:sluice.flood.text,color:'#ffc93c'},
 {n:2,key:'feed',title:sluice.feed.label,bonus:sluice.feed.bonus,text:sluice.feed.text,color:'#2ee6a8'}];};
})(typeof window!=='undefined'?window:globalThis);
