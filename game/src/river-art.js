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
    ctx.strokeStyle=br[0];ctx.globalAlpha=0.78+0.18*Math.sin(t*3);
    ctx.lineWidth=36;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(c.x,c.y);ctx.quadraticCurveTo((c.x+end.x)/2,c.y-70,end.x,end.y);ctx.stroke();
    ctx.globalAlpha=1;ctx.strokeStyle='#e8fbff';ctx.lineWidth=5;ctx.setLineDash([14,16]);
    ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.quadraticCurveTo((c.x+end.x)/2,c.y-70,end.x,end.y);ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle=br[0];ctx.beginPath();ctx.arc(end.x,end.y,23,0,7);ctx.fill();
    ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.stroke();
    HW.txt(ctx,br[1]<0?'BARGE':'BRIDGE',end.x,end.y+46,15,'#ffffff','center',900);
    HW.txt(ctx,br[1]<0?'1':'2',end.x,end.y+1,26,'#08222e','center',900);});
  }
  // sluice gate structure: stone piers + great wheel
  ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(c.x,c.y+34,74,16,0,0,7);ctx.fill();
  ctx.fillStyle='#5b6672';ctx.fillRect(c.x-72,c.y-58,26,96);ctx.fillRect(c.x+46,c.y-58,26,96);
  ctx.fillStyle='#7d8894';ctx.fillRect(c.x-78,c.y-68,38,16);ctx.fillRect(c.x+40,c.y-68,38,16);
  ctx.fillStyle='#8a5a33';ctx.fillRect(c.x-46,c.y-44,92,16);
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
 var ax=HW.clamp(b.x,60,1220),ay=HW.clamp(b.y,110,700);
 ctx.save();ctx.translate(ax,ay);ctx.rotate(ang);
 ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-14,-13);ctx.lineTo(-14,13);ctx.closePath();ctx.fill();
 ctx.restore();
 HW.txt(ctx,r.target.name,ax,ay-30,16,'#ffe9a3','center',900);};
})(typeof window!=='undefined'?window:globalThis);
