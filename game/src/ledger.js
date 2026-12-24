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
  if(i%2===0){ctx.fillStyle='rgba(56,200,240,0.06)';ctx.fillRect(52,152+i*44-19,348,38);}
  ctx.fillStyle='#38c8f0';ctx.save();ctx.translate(60,152+i*44);ctx.rotate(Math.PI/4);
  ctx.fillRect(-4.4,-4.4,8.8,8.8);ctx.restore();
  HW.txt(ctx,row[0],76,152+i*44,18,'#a7d8e8','left',700);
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
  if(i%2===0){ctx.fillStyle='rgba(56,200,240,0.06)';
   ctx.fillRect(462,y-21,764,44);}
  var label=ch==='flood'?'FLOODED -> ports + fish market':
   ch==='feed'?'FED -> garden towns + root-bridge':
   state.cinder[s.id]?'CINDER DAM -> dry causeway + salt treasure':'UNDECIDED - both branches pay';
  var towns=HW.transformedSettlements(state,s.id).map(function(town){return town.name;}).join(', ');
  ctx.fillStyle=ch==='flood'?'#ffc93c':ch==='feed'?'#2ee6a8':state.cinder[s.id]?'#ff8c42':'#5b6672';
  ctx.save();ctx.translate(492,y);ctx.rotate(Math.PI/4);ctx.fillRect(-9,-9,18,18);ctx.restore();
  ctx.strokeStyle='#08222e';ctx.lineWidth=2.6;ctx.lineCap='round';
  if(ch==='flood'){ctx.beginPath();ctx.moveTo(484,y+2);
   ctx.quadraticCurveTo(488,y-5,492,y+2);ctx.quadraticCurveTo(496,y+9,500,y+2);ctx.stroke();}
  else if(ch==='feed'){ctx.fillStyle='#08222e';ctx.beginPath();
   ctx.ellipse(493,y-1,4,7,0.7,0,7);ctx.fill();
   ctx.beginPath();ctx.moveTo(488,y+6);ctx.lineTo(496,y-7);ctx.stroke();}
  else if(state.cinder[s.id]){ctx.fillStyle='#08222e';ctx.beginPath();
   ctx.moveTo(492,y-8);ctx.quadraticCurveTo(499,y,496,y+6);
   ctx.quadraticCurveTo(492,y+9,488,y+6);ctx.quadraticCurveTo(485,y,492,y-8);ctx.fill();}
  else{ctx.fillStyle='#d8f4ff';ctx.beginPath();ctx.arc(492,y,2.8,0,7);ctx.fill();}
  HW.txt(ctx,s.name,518,y-8,17,'#ffffff','left',900);
  HW.txt(ctx,label+'  \u00b7  '+towns,518,y+14,13,'#a7d8e8','left',600);});
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
