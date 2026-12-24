(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.chooseSluice=function(state,sluiceId,key){
 var s=HW.SLUICES[sluiceId];
 if(!s||state.sluices[sluiceId])return false;
 var branch=key==='flood'?s.flood:s.feed;
 state.sluices[sluiceId]=key;state.choiceOpen=false;
 state.score+=branch.bonus;state.coins+=40;
 var towns=HW.transformedSettlements(state,sluiceId).map(function(t){return t.name;}).join(', ');
 HW.say(state,branch.label+' +'+branch.bonus+' - '+towns+' transformed.');
 state.events.push({type:'sluice',key:key,id:sluiceId});
 return true;};
})(typeof window!=='undefined'?window:globalThis);
