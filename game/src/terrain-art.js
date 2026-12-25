(function(root){'use strict';var HW=root.HW=root.HW||{};

// World rendering in passes so water is one contiguous surface with a
// shoreline, not a grid of outlined tiles: ground + biome texture, paths,
// water body + foam banks + flow streaks, special tiles, then props/trees.
function tileKind(state,tx,ty){return HW.tileAt(state,tx,ty).kind;}
function isWaterK(k){return k==='water';}

HW.drawWorld=function(ctx,state,t){
 var p=state.player;
 var x0=Math.floor(p.x-11),x1=Math.ceil(p.x+11),y0=Math.floor(p.y-7),y1=Math.ceil(p.y+7);
 var tx,ty,tile,reg,s,sx,sy,v;
 // ---- pass 1: ground base, soft patches, biome texture ----
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){
  tile=HW.tileAt(state,tx,ty);reg=HW.REGIONS[tile.region];
  s=HW.toScreen(state,tx,ty);sx=s.x-32;sy=s.y-32;v=HW.hash(tx,ty,3);
  ctx.fillStyle=reg.ground;ctx.fillRect(sx,sy,65,65);
  ctx.fillStyle=reg.ground2;ctx.globalAlpha=0.24+v*0.18;
  ctx.beginPath();ctx.ellipse(sx+10+v*46,sy+12+((v*97)%42),34+v*30,20+v*16,v*2,0,7);ctx.fill();
  ctx.globalAlpha=1;
  if(tile.kind==='land'||tile.kind==='trees'||tile.kind==='crops')
   HW.drawBiomeTexture(ctx,tile.region,sx,sy,65,65,tx*31+ty*57,0.10);
 }
 // ---- paths between neighbouring settlements (under water) ----
 ctx.lineCap='round';
 HW.SETTLEMENTS.forEach(function(a){
  var best=null,bd=1e9;
  HW.SETTLEMENTS.forEach(function(b){if(b===a)return;
   var d=HW.dist(a.x,a.y,b.x,b.y);if(d<bd){bd=d;best=b;}});
  if(!best||bd>17||a.id>best.id)return;
  var pa=HW.toScreen(state,a.x,a.y),pb=HW.toScreen(state,best.x,best.y);
  if((pa.x<-160||pa.x>1440||pa.y<-160||pa.y>960)&&
     (pb.x<-160||pb.x>1440||pb.y<-160||pb.y>960))return;
  var mx=(pa.x+pb.x)/2+((a.id%5)-2)*22,my=(pa.y+pb.y)/2+((best.id%5)-2)*18;
  ctx.strokeStyle='rgba(196,164,110,0.42)';ctx.lineWidth=17;
  ctx.beginPath();ctx.moveTo(pa.x,pa.y+26);ctx.quadraticCurveTo(mx,my+26,pb.x,pb.y+26);ctx.stroke();
  ctx.strokeStyle='rgba(232,205,155,0.5)';ctx.lineWidth=8;
  ctx.beginPath();ctx.moveTo(pa.x,pa.y+26);ctx.quadraticCurveTo(mx,my+26,pb.x,pb.y+26);ctx.stroke();
  ctx.strokeStyle='rgba(140,110,70,0.55)';ctx.lineWidth=3;ctx.setLineDash([3,15]);
  ctx.beginPath();ctx.moveTo(pa.x,pa.y+26);ctx.quadraticCurveTo(mx,my+26,pb.x,pb.y+26);ctx.stroke();
  ctx.setLineDash([]);});
 // ---- pass 2: contiguous water body ----
 // One clipped surface, not per-tile fills: clip to the union of water
 // tiles, then paint a single screen-space gradient with large soft
 // depth pools and sparkle, so no rectangular seams can appear.
 ctx.save();ctx.beginPath();
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){
  if(!isWaterK(tileKind(state,tx,ty)))continue;
  s=HW.toScreen(state,tx,ty);ctx.rect(s.x-32,s.y-32,65,65);}
 ctx.clip();
 var waterGrad=ctx.createLinearGradient(0,0,0,800);
 waterGrad.addColorStop(0,'#1a9ccf');waterGrad.addColorStop(0.5,'#1288be');
 waterGrad.addColorStop(1,'#0a6aa8');
 ctx.fillStyle=waterGrad;ctx.fillRect(0,0,1280,800);
 for(var pool=0;pool<16;pool++){
  var pv=HW.hash(pool,Math.floor(p.x/3),Math.floor(p.y/3));
  var px5=(pv*1490)%1340-30,py5=((pv*977)%860)-30;
  ctx.fillStyle=pool%3?'rgba(6,70,120,0.16)':'rgba(140,225,255,0.10)';
  ctx.beginPath();ctx.ellipse(px5,py5,120+pv*130,44+pv*40,-0.22,0,7);ctx.fill();}
 ctx.strokeStyle='rgba(210,245,255,0.5)';ctx.lineWidth=3;ctx.lineCap='round';
 for(var streak=0;streak<22;streak++){
  var sv=HW.hash(streak*3,Math.floor(p.x/2),Math.floor(p.y/2));
  var sx5=(sv*1510)%1320-20,sy5=((sv*733)%840)-20;
  ctx.beginPath();ctx.moveTo(sx5,sy5);
  ctx.quadraticCurveTo(sx5+22,sy5-6,sx5+46,sy5);ctx.stroke();}
 ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2.2;
 for(var spark=0;spark<12;spark++){
  var kv=HW.hash(spark*7,Math.floor(p.x/2)+31,Math.floor(p.y/2));
  var kx=(kv*1470)%1300-10,ky=((kv*613)%820)-10;
  ctx.beginPath();ctx.moveTo(kx-7,ky);ctx.lineTo(kx+7,ky);
  ctx.moveTo(kx,ky-7);ctx.lineTo(kx,ky+7);ctx.stroke();}
 ctx.restore();
 // ---- shoreline foam + sandy bank on every water/land edge ----
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){
  if(!isWaterK(tileKind(state,tx,ty)))continue;
  s=HW.toScreen(state,tx,ty);sx=s.x-32;sy=s.y-32;v=HW.hash(tx,ty,17);
  var edges=[[0,-1,sx,sy,sx+64,sy],[0,1,sx,sy+64,sx+64,sy+64],
             [-1,0,sx,sy,sx,sy+64],[1,0,sx+64,sy,sx+64,sy+64]];
  edges.forEach(function(e){
   if(isWaterK(tileKind(state,tx+e[0],ty+e[1])))return;
   ctx.strokeStyle='rgba(232,205,155,0.4)';ctx.lineWidth=5;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(e[2]-e[0]*3,e[3]-e[1]*3);
   ctx.lineTo(e[4]-e[0]*3,e[5]-e[1]*3);ctx.stroke();
   ctx.strokeStyle='rgba(255,255,255,0.78)';ctx.lineWidth=2.6;
   ctx.setLineDash([17,11]);ctx.lineDashOffset=(tx*7+ty*11)%22;
   ctx.beginPath();ctx.moveTo(e[2]+e[0]*5,e[3]+e[1]*5);
   ctx.lineTo(e[4]+e[0]*5,e[5]+e[1]*5);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle='rgba(255,255,255,0.5)';
   for(var f=0;f<3;f++){var fx=e[2]+(e[4]-e[2])*(0.22+f*0.28)+e[0]*10;
    var fy=e[3]+(e[5]-e[3])*(0.22+f*0.28)+e[1]*10;
    ctx.beginPath();ctx.ellipse(fx,fy,7,3.4,Math.atan2(e[5]-e[3],e[4]-e[2]),0,7);ctx.fill();}
  });
  if(v<0.42){var fx2=sx+8+v*40,fy2=sy+14+((v*131)%36)+Math.sin(t*1.6+tx*0.8+ty)*2.4;
   ctx.strokeStyle='rgba(210,245,255,0.55)';ctx.lineWidth=3.2;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(fx2,fy2);
   ctx.quadraticCurveTo(fx2+15,fy2-5,fx2+31,fy2);ctx.stroke();}
  if(v>0.9){ctx.strokeStyle='rgba(255,255,255,0.95)';ctx.lineWidth=2.2;
   var gx=sx+14+v*36,gy=sy+16+((v*89)%34);
   ctx.beginPath();ctx.moveTo(gx-7,gy);ctx.lineTo(gx+7,gy);
   ctx.moveTo(gx,gy-7);ctx.lineTo(gx,gy+7);ctx.stroke();}
 }
 // ---- pass 3: special tiles ----
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){
  tile=HW.tileAt(state,tx,ty);reg=HW.REGIONS[tile.region];
  s=HW.toScreen(state,tx,ty);sx=s.x-32;sy=s.y-32;v=HW.hash(tx,ty,3);
  if(tile.kind==='orchard'){
   ctx.fillStyle='#3f7a3a';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='rgba(255,179,200,0.20)';
   ctx.beginPath();ctx.ellipse(sx+32,sy+32,40,26,0,0,7);ctx.fill();
   [[18,26,13],[46,20,11],[30,48,12],[54,50,9]].forEach(function(o){
    ctx.fillStyle='rgba(0,0,0,0.25)';
    ctx.beginPath();ctx.ellipse(sx+o[0],sy+o[1]+13,o[2],4.4,0,0,7);ctx.fill();
    ctx.fillStyle='#5a3a22';ctx.fillRect(sx+o[0]-2.4,sy+o[1]+2,4.8,13);
    ctx.fillStyle='#f28bb4';ctx.beginPath();ctx.arc(sx+o[0],sy+o[1]-4,o[2],0,7);ctx.fill();
    ctx.fillStyle='#ffb3c8';ctx.beginPath();ctx.arc(sx+o[0]-4,sy+o[1]-9,o[2]*0.62,0,7);ctx.fill();
    ctx.fillStyle='#fff3d6';ctx.beginPath();ctx.arc(sx+o[0]+4,sy+o[1]-2,2.6,0,7);ctx.fill();});
   ctx.strokeStyle='rgba(90,58,34,0.65)';ctx.lineWidth=3.4;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(sx+2,sy+58);
   ctx.quadraticCurveTo(sx+32,sy+42,sx+63,sy+56);ctx.stroke();
  }
  else if(tile.kind==='bridge'){
   ctx.fillStyle='#0d7ab8';ctx.fillRect(sx,sy,65,65);
   ctx.strokeStyle='rgba(210,245,255,0.6)';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(sx+6,sy+56);ctx.quadraticCurveTo(sx+32,sy+48,sx+58,sy+56);ctx.stroke();
   ctx.strokeStyle='#6b4423';ctx.lineWidth=9;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(sx-2,sy+42);ctx.quadraticCurveTo(sx+32,sy+14,sx+67,sy+42);ctx.stroke();
   ctx.strokeStyle='#8a5a33';ctx.lineWidth=5;
   ctx.beginPath();ctx.moveTo(sx-2,sy+50);ctx.quadraticCurveTo(sx+32,sy+24,sx+67,sy+50);ctx.stroke();
   for(var pl=0;pl<5;pl++){var px3=sx+6+pl*13,py3=sy+34-Math.sin(pl/4*Math.PI)*13;
    ctx.fillStyle=pl%2?'#b07a45':'#9a6838';ctx.fillRect(px3-5,py3-4,11,9);}
   ctx.fillStyle='#7fb069';
   [[10,24],[32,14],[54,24]].forEach(function(o){
    ctx.beginPath();ctx.arc(sx+o[0],sy+o[1],8,0,7);ctx.fill();});
   ctx.fillStyle='#a7d88a';ctx.beginPath();ctx.arc(sx+30,sy+11,5.4,0,7);ctx.fill();
   if(v>0.55){var bx=sx+18+v*28,by=sy+8+Math.sin(t*4+tx)*3;
    ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.ellipse(bx,by,6,4.4,0,0,7);ctx.fill();
    ctx.fillStyle='#3a2a1a';ctx.fillRect(bx-1.4,by-4.4,2.8,8.8);
    ctx.fillStyle='rgba(255,255,255,0.85)';
    ctx.beginPath();ctx.ellipse(bx+1,by-6,4.6,2.6,0,0,7);ctx.fill();}
  }
  else if(tile.kind==='causeway'||tile.kind==='salt'){
   ctx.fillStyle=tile.kind==='salt'?'#f4ecd8':'#dcc79e';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='rgba(255,255,255,0.65)';
   ctx.beginPath();ctx.moveTo(sx+8,sy+44);ctx.lineTo(sx+30,sy+18);
   ctx.lineTo(sx+56,sy+34);ctx.lineTo(sx+40,sy+56);ctx.lineTo(sx+16,sy+58);
   ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(170,145,100,0.7)';ctx.lineWidth=2.2;
   ctx.beginPath();ctx.moveTo(sx+12,sy+14);ctx.lineTo(sx+30,sy+30);
   ctx.lineTo(sx+24,sy+48);ctx.moveTo(sx+30,sy+30);ctx.lineTo(sx+52,sy+22);ctx.stroke();
   if(v>0.62){ctx.fillStyle='#ffc93c';
    ctx.save();ctx.translate(sx+30,sy+30);ctx.rotate(Math.PI/4);
    ctx.fillRect(-6,-6,12,12);ctx.restore();
    ctx.strokeStyle='rgba(255,201,60,0.7)';ctx.lineWidth=2.4;
    ctx.beginPath();ctx.arc(sx+30,sy+30,13+Math.sin(t*3+tx)*2,0,7);ctx.stroke();}
  }
  else if(tile.kind==='gorge'){
   ctx.fillStyle='#241417';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='#3d2a20';ctx.fillRect(sx,sy,65,13);ctx.fillRect(sx,sy+52,65,13);
   ctx.fillStyle='#57402e';ctx.fillRect(sx,sy+11,65,5);ctx.fillRect(sx,sy+49,65,5);
   var lava=ctx.createLinearGradient(sx,sy+24,sx,sy+42);
   lava.addColorStop(0,'#ff8c42');lava.addColorStop(0.5,'#ffc93c');lava.addColorStop(1,'#e05a2a');
   ctx.fillStyle=lava;ctx.beginPath();
   ctx.moveTo(sx,sy+27);ctx.quadraticCurveTo(sx+32,sy+20,sx+65,sy+29);
   ctx.lineTo(sx+65,sy+40);ctx.quadraticCurveTo(sx+32,sy+47,sx,sy+38);
   ctx.closePath();ctx.fill();
   if(v>0.5){ctx.fillStyle='rgba(255,179,71,0.95)';
    ctx.beginPath();ctx.arc(sx+12+v*40,sy+18+((v*53)%22),2.6,0,7);ctx.fill();}
  }
  else if(tile.kind==='crops'){
   ctx.strokeStyle='rgba(255,233,163,0.75)';ctx.lineWidth=4.4;ctx.lineCap='round';
   for(var c=0;c<4;c++){ctx.beginPath();ctx.moveTo(sx+5,sy+12+c*14);
    ctx.quadraticCurveTo(sx+32,sy+6+c*14,sx+59,sy+10+c*14);ctx.stroke();}
   ctx.fillStyle='#ffe9a3';
   for(var g2=0;g2<5;g2++){ctx.beginPath();
    ctx.arc(sx+10+HW.hash(tx,g2,23)*44,sy+10+HW.hash(g2,ty,24)*42,2.8,0,7);ctx.fill();}
  }
  else if(tile.kind==='rock'){
   ctx.fillStyle='rgba(0,0,0,0.28)';
   ctx.beginPath();ctx.ellipse(sx+34,sy+54,26,7,0,0,7);ctx.fill();
   ctx.fillStyle='#6b7280';ctx.beginPath();
   ctx.moveTo(sx+8,sy+54);ctx.lineTo(sx+26,sy+14);ctx.lineTo(sx+48,sy+28);
   ctx.lineTo(sx+58,sy+54);ctx.closePath();ctx.fill();
   ctx.fillStyle='#9ca3af';ctx.beginPath();
   ctx.moveTo(sx+26,sy+14);ctx.lineTo(sx+40,sy+34);ctx.lineTo(sx+22,sy+40);
   ctx.closePath();ctx.fill();
   ctx.fillStyle='rgba(255,255,255,0.75)';ctx.beginPath();
   ctx.moveTo(sx+20,sy+24);ctx.lineTo(sx+26,sy+14);ctx.lineTo(sx+33,sy+24);
   ctx.lineTo(sx+27,sy+21);ctx.closePath();ctx.fill();
   ctx.fillStyle='#7fb069';ctx.beginPath();ctx.arc(sx+50,sy+52,6,0,7);ctx.fill();
  }
 }
 // ---- pass 4: trees + denser varied props on land ----
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){
  tile=HW.tileAt(state,tx,ty);reg=HW.REGIONS[tile.region];
  s=HW.toScreen(state,tx,ty);sx=s.x-32;sy=s.y-32;v=HW.hash(tx,ty,31);
  if(tile.kind==='trees'){
   HW.drawTree(ctx,sx+32,sy+42,1.05,reg,tile.region);
   if(v>0.45)HW.drawTree(ctx,sx+10+v*14,sy+54,0.55,reg,tile.region);
  }else if(tile.kind==='land'){
   var px4=sx+12+v*42,py4=sy+38+((v*67)%20);
   if(v>0.86)HW.drawTree(ctx,px4,py4,0.62,reg,tile.region);
   else if(v>0.74){
    ctx.fillStyle='rgba(0,0,0,0.22)';
    ctx.beginPath();ctx.ellipse(px4,py4+8,15,4.6,0,0,7);ctx.fill();
    ctx.fillStyle=reg.tree;
    [[0,-6,11],[-10,0,8],[10,0,8]].forEach(function(o){
     ctx.beginPath();ctx.arc(px4+o[0],py4+o[1],o[2],0,7);ctx.fill();});
    ctx.fillStyle=reg.accent;
    [[-6,-10],[4,-13],[9,-4]].forEach(function(o){
     ctx.beginPath();ctx.arc(px4+o[0],py4+o[1],2.8,0,7);ctx.fill();});
   }else if(v>0.66){
    ctx.strokeStyle='#3a2a1a';ctx.lineWidth=3.6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(px4,py4+12);ctx.lineTo(px4,py4-18);ctx.stroke();
    var lg=ctx.createRadialGradient(px4,py4-23,1,px4,py4-23,17);
    lg.addColorStop(0,'rgba(255,230,160,0.95)');lg.addColorStop(1,'rgba(255,209,102,0)');
    ctx.fillStyle=lg;ctx.beginPath();ctx.arc(px4,py4-23,17,0,7);ctx.fill();
    ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(px4,py4-23,5.4,0,7);ctx.fill();
   }else if(v>0.58){
    ctx.strokeStyle='#8a5a33';ctx.lineWidth=3.4;ctx.lineCap='round';
    for(var fp=0;fp<3;fp++){ctx.beginPath();
     ctx.moveTo(px4-16+fp*15,py4+8);ctx.lineTo(px4-16+fp*15,py4-8);ctx.stroke();}
    ctx.beginPath();ctx.moveTo(px4-19,py4-3);ctx.lineTo(px4+17,py4-5);ctx.stroke();
    ctx.strokeStyle='rgba(255,233,163,0.8)';ctx.lineWidth=2.6;
    for(var ct=0;ct<4;ct++){ctx.beginPath();
     ctx.moveTo(px4-12+ct*9,py4+16);ctx.lineTo(px4-14+ct*9,py4+6);ctx.stroke();}
   }else if(v>0.5){
    ctx.fillStyle='#7d8894';ctx.beginPath();
    ctx.moveTo(px4-11,py4+8);ctx.lineTo(px4-3,py4-6);ctx.lineTo(px4+8,py4-2);
    ctx.lineTo(px4+12,py4+8);ctx.closePath();ctx.fill();
    ctx.fillStyle='#a8b2bc';ctx.beginPath();
    ctx.moveTo(px4-3,py4-6);ctx.lineTo(px4+4,py4+2);ctx.lineTo(px4-6,py4+3);
    ctx.closePath();ctx.fill();
   }
   if(HW.hash(tx,ty,37)>0.78){ctx.fillStyle=reg.accent;
    ctx.beginPath();ctx.arc(sx+14+v*36,sy+14+((v*43)%30),3.2,0,7);ctx.fill();}
  }
 }
 // region borders stay invisible: terrain, not a grid, separates them
};

