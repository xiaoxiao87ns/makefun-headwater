(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawWorld=function(ctx,state,t){
 var p=state.player;
 var x0=Math.floor(p.x-11),x1=Math.ceil(p.x+11),y0=Math.floor(p.y-7),y1=Math.ceil(p.y+7);
 for(var ty=y0;ty<=y1;ty++)for(var tx=x0;tx<=x1;tx++){
  var tile=HW.tileAt(state,tx,ty),reg=HW.REGIONS[tile.region];
  var s=HW.toScreen(state,tx,ty),sx=s.x-32,sy=s.y-32;
  var v=HW.hash(tx,ty,3);
  ctx.fillStyle=v>0.5?reg.ground:reg.ground2;ctx.fillRect(sx,sy,65,65);
  // soft checker + speckle for texture
  ctx.fillStyle='rgba(255,255,255,'+(0.03+v*0.05)+')';
  ctx.fillRect(sx+6+v*40,sy+8+((v*97)%40),10,4);
  if(tile.kind==='land'){ctx.strokeStyle='rgba(190,255,190,0.35)';ctx.lineWidth=2;
   for(var gt=0;gt<3;gt++){var gx=sx+10+HW.hash(tx*3+gt,ty,8)*44,gy=sy+44+HW.hash(tx,ty*3+gt,9)*14;
    ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx-3,gy-9);ctx.moveTo(gx+4,gy);ctx.lineTo(gx+7,gy-10);ctx.stroke();}
   if(v>0.72){ctx.fillStyle=reg.accent;ctx.beginPath();
    ctx.arc(sx+14+v*34,sy+14+v*30,3.4,0,7);ctx.fill();}}
  if(tile.kind==='water'){
   ctx.fillStyle=(tx+ty)%2?'#1288c8':'#0f7ab8';
   ctx.beginPath();ctx.ellipse(sx+32,sy+32,41,37,0,0,7);ctx.fill();
   ctx.fillStyle='rgba(140,225,255,0.20)';
   ctx.beginPath();ctx.ellipse(sx+32,sy+18,34,12,0,0,7);ctx.fill();
   ctx.strokeStyle='rgba(190,240,255,0.75)';ctx.lineWidth=3;ctx.beginPath();
   var wy=sy+16+Math.sin(t*2+tx+ty)*4;
   ctx.moveTo(sx+6,wy);ctx.quadraticCurveTo(sx+32,wy-8,sx+58,wy);ctx.stroke();
   ctx.strokeStyle='rgba(255,255,255,0.35)';ctx.beginPath();
   ctx.moveTo(sx+10,wy+26);ctx.quadraticCurveTo(sx+34,wy+18,sx+56,wy+26);ctx.stroke();}
  else if(tile.kind==='orchard'){
   ctx.fillStyle='#3f7a3a';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='#ffb3c8';
   [[18,20],[44,16],[30,44],[52,48]].forEach(function(o){
    ctx.beginPath();ctx.arc(sx+o[0],sy+o[1],11,0,7);ctx.fill();});
   ctx.fillStyle='#5a3a22';ctx.fillRect(sx+28,sy+40,6,16);}
  else if(tile.kind==='bridge'){
   ctx.fillStyle='#8a5a33';ctx.fillRect(sx,sy+10,65,44);
   ctx.strokeStyle='#5f3c1f';ctx.lineWidth=3;
   for(var i=0;i<5;i++){ctx.beginPath();ctx.moveTo(sx+i*16,sy+10);ctx.lineTo(sx+i*16,sy+54);ctx.stroke();}
   ctx.fillStyle='#7fb069';ctx.fillRect(sx,sy+6,65,7);ctx.fillRect(sx,sy+51,65,7);}
  else if(tile.kind==='causeway'||tile.kind==='salt'){
   ctx.fillStyle=tile.kind==='salt'?'#f4ecd8':'#d9c9a3';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='rgba(255,255,255,0.8)';
   ctx.beginPath();ctx.arc(sx+20+v*24,sy+20+v*20,5,0,7);ctx.fill();
   ctx.fillStyle='#ffc93c';ctx.fillRect(sx+28,sy+28,8,8);}
  else if(tile.kind==='gorge'){
   ctx.fillStyle='#241417';ctx.fillRect(sx,sy,65,65);
   ctx.fillStyle='#ff8c42';ctx.fillRect(sx,sy+30,65,5);}
  else if(tile.kind==='crops'){
   ctx.strokeStyle='rgba(255,233,163,0.65)';ctx.lineWidth=4;
   for(var c=0;c<4;c++){ctx.beginPath();ctx.moveTo(sx+6,sy+12+c*14);ctx.lineTo(sx+58,sy+8+c*14);ctx.stroke();}}
  else if(tile.kind==='trees')HW.drawTree(ctx,sx+32,sy+40,1,reg);
  else if(tile.kind==='rock'){
   ctx.fillStyle='#6b7280';ctx.beginPath();
   ctx.moveTo(sx+10,sy+52);ctx.lineTo(sx+28,sy+16);ctx.lineTo(sx+50,sy+30);ctx.lineTo(sx+56,sy+52);ctx.closePath();ctx.fill();
   ctx.fillStyle='#9ca3af';ctx.beginPath();ctx.moveTo(sx+28,sy+16);ctx.lineTo(sx+40,sy+34);ctx.lineTo(sx+24,sy+38);ctx.closePath();ctx.fill();}
 }
 // region border glow
 ctx.strokeStyle='rgba(255,233,163,0.28)';ctx.lineWidth=3;ctx.setLineDash([10,8]);
 [36,72].forEach(function(bx){var a=HW.toScreen(state,bx,y0),b=HW.toScreen(state,bx,y1);
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();});
 [24,48].forEach(function(by){var a=HW.toScreen(state,x0,by),b=HW.toScreen(state,x1,by);
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();});
 ctx.setLineDash([]);
};
HW.drawTree=function(ctx,x,y,scale,reg){
 ctx.fillStyle='rgba(0,0,0,0.25)';ctx.beginPath();ctx.ellipse(x,y+16*scale,20*scale,7*scale,0,0,7);ctx.fill();
 ctx.fillStyle='#4a3220';ctx.fillRect(x-4*scale,y-6*scale,8*scale,24*scale);
 ctx.fillStyle=reg?reg.tree:'#173d2e';
 [[0,-26,24],[-16,-12,17],[16,-12,17]].forEach(function(o){
  ctx.beginPath();ctx.arc(x+o[0]*scale,y+o[1]*scale,o[2]*scale,0,7);ctx.fill();});
 ctx.fillStyle='rgba(255,255,255,0.16)';
 ctx.beginPath();ctx.arc(x-7*scale,y-32*scale,9*scale,0,7);ctx.fill();};
})(typeof window!=='undefined'?window:globalThis);
