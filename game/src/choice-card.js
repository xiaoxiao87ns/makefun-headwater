(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawChoiceCard=function(ctx,state,t){
 var sluice=HW.SLUICES[state.choiceSluice],card=HW.choiceCard(sluice);
 var x=190,y=596,w=900,h=156;
 HW.box(ctx,x,y,w,h,22,'rgba(6,24,32,0.96)','#ffd166',4);
 HW.txt(ctx,sluice.name.toUpperCase()+' - WHERE DOES THE RIVER GO?',640,y+28,22,'#ffffff','center',900);
 card.forEach(function(c,i){
  var cx=x+24+i*(w/2-12),cw=w/2-44;
  HW.box(ctx,cx,y+48,cw,92,16,i===0?'rgba(255,201,60,0.16)':'rgba(46,230,168,0.14)',c.color,3);
  ctx.fillStyle=c.color;ctx.beginPath();ctx.arc(cx+36,y+82,24,0,7);ctx.fill();
  HW.txt(ctx,String(c.n),cx+36,y+83,28,'#08222e','center',900);
  HW.txt(ctx,c.title,cx+74,y+72,23,'#ffffff','left',900);
  HW.txt(ctx,'+'+c.bonus,cx+cw-18,y+72,23,c.color,'right',900);
  HW.wrap(ctx,c.text,cx+74,y+104,cw-88,16,'#d8f4ff','left',700,19);});
};
})(typeof window!=='undefined'?window:globalThis);
