(function(root){'use strict';var HW=root.HW=root.HW||{};

if(typeof document==='undefined')return;
var canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
var params=new URLSearchParams(root.location.search);
var shot=params.get('shot');
var state=shot?HW.shotScene(shot):HW.newGame();
if(shot)document.body.classList.add('shot');
HW.attachInput(canvas,function(){return state;},function(s){state=s;});
var seenEvents=0;
function drainSfx(){
 while(seenEvents<state.events.length){var ev=state.events[seenEvents++];
  HW.sfx(ev.type,state.muted);}
 if(state.events.length>300){state.events=state.events.slice(-150);seenEvents=state.events.length;}}
function drawPlay(t){
 HW.drawWorld(ctx,state,t);
 HW.drawHorizon(ctx,state,t);
 HW.drawSluiceBranches(ctx,state,t);
 HW.drawSettlements(ctx,state,t);
 HW.drawDestinationVignettes(ctx,state,t);
 HW.drawProps(ctx,state,t);
 HW.drawRouteLine(ctx,state,t);
 HW.drawPlayer(ctx,state,t);
 HW.drawParticles(ctx,state,t);
 HW.drawMinimap(ctx,state,1036,44,216,148);
 HW.drawHud(ctx,state,t);
 if(state.choiceOpen)HW.drawChoiceCard(ctx,state,t);
 if(state.paused){ctx.fillStyle='rgba(4,18,26,0.6)';ctx.fillRect(0,0,1280,800);
  HW.txt(ctx,'PAUSED',640,380,54,'#ffe9a3','center',900);
  HW.txt(ctx,'P to resume - the river waits',640,436,20,'#ffffff','center',700);}
 HW.drawCountStrip(ctx);}
function render(t){
 ctx.fillStyle='#071c26';ctx.fillRect(0,0,1280,800);
 if(state.phase==='map')HW.drawMap(ctx,state,t);
 else if(state.phase==='codex')HW.drawCodex(ctx,state,t);
 else if(state.phase==='ledger')HW.drawLedger(ctx,state,t);
 else if(state.phase==='ending')HW.drawEnding(ctx,state,t);
 else if(state.phase==='title')HW.drawTitle(ctx,state,t);
 else drawPlay(t);
 if(state.help)HW.drawHelp(ctx,state);}
var last=performance.now(),acc=0;
function frame(now){
 var dt=Math.min(0.05,(now-last)/1000);last=now;
 if(!shot&&state.phase==='play'&&!state.paused){
  acc+=dt;var step=1/60,guard=0;
  while(acc>=step&&guard<5){HW.update(state,step,HW.readInput());acc-=step;guard++;}
  drainSfx();}
 render(shot?1.35:now/1000);
 requestAnimationFrame(frame);}
requestAnimationFrame(frame);
})(typeof window!=='undefined'?window:globalThis);
