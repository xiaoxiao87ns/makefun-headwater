(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawMap=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'THE NINE-REGION VALLEY',640,44,42,'#ffffff','center',900);
 HW.txt(ctx,'map matches the world: river state, settlements, sluices, errand route',640,80,18,'#8fe3ff','center',700);
 var x=70,y=108,w=900,h=600,cw=w/3,ch=h/3;
 var px=function(wx){return x+wx/108*w;},py=function(wy){return y+wy/72*h;};
 // region cells: gradient ground, biome texture, own landmark drawing
 for(var i=0;i<9;i++){var reg=HW.REGIONS[i];
  var rx=x+(i%3)*cw,ry=y+Math.floor(i/3)*ch;
  var grad=ctx.createLinearGradient(rx,ry,rx+cw,ry+ch);
  grad.addColorStop(0,reg.ground2);grad.addColorStop(1,reg.ground);
  ctx.fillStyle=grad;ctx.fillRect(rx,ry,cw+1,ch+1);
  HW.drawBiomeTexture(ctx,i,rx,ry+34,cw-3,ch-64,i*13+5,0.85);
  // soft hill shading behind the landmark
  ctx.fillStyle='rgba(6,20,28,0.20)';ctx.beginPath();
  ctx.ellipse(rx+cw/2,ry+ch-38,118,42,0,Math.PI,0);ctx.fill();
  HW.drawLandmark(ctx,i,rx+cw/2,ry+ch-34,0.92,t);
  // name pill (top) + landmark pill (bottom)
  HW.box(ctx,rx+cw/2-104,ry+9,208,32,10,'rgba(6,24,32,0.72)',null);
  HW.txt(ctx,reg.name.toUpperCase(),rx+cw/2,ry+26,18,'#ffffff','center',900);
  ctx.font='800 14px system-ui, sans-serif';
  var lw=ctx.measureText(reg.landmark).width+26;
  HW.box(ctx,rx+cw/2-lw/2,ry+ch-30,lw,24,9,'rgba(6,24,32,0.78)',reg.accent,1.6);
  HW.txt(ctx,reg.landmark,rx+cw/2,ry+ch-17,14,reg.accent,'center',800);
 }
 // soften region seams: wide translucent wavy strokes blend the nine
 // grounds into one valley instead of a hard 3x3 grid
 ctx.lineCap='round';
 [1,2].forEach(function(k){
  [[x+k*cw,y,x+k*cw,y+h],[x,y+k*ch,x+w,y+k*ch]].forEach(function(ln){
   var vert=ln[0]===ln[2];
   [30,14].forEach(function(wd,wi){
    ctx.strokeStyle=wi?'rgba(255,255,255,0.05)':'rgba(6,20,28,0.16)';
    ctx.lineWidth=wd;ctx.beginPath();
    for(var u=0;u<=20;u++){var f=u/20,off=Math.sin(f*9+k*2.4)*7;
     var bx=vert?ln[0]+off:ln[0]+(ln[2]-ln[0])*f;
     var by=vert?ln[1]+(ln[3]-ln[1])*f:ln[1]+off;
     if(u===0)ctx.moveTo(bx,by);else ctx.lineTo(bx,by);}
    ctx.stroke();});});});
 // sluice deformation zones: flooded lake / bloomed orchard / causeway
 HW.SLUICES.forEach(function(s){
  if(state.sluices[s.id]==='flood'){
   ctx.fillStyle='rgba(13,122,184,0.92)';ctx.beginPath();
   ctx.ellipse(px(s.x-7),py(s.y),44,34,0,0,7);ctx.fill();
   ctx.strokeStyle='rgba(255,255,255,0.65)';ctx.lineWidth=2.6;ctx.setLineDash([13,10]);
   ctx.beginPath();ctx.ellipse(px(s.x-7),py(s.y),44,34,0,0,7);ctx.stroke();ctx.setLineDash([]);
   ctx.strokeStyle='rgba(210,245,255,0.75)';ctx.lineWidth=2.6;
   ctx.beginPath();ctx.moveTo(px(s.x-7)-24,py(s.y)-8);
   ctx.quadraticCurveTo(px(s.x-7),py(s.y)-15,px(s.x-7)+24,py(s.y)-8);ctx.stroke();}
  if(state.sluices[s.id]==='feed'){
   ctx.fillStyle='rgba(80,150,80,0.88)';ctx.beginPath();
   ctx.ellipse(px(s.x+7),py(s.y),44,34,0,0,7);ctx.fill();
   for(var d=0;d<9;d++){ctx.fillStyle=d%2?'#ffb3c8':'#f28bb4';ctx.beginPath();
    ctx.arc(px(s.x+7)-30+HW.hash(s.id,d,41)*60,py(s.y)-20+HW.hash(d,s.id,42)*40,5.4,0,7);ctx.fill();}
   ctx.strokeStyle='#6b4423';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();
   ctx.moveTo(px(s.x),py(s.y)+5);
   ctx.quadraticCurveTo(px(s.x+7),py(s.y)-14,px(s.x+14),py(s.y)+5);ctx.stroke();
   ctx.strokeStyle='#a7d88a';ctx.lineWidth=3.4;ctx.beginPath();
   ctx.moveTo(px(s.x),py(s.y));ctx.quadraticCurveTo(px(s.x+7),py(s.y)-17,px(s.x+14),py(s.y));ctx.stroke();}
  if(state.cinder[s.id]){
   ctx.strokeStyle='rgba(120,95,60,0.9)';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();
   ctx.moveTo(px(s.x-13),py(s.y+4));ctx.lineTo(px(s.x+13),py(s.y+4));ctx.stroke();
   ctx.strokeStyle='#f4ecd8';ctx.lineWidth=9;ctx.beginPath();
   ctx.moveTo(px(s.x-13),py(s.y+4));ctx.lineTo(px(s.x+13),py(s.y+4));ctx.stroke();
   ctx.strokeStyle='rgba(170,145,100,0.8)';ctx.lineWidth=2.4;ctx.setLineDash([4,10]);
   ctx.beginPath();ctx.moveTo(px(s.x-13),py(s.y+4));ctx.lineTo(px(s.x+13),py(s.y+4));
   ctx.stroke();ctx.setLineDash([]);}});
 // river ribbon with banks + flowing highlight
 function riverPath(vertical){
  ctx.beginPath();
  if(vertical){for(var yy=0;yy<=72;yy+=2){
   if(yy===0)ctx.moveTo(px(HW.riverX(yy)),py(yy));
   else ctx.lineTo(px(HW.riverX(yy)),py(yy));}}
  else{for(var xx=0;xx<=108;xx+=3){var ry2=36+Math.sin(xx*0.11)*5;
   if(xx===0)ctx.moveTo(px(xx),py(ry2));else ctx.lineTo(px(xx),py(ry2));}}}
 ctx.lineCap='round';ctx.lineJoin='round';
 [true,false].forEach(function(vert){
  ctx.strokeStyle='rgba(232,205,155,0.75)';ctx.lineWidth=17;riverPath(vert);ctx.stroke();
  ctx.strokeStyle='#128cc4';ctx.lineWidth=12;riverPath(vert);ctx.stroke();
  ctx.strokeStyle='#38c8f0';ctx.lineWidth=7;riverPath(vert);ctx.stroke();
  ctx.strokeStyle='rgba(230,250,255,0.8)';ctx.lineWidth=2.6;ctx.setLineDash([12,16]);
  ctx.lineDashOffset=-t*22;riverPath(vert);ctx.stroke();
  ctx.setLineDash([]);});
 // errand route: dashed gold with arrow head at the target
 var r=HW.errandRoute(state);
 if(r){ctx.strokeStyle='rgba(6,24,32,0.75)';ctx.lineWidth=8;ctx.setLineDash([11,9]);
  ctx.beginPath();ctx.moveTo(px(state.player.x),py(state.player.y));
  ctx.lineTo(px(r.target.x),py(r.target.y));ctx.stroke();
  ctx.strokeStyle='#ffe9a3';ctx.lineWidth=4.6;
  ctx.beginPath();ctx.moveTo(px(state.player.x),py(state.player.y));
  ctx.lineTo(px(r.target.x),py(r.target.y));ctx.stroke();ctx.setLineDash([]);
  var ang=Math.atan2(py(r.target.y)-py(state.player.y),px(r.target.x)-px(state.player.x));
  ctx.save();ctx.translate(px(r.target.x),py(r.target.y));ctx.rotate(ang);
  ctx.fillStyle='#ffc93c';ctx.strokeStyle='#08222e';ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(-9,-10);ctx.lineTo(-9,10);
  ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
 // 48 settlements as tiny houses/ports/gardens by state
 HW.SETTLEMENTS.forEach(function(s){var kind=HW.settlementKind(state,s);
  var hx=px(s.x),hy=py(s.y);
  ctx.fillStyle='rgba(0,0,0,0.3)';
  ctx.beginPath();ctx.ellipse(hx,hy+8,10,3.4,0,0,7);ctx.fill();
  ctx.fillStyle=kind==='PORT'?'#e8f4ff':kind==='GARDEN TOWN'?'#ffeef4':'#fff3d6';
  ctx.fillRect(hx-7,hy-4,14,11);
  ctx.fillStyle=kind==='PORT'?'#128cc4':kind==='GARDEN TOWN'?'#f28bb4':
   kind==='CAUSEWAY TOWN'?'#e0a458':s.roof;
  ctx.beginPath();ctx.moveTo(hx-9,hy-4);ctx.lineTo(hx,hy-14);ctx.lineTo(hx+9,hy-4);
  ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffd166';ctx.fillRect(hx-2.4,hy-1,4.8,5);
  if(kind==='PORT'){ctx.strokeStyle='#8fe3ff';ctx.lineWidth=2.4;
   ctx.beginPath();ctx.moveTo(hx-10,hy+11);ctx.quadraticCurveTo(hx,hy+7,hx+10,hy+11);ctx.stroke();}
  if(kind==='GARDEN TOWN'){ctx.fillStyle='#ffb3c8';
   ctx.beginPath();ctx.arc(hx+10,hy-9,4.4,0,7);ctx.fill();}});
 // sluices as ringed diamonds
 HW.SLUICES.forEach(function(s){
  var col=state.sluices[s.id]?'#ffd166':state.cinder[s.id]?'#ff8c42':'#ffffff';
  ctx.fillStyle=col;ctx.strokeStyle='#08222e';ctx.lineWidth=2.4;
  ctx.save();ctx.translate(px(s.x),py(s.y));ctx.rotate(Math.PI/4);
  ctx.fillRect(-8,-8,16,16);ctx.strokeRect(-8,-8,16,16);ctx.restore();
  ctx.fillStyle='#08222e';ctx.beginPath();ctx.arc(px(s.x),py(s.y),3,0,7);ctx.fill();});
 // player pin, big and unmistakable
 var ux=px(state.player.x),uy=py(state.player.y);
 ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.lineWidth=3.4;
 ctx.beginPath();ctx.arc(ux,uy,19+Math.sin(t*3)*2.4,0,7);ctx.stroke();
 ctx.fillStyle='#ffffff';ctx.strokeStyle='#0b5f9e';ctx.lineWidth=4.4;
 ctx.beginPath();ctx.arc(ux,uy,12,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#0b5f9e';ctx.beginPath();ctx.arc(ux,uy,5,0,7);ctx.fill();
 HW.box(ctx,ux-27,uy-46,54,25,9,'#0b5f9e','#ffffff',2.4);
 HW.txt(ctx,'YOU',ux,uy-33,15,'#ffffff','center',900);
 // region + landmark pills redrawn over river/route so names stay readable
 for(var li=0;li<9;li++){var lreg=HW.REGIONS[li];
  var lx=x+(li%3)*cw,ly=y+Math.floor(li/3)*ch;
  HW.box(ctx,lx+cw/2-104,ly+9,208,32,10,'rgba(6,24,32,0.82)',null);
  HW.txt(ctx,lreg.name.toUpperCase(),lx+cw/2,ly+26,18,'#ffffff','center',900);
  ctx.font='800 14px system-ui, sans-serif';
  var lw2=ctx.measureText(lreg.landmark).width+26;
  HW.box(ctx,lx+cw/2-lw2/2,ly+ch-30,lw2,24,9,'rgba(6,24,32,0.86)',lreg.accent,1.6);
  HW.txt(ctx,lreg.landmark,lx+cw/2,ly+ch-17,14,lreg.accent,'center',800);}
 // legend with matching icons
 HW.box(ctx,996,108,250,600,18,'rgba(6,24,32,0.96)','#38c8f0',3);
 HW.txt(ctx,'LEGEND',1121,142,24,'#ffffff','center',900);
 var rows=[['river','river / port'],['house','settlement (48)'],['garden','garden town'],
  ['sluice','sluice (12)'],['yours','your sluice'],['cinder','Cinder dam'],
  ['cause','dry causeway']];
 rows.forEach(function(row,i){var ly=190+i*42;
  if(row[0]==='river'){ctx.strokeStyle='#38c8f0';ctx.lineWidth=7;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(1016,ly);ctx.quadraticCurveTo(1030,ly-8,1044,ly);ctx.stroke();}
  else if(row[0]==='house'||row[0]==='garden'){
   ctx.fillStyle='#fff3d6';ctx.fillRect(1022,ly-3,16,12);
   ctx.fillStyle=row[0]==='garden'?'#f28bb4':'#c75146';ctx.beginPath();
   ctx.moveTo(1019,ly-3);ctx.lineTo(1030,ly-14);ctx.lineTo(1041,ly-3);ctx.closePath();ctx.fill();
   if(row[0]==='garden'){ctx.fillStyle='#ffb3c8';
    ctx.beginPath();ctx.arc(1043,ly-10,4.6,0,7);ctx.fill();}}
  else if(row[0]==='cause'){ctx.strokeStyle='#f4ecd8';ctx.lineWidth=8;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(1016,ly);ctx.lineTo(1044,ly);ctx.stroke();}
  else{ctx.fillStyle=row[0]==='yours'?'#ffd166':row[0]==='cinder'?'#ff8c42':'#ffffff';
   ctx.save();ctx.translate(1030,ly);ctx.rotate(Math.PI/4);
   ctx.fillRect(-8,-8,16,16);ctx.restore();}
  HW.txt(ctx,row[1],1056,ly,16,'#d8f4ff','left',700);});
 HW.wrap(ctx,r?('Errand: '+r.errand.title+' -> '+r.target.name+' ('+Math.round(r.distance)+' leagues)')
  :'No active errand. Visit a settlement and press E.',1020,510,210,16,'#ffe9a3','left',700,22);
 HW.wrap(ctx,'Charted '+HW.chartedCount(state)+'/9 regions. Marks '+HW.marksCount(state)+'/144.',
  1020,600,210,16,'#a7f3d0','left',700,22);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
