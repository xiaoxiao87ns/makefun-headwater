(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.shopAt=function(state){
 var best=null,bd=2.4;
 HW.SETTLEMENTS.forEach(function(t){var d=HW.dist(state.player.x,state.player.y,t.x,t.y);
  if(d<bd){bd=d;best=t;}});
 if(!best)return null;
 return{settlement:best,kind:HW.settlementKind(state,best),price:HW.settlementPrice(state,best),
  npc:best.npc,line:best.line};};
HW.buyUpgrade=function(state,kind){
 var shop=HW.shopAt(state);if(!shop)return false;
 var cost=shop.price*3;
 if(state.coins<cost)return false;
 state.coins-=cost;state.upgrades[kind]=(state.upgrades[kind]||0)+1;
 HW.say(state,'Upgraded '+kind+' at '+shop.settlement.name+' for '+cost);
 return true;};
HW.talk=function(state){var shop=HW.shopAt(state);
 if(!shop)return null;
 state.dialogue={who:shop.npc,text:shop.line,kind:shop.kind,price:shop.price};
 return state.dialogue;};
})(typeof window!=='undefined'?window:globalThis);
