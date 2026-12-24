(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.update=function(state,dt,input){
 if(state.phase!=='play'||state.paused)return state;
 input=input||{};
 state.time+=dt;state.dayT=(state.dayT+dt/240)%1;
 if(state.msgT>0)state.msgT-=dt;
 var p=state.player,dx=input.dx||0,dy=input.dy||0;
 if(state.clickTarget&&dx===0&&dy===0){
  var tx=state.clickTarget.x-p.x,ty=state.clickTarget.y-p.y,d=Math.sqrt(tx*tx+ty*ty);
  if(d<0.4)state.clickTarget=null;else{dx=tx/d;dy=ty/d;}}
 var len=Math.sqrt(dx*dx+dy*dy);
 p.moving=len>0;
 if(len>0){dx/=len;dy/=len;p.dir=dx<0?-1:dx>0?1:p.dir;
  var sp=HW.moveSpeed(state)*(input.sprint?1.45:1);
  var nx=p.x+dx*sp*dt,ny=p.y+dy*sp*dt;
  if(HW.passable(state,nx,p.y))p.x=HW.clamp(nx,1,106);
  if(HW.passable(state,p.x,ny))p.y=HW.clamp(ny,1,70);
  p.speed=sp;}else p.speed=0;
 HW.updateBoatMode(state);
 state.charted[HW.regionAt(p.x,p.y)]=true;
 // chart marks
 HW.MARKS.forEach(function(m){if(!state.marks[m.id]&&HW.dist(p.x,p.y,m.x,m.y)<1.1){
  state.marks[m.id]=true;var gain=Math.round(25*HW.WEATHERS[state.weatherIdx].mark);
  state.score+=gain;HW.say(state,'Chart mark '+HW.marksCount(state)+'/144  +'+gain);}});
 // settlements visited
 HW.SETTLEMENTS.forEach(function(t){if(HW.dist(p.x,p.y,t.x,t.y)<1.6&&!state.visitedSettlements[t.id]){
  state.visitedSettlements[t.id]=true;state.score+=15;}});
 // sluice proximity opens choice
 var near=HW.nearestSluice(p.x,p.y);
 if(near&&HW.dist(p.x,p.y,near.x,near.y)<2.2&&!state.sluices[near.id]&&!state.cinder[near.id]){
  state.choiceOpen=true;state.choiceSluice=near.id;}
 else if(!near||HW.dist(p.x,p.y,near.x,near.y)>=3)state.choiceOpen=false;
 HW.updateCinder(state,dt);
 HW.updateHusks(state,dt);
 HW.checkErrand(state);
 HW.checkEnding(state);
 return state;};
})(typeof window!=='undefined'?window:globalThis);
