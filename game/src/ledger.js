(function(root){'use strict';var HW=root.HW=root.HW||{};

// The ledger is a consequence diorama, not a scorecard: the top half is
// a valley panorama where all 12 sluices appear as mini scenes coloured
// by their real state (flooded ports, fed gardens, Cinder causeways,
// undecided with both branches ghosted), each named. Compact stats and
// the journey arithmetic sit underneath.
HW.drawLedger=function(ctx,state,t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'WARDEN\'S LEDGER',640,40,42,'#ffffff','center',900);
 HW.txt(ctx,'the valley you shaped - every sluice, as it stands now',640,74,18,'#8fe3ff','center',700);

 // ---- panorama strip ----
 var px=36,py=92,pw=1208,ph=336;
 ctx.save();
 ctx.beginPath();
 ctx.moveTo(px+18,py);ctx.arcTo(px+pw,py,px+pw,py+ph,18);
 ctx.arcTo(px+pw,py+ph,px,py+ph,18);ctx.arcTo(px,py+ph,px,py,18);
 ctx.arcTo(px,py,px+pw,py,18);ctx.closePath();ctx.clip();
 var sky=ctx.createLinearGradient(px,py,px,py+ph);
 sky.addColorStop(0,'#0d2b3d');sky.addColorStop(0.5,'#17455a');sky.addColorStop(1,'#1d4a38');
 ctx.fillStyle=sky;ctx.fillRect(px,py,pw,ph);
 ctx.fillStyle='rgba(6,20,28,0.55)';ctx.beginPath();
 ctx.moveTo(px,py+ph);
 [0.04,0.16,0.3,0.44,0.58,0.72,0.86,0.97].forEach(function(u,i){
  ctx.lineTo(px+pw*u,py+34+((i*37)%46));ctx.lineTo(px+pw*(u+0.07),py+ph);});
 ctx.closePath();ctx.fill();
 // one river ribbon winding through the whole valley, behind the scenes
 function ribbon(width,style,dash){
  ctx.strokeStyle=style;ctx.lineWidth=width;ctx.lineCap='round';
  if(dash)ctx.setLineDash(dash);
  ctx.beginPath();
  for(var i=0;i<=40;i++){var u=i/40;
   var rx=px+u*pw,ry=py+ph/2+Math.sin(u*Math.PI*3.2)*26;
   if(i===0)ctx.moveTo(rx,ry);else ctx.lineTo(rx,ry);}
  ctx.stroke();ctx.setLineDash([]);}
 ribbon(30,'rgba(232,205,155,0.5)');
 ribbon(21,'#0d7ab8');
 ribbon(11,'#1896c6');
 ribbon(3.4,'rgba(230,250,255,0.85)',[13,15]);
 ctx.restore();
 HW.box(ctx,px,py,pw,ph,18,null,'#ffd166',3);

 // 12 mini scenes, 6 x 2, truthful to state
 var cw=188,ch=148,gx=8,gy=10;
 var x0=px+(pw-(cw*6+gx*5))/2,y0=py+(ph-(ch*2+gy))/2;
 HW.SLUICES.forEach(function(s,i){
  var cx=x0+(i%6)*(cw+gx),cy=y0+Math.floor(i/6)*(ch+gy);
  var choice=state.sluices[s.id];
  var kind=choice==='flood'?'flood':choice==='feed'?'feed':
   state.cinder[s.id]?'cinder':'undecided';
  var col=kind==='flood'?'#ffc93c':kind==='feed'?'#2ee6a8':
   kind==='cinder'?'#ff8c42':'#9fb2c0';
  var label=kind==='flood'?'FLOODED - ports + fish market':
   kind==='feed'?'FED - gardens + root-bridge':
   kind==='cinder'?'CINDER DAM - dry causeway':'UNDECIDED - both branches pay';
  HW.drawSluiceScene(ctx,cx,cy,cw,ch-38,kind,t,i);
  HW.box(ctx,cx,cy,cw,ch-38,12,null,col,2.6);
  HW.box(ctx,cx,cy+ch-34,cw,34,9,'rgba(6,24,32,0.92)',col,1.6);
  HW.txt(ctx,s.name,cx+cw/2,cy+ch-24,14.5,'#ffffff','center',900);
  HW.txt(ctx,label,cx+cw/2,cy+ch-9,11.5,col,'center',800);});

 // ---- compact stats: 5 columns x 2 rows, big numbers ----
 var stats=[['Regions charted',HW.chartedCount(state)+' / 9'],
  ['Chart marks',HW.marksCount(state)+' / 144'],
  ['Errands done',HW.errandsCount(state)+' / 36'],
  ['Sluices yours',Object.keys(state.sluices).length+' / 12'],
  ['Cinder dams',Object.keys(state.cinder).length],
  ['Score',HW.fmt(state.score)],['Coins',state.coins],
  ['Weather',HW.WEATHERS[state.weatherIdx].name],
  ['Tool',HW.TOOLS[state.toolIdx].name],
  ['Difficulty',HW.DIFFICULTIES[state.difficulty].name]];
 HW.box(ctx,36,444,1208,168,18,'rgba(6,24,32,0.96)','#38c8f0',3);
 stats.forEach(function(row,i){
  var cx=36+(i%5)*241.6+120,cy=444+Math.floor(i/5)*84;
  if(i%5>0){ctx.strokeStyle='rgba(56,200,240,0.18)';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(cx-120,cy+16);ctx.lineTo(cx-120,cy+70);ctx.stroke();}
  HW.txt(ctx,String(row[1]),cx,cy+34,27,'#ffffff','center',900);
  HW.txt(ctx,row[0].toUpperCase(),cx,cy+64,13,'#8fe3ff','center',800);});

 // ---- journeys + state tally ----
 var flooded=0,fed=0,dammed=0;
 HW.SLUICES.forEach(function(s){
  if(state.sluices[s.id]==='flood')flooded++;
  else if(state.sluices[s.id]==='feed')fed++;
  else if(state.cinder[s.id])dammed++;});
 var undecided=12-flooded-fed-dammed;
 HW.box(ctx,36,628,1208,116,18,'rgba(11,95,158,0.35)','#ffd166',2.6);
 HW.txt(ctx,'1,296 JOURNEYS',330,668,34,'#ffe9a3','center',900);
 HW.txt(ctx,'9 regions x 8 weathers x 6 tools x 3 difficulties',330,706,16,'#ffffff','center',700);
 ctx.strokeStyle='rgba(255,209,102,0.4)';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(590,648);ctx.lineTo(590,724);ctx.stroke();
 HW.txt(ctx,flooded+' flooded  \u00b7  '+fed+' fed  \u00b7  '+dammed+' Cinder dams  \u00b7  '+
  undecided+' undecided',918,668,23,'#ffffff','center',900);
 HW.txt(ctx,'both branches always pay - the river never punishes a choice',
  918,706,16,'#a7f3d0','center',700);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
