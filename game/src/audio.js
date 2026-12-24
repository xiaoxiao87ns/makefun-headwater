(function(root){'use strict';var HW=root.HW=root.HW||{};

var AC=null;
HW.audioInit=function(){try{if(!AC&&typeof AudioContext!=='undefined')AC=new AudioContext();
 if(AC&&AC.state==='suspended')AC.resume();}catch(e){}};
HW.sfx=function(kind,muted){if(muted||!AC)return;
 var notes={sluice:[392,523,659,784],errand:[523,659,784],splash:[300,180],
  cinder:[196,147],say:[440],ending:[523,659,784,1046]}[kind]||[440];
 notes.forEach(function(freq,i){
  var o=AC.createOscillator(),g=AC.createGain();
  o.type='sine';o.frequency.value=freq;
  g.gain.setValueAtTime(0.12,AC.currentTime+i*0.11);
  g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+i*0.11+0.32);
  o.connect(g);g.connect(AC.destination);
  o.start(AC.currentTime+i*0.11);o.stop(AC.currentTime+i*0.11+0.36);});};
})(typeof window!=='undefined'?window:globalThis);
