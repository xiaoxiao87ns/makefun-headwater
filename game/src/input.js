(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.keys={};
HW.readInput=function(){
 var k=HW.keys;
 return{dx:(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),
  dy:(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0),
  sprint:!!(k.ShiftLeft||k.ShiftRight)};};
HW.attachInput=function(canvas,getState,setState){
 if(typeof document==='undefined')return;
 document.addEventListener('keydown',function(e){
  HW.keys[e.code]=true;HW.audioInit();
  var s=getState();
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab'].indexOf(e.code)>=0)e.preventDefault();
  if(e.code==='KeyN'){s.muted=!s.muted;return;}
  if(s.phase==='title'){
   if(e.code==='Enter')HW.startGame(s);
   if(e.code==='Tab')s.difficulty=(s.difficulty+1)%3;
   if(e.code==='KeyT')s.toolIdx=(s.toolIdx+1)%6;
   return;}
  if(e.code==='KeyH'){s.help=!s.help;return;}
  if(e.code==='Escape'){s.help=false;s.dialogue=null;
   if(s.phase!=='play')s.phase='play';return;}
  if(s.phase==='ending'&&e.code==='Enter'){s.phase='play';s.freeRoam=true;return;}
  if(e.code==='KeyM'){s.phase=s.phase==='map'?'play':'map';return;}
  if(e.code==='KeyC'){s.phase=s.phase==='codex'?'play':'codex';return;}
  if(e.code==='KeyL'){s.phase=s.phase==='ledger'?'play':'ledger';return;}
  if(e.code==='KeyP'){s.paused=!s.paused;return;}
  if(s.phase!=='play')return;
  if(e.code==='Digit1'&&s.choiceOpen)HW.chooseSluice(s,s.choiceSluice,'flood');
  if(e.code==='Digit2'&&s.choiceOpen)HW.chooseSluice(s,s.choiceSluice,'feed');
  if(e.code==='Space')HW.splash(s);
  if(e.code==='KeyE'){
   var shop=HW.shopAt(s);
   if(shop){HW.talk(s);
    var near=HW.ERRANDS.filter(function(er){return er.giver===shop.settlement.id&&!s.errandsDone[er.id];})[0];
    if(near&&s.activeErrand==null)HW.acceptErrand(s,near.id);}
   else HW.say(s,'No settlement in reach. Follow the lanterns.');}
  if(e.code==='KeyB')HW.buyUpgrade(s,'sail');
  if(e.code==='KeyT')s.toolIdx=(s.toolIdx+1)%6;
  if(e.code==='F5'){e.preventDefault();HW.saveGame(s);HW.say(s,'Journey saved.');}
  if(e.code==='F9'){e.preventDefault();var loaded=HW.loadGame();if(loaded)setState(loaded);}
 });
 document.addEventListener('keyup',function(e){HW.keys[e.code]=false;});
 canvas.addEventListener('click',function(e){
  HW.audioInit();var s=getState();
  var rect=canvas.getBoundingClientRect();
  var cx=(e.clientX-rect.left)/rect.width*1280,cy=(e.clientY-rect.top)/rect.height*800;
  if(s.phase==='title'){HW.startGame(s);return;}
  if(s.phase==='ending'){s.phase='play';s.freeRoam=true;return;}
  if(s.phase!=='play'){s.phase='play';return;}
  if(s.choiceOpen&&cy>596){HW.chooseSluice(s,s.choiceSluice,cx<640?'flood':'feed');return;}
  s.clickTarget={x:s.player.x+(cx-640)/64,y:s.player.y+(cy-400)/64};});
};
})(typeof window!=='undefined'?window:globalThis);
