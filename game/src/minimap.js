(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawMinimap=function(ctx,state,x,y,w,h){
 HW.box(ctx,x-6,y-26,w+12,h+34,14,'rgba(6,24,32,0.92)','#38c8f0',3);
 HW.txt(ctx,'VALLEY MAP - M',x+w/2,y-12,15,'#8fe3ff','center',900);
 for(var i=0;i<9;i++){var reg=HW.REGIONS[i];
  ctx.fillStyle=reg.ground2;
  ctx.fillRect(x+(i%3)*w/3,y+Math.floor(i/3)*h/3,w/3-2,h/3-2);}
 var px=function(wx){return x+wx/108*w;},py=function(wy){return y+wy/72*h;};
 ctx.strokeStyle='#38c8f0';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
 for(var yy=0;yy<=72;yy+=4){var rx=HW.riverX(yy);
  if(yy===0)ctx.moveTo(px(rx),py(yy));else ctx.lineTo(px(rx),py(yy));}
 ctx.stroke();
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
 ctx.fillStyle='#ffffff';ctx.strokeStyle='#0b5f9e';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(px(state.player.x),py(state.player.y),7,0,7);ctx.fill();ctx.stroke();
};
})(typeof window!=='undefined'?window:globalThis);
