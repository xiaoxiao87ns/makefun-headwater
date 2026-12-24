(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.newGame=function(opts){opts=opts||{};
 var s={phase:'title',time:0,dayT:0.35,weatherIdx:opts.weatherIdx||0,
  difficulty:opts.difficulty||1,toolIdx:opts.toolIdx||0,seed:opts.seed||20261224,
  player:{x:54,y:39,vx:0,vy:0,dir:1,boat:false,speed:0,moving:false},
  score:0,coins:120,health:5,sluices:{},cinder:{},charted:{},marks:{},
  errandsDone:{},activeErrand:null,dialogue:null,message:'',msgT:0,
  choiceOpen:false,choiceSluice:0,muted:false,paused:false,help:false,
  ended:false,freeRoam:false,husks:[],particles:[],events:[],clickTarget:null,
  cinderTimer:150,upgrades:{sail:0,boots:0,staff:0},visitedSettlements:{}};
 s.charted[HW.regionAt(s.player.x,s.player.y)]=true;
 for(var i=0;i<14;i++)s.husks.push({x:10+HW.hash(i,3,9)*88,y:8+HW.hash(i,9,4)*56,hp:2,phase:i});
 return s;};
HW.startGame=function(s){s.phase='play';s.message='Reach a sluice. Choose where the river goes.';s.msgT=5;return s;};
HW.say=function(s,text){s.message=text;s.msgT=4.5;s.events.push({type:'say',text:text});};
HW.chartedCount=function(s){return Object.keys(s.charted).length;};
HW.marksCount=function(s){return Object.keys(s.marks).length;};
HW.errandsCount=function(s){return Object.keys(s.errandsDone).length;};
})(typeof window!=='undefined'?window:globalThis);
