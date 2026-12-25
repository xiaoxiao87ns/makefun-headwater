(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawSettlements=function(ctx,state,t){
 HW.SETTLEMENTS.forEach(function(s){
  var c=HW.toScreen(state,s.x,s.y);
  if(c.x<-220||c.x>1500||c.y<-220||c.y>1020)return;
  var kind=HW.settlementKind(state,s);
  ctx.fillStyle='rgba(0,0,0,0.28)';ctx.beginPath();ctx.ellipse(c.x,c.y+44,86,18,0,0,7);ctx.fill();
  // roofs vary by settlement state and per house: ports blue/red,
  // gardens pink/green, causeways sand/orange, villages mixed; three
  // roof shapes (gable, hip, flat with awning) cycle through the row
  var roofs=kind==='PORT'?['#128cc4','#c75146','#4a90a4','#e0a458']:
   kind==='GARDEN TOWN'?['#f28bb4','#7fb069','#ffb3c8','#4c8a44']:
   kind==='CAUSEWAY TOWN'?['#e0a458','#c75146','#dcc79e','#ff8c42']:
   ['#9b5de5','#c75146','#4a90a4','#e0a458','#7fb069','#ef476f'];
  for(var i=0;i<s.houses;i++){
   var hv=HW.hash(s.id*7+i,3,9);
   var hx=c.x+(i-(s.houses-1)/2)*52,hy=c.y+((i%2)*22-8);
   var w=44+hv*10,h=38+((hv*53)%10);
   ctx.fillStyle=kind==='PORT'?'#e8dcc0':kind==='GARDEN TOWN'?'#dff0d0':'#e6d7b8';
   ctx.fillRect(hx-w/2,hy-h/2,w,h);
   ctx.fillStyle=roofs[(s.id+i)%roofs.length];ctx.beginPath();
   var shape=(s.id+i)%3;
   if(shape===0){ctx.moveTo(hx-w/2-7,hy-h/2);ctx.lineTo(hx,hy-h/2-30);
    ctx.lineTo(hx+w/2+7,hy-h/2);ctx.closePath();}
   else if(shape===1){ctx.moveTo(hx-w/2-7,hy-h/2);ctx.lineTo(hx-w/4,hy-h/2-24);
    ctx.lineTo(hx+w/4,hy-h/2-24);ctx.lineTo(hx+w/2+7,hy-h/2);ctx.closePath();}
   else{ctx.rect(hx-w/2-5,hy-h/2-11,w+10,11);}
   ctx.fill();
   if(shape===2){ctx.fillStyle='rgba(255,255,255,0.85)';
    for(var aw=0;aw<4;aw++)if(aw%2===0)
     ctx.fillRect(hx-w/2+aw*w/4,hy-h/2+9,w/4,6);}
   ctx.fillStyle='rgba(255,255,255,0.28)';ctx.fillRect(hx-w/2,hy-h/2,7,h);
   ctx.fillStyle='#7d8894';ctx.fillRect(hx+11,hy-h/2-24,8,15);
   ctx.fillStyle='rgba(240,240,240,0.65)';
   ctx.beginPath();ctx.arc(hx+16,hy-h/2-32,5.4,0,7);ctx.fill();
   ctx.beginPath();ctx.arc(hx+21,hy-h/2-40,7,0,7);ctx.fill();
   ctx.fillStyle='#ffd166';ctx.fillRect(hx-7,hy-4,14,16);
   ctx.strokeStyle='rgba(90,58,34,0.8)';ctx.lineWidth=2;
   ctx.strokeRect(hx-7,hy-4,14,16);
   ctx.beginPath();ctx.moveTo(hx,hy-4);ctx.lineTo(hx,hy+12);ctx.stroke();
   ctx.fillStyle='#4a3220';ctx.fillRect(hx+10,hy+2,10,19);}
  if(kind==='PORT'){
   ctx.fillStyle='#8a5a33';ctx.fillRect(c.x-70,c.y+42,140,12);
   ctx.fillStyle='#c75146';ctx.beginPath();
   ctx.moveTo(c.x-44,c.y+62);ctx.lineTo(c.x+44,c.y+62);ctx.lineTo(c.x+28,c.y+82);ctx.lineTo(c.x-28,c.y+82);ctx.closePath();ctx.fill();
   ctx.strokeStyle='#fff3d6';ctx.lineWidth=4;ctx.beginPath();
   ctx.moveTo(c.x,c.y+62);ctx.lineTo(c.x,c.y+18);ctx.lineTo(c.x+30,c.y+54);ctx.closePath();ctx.stroke();}
  if(kind==='GARDEN TOWN'){
   ctx.fillStyle='#ffb3c8';
   [-64,-30,34,66].forEach(function(o){ctx.beginPath();ctx.arc(c.x+o,c.y-34,17,0,7);ctx.fill();});
   ctx.fillStyle='#f28bb4';
   [-52,46].forEach(function(o){ctx.beginPath();ctx.arc(c.x+o,c.y-44,11,0,7);ctx.fill();});
   ctx.strokeStyle='#8a5a33';ctx.lineWidth=3.4;ctx.lineCap='round';
   for(var fp2=0;fp2<6;fp2++){ctx.beginPath();
    ctx.moveTo(c.x-62+fp2*24,c.y+58);ctx.lineTo(c.x-62+fp2*24,c.y+42);ctx.stroke();}
   ctx.beginPath();ctx.moveTo(c.x-68,c.y+48);ctx.lineTo(c.x+66,c.y+48);ctx.stroke();
   ctx.fillStyle='#fff3d6';
   [-44,-8,28].forEach(function(o){ctx.beginPath();ctx.arc(c.x+o,c.y+66,3.6,0,7);ctx.fill();});}
  if(kind==='PORT'){
   ctx.fillStyle='#a9743f';ctx.fillRect(c.x+52,c.y+46,17,15);ctx.fillRect(c.x+70,c.y+50,14,12);
   ctx.strokeStyle='#6b4423';ctx.lineWidth=2.2;
   ctx.strokeRect(c.x+52,c.y+46,17,15);ctx.strokeRect(c.x+70,c.y+50,14,12);
   ctx.fillStyle='#8a5a33';ctx.beginPath();ctx.ellipse(c.x-58,c.y+56,9,12,0,0,7);ctx.fill();
   ctx.strokeStyle='#5f3c1f';ctx.beginPath();ctx.ellipse(c.x-58,c.y+56,9,12,0,0,7);ctx.stroke();}
  // lantern pole + NPC
  ctx.strokeStyle='#3a2a1a';ctx.lineWidth=5;ctx.beginPath();
  ctx.moveTo(c.x+72,c.y+38);ctx.lineTo(c.x+72,c.y-30);ctx.stroke();
  ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x+72,c.y-38,11+Math.sin(t*4+s.id)*1.5,0,7);ctx.fill();
  ctx.fillStyle='#2e6f8e';ctx.beginPath();ctx.arc(c.x-66,c.y+30,13,0,7);ctx.fill();
  ctx.fillStyle='#f2c99a';ctx.beginPath();ctx.arc(c.x-66,c.y+12,9,0,7);ctx.fill();
  // labels never render under the HUD panels, minimap or choice card
  var labelY=c.y+104;
  if(labelY<156||labelY>740||(c.x>960&&labelY<270)||
     (state.choiceOpen&&labelY>540))return;
  ctx.font='900 17px system-ui, sans-serif';ctx.textAlign='center';
  ctx.strokeStyle='rgba(6,24,32,0.9)';ctx.lineWidth=5;
  ctx.strokeText(s.name,c.x,labelY);
  HW.txt(ctx,s.name,c.x,labelY,17,'#ffffff','center',900);
  HW.txt(ctx,kind+' \u00b7 '+HW.settlementPrice(state,s)+' coins',c.x,labelY+22,13,
   kind==='PORT'?'#8fe3ff':kind==='GARDEN TOWN'?'#a7f3c0':'#ffe9a3','center',800);
 });};
})(typeof window!=='undefined'?window:globalThis);
