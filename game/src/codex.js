(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawCodex=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'WARDEN\'S CODEX',640,46,44,'#ffffff','center',900);
 HW.txt(ctx,'48 settlements \u00b7 36 errands \u00b7 6 boats and tools \u00b7 wildlife of 9 regions',640,84,18,'#8fe3ff','center',700);
 // region vignettes left
 HW.REGIONS.forEach(function(reg,i){
  var x=36+(i%3)*196,y=112+Math.floor(i/3)*150;
  HW.box(ctx,x,y,184,138,14,reg.ground,reg.accent,2);
  ctx.fillStyle='rgba(6,20,28,0.55)';ctx.beginPath();
  ctx.moveTo(x+18,y+96);ctx.lineTo(x+92,y+26);ctx.lineTo(x+166,y+96);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#38c8f0';ctx.lineWidth=7;ctx.beginPath();
  ctx.moveTo(x+10,y+112);ctx.quadraticCurveTo(x+92,y+88,x+174,y+112);ctx.stroke();
  HW.txt(ctx,reg.name,x+92,y+118,15,'#ffffff','center',900);});
 HW.txt(ctx,'SETTLEMENTS (first 18 of 48)',36,586,17,'#ffe9a3','left',900);
 var SHORT={'PORT':'PORT','GARDEN TOWN':'GARDEN','CAUSEWAY TOWN':'CAUSEWAY','MARKET TOWN':'MARKET','VILLAGE':'VILLAGE'};
 HW.SETTLEMENTS.slice(0,18).forEach(function(s,i){
  HW.txt(ctx,s.name+' - '+SHORT[HW.settlementKind(state,s)],36+(i%3)*202,614+Math.floor(i/3)*24,12,'#d8f4ff','left',600);});
 // errands + tools right
 HW.box(ctx,648,112,596,318,18,'rgba(6,24,32,0.96)','#ffd166',3);
 HW.txt(ctx,'ERRANDS (12 of 36 shown)',676,140,20,'#ffe9a3','left',900);
 HW.ERRANDS.slice(0,12).forEach(function(e,i){
  HW.txt(ctx,(state.errandsDone[e.id]?'DONE ':'')+e.title+' +'+e.reward,
   676,172+i*21,15,state.errandsDone[e.id]?'#a7f3d0':'#ffffff','left',650);});
 HW.box(ctx,648,448,596,178,18,'rgba(6,24,32,0.96)','#2ee6a8',3);
 HW.txt(ctx,'BOATS AND TOOLS',676,476,20,'#a7f3d0','left',900);
 HW.TOOLS.forEach(function(tool,i){
  HW.txt(ctx,tool.name+' - '+tool.desc,676,506+i*20,15,'#ffffff','left',650);});
 HW.wrap(ctx,'Wildlife: '+HW.WILDLIFE.map(function(w){return w.name;}).join(' \u00b7 '),
  648,652,580,15,'#8fe3ff','left',700,20);
 HW.wrap(ctx,'Weather changes speed, sight and mark value. Difficulty changes husk and Cinder pace. '+
  '1,296 journeys = 9 regions x 8 weathers x 6 tools x 3 difficulties.',648,696,580,15,'#d8f4ff','left',650,20);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
