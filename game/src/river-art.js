(function(root){'use strict';var HW=root.HW=root.HW||{};

// The split: gold channel to the millpond, teal channel to the orchard.
HW.drawSluiceBranches=function(ctx,state,t){
 HW.SLUICES.forEach(function(s){
  var c=HW.toScreen(state,s.x,s.y);
  if(c.x<-500||c.x>1780||c.y<-300||c.y>1100)return;
  var chosen=state.sluices[s.id];
  var inFocus=state.choiceOpen?state.choiceSluice===s.id:
   HW.dist(state.player.x,state.player.y,s.x,s.y)<11;
  if(inFocus&&!chosen&&!state.cinder[s.id]){
   // two glowing possible rivers
   [['#ffc93c',-7],['#2ee6a8',7]].forEach(function(br){
    var end=HW.toScreen(state,s.x+br[1],s.y);
    var midx=(c.x+end.x)/2,midy=c.y-70;
    // soft outer glow, solid channel, flowing dashes toward destination
    ctx.strokeStyle=br[0];ctx.globalAlpha=0.30;ctx.lineWidth=54;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.quadraticCurveTo(midx,midy,end.x,end.y);ctx.stroke();
    ctx.globalAlpha=0.82+0.14*Math.sin(t*3);ctx.lineWidth=34;
    ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.quadraticCurveTo(midx,midy,end.x,end.y);ctx.stroke();
    ctx.globalAlpha=1;ctx.strokeStyle='#e8fbff';ctx.lineWidth=5;
    ctx.setLineDash([14,16]);ctx.lineDashOffset=-t*46;
    ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.quadraticCurveTo(midx,midy,end.x,end.y);ctx.stroke();
    ctx.setLineDash([]);
    // destination icon above the numbered disc: barge vs root-bridge + bee
    var ix=end.x+(br[1]<0?0:-132),iy=end.y-58;
    ctx.fillStyle='rgba(6,24,32,0.82)';ctx.beginPath();ctx.arc(ix,iy,27,0,7);ctx.fill();
    ctx.strokeStyle=br[0];ctx.lineWidth=3.4;ctx.stroke();
    if(br[1]<0){ // barge: hull, cabin, sail, port lantern
     ctx.fillStyle='#c75146';ctx.beginPath();
     ctx.moveTo(ix-19,iy+9);ctx.lineTo(ix+19,iy+9);ctx.lineTo(ix+12,iy+19);
     ctx.lineTo(ix-12,iy+19);ctx.closePath();ctx.fill();
     ctx.fillStyle='#8a5a33';ctx.fillRect(ix-13,iy-1,15,10);
     ctx.strokeStyle='#fff3d6';ctx.lineWidth=3;ctx.beginPath();
     ctx.moveTo(ix+7,iy+8);ctx.lineTo(ix+7,iy-17);ctx.lineTo(ix+19,iy+6);
     ctx.closePath();ctx.stroke();
     ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(ix-16,iy-6,4,0,7);ctx.fill();
    }else{ // root-bridge arc with leaves and a bee
     ctx.strokeStyle='#8a5a33';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();
     ctx.moveTo(ix-20,iy+14);ctx.quadraticCurveTo(ix,iy-12,ix+20,iy+14);ctx.stroke();
     ctx.fillStyle='#7fb069';
     [[-13,-2],[0,-9],[13,-2]].forEach(function(o){
      ctx.beginPath();ctx.arc(ix+o[0],iy+o[1],6.4,0,7);ctx.fill();});
     ctx.fillStyle='#ffb3c8';ctx.beginPath();ctx.arc(ix,iy-13,4.4,0,7);ctx.fill();
     var bx2=ix+15,by2=iy-17+Math.sin(t*4)*2.4;
     ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.ellipse(bx2,by2,6.4,4.8,0,0,7);ctx.fill();
     ctx.fillStyle='#3a2a1a';ctx.fillRect(bx2-1.5,by2-4.8,3,9.6);
     ctx.fillStyle='rgba(255,255,255,0.9)';
     ctx.beginPath();ctx.ellipse(bx2+1,by2-6.4,4.8,2.8,0,0,7);ctx.fill();}
    ctx.fillStyle=br[0];ctx.beginPath();ctx.arc(end.x,end.y,23,0,7);ctx.fill();
    ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.stroke();
    ctx.font='900 15px system-ui, sans-serif';ctx.textAlign='center';
    ctx.strokeStyle='rgba(6,24,32,0.9)';ctx.lineWidth=5;
    ctx.strokeText(br[1]<0?'BARGE':'BRIDGE',end.x,end.y+46);
    HW.txt(ctx,br[1]<0?'BARGE':'BRIDGE',end.x,end.y+46,15,'#ffffff','center',900);
    HW.txt(ctx,br[1]<0?'1':'2',end.x,end.y+1,26,'#08222e','center',900);});
  }
  // sluice gate structure: stone piers + great wheel
  ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(c.x,c.y+34,74,16,0,0,7);ctx.fill();
  ctx.fillStyle='#5b6672';ctx.fillRect(c.x-72,c.y-58,26,96);ctx.fillRect(c.x+46,c.y-58,26,96);
  ctx.fillStyle='rgba(255,255,255,0.16)';
  [-58,-34,-10,14].forEach(function(yy){ctx.fillRect(c.x-72,c.y+yy,26,3);ctx.fillRect(c.x+46,c.y+yy,26,3);});
  ctx.fillStyle='#7d8894';ctx.fillRect(c.x-78,c.y-68,38,16);ctx.fillRect(c.x+40,c.y-68,38,16);
  ctx.fillStyle='#8a5a33';ctx.fillRect(c.x-46,c.y-44,92,16);
  ctx.fillStyle='rgba(255,255,255,0.22)';ctx.fillRect(c.x-46,c.y-44,92,4);
  // lanterns on the piers + spill foam at the gate foot
  [-59,59].forEach(function(off){
   var lg2=ctx.createRadialGradient(c.x+off,c.y-76,1,c.x+off,c.y-76,20);
   lg2.addColorStop(0,'rgba(255,230,160,0.95)');lg2.addColorStop(1,'rgba(255,209,102,0)');
   ctx.fillStyle=lg2;ctx.beginPath();ctx.arc(c.x+off,c.y-76,20,0,7);ctx.fill();
   ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x+off,c.y-76,6,0,7);ctx.fill();});
  ctx.strokeStyle='rgba(230,250,255,0.8)';ctx.lineWidth=3.4;ctx.setLineDash([11,9]);
  ctx.beginPath();ctx.ellipse(c.x,c.y+38,66,12,0,0.1*Math.PI,0.9*Math.PI);ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle=state.cinder[s.id]?'#ff8c42':'#ffd166';ctx.lineWidth=9;
  ctx.beginPath();ctx.arc(c.x,c.y-6,34,0,7);ctx.stroke();
  ctx.lineWidth=6;for(var i=0;i<4;i++){var a=t*0.4+i*Math.PI/2;
   ctx.beginPath();ctx.moveTo(c.x,c.y-6);
   ctx.lineTo(c.x+Math.cos(a)*34,c.y-6+Math.sin(a)*34);ctx.stroke();}
  ctx.fillStyle='#0b5f9e';ctx.beginPath();ctx.arc(c.x,c.y-6,11,0,7);ctx.fill();
  HW.txt(ctx,s.name.toUpperCase(),c.x,c.y+56,15,'#ffffff','center',900);
 });};
HW.drawRouteLine=function(ctx,state,t){
 var r=HW.errandRoute(state);if(!r)return;
 var a=HW.toScreen(state,state.player.x,state.player.y);
 var b=HW.toScreen(state,r.target.x,r.target.y);
 ctx.strokeStyle='#ffe9a3';ctx.lineWidth=5;ctx.setLineDash([4,14]);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(a.x,a.y-40);ctx.lineTo(b.x,b.y-30);ctx.stroke();ctx.setLineDash([]);
 var ang=Math.atan2(b.y-a.y,b.x-a.x);
 var ax=HW.clamp(b.x,70,1210),ay=HW.clamp(b.y,196,700);
 ctx.save();ctx.translate(ax,ay);ctx.rotate(ang);
 ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-14,-13);ctx.lineTo(-14,13);ctx.closePath();ctx.fill();
 ctx.restore();
 ctx.font='900 16px system-ui, sans-serif';
 var tw=ctx.measureText(r.target.name).width+24;
 HW.box(ctx,ax-tw/2,ay-48,tw,27,9,'rgba(6,24,32,0.86)','#ffc93c',2);
 HW.txt(ctx,r.target.name,ax,ay-34,16,'#ffe9a3','center',900);};
})(typeof window!=='undefined'?window:globalThis);
