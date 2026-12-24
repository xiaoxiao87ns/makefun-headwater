(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawPlayer=function(ctx,state,t){
 var p=state.player,c={x:640,y:400};
 var bob=p.moving?Math.abs(Math.sin(t*9))*7:Math.sin(t*2.2)*3;
 ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.ellipse(c.x,c.y+58,72,16,0,0,7);ctx.fill();
 if(p.boat){
  // wake
  ctx.strokeStyle='rgba(220,250,255,0.8)';ctx.lineWidth=5;
  for(var i=0;i<3;i++){ctx.beginPath();
   ctx.ellipse(c.x,c.y+52+i*16,66+i*26,13+i*5,0,0.15*Math.PI,0.85*Math.PI);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,0.85)';
  for(var wf=0;wf<7;wf++){var wa=0.2+wf*0.22;
   ctx.beginPath();ctx.ellipse(c.x+Math.cos(wa*Math.PI)*104,c.y+62+Math.sin(wa*Math.PI)*30,
    8,3.4,0,0,7);ctx.fill();}
  // hull
  ctx.fillStyle='#8a4a2a';ctx.beginPath();
  ctx.moveTo(c.x-96,c.y+26);ctx.quadraticCurveTo(c.x,c.y+86,c.x+96,c.y+26);
  ctx.lineTo(c.x+72,c.y+2);ctx.lineTo(c.x-72,c.y+2);ctx.closePath();ctx.fill();
  ctx.fillStyle='#b06a38';ctx.fillRect(c.x-78,c.y-2,156,14);
  var bl=ctx.createRadialGradient(c.x+88,c.y+14,1,c.x+88,c.y+14,30);
  bl.addColorStop(0,'rgba(255,230,160,0.95)');bl.addColorStop(1,'rgba(255,209,102,0)');
  ctx.fillStyle=bl;ctx.beginPath();ctx.arc(c.x+88,c.y+14,30,0,7);ctx.fill();
  ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x+88,c.y+14,11,0,7);ctx.fill();
  ctx.fillStyle='#fff3d6';ctx.beginPath();ctx.arc(c.x+85,c.y+11,4,0,7);ctx.fill();
  // sail
  ctx.strokeStyle='#4a3220';ctx.lineWidth=7;ctx.beginPath();
  ctx.moveTo(c.x+56,c.y+4);ctx.lineTo(c.x+56,c.y-118);ctx.stroke();
  ctx.fillStyle='#fff3d6';ctx.beginPath();
  ctx.moveTo(c.x+60,c.y-114);ctx.lineTo(c.x+146,c.y-18);ctx.lineTo(c.x+60,c.y-12);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle='#e0a458';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#1b9bd8';ctx.beginPath();ctx.arc(c.x+88,c.y-52,14,0,7);ctx.fill();
 }
 var by=c.y-bob-(p.boat?26:0);
 // cloak
 ctx.fillStyle='#14506e';ctx.beginPath();
 ctx.moveTo(c.x-40,by+54);ctx.quadraticCurveTo(c.x-46,by-26,c.x,by-44);
 ctx.quadraticCurveTo(c.x+46,by-26,c.x+40,by+54);
 ctx.quadraticCurveTo(c.x,by+68,c.x-40,by+54);ctx.fill();
 ctx.fillStyle='#1b7fa8';ctx.beginPath();
 ctx.moveTo(c.x-40,by+54);ctx.quadraticCurveTo(c.x-20,by-10,c.x,by-44);
 ctx.quadraticCurveTo(c.x+8,by+10,c.x+6,by+58);ctx.quadraticCurveTo(c.x-18,by+64,c.x-40,by+54);ctx.fill();
 // scarf + belt
 ctx.fillStyle='#ffc93c';ctx.fillRect(c.x-30,by-30,60,13);
 ctx.fillStyle='#ff8c42';ctx.beginPath();
 ctx.moveTo(c.x-28,by-22);ctx.lineTo(c.x-74-p.dir*8,by-2+Math.sin(t*5)*6);ctx.lineTo(c.x-30,by-6);ctx.closePath();ctx.fill();
 // head + wide hat
 ctx.fillStyle='#f2c99a';ctx.beginPath();ctx.arc(c.x,by-56,24,0,7);ctx.fill();
 ctx.fillStyle='#2b2118';ctx.beginPath();ctx.arc(c.x+p.dir*8,by-58,3.4,0,7);ctx.fill();
 ctx.fillStyle='#0e3a4d';ctx.beginPath();ctx.ellipse(c.x,by-76,48,13,0,0,7);ctx.fill();
 ctx.fillStyle='#17617f';ctx.beginPath();ctx.ellipse(c.x,by-84,27,17,0,Math.PI,0);ctx.fill();
 ctx.fillStyle='#2ee6a8';ctx.beginPath();ctx.arc(c.x,by-96,7,0,7);ctx.fill();
 // staff with river orb
 var sx=c.x+p.dir*52;
 ctx.strokeStyle='#5a3a22';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(sx,by+56);ctx.lineTo(sx+p.dir*8,by-78);ctx.stroke();
 var orb=ctx.createRadialGradient(sx+p.dir*8,by-92,2,sx+p.dir*8,by-92,24);
 orb.addColorStop(0,'#e8fbff');orb.addColorStop(0.45,'#38c8f0');orb.addColorStop(1,'rgba(11,95,158,0.15)');
 ctx.fillStyle=orb;ctx.beginPath();ctx.arc(sx+p.dir*8,by-92,23,0,7);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,0.95)';ctx.lineWidth=2.4;ctx.lineCap='round';
 for(var sp2=0;sp2<4;sp2++){var sa=t*2.2+sp2*1.7;
  var spx=sx+p.dir*8+Math.cos(sa)*32,spy=by-92+Math.sin(sa)*26;
  ctx.beginPath();ctx.moveTo(spx-6,spy);ctx.lineTo(spx+6,spy);
  ctx.moveTo(spx,spy-6);ctx.lineTo(spx,spy+6);ctx.stroke();}
 HW.box(ctx,c.x-76,by+78,152,28,10,'rgba(6,24,32,0.85)','#38c8f0',2);
 HW.txt(ctx,'RIVER WARDEN',c.x,by+92,15,'#ffffff','center',900);
};
})(typeof window!=='undefined'?window:globalThis);
