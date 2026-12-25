(function(root){'use strict';var HW=root.HW=root.HW||{};

HW.drawTitle=function(ctx,state,t){
 HW.drawWorld(ctx,state,t);HW.drawHorizon(ctx,state,t);HW.drawSluiceBranches(ctx,state,t);
 HW.drawSettlements(ctx,state,t);HW.drawDestinationVignettes(ctx,state,t);
 HW.drawProps(ctx,state,t);HW.drawPlayer(ctx,state,t);
 ctx.fillStyle='rgba(4,18,26,0.45)';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'HEADWATER',640,128,96,'#ffffff','center',900);
 HW.txt(ctx,'you are the river',640,188,34,'#8fe3ff','center',800);
 HW.wrap(ctx,'Flood the millpond to float the barge, or feed the orchard to grow the bridge. '+
  'Every sluice deforms the valley: ports, garden towns, root-bridges, dry causeways.',
  640,248,820,21,'#fff3d6','center',700,28);
 HW.box(ctx,440,560,400,64,18,'#0b5f9e','#ffd166',4);
 HW.txt(ctx,'ENTER - BEGIN THE JOURNEY',640,592,24,'#ffffff','center',900);
 HW.txt(ctx,'WASD move \u00b7 Shift sprint \u00b7 1/2 sluice \u00b7 Space splash \u00b7 M map \u00b7 C codex \u00b7 L ledger \u00b7 H help',
  640,660,17,'#d8f4ff','center',700);
 HW.txt(ctx,'Difficulty: '+HW.DIFFICULTIES[state.difficulty].name+' (Tab) \u00b7 Tool: '+
  HW.TOOLS[state.toolIdx].name+' (T) \u00b7 Weather: '+HW.WEATHERS[state.weatherIdx].name,
  640,696,16,'#ffe9a3','center',700);
 HW.drawCountStrip(ctx);};
HW.drawHelp=function(ctx,state){
 ctx.fillStyle='rgba(4,18,26,0.88)';ctx.fillRect(0,0,1280,800);
 HW.box(ctx,240,90,800,590,24,'rgba(6,24,32,0.98)','#38c8f0',3);
 HW.txt(ctx,'WARDEN\'S HANDBOOK',640,140,40,'#ffffff','center',900);
 var lines=['WASD / arrows / click: travel on foot and by boat (boat only on water)',
 'Shift sprint \u00b7 Space splash husks \u00b7 1/2 choose at a sluice',
 'E talk / take errand at settlements \u00b7 B buy upgrade (prices follow water)',
 'M full map \u00b7 C codex \u00b7 L ledger \u00b7 P pause \u00b7 N mute \u00b7 F5 save, F9 load',
 'Flood a basin: lakes, barge routes, ports, fish markets.',
 'Feed the roots: orchards bloom, root-bridges grow, bee markets.',
 'Sister Cinder dams sluices too - her dry causeways hide salt treasure.',
 'Chart all 9 regions and open 6 sluices to ring the Sunken Bell.',
 'Both branches always pay. The river never punishes a choice.'];
 lines.forEach(function(l,i){HW.txt(ctx,l,300,196+i*46,20,'#d8f4ff','left',700);});
 HW.txt(ctx,'H or Esc to close',640,640,17,'#ffe9a3','center',800);};
HW.drawEnding=function(ctx,state,t){
 HW.drawWorld(ctx,state,t);HW.drawHorizon(ctx,state,t);HW.drawSettlements(ctx,state,t);HW.drawPlayer(ctx,state,t);
 ctx.fillStyle='rgba(4,18,26,0.55)';ctx.fillRect(0,0,1280,800);
 HW.txt(ctx,'THE SUNKEN BELL RINGS',640,170,64,'#ffe9a3','center',900);
 HW.wrap(ctx,'All 9 regions charted. The valley you shaped - ports, garden towns, '+
  'root-bridges and causeways - carries your river to the bell lake.',
  640,250,860,23,'#ffffff','center',700,32);
 HW.txt(ctx,'Score '+HW.fmt(state.score)+' \u00b7 Marks '+HW.marksCount(state)+'/144 \u00b7 Errands '+
  HW.errandsCount(state)+'/36',640,360,26,'#a7f3d0','center',900);
 HW.box(ctx,440,470,400,64,18,'#0b5f9e','#ffd166',4);
 HW.txt(ctx,'ENTER - FREE ROAM',640,502,24,'#ffffff','center',900);
 HW.drawCountStrip(ctx);};
})(typeof window!=='undefined'?window:globalThis);
