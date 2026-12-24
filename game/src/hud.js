(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawHud=function(ctx,state,t){
 var reg=HW.REGIONS[HW.regionAt(state.player.x,state.player.y)];
 // errand tracker top-left
 HW.box(ctx,16,14,392,118,16,'rgba(6,24,32,0.93)','#ffd166',3);
 HW.txt(ctx,reg.name.toUpperCase()+' \u00b7 '+HW.WEATHERS[state.weatherIdx].name.toUpperCase(),34,38,17,'#8fe3ff','left',900);
 var r=HW.errandRoute(state);
 if(r){HW.txt(ctx,'ERRAND: '+r.errand.title,34,66,19,'#ffffff','left',900);
  HW.txt(ctx,'-> '+r.target.name+' \u00b7 '+Math.round(r.distance)+' leagues \u00b7 '+r.steps+' steps \u00b7 +'+r.errand.reward,
   34,94,16,'#ffe9a3','left',800);
  HW.txt(ctx,'route line on map and world',34,116,14,'#a7d8e8','left',700);}
 else HW.txt(ctx,'Press E at a settlement for an errand',34,72,17,'#ffffff','left',800);
 // Cinder intent banner top-center
 HW.box(ctx,424,14,452,54,14,'rgba(58,22,14,0.94)','#ff8c42',3);
 HW.wrap(ctx,HW.cinderIntent(state),650,32,428,15,'#ffd9b3','center',900,18);
 // status bottom-left (choice card takes the bottom when open)
 if(!state.choiceOpen){
 HW.box(ctx,16,676,330,76,14,'rgba(6,24,32,0.92)','#38c8f0',2);
 HW.txt(ctx,'Score '+HW.fmt(state.score)+'  Coins '+state.coins+'  Hearts '+state.health,32,700,17,'#ffffff','left',900);
 HW.txt(ctx,'Charted '+HW.chartedCount(state)+'/9 regions \u00b7 Marks '+HW.marksCount(state)+'/144 \u00b7 '+
  (state.player.boat?HW.TOOLS[state.toolIdx].name:'On foot'),32,728,15,'#a7f3d0','left',800);}
 else{HW.box(ctx,10,542,392,36,11,'rgba(6,24,32,0.88)','#38c8f0',2);
  HW.txt(ctx,'Score '+HW.fmt(state.score)+' \u00b7 Charted '+HW.chartedCount(state)+'/9 \u00b7 Marks '+HW.marksCount(state)+'/144',
  24,560,16,'#ffffff','left',900);}
 if(state.message&&state.msgT>0){
  HW.box(ctx,340,132,600,44,14,'rgba(6,24,32,0.90)','#2ee6a8',2);
  HW.txt(ctx,state.message,640,154,17,'#ffffff','center',800);}
 if(state.dialogue){
  HW.box(ctx,290,470,700,96,18,'rgba(6,24,32,0.96)','#ffd166',3);
  HW.txt(ctx,state.dialogue.who+' ('+state.dialogue.kind+', '+state.dialogue.price+' coins)',320,498,18,'#ffe9a3','left',900);
  HW.wrap(ctx,'"'+state.dialogue.text+'"  -  B buy upgrade, E errand',320,530,640,17,'#ffffff','left',700,21);}
};
})(typeof window!=='undefined'?window:globalThis);
