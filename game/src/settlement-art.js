(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawSettlements=function(ctx,state,t){
 HW.SETTLEMENTS.forEach(function(s){
  var c=HW.toScreen(state,s.x,s.y);
  if(c.x<-220||c.x>1500||c.y<-220||c.y>1020)return;
  var kind=HW.settlementKind(state,s);
  ctx.fillStyle='rgba(0,0,0,0.28)';ctx.beginPath();ctx.ellipse(c.x,c.y+44,86,18,0,0,7);ctx.fill();
  for(var i=0;i<s.houses;i++){
   var hx=c.x+(i-(s.houses-1)/2)*52,hy=c.y+((i%2)*22-8);
   var w=48,h=42;
   ctx.fillStyle=kind==='PORT'?'#e8dcc0':kind==='GARDEN TOWN'?'#dff0d0':'#e6d7b8';
   ctx.fillRect(hx-w/2,hy-h/2,w,h);
   ctx.fillStyle=s.roof;ctx.beginPath();
   ctx.moveTo(hx-w/2-7,hy-h/2);ctx.lineTo(hx,hy-h/2-30);ctx.lineTo(hx+w/2+7,hy-h/2);ctx.closePath();ctx.fill();
   ctx.fillStyle='#ffd166';ctx.fillRect(hx-7,hy-4,14,16);
   ctx.fillStyle='#4a3220';ctx.fillRect(hx+10,hy+2,10,19);}
  if(kind==='PORT'){
   ctx.fillStyle='#8a5a33';ctx.fillRect(c.x-70,c.y+42,140,12);
   ctx.fillStyle='#c75146';ctx.beginPath();
   ctx.moveTo(c.x-44,c.y+62);ctx.lineTo(c.x+44,c.y+62);ctx.lineTo(c.x+28,c.y+82);ctx.lineTo(c.x-28,c.y+82);ctx.closePath();ctx.fill();
   ctx.strokeStyle='#fff3d6';ctx.lineWidth=4;ctx.beginPath();
   ctx.moveTo(c.x,c.y+62);ctx.lineTo(c.x,c.y+18);ctx.lineTo(c.x+30,c.y+54);ctx.closePath();ctx.stroke();}
  if(kind==='GARDEN TOWN'){
   ctx.fillStyle='#ffb3c8';
   [-64,-30,34,66].forEach(function(o){ctx.beginPath();ctx.arc(c.x+o,c.y-34,17,0,7);ctx.fill();});}
  // lantern pole + NPC
  ctx.strokeStyle='#3a2a1a';ctx.lineWidth=5;ctx.beginPath();
  ctx.moveTo(c.x+72,c.y+38);ctx.lineTo(c.x+72,c.y-30);ctx.stroke();
  ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x+72,c.y-38,11+Math.sin(t*4+s.id)*1.5,0,7);ctx.fill();
  ctx.fillStyle='#2e6f8e';ctx.beginPath();ctx.arc(c.x-66,c.y+30,13,0,7);ctx.fill();
  ctx.fillStyle='#f2c99a';ctx.beginPath();ctx.arc(c.x-66,c.y+12,9,0,7);ctx.fill();
  ctx.font='900 17px system-ui, sans-serif';ctx.textAlign='center';
  ctx.strokeStyle='rgba(6,24,32,0.9)';ctx.lineWidth=5;
  ctx.strokeText(s.name,c.x,c.y+104);
  HW.txt(ctx,s.name,c.x,c.y+104,17,'#ffffff','center',900);
  HW.txt(ctx,kind+' \u00b7 '+HW.settlementPrice(state,s)+' coins',c.x,c.y+126,13,
   kind==='PORT'?'#8fe3ff':kind==='GARDEN TOWN'?'#a7f3c0':'#ffe9a3','center',800);
 });};
})(typeof window!=='undefined'?window:globalThis);
