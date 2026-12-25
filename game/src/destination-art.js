(function(root){'use strict';var HW=root.HW=root.HW||{};

// Illustrated consequence scenes: what a sluice choice makes of the
// valley. One painter serves the route-end vignettes on the cover
// (barge + fish market vs root-bridge + bee market) and the ledger
// panorama (all 12 sluices as mini scenes coloured by their state).

function stall(ctx,x,y,s,awning,goods){
 ctx.fillStyle='#6b4423';ctx.fillRect(x-16*s,y,4*s,20*s);ctx.fillRect(x+12*s,y,4*s,20*s);
 ctx.fillStyle='#8a5a33';ctx.fillRect(x-18*s,y+12*s,36*s,9*s);
 for(var i=0;i<4;i++){ctx.fillStyle=i%2?awning:'#fff3d6';ctx.beginPath();
  ctx.moveTo(x-20*s+i*10*s,y-2*s);ctx.lineTo(x-15*s+i*10*s,y-14*s);
  ctx.lineTo(x-5*s+i*10*s,y-14*s);ctx.lineTo(x-10*s+i*10*s,y-2*s);ctx.closePath();ctx.fill();}
 ctx.fillStyle=goods;
 for(var g=0;g<3;g++){ctx.beginPath();
  ctx.ellipse(x-10*s+g*10*s,y+8*s,4.6*s,3.2*s,0,0,7);ctx.fill();}}

function barge(ctx,x,y,s,t){
 ctx.strokeStyle='rgba(230,250,255,0.75)';ctx.lineWidth=2.4*s;ctx.lineCap='round';
 ctx.beginPath();ctx.ellipse(x,y+17*s,34*s,6*s,0,0.1*Math.PI,0.9*Math.PI);ctx.stroke();
 ctx.fillStyle='#c75146';ctx.beginPath();
 ctx.moveTo(x-34*s,y+2*s);ctx.quadraticCurveTo(x,y+22*s,x+34*s,y+2*s);
 ctx.lineTo(x+26*s,y-6*s);ctx.lineTo(x-26*s,y-6*s);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e0a458';ctx.fillRect(x-28*s,y-9*s,56*s,5*s);
 ctx.fillStyle='#8a5a33';ctx.fillRect(x-24*s,y-22*s,20*s,14*s);
 ctx.fillStyle='#5a3a22';ctx.beginPath();
 ctx.moveTo(x-27*s,y-22*s);ctx.lineTo(x-14*s,y-31*s);ctx.lineTo(x-1*s,y-22*s);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffd166';ctx.fillRect(x-19*s,y-18*s,7*s,7*s);
 ctx.strokeStyle='#4a3220';ctx.lineWidth=3.4*s;ctx.beginPath();
 ctx.moveTo(x+12*s,y-6*s);ctx.lineTo(x+12*s,y-44*s);ctx.stroke();
 ctx.fillStyle='#fff3d6';ctx.beginPath();
 ctx.moveTo(x+15*s,y-42*s);ctx.lineTo(x+36*s,y-12*s);ctx.lineTo(x+15*s,y-10*s);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#e0a458';ctx.lineWidth=1.8*s;ctx.stroke();
 ctx.fillStyle='#1b9bd8';ctx.beginPath();ctx.arc(x+22*s,y-24*s,5.4*s,0,7);ctx.fill();
 var lg=ctx.createRadialGradient(x-32*s,y-14*s,1,x-32*s,y-14*s,13*s);
 lg.addColorStop(0,'rgba(255,230,160,0.95)');lg.addColorStop(1,'rgba(255,209,102,0)');
 ctx.fillStyle=lg;ctx.beginPath();ctx.arc(x-32*s,y-14*s,13*s,0,7);ctx.fill();
 ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(x-32*s,y-14*s,4.6*s,0,7);ctx.fill();}

function bee(ctx,x,y,s,t,ph){
 var by=y+Math.sin(t*5+ph)*2.4*s;
 ctx.fillStyle='#ffc93c';ctx.beginPath();ctx.ellipse(x,by,6*s,4.6*s,0,0,7);ctx.fill();
 ctx.fillStyle='#3a2a1a';ctx.fillRect(x-1.4*s,by-4.6*s,2.8*s,9.2*s);
 ctx.fillStyle='rgba(255,255,255,0.9)';ctx.beginPath();
 ctx.ellipse(x+1*s,by-6*s,4.6*s,2.6*s,-0.4,0,7);ctx.fill();}

function blossomTree(ctx,x,y,s){
 ctx.fillStyle='rgba(0,0,0,0.25)';ctx.beginPath();
 ctx.ellipse(x,y+4*s,17*s,4.4*s,0,0,7);ctx.fill();
 ctx.strokeStyle='#4a3220';ctx.lineWidth=5*s;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(x,y+4*s);ctx.quadraticCurveTo(x-2*s,y-14*s,x,y-26*s);ctx.stroke();
 ctx.lineWidth=3.4*s;ctx.beginPath();
 ctx.moveTo(x,y-18*s);ctx.lineTo(x-13*s,y-30*s);
 ctx.moveTo(x,y-20*s);ctx.lineTo(x+13*s,y-32*s);ctx.stroke();
 ctx.fillStyle='#f28bb4';
 [[0,-40,16],[-14,-30,11],[14,-30,11]].forEach(function(o){
  ctx.beginPath();ctx.arc(x+o[0]*s,y+o[1]*s,o[2]*s,0,7);ctx.fill();});
 ctx.fillStyle='#ffb3c8';
 [[-6,-46,9],[8,-38,8]].forEach(function(o){
  ctx.beginPath();ctx.arc(x+o[0]*s,y+o[1]*s,o[2]*s,0,7);ctx.fill();});
 ctx.fillStyle='#fff3d6';
 [[-12,-38],[4,-50],[15,-28]].forEach(function(o){
  ctx.beginPath();ctx.arc(x+o[0]*s,y+o[1]*s,2.4*s,0,7);ctx.fill();});}

function hive(ctx,x,y,s){
 ctx.fillStyle='rgba(0,0,0,0.25)';ctx.beginPath();
 ctx.ellipse(x,y+3*s,13*s,3.6*s,0,0,7);ctx.fill();
 for(var i=0;i<3;i++){var w=(22-i*4)*s;
  ctx.fillStyle=i%2?'#e0a458':'#f2c14e';ctx.beginPath();
  ctx.ellipse(x,y-(6+i*9)*s,w/2,6.4*s,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(122,82,30,0.7)';ctx.lineWidth=1.6*s;ctx.stroke();}
 ctx.fillStyle='#3a2a1a';ctx.beginPath();
 ctx.ellipse(x,y-6*s,3.6*s,2.6*s,0,0,7);ctx.fill();}

// kind: 'flood' | 'feed' | 'cinder' | 'undecided'. Draws inside the
// rounded rect (x,y,w,h); the caller owns frame, labels and caption.
HW.drawSluiceScene=function(ctx,x,y,w,h,kind,t,seed){
 var s=Math.min(w/190,h/104);
 ctx.save();
 ctx.beginPath();
 ctx.moveTo(x+12,y);ctx.arcTo(x+w,y,x+w,y+h,12);ctx.arcTo(x+w,y+h,x,y+h,12);
 ctx.arcTo(x,y+h,x,y,12);ctx.arcTo(x,y,x+w,y,12);ctx.closePath();ctx.clip();
 var sky=ctx.createLinearGradient(x,y,x,y+h);
 if(kind==='flood'){sky.addColorStop(0,'#123a52');sky.addColorStop(0.55,'#1b6a8e');sky.addColorStop(1,'#0d7ab8');}
 else if(kind==='feed'){sky.addColorStop(0,'#173d33');sky.addColorStop(0.55,'#2e6b4f');sky.addColorStop(1,'#3f7a3a');}
 else if(kind==='cinder'){sky.addColorStop(0,'#4a2418');sky.addColorStop(0.55,'#8a4a26');sky.addColorStop(1,'#dcc79e');}
 else{sky.addColorStop(0,'#2c3540');sky.addColorStop(0.6,'#46525e');sky.addColorStop(1,'#5b6672');}
 ctx.fillStyle=sky;ctx.fillRect(x,y,w,h);
 // sun / moon disc, position varies a little per sluice
 var sunX=x+w*(0.72+((seed||0)%3)*0.07),sunY=y+h*0.2;
 var sg=ctx.createRadialGradient(sunX,sunY,1,sunX,sunY,26*s);
 sg.addColorStop(0,kind==='cinder'?'rgba(255,170,80,0.95)':'rgba(255,240,190,0.9)');
 sg.addColorStop(1,'rgba(255,220,140,0)');
 ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sunX,sunY,26*s,0,7);ctx.fill();
 ctx.fillStyle=kind==='cinder'?'#ffb347':'#fff3d6';
 ctx.beginPath();ctx.arc(sunX,sunY,9*s,0,7);ctx.fill();
 // distant hills
 ctx.fillStyle='rgba(6,20,28,0.35)';ctx.beginPath();
 ctx.moveTo(x,y+h*0.62);
 ctx.quadraticCurveTo(x+w*0.24,y+h*0.3,x+w*0.5,y+h*0.56);
 ctx.quadraticCurveTo(x+w*0.76,y+h*0.32,x+w,y+h*0.58);
 ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();

 if(kind==='flood'){
  // port houses along the back shore
  var roofs=['#128cc4','#c75146','#4a90a4'];
  for(var i=0;i<3;i++){var hx=x+w*(0.13+i*0.17),hy=y+h*0.6;
   ctx.fillStyle='#e8dcc0';ctx.fillRect(hx-13*s,hy-16*s,26*s,18*s);
   ctx.fillStyle=roofs[i];ctx.beginPath();
   ctx.moveTo(hx-16*s,hy-16*s);ctx.lineTo(hx,hy-30*s);ctx.lineTo(hx+16*s,hy-16*s);
   ctx.closePath();ctx.fill();
   ctx.fillStyle='#ffd166';ctx.fillRect(hx-3.4*s,hy-11*s,6.8*s,8*s);}
  // lake foreground, one smooth gradient with sparkle
  var lake=ctx.createLinearGradient(x,y+h*0.6,x,y+h);
  lake.addColorStop(0,'#1896c6');lake.addColorStop(1,'#0a6aa8');
  ctx.fillStyle=lake;ctx.beginPath();
  ctx.moveTo(x,y+h);ctx.lineTo(x,y+h*0.68);
  ctx.quadraticCurveTo(x+w/2,y+h*0.58,x+w,y+h*0.68);
  ctx.lineTo(x+w,y+h);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.lineWidth=2.2*s;ctx.setLineDash([9*s,8*s]);
  ctx.beginPath();ctx.moveTo(x+4,y+h*0.685);
  ctx.quadraticCurveTo(x+w/2,y+h*0.59,x+w-4,y+h*0.685);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='rgba(210,245,255,0.6)';ctx.lineWidth=2*s;ctx.lineCap='round';
  [[0.16,0.9],[0.55,0.94],[0.82,0.88]].forEach(function(o){
   ctx.beginPath();ctx.moveTo(x+w*o[0],y+h*o[1]);
   ctx.quadraticCurveTo(x+w*o[0]+13*s,y+h*o[1]-4*s,x+w*o[0]+27*s,y+h*o[1]);ctx.stroke();});
  barge(ctx,x+w*0.34,y+h*0.8,s*1.05,t);
  // fish market on the right shore
  ctx.fillStyle='#8a5a33';ctx.fillRect(x+w*0.66,y+h*0.72,w*0.34,5*s);
  stall(ctx,x+w*0.78,y+h*0.56,s*0.92,'#ffc93c','#cfe8f2');
  stall(ctx,x+w*0.94,y+h*0.6,s*0.78,'#c75146','#ffe9a3');
 }else if(kind==='feed'){
  // meadow foreground
  var meadow=ctx.createLinearGradient(x,y+h*0.55,x,y+h);
  meadow.addColorStop(0,'#4c8a44');meadow.addColorStop(1,'#2e5c2e');
  ctx.fillStyle=meadow;ctx.beginPath();
  ctx.moveTo(x,y+h);ctx.lineTo(x,y+h*0.66);
  ctx.quadraticCurveTo(x+w/2,y+h*0.56,x+w,y+h*0.66);
  ctx.lineTo(x+w,y+h);ctx.closePath();ctx.fill();
  // river glint under the bridge
  ctx.fillStyle='#0d7ab8';ctx.beginPath();
  ctx.ellipse(x+w*0.42,y+h*0.94,w*0.3,h*0.09,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(210,245,255,0.7)';ctx.lineWidth=2*s;
  ctx.beginPath();ctx.moveTo(x+w*0.24,y+h*0.94);
  ctx.quadraticCurveTo(x+w*0.42,y+h*0.9,x+w*0.6,y+h*0.94);ctx.stroke();
  blossomTree(ctx,x+w*0.14,y+h*0.72,s*1.05);
  blossomTree(ctx,x+w*0.9,y+h*0.7,s*0.8);
  // root-bridge arc with planks and leaves
  ctx.strokeStyle='#5a3a22';ctx.lineWidth=9*s;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(x+w*0.2,y+h*0.86);
  ctx.quadraticCurveTo(x+w*0.44,y+h*0.42,x+w*0.68,y+h*0.86);ctx.stroke();
  ctx.strokeStyle='#8a5a33';ctx.lineWidth=5*s;ctx.beginPath();
  ctx.moveTo(x+w*0.2,y+h*0.9);
  ctx.quadraticCurveTo(x+w*0.44,y+h*0.5,x+w*0.68,y+h*0.9);ctx.stroke();
  for(var p=0;p<6;p++){var u=p/5;
   var px2=x+w*(0.23+u*0.42),py2=y+h*(0.8-Math.sin(u*Math.PI)*0.21);
   ctx.fillStyle=p%2?'#b07a45':'#9a6838';
   ctx.fillRect(px2-6*s,py2-3.4*s,12*s,7*s);}
  ctx.fillStyle='#7fb069';
  [[0.3,0.6],[0.44,0.52],[0.58,0.6]].forEach(function(o){
   ctx.beginPath();ctx.arc(x+w*o[0],y+h*o[1],7*s,0,7);ctx.fill();});
  ctx.fillStyle='#ffb3c8';ctx.beginPath();
  ctx.arc(x+w*0.44,y+h*0.47,4.6*s,0,7);ctx.fill();
  // bee market right
  hive(ctx,x+w*0.8,y+h*0.88,s*1.05);
  hive(ctx,x+w*0.93,y+h*0.9,s*0.8);
  stall(ctx,x+w*0.68,y+h*0.72,s*0.72,'#2ee6a8','#ffc93c');
  bee(ctx,x+w*0.76,y+h*0.42,s,t,0);
  bee(ctx,x+w*0.88,y+h*0.34,s*0.85,t,2.1);
  bee(ctx,x+w*0.6,y+h*0.3,s*0.75,t,4.2);
 }else if(kind==='cinder'){
  // dry salt flat + orange causeway + dam wall
  ctx.fillStyle='#f4ecd8';ctx.beginPath();
  ctx.moveTo(x,y+h);ctx.lineTo(x,y+h*0.7);
  ctx.quadraticCurveTo(x+w/2,y+h*0.6,x+w,y+h*0.7);
  ctx.lineTo(x+w,y+h);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(170,145,100,0.75)';ctx.lineWidth=1.8*s;
  [[0.1,0.84,0.3,0.9],[0.55,0.8,0.78,0.88],[0.3,0.94,0.52,0.9]].forEach(function(l){
   ctx.beginPath();ctx.moveTo(x+w*l[0],y+h*l[1]);
   ctx.lineTo(x+w*l[2],y+h*l[3]);ctx.stroke();});
  ctx.strokeStyle='#b07a45';ctx.lineWidth=15*s;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(x-4,y+h*0.88);ctx.quadraticCurveTo(x+w/2,y+h*0.74,x+w+4,y+h*0.86);ctx.stroke();
  ctx.strokeStyle='#e8c890';ctx.lineWidth=9*s;ctx.beginPath();
  ctx.moveTo(x-4,y+h*0.88);ctx.quadraticCurveTo(x+w/2,y+h*0.74,x+w+4,y+h*0.86);ctx.stroke();
  ctx.strokeStyle='rgba(122,82,30,0.8)';ctx.lineWidth=2.2*s;ctx.setLineDash([5*s,8*s]);
  ctx.beginPath();ctx.moveTo(x-4,y+h*0.88);
  ctx.quadraticCurveTo(x+w/2,y+h*0.74,x+w+4,y+h*0.86);ctx.stroke();ctx.setLineDash([]);
  // dam wall left with flame mark
  ctx.fillStyle='#5b6672';ctx.fillRect(x+w*0.08,y+h*0.34,w*0.2,h*0.42);
  ctx.fillStyle='#7d8894';ctx.fillRect(x+w*0.05,y+h*0.3,w*0.26,h*0.09);
  ctx.fillStyle='rgba(255,255,255,0.16)';
  [0.46,0.58].forEach(function(o){ctx.fillRect(x+w*0.08,y+h*o,w*0.2,2.4*s);});
  ctx.fillStyle='#ff8c42';ctx.beginPath();
  var fx=x+w*0.18,fy=y+h*0.55;
  ctx.moveTo(fx,fy-13*s);ctx.quadraticCurveTo(fx+10*s,fy,fx+6*s,fy+9*s);
  ctx.quadraticCurveTo(fx,fy+13*s,fx-6*s,fy+9*s);
  ctx.quadraticCurveTo(fx-10*s,fy,fx,fy-13*s);ctx.fill();
  ctx.fillStyle='#ffc93c';ctx.beginPath();
  ctx.ellipse(fx,fy+4*s,3.6*s,5.4*s,0,0,7);ctx.fill();
  // salt crystals + treasure glint
  [[0.48,0.66],[0.62,0.6],[0.86,0.68]].forEach(function(o,i){
   var cx2=x+w*o[0],cy2=y+h*o[1],r=(9-i*1.6)*s;
   ctx.fillStyle='rgba(255,255,255,0.92)';ctx.beginPath();
   ctx.moveTo(cx2-r,cy2+r*0.7);ctx.lineTo(cx2,cy2-r);ctx.lineTo(cx2+r,cy2+r*0.7);
   ctx.closePath();ctx.fill();
   ctx.fillStyle='rgba(170,210,230,0.8)';ctx.beginPath();
   ctx.moveTo(cx2,cy2-r);ctx.lineTo(cx2+r,cy2+r*0.7);ctx.lineTo(cx2,cy2+r*0.7);
   ctx.closePath();ctx.fill();});
  ctx.fillStyle='#ffc93c';ctx.save();
  ctx.translate(x+w*0.72,y+h*0.82);ctx.rotate(Math.PI/4);
  ctx.fillRect(-5.4*s,-5.4*s,10.8*s,10.8*s);ctx.restore();
 }else{
  // undecided: both branches ghosted, split by a dashed centre line
  ctx.globalAlpha=0.55;
  ctx.fillStyle='#1896c6';ctx.beginPath();
  ctx.moveTo(x,y+h);ctx.lineTo(x,y+h*0.7);
  ctx.quadraticCurveTo(x+w*0.25,y+h*0.6,x+w*0.5,y+h*0.7);
  ctx.lineTo(x+w*0.5,y+h);ctx.closePath();ctx.fill();
  ctx.fillStyle='#4c8a44';ctx.beginPath();
  ctx.moveTo(x+w*0.5,y+h);ctx.lineTo(x+w*0.5,y+h*0.7);
  ctx.quadraticCurveTo(x+w*0.75,y+h*0.6,x+w,y+h*0.7);
  ctx.lineTo(x+w,y+h);ctx.closePath();ctx.fill();
  barge(ctx,x+w*0.25,y+h*0.82,s*0.85,t);
  ctx.strokeStyle='#8a5a33';ctx.lineWidth=7*s;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(x+w*0.58,y+h*0.88);
  ctx.quadraticCurveTo(x+w*0.76,y+h*0.5,x+w*0.94,y+h*0.88);ctx.stroke();
  ctx.fillStyle='#ffb3c8';
  [[0.66,0.62],[0.76,0.55],[0.86,0.62]].forEach(function(o){
   ctx.beginPath();ctx.arc(x+w*o[0],y+h*o[1],6*s,0,7);ctx.fill();});
  ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.lineWidth=2.4*s;ctx.setLineDash([6*s,6*s]);
  ctx.beginPath();ctx.moveTo(x+w/2,y+8*s);ctx.lineTo(x+w/2,y+h-8*s);ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(x+w/2,y+h*0.34,13*s,0,7);ctx.fill();
  ctx.strokeStyle='#08222e';ctx.lineWidth=2.4*s;ctx.stroke();
  HW.txt(ctx,'?',x+w/2,y+h*0.345,17*s,'#08222e','center',900);
 }
 ctx.restore();};

// Route-end vignette panel with caption, centred on (cx,cy).
HW.drawDestination=function(ctx,kind,cx,cy,t){
 var w=196,h=112,x=cx-w/2,y=cy-h/2;
 ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();
 ctx.ellipse(cx,cy+h/2+6,w*0.44,9,0,0,7);ctx.fill();
 HW.drawSluiceScene(ctx,x,y,w,h,kind,t,kind==='flood'?0:1);
 HW.box(ctx,x,y,w,h,12,null,kind==='flood'?'#ffc93c':'#2ee6a8',3.4);
 var label=kind==='flood'?'BARGE + FISH MARKET':'ROOT-BRIDGE + BEE MARKET';
 ctx.font='900 13px system-ui, sans-serif';
 var lw=ctx.measureText(label).width+22;
 HW.box(ctx,cx-lw/2,y+h-24,lw,21,8,'rgba(6,24,32,0.88)',
  kind==='flood'?'#ffc93c':'#2ee6a8',1.8);
 HW.txt(ctx,label,cx,y+h-13.5,13,'#ffffff','center',900);};
})(typeof window!=='undefined'?window:globalThis);
