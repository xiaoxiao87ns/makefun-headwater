(function(root){'use strict';var HW=root.HW=root.HW||{};

// 144 chart marks: exactly 16 per region, deterministic scatter.
HW.MARKS=[];
for(var r=0;r<9;r++)for(var i=0;i<16;i++){
 var id=r*16+i;
 HW.MARKS.push({id:id,region:r,
  x:(r%3)*36+3+HW.hash(id,7,1)*30,
  y:Math.floor(r/3)*24+3+HW.hash(id,13,2)*18});}
})(typeof window!=='undefined'?window:globalThis);
