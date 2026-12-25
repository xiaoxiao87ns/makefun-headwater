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
  // name only when it would not sit under HUD, the choice card, or the
  // warden (the open card already names the focused sluice)
  var nameY=c.y+56;
  if(!(state.choiceOpen&&state.choiceSluice===s.id)&&nameY<556&&nameY>150&&
     !(c.x>980&&nameY<260))
   HW.txt(ctx,s.name.toUpperCase(),c.x,nameY,15,'#ffffff','center',900);
 });};
// Destination vignettes, drawn after settlements so no house or label
// can clip them: barge + fish market west (above its route), root-
// bridge + bee market east (below, clear of the minimap). Both clamp
// inside the frame and above the choice card.
HW.drawDestinationVignettes=function(ctx,state,t){
 HW.SLUICES.forEach(function(s){
  var chosen=state.sluices[s.id];
  var inFocus=state.choiceOpen?state.choiceSluice===s.id:
   HW.dist(state.player.x,state.player.y,s.x,s.y)<11;
  if(!inFocus||chosen||state.cinder[s.id])return;
  [['flood',-7],['feed',7]].forEach(function(br){
   var end=HW.toScreen(state,s.x+br[1],s.y);
   var vx=HW.clamp(end.x,112,1168);
   var vy=br[1]<0?HW.clamp(end.y-93,196,500):HW.clamp(end.y+140,196,500);
   HW.drawDestination(ctx,br[0],vx,vy,t);});});};
HW.drawRouteLine=function(ctx,state,t){
 var r=HW.errandRoute(state);if(!r)return;
 var a=HW.toScreen(state,state.player.x,state.player.y);
 var b=HW.toScreen(state,r.target.x,r.target.y);
 ctx.strokeStyle=state.choiceOpen?'rgba(255,233,163,0.4)':'#ffe9a3';
 ctx.lineWidth=5;ctx.setLineDash([4,14]);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(a.x,a.y-40);ctx.lineTo(b.x,b.y-30);ctx.stroke();ctx.setLineDash([]);
 if(state.choiceOpen)return; // errand panel names the target; keep cover clean
 var ang=Math.atan2(b.y-a.y,b.x-a.x);
 var ax=HW.clamp(b.x,90,1190),ay=HW.clamp(b.y,216,690);
 if(ax>980&&ay<280)return; // never under the minimap
 ctx.save();ctx.translate(ax,ay);ctx.rotate(ang);
 ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-14,-13);ctx.lineTo(-14,13);ctx.closePath();ctx.fill();
 ctx.restore();
 ctx.font='900 16px system-ui, sans-serif';
 var tw=ctx.measureText(r.target.name).width+24;
 HW.box(ctx,ax-tw/2,ay-48,tw,27,9,'rgba(6,24,32,0.86)','#ffc93c',2);
 HW.txt(ctx,r.target.name,ax,ay-34,16,'#ffe9a3','center',900);};
})(typeof window!=='undefined'?window:globalThis);
