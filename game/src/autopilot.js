(function(root){'use strict';var HW=root.HW=root.HW||{};

// Headless proof: walk a real path through all 9 regions, choose sluices,
// complete an errand chain start, reach the ending condition.
HW.autopilot=function(opts){
 var s=HW.newGame(opts||{});HW.startGame(s);
 HW.acceptErrand(s,0);
 var targets=HW.REGIONS.map(function(r,i){return HW.regionCenter(i);});
 targets.forEach(function(t){
  var path=HW.findPath(s,s.player.x,s.player.y,t.x,t.y);
  if(path)path.forEach(function(step){s.player.x=step.x;s.player.y=step.y;
   s.charted[HW.regionAt(step.x,step.y)]=true;HW.updateBoatMode(s);});});
 // choose six sluices alternating branches
 for(var i=0;i<6;i++)HW.chooseSluice(s,i,i%2?'feed':'flood');
 // complete active errand by travelling its route
 var r=HW.errandRoute(s);
 if(r){var path2=HW.findPath(s,s.player.x,s.player.y,r.target.x,r.target.y);
  if(path2)path2.forEach(function(step){s.player.x=step.x;s.player.y=step.y;});
  HW.checkErrand(s);}
 HW.checkEnding(s);
 return s;};
})(typeof window!=='undefined'?window:globalThis);
