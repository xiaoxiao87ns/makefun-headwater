(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.findPath=function(state,ax,ay,bx,by){
 ax=Math.floor(ax);ay=Math.floor(ay);bx=Math.floor(bx);by=Math.floor(by);
 var W=108,H=72,key=function(x,y){return y*W+x;};
 var open=[{x:ax,y:ay,g:0,f:HW.dist(ax,ay,bx,by)}],seen={},came={};
 seen[key(ax,ay)]=0;
 var guard=0;
 while(open.length&&guard++<30000){
  var bi=0;for(var i=1;i<open.length;i++)if(open[i].f<open[bi].f)bi=i;
  var cur=open.splice(bi,1)[0];
  if(cur.x===bx&&cur.y===by){var path=[{x:bx,y:by}],k=key(bx,by);
   while(came[k]){path.unshift(came[k]);k=key(came[k].x,came[k].y);}return path;}
  var dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  for(var d=0;d<4;d++){var nx=cur.x+dirs[d][0],ny=cur.y+dirs[d][1];
   if(nx<0||ny<0||nx>=W||ny>=H)continue;
   if(!HW.passable(state,nx,ny)&&!(nx===bx&&ny===by))continue;
   var ng=cur.g+1,nk=key(nx,ny);
   if(seen[nk]!=null&&seen[nk]<=ng)continue;
   seen[nk]=ng;came[nk]={x:cur.x,y:cur.y};
   open.push({x:nx,y:ny,g:ng,f:ng+HW.dist(nx,ny,bx,by)});}}
 return null;};
})(typeof window!=='undefined'?window:globalThis);
