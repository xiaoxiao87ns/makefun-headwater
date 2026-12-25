(function(root){'use strict';var HW=root.HW=root.HW||{};

// The warden is the cover's subject: drawn large (1.3x), face clear of
// the staff orb (staff held well out to the side, orb small), pennant
// instead of a sail triangle so nothing crosses the silhouette.
HW.drawPlayer=function(ctx,state,t){
 var p=state.player,c={x:640,y:400};
 ctx.save();
 ctx.translate(c.x,c.y+30);ctx.scale(1.3,1.3);ctx.translate(-c.x,-(c.y+30));
 var bob=p.moving?Math.abs(Math.sin(t*9))*6:Math.sin(t*2.2)*3;
 ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.ellipse(c.x,c.y+58,76,16,0,0,7);ctx.fill();
 if(p.boat){
  ctx.strokeStyle='rgba(220,250,255,0.8)';ctx.lineWidth=4.4;
  for(var i=0;i<3;i++){ctx.beginPath();
   ctx.ellipse(c.x,c.y+52+i*15,68+i*26,12+i*5,0,0.15*Math.PI,0.85*Math.PI);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,0.85)';
  for(var wf=0;wf<7;wf++){var wa=0.2+wf*0.22;
   ctx.beginPath();ctx.ellipse(c.x+Math.cos(wa*Math.PI)*106,c.y+62+Math.sin(wa*Math.PI)*30,
    8,3.4,0,0,7);ctx.fill();}
  // mast + pennant at the stern, clear of the warden
  ctx.strokeStyle='#4a3220';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(c.x-72,c.y+8);ctx.lineTo(c.x-72,c.y-104);ctx.stroke();
  ctx.fillStyle='#ffc93c';ctx.beginPath();
  ctx.moveTo(c.x-72,c.y-104);
  ctx.quadraticCurveTo(c.x-38,c.y-96+Math.sin(t*6)*4,c.x-14,c.y-88);
  ctx.quadraticCurveTo(c.x-42,c.y-84,c.x-72,c.y-80);ctx.closePath();ctx.fill();
  ctx.fillStyle='#2ee6a8';ctx.beginPath();ctx.arc(c.x-72,c.y-108,6,0,7);ctx.fill();
  // hull
  ctx.fillStyle='#8a4a2a';ctx.beginPath();
  ctx.moveTo(c.x-100,c.y+26);ctx.quadraticCurveTo(c.x,c.y+88,c.x+100,c.y+26);
  ctx.lineTo(c.x+74,c.y+2);ctx.lineTo(c.x-74,c.y+2);ctx.closePath();ctx.fill();
  ctx.fillStyle='#b06a38';ctx.fillRect(c.x-80,c.y-2,160,14);
  ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(c.x-80,c.y-2,160,4);
  // bow lantern
  var bl=ctx.createRadialGradient(c.x+92,c.y+12,1,c.x+92,c.y+12,28);
  bl.addColorStop(0,'rgba(255,230,160,0.95)');bl.addColorStop(1,'rgba(255,209,102,0)');
  ctx.fillStyle=bl;ctx.beginPath();ctx.arc(c.x+92,c.y+12,28,0,7);ctx.fill();
  ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x+92,c.y+12,10,0,7);ctx.fill();
  ctx.fillStyle='#fff3d6';ctx.beginPath();ctx.arc(c.x+89,c.y+9,3.6,0,7);ctx.fill();
 }
 var by=c.y-bob-(p.boat?26:0);
 // cloak, wider and darker against the water
 ctx.fillStyle='#0f4460';ctx.beginPath();
 ctx.moveTo(c.x-44,by+56);ctx.quadraticCurveTo(c.x-52,by-28,c.x,by-46);
 ctx.quadraticCurveTo(c.x+52,by-28,c.x+44,by+56);
 ctx.quadraticCurveTo(c.x,by+72,c.x-44,by+56);ctx.fill();
 ctx.fillStyle='#1b7fa8';ctx.beginPath();
 ctx.moveTo(c.x-44,by+56);ctx.quadraticCurveTo(c.x-24,by-12,c.x,by-46);
 ctx.quadraticCurveTo(c.x+10,by+12,c.x+8,by+60);
 ctx.quadraticCurveTo(c.x-20,by+66,c.x-44,by+56);ctx.fill();
 // arm out to the staff
 var sx=c.x+p.dir*70;
 ctx.strokeStyle='#0f4460';ctx.lineWidth=15;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(c.x+p.dir*26,by-8);ctx.quadraticCurveTo(c.x+p.dir*52,by+6,sx,by+18);ctx.stroke();
 ctx.fillStyle='#f2c99a';ctx.beginPath();ctx.arc(sx,by+18,8,0,7);ctx.fill();
 // scarf + belt
 ctx.fillStyle='#ffc93c';ctx.fillRect(c.x-32,by-32,64,14);
 ctx.fillStyle='#ff8c42';ctx.beginPath();
 ctx.moveTo(c.x-30,by-24);ctx.lineTo(c.x-82-p.dir*8,by-2+Math.sin(t*5)*6);
 ctx.lineTo(c.x-32,by-6);ctx.closePath();ctx.fill();
 ctx.fillStyle='#8a5a33';ctx.fillRect(c.x-30,by+26,60,10);
 ctx.fillStyle='#ffd166';ctx.fillRect(c.x-7,by+24,14,14);
 // head: clear face - two eyes, cheeks, smile - under a wide hat
 ctx.fillStyle='#f2c99a';ctx.beginPath();ctx.arc(c.x,by-58,26,0,7);ctx.fill();
 ctx.fillStyle='rgba(242,139,180,0.55)';
 ctx.beginPath();ctx.arc(c.x-15,by-50,6,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(c.x+15,by-50,6,0,7);ctx.fill();
 ctx.fillStyle='#2b2118';
 ctx.beginPath();ctx.arc(c.x-9+p.dir*3,by-60,3.6,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(c.x+9+p.dir*3,by-60,3.6,0,7);ctx.fill();
 ctx.fillStyle='#ffffff';
 ctx.beginPath();ctx.arc(c.x-8+p.dir*3,by-61.5,1.3,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(c.x+10+p.dir*3,by-61.5,1.3,0,7);ctx.fill();
 ctx.strokeStyle='#8a4a2a';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();
 ctx.arc(c.x+p.dir*3,by-52,8,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
 ctx.fillStyle='#0e3a4d';ctx.beginPath();ctx.ellipse(c.x,by-80,52,13,0,0,7);ctx.fill();
 ctx.fillStyle='#17617f';ctx.beginPath();ctx.ellipse(c.x,by-88,29,18,0,Math.PI,0);ctx.fill();
 ctx.fillStyle='#ffc93c';ctx.fillRect(c.x-29,by-88,58,6);
 ctx.fillStyle='#2ee6a8';ctx.beginPath();ctx.arc(c.x,by-102,7,0,7);ctx.fill();
 // staff held well clear of the face, orb small
 ctx.strokeStyle='#5a3a22';ctx.lineWidth=7.4;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(sx,by+58);ctx.lineTo(sx+p.dir*10,by-84);ctx.stroke();
 var ox=sx+p.dir*12,oy=by-98;
 var orb=ctx.createRadialGradient(ox,oy,2,ox,oy,19);
 orb.addColorStop(0,'#e8fbff');orb.addColorStop(0.45,'#38c8f0');
 orb.addColorStop(1,'rgba(11,95,158,0.12)');
 ctx.fillStyle=orb;ctx.beginPath();ctx.arc(ox,oy,18,0,7);ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2.2;ctx.lineCap='round';
 for(var sp2=0;sp2<3;sp2++){var sa=t*2.2+sp2*2.1;
  var spx=ox+Math.cos(sa)*26,spy=oy+Math.sin(sa)*21;
  ctx.beginPath();ctx.moveTo(spx-5,spy);ctx.lineTo(spx+5,spy);
  ctx.moveTo(spx,spy-5);ctx.lineTo(spx,spy+5);ctx.stroke();}
 ctx.restore();
 HW.box(ctx,c.x-82,c.y+112,164,30,10,'rgba(6,24,32,0.85)','#38c8f0',2);
 HW.txt(ctx,'RIVER WARDEN',c.x,c.y+127,16,'#ffffff','center',900);
};
})(typeof window!=='undefined'?window:globalThis);
