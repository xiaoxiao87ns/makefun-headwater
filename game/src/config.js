(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.CONFIG={W:1280,H:800,TILE:64,WORLD_W:108,WORLD_H:72,REGION_W:36,REGION_H:24,
 counts:{regions:9,settlements:48,errands:36,sluices:12,marks:144,journeys:1296},
 title:'HEADWATER',
 fullTitle:'HEADWATER: you are the river - flood the millpond to float the barge, or feed the orchard to grow the bridge \u00b7 9 regions \u00b7 48 settlements \u00b7 36 errands \u00b7 12 sluices \u00b7 144 chart marks \u00b7 1,296 journeys'};
HW.countStrip=function(){return '9 REGIONS \u00b7 48 SETTLEMENTS \u00b7 36 ERRANDS \u00b7 12 SLUICES \u00b7 144 CHART MARKS \u00b7 1,296 JOURNEYS';};
HW.journeyCount=function(){return HW.REGIONS.length*HW.WEATHERS.length*HW.TOOLS.length*HW.DIFFICULTIES.length;};
HW.clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
HW.dist=function(ax,ay,bx,by){var dx=ax-bx,dy=ay-by;return Math.sqrt(dx*dx+dy*dy);};
HW.fmt=function(n){return Math.round(n).toLocaleString('en-US');};
})(typeof window!=='undefined'?window:globalThis);
