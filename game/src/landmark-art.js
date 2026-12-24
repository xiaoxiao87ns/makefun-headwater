(function(root){'use strict';var HW=root.HW=root.HW||{};

// Nine distinct horizon landmarks + per-biome ground texture, shared by the
// cover horizon band, the map screen and the codex vignettes so every
// region reads as its own place instead of a repeated silhouette.
function poly(ctx,pts,fill){ctx.fillStyle=fill;ctx.beginPath();
 ctx.moveTo(pts[0][0],pts[0][1]);
 for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
 ctx.closePath();ctx.fill();}
function circ(ctx,x,y,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
function ell(ctx,x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();}
function line(ctx,x1,y1,x2,y2,color,w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function pine(ctx,x,y,s,color){ctx.fillStyle='#3a2a1a';ctx.fillRect(x-2*s,y-8*s,4*s,9*s);
 poly(ctx,[[x-13*s,y-6*s],[x,y-34*s],[x+13*s,y-6*s]],color);
 poly(ctx,[[x-10*s,y-18*s],[x,y-42*s],[x+10*s,y-18*s]],color);}
function reed(ctx,x,y,s,color){ctx.strokeStyle=color;ctx.lineWidth=2.4*s;ctx.lineCap='round';
 for(var i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(x+i*4*s,y);
  ctx.quadraticCurveTo(x+i*5*s,y-16*s,x+i*7*s,y-26*s-Math.abs(i)*-3*s);ctx.stroke();}
 circ(ctx,x,y-27*s,2.6*s,'#8a5a33');}
HW.landmarkPine=pine;HW.landmarkReed=reed;

// Draw landmark idx centred at x, standing on baseline y, height ~s*100.
HW.drawLandmark=function(ctx,idx,x,y,s,t){
 t=t||0;var reg=HW.REGIONS[idx];
 ell(ctx,x,y+4*s,52*s,9*s,'rgba(0,0,0,0.28)');
 if(idx===0){ // Mirror Spire: pale crystal over a still pine lake
  poly(ctx,[[x-58*s,y],[x-20*s,y-26*s],[x+24*s,y-26*s],[x+58*s,y]],'#17402f');
  pine(ctx,x-44*s,y-8*s,0.8*s,'#0f3527');pine(ctx,x+46*s,y-6*s,0.65*s,'#0f3527');
  poly(ctx,[[x-13*s,y-20*s],[x-4*s,y-96*s],[x+6*s,y-104*s],[x+15*s,y-20*s]],'#bfeee2');
  poly(ctx,[[x-4*s,y-96*s],[x+6*s,y-104*s],[x+15*s,y-20*s],[x+2*s,y-20*s]],'#7fd8c4');
  poly(ctx,[[x-13*s,y-20*s],[x-4*s,y-96*s],[x-1*s,y-20*s]],'#e6fff6');
  circ(ctx,x+3*s,y-104*s,5*s,'#ffffff');
  line(ctx,x-30*s,y+8*s,x+30*s,y+8*s,'rgba(127,227,192,0.8)',3*s);
  line(ctx,x-18*s,y+15*s,x+20*s,y+15*s,'rgba(127,227,192,0.45)',2.4*s);
 }else if(idx===1){ // Cloud Stair: gold terraces climbing into cloud
  var cols=['#7fae4c','#93bd55','#a9c95e','#c2d66b','#dccf7a'];
  for(var i=0;i<5;i++){var w=(104-i*17)*s,yy=y-i*15*s;
   ctx.fillStyle=cols[i];ctx.fillRect(x-w/2,yy-15*s,w,15*s);
   ctx.fillStyle='rgba(90,60,25,0.55)';ctx.fillRect(x-w/2,yy-3*s,w,3*s);
   ctx.strokeStyle='rgba(255,240,180,0.75)';ctx.lineWidth=2*s;
   for(var r2=0;r2<4;r2++){ctx.beginPath();
    ctx.moveTo(x-w/2+8*s,yy-11*s+r2*0);ctx.lineTo(x+w/2-8*s,yy-11*s);ctx.stroke();break;}}
  ell(ctx,x-30*s,y-92*s,30*s,13*s,'rgba(255,255,255,0.92)');
  ell(ctx,x+16*s,y-100*s,36*s,15*s,'rgba(255,255,255,0.95)');
  ell(ctx,x+44*s,y-86*s,24*s,11*s,'rgba(240,248,255,0.9)');
  circ(ctx,x,y-80*s,6*s,'#ffe9a3');
 }else if(idx===2){ // Aurora Arch: stone arch under ribbons of light
  ctx.strokeStyle='rgba(80,255,190,0.75)';ctx.lineWidth=9*s;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x-64*s,y-88*s);
  ctx.quadraticCurveTo(x-10*s,y-122*s,x+58*s,y-94*s);ctx.stroke();
  ctx.strokeStyle='rgba(170,120,255,0.55)';ctx.lineWidth=7*s;
  ctx.beginPath();ctx.moveTo(x-58*s,y-72*s);
  ctx.quadraticCurveTo(x,y-104*s,x+62*s,y-78*s);ctx.stroke();
  for(var st=0;st<9;st++)circ(ctx,x-56*s+HW.hash(st,idx,4)*112*s,
   y-108*s+HW.hash(idx,st,6)*36*s,1.8*s,'#ffffff');
  poly(ctx,[[x-40*s,y],[x-34*s,y-66*s],[x-16*s,y-66*s],[x-14*s,y]],'#4a6b84');
  poly(ctx,[[x+14*s,y],[x+16*s,y-66*s],[x+34*s,y-66*s],[x+40*s,y]],'#3d5c74');
  ctx.strokeStyle='#5d82a0';ctx.lineWidth=15*s;
  ctx.beginPath();ctx.arc(x,y-62*s,26*s,Math.PI,0);ctx.stroke();
  ctx.strokeStyle='#e8f4ff';ctx.lineWidth=5*s;
  ctx.beginPath();ctx.arc(x,y-66*s,26*s,Math.PI,0);ctx.stroke();
  ell(ctx,x,y+2*s,58*s,8*s,'rgba(232,244,255,0.85)');
  pine(ctx,x-54*s,y,0.7*s,'#16303f');pine(ctx,x+56*s,y,0.6*s,'#16303f');
 }else if(idx===3){ // Grandmother Tree: vast pink canopy, roots, bees
  ctx.strokeStyle='#5a3a22';ctx.lineCap='round';
  ctx.lineWidth=13*s;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-4*s,y-34*s,x-2*s,y-58*s);ctx.stroke();
  ctx.lineWidth=7*s;
  [[-34,-78],[-14,-88],[18,-86],[38,-72]].forEach(function(b){
   ctx.beginPath();ctx.moveTo(x-2*s,y-54*s);
   ctx.quadraticCurveTo(x+b[0]*0.5*s,y-66*s,x+b[0]*s,y+b[1]*s);ctx.stroke();});
  ctx.lineWidth=6*s;
  [[-40,2],[-18,6],[20,6],[42,2]].forEach(function(b){
   ctx.beginPath();ctx.moveTo(x,y-4*s);ctx.quadraticCurveTo(x+b[0]*0.6*s,y+2*s,x+b[0]*s,y+b[1]*s);ctx.stroke();});
  [[0,-96,34],[-38,-80,24],[38,-80,24],[-18,-104,22],[20,-106,22]].forEach(function(c,i){
   circ(ctx,x+c[0]*s,y+c[1]*s,c[2]*s,i%2?'#f28bb4':'#ffb3c8');});
  [[-24,-92],[8,-112],[30,-84],[-2,-78]].forEach(function(c){
   circ(ctx,x+c[0]*s,y+c[1]*s,4.5*s,'#fff3d6');});
  for(var bee=0;bee<3;bee++){var bx=x+(44+bee*9)*s,by=y-(58+bee*13)*s+Math.sin(t*4+bee)*3*s;
   ell(ctx,bx,by,6*s,4.4*s,'#ffc93c');line(ctx,bx-1*s,by-4*s,bx-1*s,by+4*s,'#3a2a1a',2.4*s);
   ell(ctx,bx+1*s,by-6*s,4.6*s,2.6*s,'rgba(255,255,255,0.85)');}
 }else if(idx===4){ // Fen Lighthouse: striped tower, sweeping beam, reeds
  var beam=0.5+0.16*Math.sin(t*0.9);
  ctx.fillStyle='rgba(255,209,102,0.30)';ctx.beginPath();
  ctx.moveTo(x,y-88*s);ctx.lineTo(x+118*s,y-(88+52*beam)*s);
  ctx.lineTo(x+118*s,y-(88-30*beam)*s);ctx.closePath();ctx.fill();
  poly(ctx,[[x-17*s,y],[x-11*s,y-80*s],[x+11*s,y-80*s],[x+17*s,y]],'#f4ecd8');
  ctx.fillStyle='#c75146';
  ctx.fillRect(x-14.5*s,y-34*s,29*s,13*s);ctx.fillRect(x-12.5*s,y-62*s,25*s,12*s);
  ctx.fillStyle='#274d3d';ctx.fillRect(x-15*s,y-92*s,30*s,13*s);
  var glow=ctx.createRadialGradient(x,y-86*s,2,x,y-86*s,30*s);
  glow.addColorStop(0,'rgba(255,240,180,0.95)');glow.addColorStop(1,'rgba(255,209,102,0)');
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y-86*s,30*s,0,7);ctx.fill();
  circ(ctx,x,y-86*s,8*s,'#ffe9a3');
  poly(ctx,[[x-18*s,y-92*s],[x,y-110*s],[x+18*s,y-92*s]],'#173d2e');
  ctx.fillStyle='#3a2a1a';ctx.fillRect(x-6*s,y-20*s,12*s,20*s);
  reed(ctx,x-44*s,y+2*s,0.9*s,'#2e7d5b');reed(ctx,x+42*s,y+2*s,0.75*s,'#2e7d5b');
  circ(ctx,x-30*s,y-30*s,4*s,'#ffd166');circ(ctx,x+32*s,y-44*s,3.4*s,'#ffd166');
 }else if(idx===5){ // Ember Chimney: cracked rock stack, smoke, lava
  poly(ctx,[[x-34*s,y],[x-20*s,y-84*s],[x-6*s,y-96*s],[x+16*s,y-88*s],[x+34*s,y]],'#3d2a20');
  poly(ctx,[[x-20*s,y-84*s],[x-6*s,y-96*s],[x+2*s,y-40*s],[x-12*s,y-30*s]],'#57402e');
  ell(ctx,x+2*s,y-94*s,17*s,6*s,'#ff8c42');ell(ctx,x+2*s,y-95*s,10*s,3.6*s,'#ffc93c');
  ctx.strokeStyle='#ff8c42';ctx.lineWidth=3.4*s;ctx.lineCap='round';
  [[-14,-70,-6,-44,-16,-16],[10,-76,4,-48,14,-20],[0,-88,-2,-60,6,-34]].forEach(function(c){
   ctx.beginPath();ctx.moveTo(x+c[0]*s,y+c[1]*s);ctx.lineTo(x+c[2]*s,y+c[3]*s);
   ctx.lineTo(x+c[4]*s,y+c[5]*s);ctx.stroke();});
  ell(ctx,x+10*s,y-112*s,15*s,9*s,'rgba(200,190,185,0.75)');
  ell(ctx,x+26*s,y-126*s,20*s,11*s,'rgba(200,190,185,0.55)');
  ell(ctx,x+46*s,y-136*s,24*s,12*s,'rgba(200,190,185,0.38)');
  poly(ctx,[[x-58*s,y],[x-44*s,y-30*s],[x-30*s,y]],'#2e2018');
  poly(ctx,[[x+34*s,y],[x+48*s,y-24*s],[x+60*s,y]],'#2e2018');
  for(var em=0;em<6;em++)circ(ctx,x-30*s+HW.hash(em,idx,9)*66*s,
   y-14*s-HW.hash(idx,em,3)*46*s,2.2*s,'#ffb347');
 }else if(idx===6){ // Delta Wheel: great waterwheel among reeds
  ctx.strokeStyle='#6b4423';ctx.lineWidth=8*s;
  ctx.beginPath();ctx.arc(x,y-46*s,40*s,0,7);ctx.stroke();
  ctx.strokeStyle='#8a5a33';ctx.lineWidth=5*s;
  ctx.beginPath();ctx.arc(x,y-46*s,27*s,0,7);ctx.stroke();
  for(var sp=0;sp<8;sp++){var a=sp*Math.PI/4+t*0.25;
   line(ctx,x,y-46*s,x+Math.cos(a)*40*s,y-46*s+Math.sin(a)*40*s,'#6b4423',5*s);
   ctx.save();ctx.translate(x+Math.cos(a)*40*s,y-46*s+Math.sin(a)*40*s);ctx.rotate(a);
   ctx.fillStyle='#a9743f';ctx.fillRect(-4*s,-11*s,8*s,22*s);ctx.restore();}
  circ(ctx,x,y-46*s,9*s,'#4a3220');circ(ctx,x,y-46*s,4*s,'#ffd166');
  poly(ctx,[[x-30*s,y],[x-4*s,y-46*s],[x+6*s,y-46*s],[x+16*s,y]],'rgba(58,42,26,0.9)');
  ctx.strokeStyle='rgba(120,225,255,0.85)';ctx.lineWidth=3.4*s;
  ctx.beginPath();ctx.moveTo(x-62*s,y+4*s);
  ctx.quadraticCurveTo(x,y-6*s,x+62*s,y+4*s);ctx.stroke();
  reed(ctx,x-54*s,y+2*s,1*s,'#2e8a63');reed(ctx,x+56*s,y+2*s,0.85*s,'#2e8a63');
 }else if(idx===7){ // Sunken Bell: gold bell half under shining water
  ctx.strokeStyle='#4a3220';ctx.lineWidth=6*s;
  line(ctx,x-44*s,y-6*s,x-44*s,y-78*s,'#4a3220',7*s);
  line(ctx,x+44*s,y-6*s,x+44*s,y-78*s,'#4a3220',7*s);
  line(ctx,x-52*s,y-78*s,x+52*s,y-78*s,'#5a3a22',8*s);
  line(ctx,x,y-78*s,x,y-58*s,'#d9c9a3',3*s);
  var bg=ctx.createLinearGradient(x-30*s,y-60*s,x+30*s,y);
  bg.addColorStop(0,'#ffe9a3');bg.addColorStop(0.55,'#e0a458');bg.addColorStop(1,'#9a6428');
  ctx.fillStyle=bg;ctx.beginPath();
  ctx.moveTo(x-12*s,y-58*s);ctx.quadraticCurveTo(x-30*s,y-44*s,x-32*s,y-12*s);
  ctx.lineTo(x+32*s,y-12*s);ctx.quadraticCurveTo(x+30*s,y-44*s,x+12*s,y-58*s);
  ctx.quadraticCurveTo(x,y-66*s,x-12*s,y-58*s);ctx.fill();
  ctx.fillStyle='#fff3d6';ctx.fillRect(x-32*s,y-17*s,64*s,6*s);
  circ(ctx,x,y-62*s,6*s,'#c98a3a');
  ctx.strokeStyle='rgba(160,230,255,0.9)';ctx.lineWidth=3.4*s;
  [46,64,82].forEach(function(rw,i){ctx.beginPath();
   ctx.ellipse(x,y+2*s,rw*s,(10+i*4)*s,0,0.12*Math.PI,0.88*Math.PI);ctx.stroke();});
  ell(ctx,x-52*s,y+6*s,13*s,5*s,'#3d8a63');ell(ctx,x+54*s,y+8*s,11*s,4.4*s,'#3d8a63');
  circ(ctx,x-50*s,y+2*s,3.6*s,'#ffb3c8');
 }else{ // Salt Obelisk: white monolith over glittering salt pans
  circ(ctx,x+42*s,y-92*s,17*s,'#ffd166');
  circ(ctx,x+42*s,y-92*s,24*s,'rgba(255,209,102,0.28)');
  poly(ctx,[[x-13*s,y],[x-8*s,y-88*s],[x,y-106*s],[x+9*s,y-88*s],[x+14*s,y]],'#f7f1de');
  poly(ctx,[[x,y-106*s],[x+9*s,y-88*s],[x+14*s,y],[x+2*s,y]],'#ddd2b4');
  line(ctx,x-3*s,y-70*s,x+4*s,y-70*s,'#b8a67e',3*s);
  line(ctx,x-4*s,y-46*s,x+5*s,y-46*s,'#b8a67e',3*s);
  circ(ctx,x,y-84*s,4.4*s,'#e0a458');
  [[-62,-4],[-30,4],[26,4],[58,-4]].forEach(function(p){
   poly(ctx,[[x+(p[0]-22)*s,y+p[1]*s],[x+p[0]*s,y+(p[1]-8)*s],
    [x+(p[0]+22)*s,y+p[1]*s],[x+p[0]*s,y+(p[1]+7)*s]],'rgba(255,250,235,0.9)');});
  ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2*s;
  [[-44,-22],[36,-30],[-20,-40]].forEach(function(p){
   line(ctx,x+p[0]*s-6*s,y+p[1]*s,x+p[0]*s+6*s,y+p[1]*s,'rgba(255,255,255,0.9)',2*s);
   line(ctx,x+p[0]*s,y+p[1]*s-6*s,x+p[0]*s,y+p[1]*s+6*s,'rgba(255,255,255,0.9)',2*s);});
 }
};

// Deterministic biome ground texture inside a rect (caller clips if needed).
HW.drawBiomeTexture=function(ctx,idx,x,y,w,h,seed,density){
 var reg=HW.REGIONS[idx],n=Math.round((density||1)*26),i,h1,h2,px,py;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 for(i=0;i<n;i++){h1=HW.hash(seed+i,idx*7+1,11);h2=HW.hash(idx*3+2,seed+i,13);
  px=x+h1*w;py=y+h2*h;
  if(idx===0){pine(ctx,px,py,0.34+h1*0.22,'rgba(10,44,32,0.8)');}
  else if(idx===1){ctx.strokeStyle='rgba(255,233,163,0.5)';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(px-26,py);ctx.quadraticCurveTo(px,py-7,px+26,py);ctx.stroke();
   ctx.strokeStyle='rgba(70,100,40,0.6)';ctx.beginPath();
   ctx.moveTo(px-26,py+6);ctx.quadraticCurveTo(px,py,px+26,py+6);ctx.stroke();}
  else if(idx===2){circ(ctx,px,py,2+h1*3,'rgba(240,248,255,0.8)');
   if(i%4===0)line(ctx,px-14,py,px+12,py-6,'rgba(190,230,255,0.45)',2);}
  else if(idx===3){circ(ctx,px,py,6+h1*5,'rgba(255,179,200,0.75)');
   circ(ctx,px+8,py+5,4,'rgba(244,160,190,0.7)');
   if(i%3===0)circ(ctx,px-10,py+8,4.5,'rgba(160,150,130,0.8)');}
  else if(idx===4){reed(ctx,px,py,0.5+h1*0.3,'rgba(46,140,100,0.85)');
   if(i%4===0)circ(ctx,px+12,py-20,3.4,'rgba(255,209,102,0.95)');}
  else if(idx===5){ctx.strokeStyle='rgba(255,140,66,0.75)';ctx.lineWidth=2.4;
   ctx.beginPath();ctx.moveTo(px-16,py);ctx.lineTo(px-4,py-6);ctx.lineTo(px+8,py+2);
   ctx.lineTo(px+18,py-5);ctx.stroke();
   if(i%3===0)poly(ctx,[[px-8,py+12],[px,py+2],[px+9,py+12]],'rgba(40,26,20,0.85)');}
  else if(idx===6){reed(ctx,px,py,0.55+h1*0.3,'rgba(60,170,115,0.9)');
   if(i%4===0){ctx.strokeStyle='rgba(90,210,240,0.5)';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(px-24,py+12);ctx.quadraticCurveTo(px,py+4,px+24,py+12);ctx.stroke();}}
  else if(idx===7){ctx.strokeStyle='rgba(150,225,255,0.55)';ctx.lineWidth=3;
   ctx.beginPath();ctx.ellipse(px,py,16+h1*12,5,0,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
   if(i%4===0)ell(ctx,px+14,py+8,8,3.4,'rgba(70,160,110,0.9)');}
  else{poly(ctx,[[px-18,py],[px,py-7],[px+18,py],[px,py+7]],'rgba(255,250,235,0.55)');
   ctx.strokeStyle='rgba(190,165,115,0.6)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(px-20,py+12);ctx.quadraticCurveTo(px,py+6,px+20,py+12);ctx.stroke();}}
 ctx.restore();};

// Cover horizon: sky, two ridge layers and the current region landmark
// standing on the far shore, pulling the eye forward over the playfield.
HW.drawHorizon=function(ctx,state,t){
 var idx=HW.regionAt(state.player.x,state.player.y),reg=HW.REGIONS[idx];
 var sky=ctx.createLinearGradient(0,0,0,178);
 sky.addColorStop(0,reg.sky);sky.addColorStop(0.62,'#17506b');
 sky.addColorStop(1,'rgba(38,110,130,0.92)');
 ctx.fillStyle=sky;ctx.fillRect(0,0,1280,178);
 // sun / moon glow + birds
 var sg=ctx.createRadialGradient(940,54,4,940,54,86);
 sg.addColorStop(0,'rgba(255,236,180,0.95)');sg.addColorStop(1,'rgba(255,209,102,0)');
 ctx.fillStyle=sg;ctx.beginPath();ctx.arc(940,54,86,0,7);ctx.fill();
 circ(ctx,940,54,24,'#ffe9a3');
 ctx.strokeStyle='rgba(10,34,44,0.8)';ctx.lineWidth=3;ctx.lineCap='round';
 for(var b=0;b<5;b++){var bx=470+b*64+Math.sin(t*0.7+b)*8,by=52+((b*23)%34);
  var flap=Math.sin(t*5+b*1.7)*5;
  ctx.beginPath();ctx.moveTo(bx-13,by-flap);ctx.quadraticCurveTo(bx,by+4,bx+13,by-flap);ctx.stroke();}
 if(idx===2){ctx.strokeStyle='rgba(80,255,190,0.6)';ctx.lineWidth=13;
  ctx.beginPath();ctx.moveTo(60,66);ctx.quadraticCurveTo(640,-14,1240,58);ctx.stroke();
  ctx.strokeStyle='rgba(170,120,255,0.4)';ctx.lineWidth=9;
  ctx.beginPath();ctx.moveTo(60,92);ctx.quadraticCurveTo(640,16,1240,86);ctx.stroke();}
 // far ridge
 ctx.fillStyle='rgba(24,74,92,0.88)';ctx.beginPath();ctx.moveTo(0,178);
 var peaks=[[0,150],[90,104],[170,140],[265,88],[355,132],[455,98],[545,138],
  [650,92],[745,134],[845,104],[935,140],[1035,96],[1135,136],[1220,110],[1280,142]];
 peaks.forEach(function(p){ctx.lineTo(p[0],p[1]);});
 ctx.lineTo(1280,178);ctx.closePath();ctx.fill();
 // snow / light caps on the tallest far peaks
 ctx.fillStyle='rgba(240,248,255,0.85)';
 [[265,88],[650,92],[1035,96]].forEach(function(p){
  poly(ctx,[[p[0]-17,p[1]+17],[p[0],p[1]],[p[0]+17,p[1]+17],[p[0]+5,p[1]+11],[p[0]-4,p[1]+15]],'rgba(240,248,255,0.85)');});
 // near ridge, darker, wavy shore line
 ctx.fillStyle='rgba(13,52,52,0.96)';ctx.beginPath();ctx.moveTo(0,190);
 var near=[[0,168],[120,140],[240,166],[380,136],[520,164],[660,140],
  [800,166],[940,142],[1080,168],[1200,146],[1280,164]];
 near.forEach(function(p){ctx.lineTo(p[0],p[1]);});
 ctx.lineTo(1280,190);ctx.closePath();ctx.fill();
 // pine fringe along the near ridge
 for(var px2=18;px2<1280;px2+=46){var ph=HW.hash(px2,idx,21);
  pine(ctx,px2,176-ph*22,0.42+ph*0.3,'rgba(8,38,34,0.95)');}
 // the region landmark on the far shore, right of the Cinder banner
 HW.drawLandmark(ctx,idx,940,176,0.92,t);
 ctx.font='900 14px system-ui, sans-serif';ctx.textAlign='center';
 ctx.strokeStyle='rgba(6,24,32,0.9)';ctx.lineWidth=5;
 ctx.strokeText(reg.landmark.toUpperCase(),940,196);
 HW.txt(ctx,reg.landmark.toUpperCase(),940,196,14,reg.accent,'center',900);
 // shore foam where ridge meets the playfield water/land
 ctx.strokeStyle='rgba(220,250,255,0.55)';ctx.lineWidth=3;ctx.setLineDash([16,12]);
 ctx.beginPath();ctx.moveTo(0,188);
 ctx.quadraticCurveTo(320,178,640,188);ctx.quadraticCurveTo(960,198,1280,186);
 ctx.stroke();ctx.setLineDash([]);};
})(typeof window!=='undefined'?window:globalThis);
