(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.SAVE_VERSION=2;
HW.serialize=function(state){return JSON.stringify({version:HW.SAVE_VERSION,
 player:state.player,score:state.score,coins:state.coins,health:state.health,
 sluices:state.sluices,cinder:state.cinder,charted:state.charted,marks:state.marks,
 errandsDone:state.errandsDone,activeErrand:state.activeErrand,weatherIdx:state.weatherIdx,
 toolIdx:state.toolIdx,difficulty:state.difficulty,ended:state.ended,upgrades:state.upgrades});};
HW.deserialize=function(json){var d=JSON.parse(json);
 if(!d||typeof d!=='object'||(d.version!=null&&d.version>HW.SAVE_VERSION))
  throw new Error('unsupported save');
 var s=HW.newGame(d);
 ['player','score','coins','health','sluices','cinder','charted','marks','errandsDone',
  'activeErrand','ended','upgrades'].forEach(function(k){if(d[k]!=null)s[k]=d[k];});
 if(!(s.health>0))s.health=1; if(!(s.coins>=0))s.coins=0;
 if(!(s.score>=0))s.score=0;
 s.phase='play';return s;};
HW.saveGame=function(state){try{if(typeof localStorage!=='undefined')
 localStorage.setItem('headwater-save',HW.serialize(state));return true;}catch(e){}return false;};
HW.loadGame=function(){try{if(typeof localStorage!=='undefined'){
 var j=localStorage.getItem('headwater-save');if(j)return HW.deserialize(j);}}catch(e){}return null;};
})(typeof window!=='undefined'?window:globalThis);