// Biome tree variants: pine, terrace shade tree, snow pine, blossom,
// fen willow, charred ember tree, delta willow, lake willow, salt scrub.
HW.drawTree=function(ctx,x,y,scale,reg,regIdx){
 var idx=(regIdx==null)?4:regIdx;
 ctx.fillStyle='rgba(0,0,0,0.26)';
 ctx.beginPath();ctx.ellipse(x,y+16*scale,21*scale,7*scale,0,0,7);ctx.fill();
 if(idx===0||idx===2){
  ctx.fillStyle='#4a3220';ctx.fillRect(x-3.6*scale,y-4*scale,7.2*scale,22*scale);
  var layers=[[26,-2],[21,-20],[15,-37]];
  layers.forEach(function(L,i){
   ctx.fillStyle=i===1?(reg?reg.ground2:'#27634a'):(reg?reg.tree:'#123d2c');
   ctx.beginPath();ctx.moveTo(x-L[0]*scale,y+L[1]*scale);
   ctx.lineTo(x,y+(L[1]-26)*scale);ctx.lineTo(x+L[0]*scale,y+L[1]*scale);
   ctx.closePath();ctx.fill();});
  if(idx===2){ctx.fillStyle='rgba(240,248,255,0.9)';
   [[-9,-40],[7,-52],[0,-62]].forEach(function(o){
    ctx.beginPath();ctx.ellipse(x+o[0]*scale,y+o[1]*scale,8*scale,3*scale,0,0,7);ctx.fill();});}
  return;}
 if(idx===5){
  ctx.strokeStyle='#2e2018';ctx.lineCap='round';ctx.lineWidth=7*scale;
  ctx.beginPath();ctx.moveTo(x,y+16*scale);ctx.quadraticCurveTo(x-3*scale,y-16*scale,x,y-34*scale);ctx.stroke();
  ctx.lineWidth=4.4*scale;
  [[-24,-48],[-10,-58],[16,-56],[26,-40]].forEach(function(b){
   ctx.beginPath();ctx.moveTo(x,y-28*scale);
   ctx.quadraticCurveTo(x+b[0]*0.5*scale,y-40*scale,x+b[0]*scale,y+b[1]*scale);ctx.stroke();
   ctx.fillStyle='#ff8c42';ctx.beginPath();
   ctx.arc(x+b[0]*scale,y+b[1]*scale,3.4*scale,0,7);ctx.fill();});
  return;}
 if(idx===8){
  ctx.strokeStyle='#6b5d3a';ctx.lineCap='round';ctx.lineWidth=3.6*scale;
  for(var i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x,y+14*scale);
   ctx.quadraticCurveTo(x+i*6*scale,y-8*scale,x+i*10*scale,y-(22-Math.abs(i)*3)*scale);ctx.stroke();}
  ctx.fillStyle='#a3905f';
  [[-18,-20],[0,-27],[18,-20]].forEach(function(o){
   ctx.beginPath();ctx.arc(x+o[0]*scale,y+o[1]*scale,6*scale,0,7);ctx.fill();});
  return;}
 ctx.fillStyle='#4a3220';ctx.fillRect(x-4*scale,y-6*scale,8*scale,24*scale);
 ctx.strokeStyle='#4a3220';ctx.lineWidth=4.6*scale;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x,y-4*scale);ctx.lineTo(x-15*scale,y-20*scale);
 ctx.moveTo(x,y-6*scale);ctx.lineTo(x+15*scale,y-22*scale);ctx.stroke();
 var canopy=idx===3?'#f28bb4':(reg?reg.tree:'#173d2c');
 var light=idx===3?'#ffb3c8':(reg?reg.ground2:'#27634a');
 [[0,-30,25],[-17,-15,17],[17,-15,17]].forEach(function(o,i){
  ctx.fillStyle=i===0?canopy:light;
  ctx.beginPath();ctx.arc(x+o[0]*scale,y+o[1]*scale,o[2]*scale,0,7);ctx.fill();});
 ctx.fillStyle='rgba(255,255,255,0.17)';
 ctx.beginPath();ctx.arc(x-8*scale,y-38*scale,10*scale,0,7);ctx.fill();
 if(idx===4||idx===6||idx===7){
  ctx.strokeStyle='rgba(120,200,150,0.75)';ctx.lineWidth=2.6*scale;
  for(var w2=-2;w2<=2;w2++){ctx.beginPath();
   ctx.moveTo(x+w2*11*scale,y-18*scale);
   ctx.quadraticCurveTo(x+(w2*13)*scale,y+2*scale,x+(w2*11)*scale,y+14*scale);ctx.stroke();}
  if(idx===4){ctx.fillStyle='#ffd166';
   [[-14,-26],[12,-34],[2,-16]].forEach(function(o){
    ctx.beginPath();ctx.arc(x+o[0]*scale,y+o[1]*scale,3.4*scale,0,7);ctx.fill();});}}
 if(idx===3){ctx.fillStyle='#fff3d6';
  [[-12,-36],[9,-44],[16,-24]].forEach(function(o){
   ctx.beginPath();ctx.arc(x+o[0]*scale,y+o[1]*scale,3*scale,0,7);ctx.fill();});}
};
})(typeof window!=='undefined'?window:globalThis);
