(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.splash=function(state){
 var range=HW.TOOLS[state.toolIdx].name==='Splash Staff'?5:2.8,hit=0;
 state.husks.forEach(function(h){
  if(h.hp>0&&HW.dist(state.player.x,state.player.y,h.x,h.y)<range){
   h.hp--;hit++;if(h.hp<=0){state.score+=60;state.coins+=12;}}});
 if(hit)HW.say(state,'Splash! '+hit+' drought husk(s) soften into reeds. +'+(hit*60));
 state.events.push({type:'splash',hit:hit});
 return hit;};
HW.updateHusks=function(state,dt){
 var p=state.player;
 state.husks.forEach(function(h){if(h.hp<=0)return;
  var d=HW.dist(p.x,p.y,h.x,h.y);
  if(d<7&&d>0.9){var sp=1.1*HW.DIFFICULTIES[state.difficulty].husk;
   h.x+=(p.x-h.x)/d*sp*dt;h.y+=(p.y-h.y)/d*sp*dt;}
  if(d<=0.9&&!h.cool){h.cool=2;state.health--;
   if(state.health<=0){state.health=5;p.x=54;p.y=39;
    HW.say(state,'The river washes you back to shore. No harm done.');}
   else HW.say(state,'A husk bumps you. Splash it with Space.');}
  if(h.cool)h.cool-=dt;});};
})(typeof window!=='undefined'?window:globalThis);
