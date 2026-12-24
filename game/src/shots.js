(function(root){'use strict';var HW=root.HW=root.HW||{};

// Deterministic screenshot scenes (?shot=cover|map|codex|ledger): real
// game state posed mid-journey, honest renders of the same code.
HW.shotScene=function(name){
 var s=HW.newGame({seed:20261224,weatherIdx:2,toolIdx:1,difficulty:1});
 HW.startGame(s);
 s.score=1840;s.coins=386;s.dayT=0.34;
 [0,1,2,3,4,6].forEach(function(i){s.charted[i]=true;});
 for(var i=0;i<47;i++)s.marks[i*3]=true;
 HW.acceptErrand(s,4); // Ferry the bell rope
 if(name==='map'||name==='ledger'||name==='codex'){
  HW.chooseSluice(s,0,'flood');HW.chooseSluice(s,1,'feed');
  HW.chooseSluice(s,3,'flood');HW.chooseSluice(s,8,'feed');
  s.cinder[5]=true;s.cinder[9]=true;
  s.errandsDone[0]=true;s.errandsDone[1]=true;s.errandsDone[2]=true;
  s.player.x=58;s.player.y=40;s.player.boat=true;
  s.phase=name;return s;}
 // Cover: at Millpond Sluice, choice card up, boat on the river,
 // gold flood channel west, teal orchard channel east, Cinder banner,
 // errand route line running east, minimap live.
 s.player.x=52.9;s.player.y=37.8;s.player.boat=true;s.player.dir=1;s.player.moving=true;
 s.choiceOpen=true;s.choiceSluice=0;
 s.message='Millpond Sluice: choose where the river goes';
 s.msgT=9;
 return s;};
})(typeof window!=='undefined'?window:globalThis);
