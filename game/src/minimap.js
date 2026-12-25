(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawMinimap=function(ctx,state,x,y,w,h){
 HW.box(ctx,x-6,y-26,w+12,h+34,14,'rgba(6,24,32,0.92)','#38c8f0',3);
 HW.txt(ctx,'VALLEY MAP - M',x+w/2,y-12,15,'#8fe3ff','center',900);
 for(var i=0;i<9;i++){var reg=HW.REGIONS[i];
  ctx.fillStyle=reg.ground2;
  ctx.fillRect(x+(i%3)*w/3,y+Math.floor(i/3)*h/3,w/3+1,h/3+1);}
 var px=function(wx){return x+wx/108*w;},py=function(wy){return y+wy/72*h;};
 ctx.strokeStyle='#128cc4';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();
 for(var yy=0;yy<=72;yy+=4){var rx=HW.riverX(yy);
  if(yy===0)ctx.moveTo(px(rx),py(yy));else ctx.lineTo(px(rx),py(yy));}
 ctx.stroke();
 ctx.strokeStyle='#8fe3ff';ctx.lineWidth=2.6;ctx.setLineDash([6,8]);ctx.beginPath();
 for(var yy2=0;yy2<=72;yy2+=4){var rx2=HW.riverX(yy2);
  if(yy2===0)ctx.moveTo(px(rx2),py(yy2));else ctx.lineTo(px(rx2),py(yy2));}
 ctx.stroke();ctx.setLineDash([]);
 HW.REGIONS.forEach(function(reg,i){var c=HW.regionCenter(i);
  ctx.fillStyle=reg.accent;ctx.save();
  ctx.translate(px(c.x),py(c.y-9));ctx.rotate(Math.PI/4);
  ctx.fillRect(-3.6,-3.6,7.2,7.2);ctx.restore();});
 HW.SLUICES.forEach(function(s){
  ctx.fillStyle=state.sluices[s.id]==='flood'?'#ffc93c':
   state.sluices[s.id]==='feed'?'#2ee6a8':state.cinder[s.id]?'#ff8c42':'#ffffff';
  ctx.save();ctx.translate(px(s.x),py(s.y));ctx.rotate(Math.PI/4);ctx.fillRect(-5,-5,10,10);ctx.restore();});
 HW.SETTLEMENTS.forEach(function(s){ctx.fillStyle='#ffe9a3';
  ctx.beginPath();ctx.arc(px(s.x),py(s.y),2.6,0,7);ctx.fill();});
 var r=HW.errandRoute(state);
 if(r){ctx.strokeStyle='#ffe9a3';ctx.lineWidth=3;ctx.setLineDash([5,5]);
  ctx.beginPath();ctx.moveTo(px(state.player.x),py(state.player.y));
  ctx.lineTo(px(r.target.x),py(r.target.y));ctx.stroke();ctx.setLineDash([]);}
 ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2.6;
 ctx.beginPath();ctx.arc(px(state.player.x),py(state.player.y),11,0,7);ctx.stroke();
 ctx.fillStyle='#ffffff';ctx.strokeStyle='#0b5f9e';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(px(state.player.x),py(state.player.y),7,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#0b5f9e';ctx.beginPath();
 ctx.arc(px(state.player.x),py(state.player.y),3,0,7);ctx.fill();
};
})(typeof window!=='undefined'?window:globalThis);
