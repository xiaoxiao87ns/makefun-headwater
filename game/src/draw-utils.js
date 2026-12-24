(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.box=function(ctx,x,y,w,h,r,fill,stroke,lw){
 ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
 ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
 if(fill){ctx.fillStyle=fill;ctx.fill();}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||2;ctx.stroke();}};
HW.txt=function(ctx,text,x,y,size,color,align,weight){
 ctx.fillStyle=color;ctx.font=(weight||700)+' '+size+'px system-ui, sans-serif';
 ctx.textAlign=align||'left';ctx.textBaseline='middle';ctx.fillText(text,x,y);};
HW.wrap=function(ctx,text,x,y,maxW,size,color,align,weight,lh){
 ctx.font=(weight||600)+' '+size+'px system-ui, sans-serif';
 var words=text.split(' '),line='',yy=y;
 words.forEach(function(word){var test=line?line+' '+word:word;
  if(ctx.measureText(test).width>maxW&&line){HW.txt(ctx,line,x,yy,size,color,align,weight);yy+=(lh||size+5);line=word;}
  else line=test;});
 if(line)HW.txt(ctx,line,x,yy,size,color,align,weight);return yy;};
HW.cam=function(state){return{x:state.player.x,y:state.player.y};};
HW.toScreen=function(state,x,y){var c=HW.cam(state);
 return{x:(x-c.x)*64+640,y:(y-c.y)*64+400};};
HW.drawCountStrip=function(ctx){
 ctx.fillStyle='rgba(6,24,32,0.94)';ctx.fillRect(0,764,1280,36);
 HW.txt(ctx,HW.countStrip(),640,782,19,'#ffe9a3','center',900);};
HW.dayTint=function(state){
 var t=state.dayT;
 if(t<0.25)return'rgba(255,150,80,'+(0.16*(1-t*4))+')';
 if(t>0.72)return'rgba(20,30,90,'+(0.34*((t-0.72)/0.28))+')';
 return'rgba(255,220,150,0.03)';};
})(typeof window!=='undefined'?window:globalThis);
