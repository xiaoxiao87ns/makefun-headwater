(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawMap=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'THE NINE-REGION VALLEY',640,44,42,'#ffffff','center',900);
 HW.txt(ctx,'map matches the world: river state, settlements, sluices, errand route',640,80,18,'#8fe3ff','center',700);
 var x=70,y=108,w=900,h=600;
 for(var i=0;i<9;i++){var reg=HW.REGIONS[i];
  var rx=x+(i%3)*w/3,ry=y+Math.floor(i/3)*h/3;
  ctx.fillStyle=reg.ground;ctx.fillRect(rx,ry,w/3-3,h/3-3);
  ctx.fillStyle=reg.ground2;
  for(var d=0;d<26;d++){ctx.beginPath();
   ctx.arc(rx+HW.hash(i,d,1)*(w/3-20)+10,ry+HW.hash(d,i,2)*(h/3-20)+10,7,0,7);ctx.fill();}
  // landmark silhouette
  ctx.fillStyle='rgba(6,20,28,0.6)';ctx.beginPath();
  ctx.moveTo(rx+70,ry+h/3-40);ctx.lineTo(rx+w/6,ry+62);ctx.lineTo(rx+w/3-74,ry+h/3-40);ctx.closePath();ctx.fill();
  HW.txt(ctx,reg.name.toUpperCase(),rx+w/6,ry+26,19,'#ffffff','center',900);
  HW.txt(ctx,reg.landmark,rx+w/6,ry+h/3-18,14,reg.accent,'center',800);}
 var px=function(wx){return x+wx/108*w;},py=function(wy){return y+wy/72*h;};
 // sluice deformation zones on map
 HW.SLUICES.forEach(function(s){
  if(state.sluices[s.id]==='flood'){ctx.fillStyle='rgba(27,155,216,0.85)';
   ctx.beginPath();ctx.ellipse(px(s.x-7),py(s.y),42,34,0,0,7);ctx.fill();}
  if(state.sluices[s.id]==='feed'){ctx.fillStyle='rgba(255,179,200,0.75)';
   ctx.beginPath();ctx.ellipse(px(s.x+7),py(s.y),42,34,0,0,7);ctx.fill();
   ctx.strokeStyle='#7fb069';ctx.lineWidth=9;ctx.beginPath();
   ctx.moveTo(px(s.x),py(s.y));ctx.lineTo(px(s.x+14),py(s.y));ctx.stroke();}
  if(state.cinder[s.id]){ctx.strokeStyle='#f4ecd8';ctx.lineWidth=10;ctx.beginPath();
   ctx.moveTo(px(s.x-13),py(s.y+4));ctx.lineTo(px(s.x+13),py(s.y+4));ctx.stroke();}});
 // river ribbon
 ctx.strokeStyle='#38c8f0';ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();
 for(var yy=0;yy<=72;yy+=3){if(yy===0)ctx.moveTo(px(HW.riverX(yy)),py(yy));
  else ctx.lineTo(px(HW.riverX(yy)),py(yy));}
 ctx.stroke();
 ctx.beginPath();for(var xx=0;xx<=108;xx+=4){var ry2=36+Math.sin(xx*0.11)*5;
  if(xx===0)ctx.moveTo(px(xx),py(ry2));else ctx.lineTo(px(xx),py(ry2));}
 ctx.stroke();
 // route
 var r=HW.errandRoute(state);
 if(r){ctx.strokeStyle='#ffe9a3';ctx.lineWidth=5;ctx.setLineDash([10,9]);
  ctx.beginPath();ctx.moveTo(px(state.player.x),py(state.player.y));
  ctx.lineTo(px(r.target.x),py(r.target.y));ctx.stroke();ctx.setLineDash([]);}
 // 48 settlements
 HW.SETTLEMENTS.forEach(function(s){var kind=HW.settlementKind(state,s);
  ctx.fillStyle=kind==='PORT'?'#38c8f0':kind==='GARDEN TOWN'?'#ffb3c8':'#ffe9a3';
  ctx.beginPath();ctx.arc(px(s.x),py(s.y),6,0,7);ctx.fill();
  ctx.strokeStyle='#071c26';ctx.lineWidth=2;ctx.stroke();});
 // sluices
 HW.SLUICES.forEach(function(s){
  ctx.fillStyle=state.sluices[s.id]?'#ffd166':state.cinder[s.id]?'#ff8c42':'#ffffff';
  ctx.save();ctx.translate(px(s.x),py(s.y));ctx.rotate(Math.PI/4);ctx.fillRect(-8,-8,16,16);ctx.restore();});
 // player
 ctx.fillStyle='#ffffff';ctx.strokeStyle='#0b5f9e';ctx.lineWidth=4;
 ctx.beginPath();ctx.arc(px(state.player.x),py(state.player.y),11,0,7);ctx.fill();ctx.stroke();
 HW.txt(ctx,'YOU',px(state.player.x),py(state.player.y)-24,15,'#ffffff','center',900);
 // region labels redrawn over the river ribbon
 for(var li=0;li<9;li++){var lreg=HW.REGIONS[li];
  var lx=x+(li%3)*w/3+w/6,ly=y+Math.floor(li/3)*h/3+26;
  ctx.font='900 19px system-ui, sans-serif';ctx.textAlign='center';
  ctx.strokeStyle='rgba(6,20,28,0.85)';ctx.lineWidth=5;
  ctx.strokeText(lreg.name.toUpperCase(),lx,ly);
  HW.txt(ctx,lreg.name.toUpperCase(),lx,ly,19,'#ffffff','center',900);}
 // legend
 HW.box(ctx,996,108,250,600,18,'rgba(6,24,32,0.96)','#38c8f0',3);
 HW.txt(ctx,'LEGEND',1121,142,24,'#ffffff','center',900);
 var rows=[['#38c8f0','river / port'],['#ffe9a3','settlement (48)'],['#ffb3c8','garden town'],
  ['#ffffff','sluice (12)'],['#ffd166','your sluice'],['#ff8c42','Cinder dam'],
  ['#f4ecd8','dry causeway']];
 rows.forEach(function(row,i){ctx.fillStyle=row[0];
  ctx.beginPath();ctx.arc(1030,190+i*42,10,0,7);ctx.fill();
  HW.txt(ctx,row[1],1052,190+i*42,16,'#d8f4ff','left',700);});
 HW.wrap(ctx,r?('Errand: '+r.errand.title+' -> '+r.target.name+' ('+Math.round(r.distance)+' leagues)')
  :'No active errand. Visit a settlement and press E.',1020,510,210,16,'#ffe9a3','left',700,22);
 HW.wrap(ctx,'Charted '+HW.chartedCount(state)+'/9 regions. Marks '+HW.marksCount(state)+'/144.',
  1020,600,210,16,'#a7f3d0','left',700,22);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
