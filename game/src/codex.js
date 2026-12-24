(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawCodex=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'WARDEN\'S CODEX',640,46,44,'#ffffff','center',900);
 HW.txt(ctx,'48 settlements \u00b7 36 errands \u00b7 6 boats and tools \u00b7 wildlife of 9 regions',640,84,18,'#8fe3ff','center',700);
 // region vignettes: sky, hills, biome texture, own landmark, river shore
 HW.REGIONS.forEach(function(reg,i){
  var x=36+(i%3)*196,y=112+Math.floor(i/3)*150,w=184,h=138;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x+14,y);ctx.arcTo(x+w,y,x+w,y+h,14);ctx.arcTo(x+w,y+h,x,y+h,14);
  ctx.arcTo(x,y+h,x,y,14);ctx.arcTo(x,y,x+w,y,14);ctx.closePath();ctx.clip();
  var sky=ctx.createLinearGradient(x,y,x,y+h);
  sky.addColorStop(0,reg.sky);sky.addColorStop(0.52,reg.ground2);
  sky.addColorStop(1,reg.ground);
  ctx.fillStyle=sky;ctx.fillRect(x,y,w,h);
  // distant hills
  ctx.fillStyle='rgba(6,20,28,0.32)';ctx.beginPath();
  ctx.moveTo(x,y+92);ctx.quadraticCurveTo(x+44,y+52,x+92,y+84);
  ctx.quadraticCurveTo(x+138,y+54,x+w,y+88);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);
  ctx.closePath();ctx.fill();
  HW.drawBiomeTexture(ctx,i,x,y+58,w,62,i*17+3,0.55);
  HW.drawLandmark(ctx,i,x+w/2,y+106,0.82,t);
  // smooth river shore along the foot of the vignette
  ctx.fillStyle='#0d7ab8';ctx.beginPath();
  ctx.moveTo(x,y+h);ctx.lineTo(x,y+116);
  ctx.quadraticCurveTo(x+w/2,y+102,x+w,y+116);ctx.lineTo(x+w,y+h);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2.8;ctx.setLineDash([10,8]);
  ctx.beginPath();ctx.moveTo(x+4,y+117);
  ctx.quadraticCurveTo(x+w/2,y+103,x+w-4,y+117);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='rgba(210,245,255,0.65)';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(x+26,y+128);
  ctx.quadraticCurveTo(x+w/2,y+120,x+w-30,y+128);ctx.stroke();
  ctx.restore();
  // frame + name pill over the shore
  HW.box(ctx,x,y,w,h,14,null,reg.accent,2.4);
  ctx.font='900 15px system-ui, sans-serif';
  var nw=ctx.measureText(reg.name).width+28;
  HW.box(ctx,x+w/2-nw/2,y+h-27,nw,23,9,'rgba(6,24,32,0.86)',reg.accent,1.6);
  HW.txt(ctx,reg.name,x+w/2,y+h-15,15,'#ffffff','center',900);});
 HW.txt(ctx,'SETTLEMENTS (first 18 of 48)',36,586,17,'#ffe9a3','left',900);
 var SHORT={'PORT':'PORT','GARDEN TOWN':'GARDEN','CAUSEWAY TOWN':'CAUSEWAY','MARKET TOWN':'MARKET','VILLAGE':'VILLAGE'};
 HW.SETTLEMENTS.slice(0,18).forEach(function(s,i){
  var kind=HW.settlementKind(state,s);
  ctx.fillStyle=kind==='PORT'?'#38c8f0':kind==='GARDEN TOWN'?'#ffb3c8':'#ffe9a3';
  ctx.beginPath();ctx.arc(42+(i%3)*202,614+Math.floor(i/3)*24,4,0,7);ctx.fill();
  HW.txt(ctx,s.name+' - '+SHORT[kind],52+(i%3)*202,614+Math.floor(i/3)*24,12,'#d8f4ff','left',600);});
 // errands + tools right
 HW.box(ctx,648,112,596,318,18,'rgba(6,24,32,0.96)','#ffd166',3);
 HW.txt(ctx,'ERRANDS (12 of 36 shown)',676,140,20,'#ffe9a3','left',900);
 HW.ERRANDS.slice(0,12).forEach(function(e,i){
  var done=state.errandsDone[e.id];
  ctx.fillStyle=done?'#2ee6a8':'rgba(255,233,163,0.55)';
  ctx.beginPath();ctx.arc(686,172+i*21,5,0,7);ctx.fill();
  if(done){ctx.strokeStyle='#08222e';ctx.lineWidth=2.2;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(683,172+i*21);ctx.lineTo(685.4,174.6+i*21);
   ctx.lineTo(689.4,169+i*21);ctx.stroke();}
  HW.txt(ctx,(done?'DONE ':'')+e.title+' +'+e.reward,
   700,172+i*21,15,done?'#a7f3d0':'#ffffff','left',650);});
 HW.box(ctx,648,448,596,178,18,'rgba(6,24,32,0.96)','#2ee6a8',3);
 HW.txt(ctx,'BOATS AND TOOLS',676,476,20,'#a7f3d0','left',900);
 HW.TOOLS.forEach(function(tool,i){
  // tiny hull glyph per tool row
  ctx.fillStyle='#e0a458';ctx.beginPath();
  ctx.moveTo(676,502+i*20);ctx.lineTo(698,502+i*20);
  ctx.lineTo(692,510+i*20);ctx.lineTo(682,510+i*20);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#fff3d6';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(687,502+i*20);ctx.lineTo(687,490+i*20);
  ctx.lineTo(696,500+i*20);ctx.stroke();
  HW.txt(ctx,tool.name+' - '+tool.desc,708,506+i*20,15,'#ffffff','left',650);});
 HW.wrap(ctx,'Wildlife: '+HW.WILDLIFE.map(function(w){return w.name;}).join(' \u00b7 '),
  648,652,580,15,'#8fe3ff','left',700,20);
 HW.wrap(ctx,'Weather changes speed, sight and mark value. Difficulty changes husk and Cinder pace. '+
  '1,296 journeys = 9 regions x 8 weathers x 6 tools x 3 difficulties.',648,696,580,15,'#d8f4ff','left',650,20);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
