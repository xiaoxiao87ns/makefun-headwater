(function(root){'use strict';var HW=root.HW=root.HW||{};

var TITLES=['Carry the millstone letter','Float the bee crates','Ring the fen lanterns','Deliver salt to the shore','Chart the mirror pines','Bring rain to the terraces','Ferry the bell rope','Map the dry causeway','Feed the orchard roots','Light the delta wheel','Carry fish to the gorge','Take honey to the basin','Find the lost barge','Open the root-bridge','Drain the marsh road','Flood the drydock','Gather aurora glass','Plant the petal port','Escort the tern flock','Bring stonefruit downriver','Repair the sluice wheel','Carry lantern oil north','Chart the salt flats','Deliver the warden seal','Float the timber raft','Wake the sunken bell','Feed the bee market','Open the fish market','Cross the ember gorge','Sail the new lake','Walk the salt treasure road','Bring petals to the port','Carry the drought map','Ring every region bell','Chart the headwater source','The last sluice letter'];
HW.ERRANDS=TITLES.map(function(title,i){
 var giver=(i*7+3)%48, target=(giver+11+(i%17))%48; if(target===giver)target=(target+1)%48;
 return{id:i,title:title,giver:giver,target:target,reward:60+(i*37)%240,chain:i%3===2?-1:i+1,
  note:['Route line drawn. Water state changes the road.','Both banks reward the carrier.','Cinder may dam a shortcut open.'][i%3]};});
})(typeof window!=='undefined'?window:globalThis);
