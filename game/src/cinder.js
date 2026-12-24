(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.cinderTarget=function(state){
 for(var i=0;i<HW.SLUICES.length;i++){var s=HW.SLUICES[i];
  if(!state.sluices[s.id]&&!state.cinder[s.id])return s;}return null;};
HW.cinderIntent=function(state){var t=HW.cinderTarget(state);
 if(!t)return'CINDER RESTS - THE VALLEY IS YOURS';
 return'CINDER WILL DAM THE NEXT SLUICE ('+t.name.toUpperCase()+') - A DRY CAUSEWAY WILL OPEN';};
HW.updateCinder=function(state,dt){
 state.cinderTimer-=dt*HW.DIFFICULTIES[state.difficulty].cinder;
 if(state.cinderTimer<=0){var t=HW.cinderTarget(state);
  if(t){state.cinder[t.id]=true;state.score+=90;
   HW.say(state,'Sister Cinder dammed '+t.name+'. A dry causeway and salt treasure open. +90');
   state.events.push({type:'cinder',id:t.id});}
  state.cinderTimer=170;}};
})(typeof window!=='undefined'?window:globalThis);
