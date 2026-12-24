(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.hash=function(x,y,s){var h=(x*374761393+y*668265263+(s||0)*974634211)>>>0;h=(h^(h>>13))*1274126177>>>0;return ((h^(h>>16))>>>0)/4294967295;};
HW.RNG=function(seed){var a=seed>>>0||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
HW.pick=function(r,arr){return arr[Math.floor(r()*arr.length)];};
})(typeof window!=='undefined'?window:globalThis);
