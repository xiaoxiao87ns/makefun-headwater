(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.TOOLS=[
 {name:'Warden Skiff',kind:'boat',speed:1.15,desc:'Balanced hull for new lakes'},
 {name:'Barge of Bells',kind:'boat',speed:1.3,desc:'Fast on flooded basins, +errand pay'},
 {name:'Root Raft',kind:'boat',speed:1.05,desc:'Slides over root-bridges'},
 {name:'Splash Staff',kind:'tool',speed:1,desc:'Splash husks twice as far'},
 {name:'Lantern Sail',kind:'boat',speed:1.22,desc:'Night water glows, marks shine'},
 {name:'Causeway Boots',kind:'tool',speed:1.18,desc:'Fast on dry causeways and salt'}];
HW.WILDLIFE=['tern flock','river otter','lantern moth','salt hare','bell frog','ember fox','root deer','mirror heron'].map(function(n,i){return{name:n,region:i%9};});
})(typeof window!=='undefined'?window:globalThis);
