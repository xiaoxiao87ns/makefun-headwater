(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawLedger=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'WARDEN\'S LEDGER',640,46,44,'#ffffff','center',900);
 HW.txt(ctx,'the valley you shaped, choice by choice',640,84,18,'#8fe3ff','center',700);
 // left stats
 HW.box(ctx,36,112,380,500,18,'rgba(6,24,32,0.96)','#38c8f0',3);
 var stats=[['Regions charted',HW.chartedCount(state)+' / 9'],
  ['Chart marks',HW.marksCount(state)+' / 144'],
  ['Errands done',HW.errandsCount(state)+' / 36'],
  ['Sluices yours',Object.keys(state.sluices).length+' / 12'],
  ['Cinder dams',Object.keys(state.cinder).length],
  ['Score',HW.fmt(state.score)],['Coins',state.coins],
  ['Weather',HW.WEATHERS[state.weatherIdx].name],
  ['Tool',HW.TOOLS[state.toolIdx].name],
  ['Difficulty',HW.DIFFICULTIES[state.difficulty].name]];
 stats.forEach(function(row,i){
  HW.txt(ctx,row[0],64,152+i*44,18,'#a7d8e8','left',700);
  HW.txt(ctx,String(row[1]),388,152+i*44,19,'#ffffff','right',900);});
 // journey arithmetic
 HW.box(ctx,36,632,380,104,16,'rgba(11,95,158,0.35)','#ffd166',2);
 HW.txt(ctx,'1,296 JOURNEYS',226,662,24,'#ffe9a3','center',900);
 HW.txt(ctx,'9 regions x 8 weathers x 6 tools x 3 difficulties',226,696,15,'#ffffff','center',700);
 // sluice choices right
 HW.box(ctx,444,112,800,624,18,'rgba(6,24,32,0.96)','#ffd166',3);
 HW.txt(ctx,'SLUICE CHOICES - BEFORE / AFTER',476,142,21,'#ffe9a3','left',900);
 HW.SLUICES.forEach(function(s,i){
  var y=178+i*46,ch=state.sluices[s.id];
  var label=ch==='flood'?'FLOODED -> ports + fish market':
   ch==='feed'?'FED -> garden towns + root-bridge':
   state.cinder[s.id]?'CINDER DAM -> dry causeway + salt treasure':'UNDECIDED - both branches pay';
  var towns=HW.transformedSettlements(state,s.id).map(function(town){return town.name;}).join(', ');
  ctx.fillStyle=ch==='flood'?'#ffc93c':ch==='feed'?'#2ee6a8':state.cinder[s.id]?'#ff8c42':'#5b6672';
  ctx.save();ctx.translate(492,y);ctx.rotate(Math.PI/4);ctx.fillRect(-8,-8,16,16);ctx.restore();
  HW.txt(ctx,s.name,518,y-8,17,'#ffffff','left',900);
  HW.txt(ctx,label+'  \u00b7  '+towns,518,y+14,13,'#a7d8e8','left',600);});
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
