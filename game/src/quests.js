(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.acceptErrand=function(state,id){
 var e=HW.ERRANDS[id];if(!e||state.errandsDone[id])return false;
 state.activeErrand=id;
 HW.say(state,'Errand: '+e.title+' -> '+HW.SETTLEMENTS[e.target].name);
 return true;};
HW.errandRoute=function(state){
 if(state.activeErrand==null)return null;
 var e=HW.ERRANDS[state.activeErrand],t=HW.SETTLEMENTS[e.target];
 var d=HW.dist(state.player.x,state.player.y,t.x,t.y);
 return{errand:e,target:t,distance:d,steps:Math.round(d*40)};};
HW.checkErrand=function(state){
 var r=HW.errandRoute(state);if(!r)return false;
 if(r.distance<1.8){var e=r.errand;
  var pay=e.reward+(HW.TOOLS[state.toolIdx].name==='Barge of Bells'?30:0);
  state.errandsDone[e.id]=true;state.activeErrand=null;
  state.score+=pay;state.coins+=pay;
  HW.say(state,'Errand done: '+e.title+' +'+pay);
  state.events.push({type:'errand',id:e.id});
  if(e.chain>=0&&!state.errandsDone[e.chain])HW.acceptErrand(state,e.chain);
  return true;}return false;};
HW.checkEnding=function(state){
 if(!state.ended&&HW.chartedCount(state)>=9&&Object.keys(state.sluices).length>=6){
  state.ended=true;state.phase='ending';state.score+=500;
  HW.say(state,'The Sunken Bell rings. All 9 regions charted.');
  state.events.push({type:'ending'});return true;}return false;};
})(typeof window!=='undefined'?window:globalThis);
