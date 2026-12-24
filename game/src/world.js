(function(root){'use strict';var HW=root.HW=root.HW||{};

// Terrain: base biome + main river ribbon + sluice deformation zones.
// Flood -> water ellipse west of sluice; Feed -> orchard/root-bridge east;
// Cinder dam -> dry causeway strip. This is the world-deforming core.
HW.riverX=function(y){return 54+Math.sin(y*0.16)*9+Math.sin(y*0.045)*6;};
HW.isRiver=function(x,y){return Math.abs(x-HW.riverX(y))<1.45||Math.abs(y-(36+Math.sin(x*0.11)*5))<1.05;};
HW.tileAt=function(state,x,y){
 x=Math.floor(x);y=Math.floor(y);
 if(x<0||y<0||x>=108||y>=72)return{kind:'edge',region:0};
 var region=HW.regionAt(x,y),kind='land';
 if(HW.isRiver(x,y))kind='water';
 for(var g=0;g<HW.SLUICES.length;g++)
  if(HW.dist(x,y,HW.SLUICES[g].x,HW.SLUICES[g].y)<2.3)kind='water';
 // Sunken Bell Lake natural water
 if(HW.dist(x,y,54,60)<8)kind='water';
 for(var i=0;i<HW.SLUICES.length;i++){var s=HW.SLUICES[i],ch=state?state.sluices[s.id]:null;
  if(ch==='flood'&&HW.dist(x,y,s.x-7,s.y)<6.5)kind='water';
  if(ch==='feed'&&HW.dist(x,y,s.x+7,s.y)<6.5)kind='orchard';
  if(ch==='feed'&&Math.abs(y-s.y)<1.2&&x>s.x&&x<s.x+14)kind='bridge';
  if(state&&state.cinder[s.id]&&Math.abs(y-(s.y+4))<1.3&&x>s.x-13&&x<s.x+13)kind='causeway';
  if(state&&state.cinder[s.id]&&HW.dist(x,y,s.x-7,s.y)<5&&kind==='water'&&!HW.isRiver(x,y))kind='salt';
 }
 if(kind==='land'){
  var h=HW.hash(x,y,5);
  if(region===5&&Math.abs(y-36)<2&&x>78&&x<102)kind='gorge';
  else if(h>0.965)kind='rock';
  else if(h<0.10)kind='trees';
  else if(h>0.86&&h<0.90)kind='crops';
 }
 return{kind:kind,region:region};};
HW.isWater=function(state,x,y){return HW.tileAt(state,x,y).kind==='water';};
HW.passable=function(state,x,y){
 var k=HW.tileAt(state,x,y).kind;
 return k!=='edge'&&k!=='rock'&&k!=='gorge';};
HW.transformedSettlements=function(state,sluiceId){
 var s=HW.SLUICES[sluiceId];
 return HW.SETTLEMENTS.filter(function(t){return HW.dist(t.x,t.y,s.x,s.y)<17;}).slice(0,3);};
})(typeof window!=='undefined'?window:globalThis);
