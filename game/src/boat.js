(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.canBoat=function(state,x,y){return HW.isWater(state,x,y);};
HW.updateBoatMode=function(state){
 var p=state.player,water=HW.canBoat(state,p.x,p.y);
 if(water&&!p.boat){p.boat=true;HW.say(state,'You launch the '+HW.TOOLS[state.toolIdx].name+' on water you made.');}
 if(!water&&p.boat){p.boat=false;HW.say(state,'You step ashore. The boat waits at the bank.');}
 return p.boat;};
HW.moveSpeed=function(state){
 var p=state.player,w=HW.WEATHERS[state.weatherIdx],tool=HW.TOOLS[state.toolIdx];
 var base=p.boat?7.2:5.4;
 if(p.boat&&tool.kind==='boat')base*=tool.speed;
 if(!p.boat&&tool.name==='Causeway Boots')base*=tool.speed;
 var k=HW.tileAt(state,p.x,p.y).kind;
 if(k==='causeway'||k==='bridge')base*=1.25;
 if(k==='trees')base*=0.8;
 return base*w.speed*(1+state.upgrades.sail*0.06);};
})(typeof window!=='undefined'?window:globalThis);
