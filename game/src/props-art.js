(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawProps=function(ctx,state,t){
 // chart marks
 HW.MARKS.forEach(function(m){if(state.marks[m.id])return;
  var s=HW.toScreen(state,m.x,m.y);if(s.x<-40||s.x>1320||s.y<-40||s.y>840)return;
  var bob=Math.sin(t*3+m.id)*4;
  ctx.fillStyle='#ffe9a3';ctx.save();ctx.translate(s.x,s.y+bob);ctx.rotate(Math.PI/4);
  ctx.fillRect(-9,-9,18,18);ctx.restore();
  ctx.strokeStyle='rgba(255,233,163,0.6)';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(s.x,s.y+bob,17+Math.sin(t*3+m.id)*3,0,7);ctx.stroke();});
 // wildlife silhouettes drifting
 HW.WILDLIFE.forEach(function(w,i){
  var c=HW.regionCenter(w.region);
  var x=c.x+Math.sin(t*0.22+i*2.1)*9,y=c.y+Math.cos(t*0.18+i)*5;
  var s=HW.toScreen(state,x,y);if(s.x<-60||s.x>1340||s.y<-60||s.y>860)return;
  ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.lineWidth=4;ctx.lineCap='round';
  var flap=Math.sin(t*6+i)*8;
  ctx.beginPath();ctx.moveTo(s.x-20,s.y-flap);ctx.quadraticCurveTo(s.x,s.y+6,s.x+20,s.y-flap);ctx.stroke();});
 // husks
 state.husks.forEach(function(h){if(h.hp<=0)return;
  var s=HW.toScreen(state,h.x,h.y);if(s.x<-60||s.x>1340||s.y<-60||s.y>860)return;
  ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(s.x,s.y+26,26,8,0,0,7);ctx.fill();
  ctx.fillStyle='#8a6d3b';ctx.beginPath();ctx.arc(s.x,s.y,26,0,7);ctx.fill();
  ctx.fillStyle='#c9a35c';ctx.beginPath();ctx.arc(s.x-6,s.y-8,16,0,7);ctx.fill();
  ctx.fillStyle='#241417';ctx.beginPath();ctx.arc(s.x-8,s.y-2,4,0,7);ctx.arc(s.x+9,s.y-2,4,0,7);ctx.fill();
  ctx.strokeStyle='#5a4420';ctx.lineWidth=5;ctx.beginPath();
  ctx.moveTo(s.x-24,s.y+8);ctx.lineTo(s.x-38,s.y+22);ctx.moveTo(s.x+24,s.y+8);ctx.lineTo(s.x+38,s.y+22);ctx.stroke();});
 // landmark structures at region centers (horizon pull in-world)
 HW.REGIONS.forEach(function(reg,i){var c=HW.regionCenter(i);
  var s=HW.toScreen(state,c.x,c.y-9);
  if(s.x<-220||s.x>1500||s.y<-260||s.y>1040)return;
  HW.drawLandmark(ctx,i,s.x,s.y+70,1.15,t);
  var ly=s.y+92;
  if(ly<150||ly>556||(s.x>880&&ly<270))return; // keep labels out from under HUD/minimap/card
  ctx.font='900 14px system-ui, sans-serif';ctx.textAlign='center';
  ctx.strokeStyle='rgba(6,24,32,0.9)';ctx.lineWidth=5;
  ctx.strokeText(reg.landmark.toUpperCase(),s.x,ly);
  HW.txt(ctx,reg.landmark.toUpperCase(),s.x,ly,14,reg.accent,'center',900);});
};
HW.drawParticles=function(ctx,state,t){
 var kind=HW.WEATHERS[state.weatherIdx].particle;
 ctx.save();
 for(var i=0;i<55;i++){var h1=HW.hash(i,Math.floor(t*2),7),h2=HW.hash(i,5,Math.floor(t));
  var x=(h1*1400+t*(kind==='rain'?-260:36))%1320-20;
  var y=(h2*820+t*(kind==='rain'?520:44))%840-20;
  if(kind==='rain'){ctx.strokeStyle='rgba(170,220,255,0.55)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-7,y+22);ctx.stroke();}
  else if(kind==='petals'){ctx.fillStyle='rgba(255,179,200,0.6)';
   ctx.beginPath();ctx.ellipse(x,y,7,4,h1*3,0,7);ctx.fill();}
  else if(kind==='embers'){ctx.fillStyle='rgba(255,150,60,0.9)';
   ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  else{ctx.fillStyle='rgba(255,240,180,'+(0.35+0.4*Math.sin(t*4+i))+')';
   ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill();}}
 ctx.restore();
 ctx.fillStyle=HW.WEATHERS[state.weatherIdx].tint;ctx.fillRect(0,0,1280,800);
 ctx.fillStyle=HW.dayTint(state);ctx.fillRect(0,0,1280,800);};
})(typeof window!=='undefined'?window:globalThis);
