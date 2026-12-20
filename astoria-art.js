'use strict';
let astoriaFloor=null,astoriaProps=[];
function astoriaTreeProp(x,y,kind=0,autumn=false){
 const k=floor(abs(kind));
 oval(x+7,y,19,6,'#21354e42');oval(x+3,y,11,4,'#1829484d');
 const art=autumn?(autumnOakArt[k%2]||(autumnOakArt[k%2]=makeAutumnOak(k%2))):(treeArt[k%12]||(treeArt[k%12]=makeTree(k%12)));
 astoriaProps.push({x:ASX+x,y:ASY+y,tree:true,fn:()=>stamp(art,ASX+x-31,ASY+y-80)})
}
function hellGateBridgeArt(x,y,w,h){
 // Iconic 1916 crimson-red Hell Gate Bridge steel arch + stone masonry towers!
 const base=y+h;
 poly('#16263b66',x-40,base-2,x+w,y+24,x+w+16,y+36,x+w+16,base+10,x-30,base+10);
 // Massive gray granite bridge towers flanking the waterfront.
 for(const tx of [x+14,x+w-62]){
  frame(tx,y+8,48,h-14,INK,'#8a92a6',2);
  for(let j=y+16;j<base-12;j+=14)box(tx+3,j,42,2,'#5e667d');
  frame(tx-4,y+2,56,12,INK,'#b0b8cc',2);
  cut(tx+10,base-52,28,46,INK,8);cut(tx+12,base-50,24,44,'#222c47',6)
 }
 // Soaring crimson steel lattice arch sweeping across the towers and out over the East River!
 for(let i=0;i<=w+130;i+=6){
  const rx=x-130+i,u=i/(w+130);
  const archY=y+112-round(sin(u*Math.PI)*92);
  box(rx,archY,7,10,INK);box(rx+1,archY+1,5,8,'#c93640');box(rx+1,archY+1,5,2,'#ff7a7a');
  if(i%18===0&&archY<y+108)line(rx+3,archY+8,rx+3,y+114,'#a82834',2)
 }
 // Elevated crimson railroad deck running across the arch!
 frame(x-138,y+106,w+154,20,INK,'#b82e38',2);
 box(x-136,y+108,w+150,3,'#ff7a7a');box(x-136,y+122,w+150,2,'#6e1a26');
 // Waterfront stage stone apron & plaque!
 frame(x+62,base-42,w-124,40,INK,'#7d869c',2);
 frame(x+66,base-38,w-132,32,'#c7d0e0','#364261',1);
 frame(x+44,y+122,w-88,22,INK,'#1e2742',2);box(x+46,y+124,w-92,1,GOLD);
 mid('HELL GATE BRIDGE  -  1916',x+w/2,y+129,GOLD,1,1)
}
function astoriaPoolArt(x,y,w,h){
 // Iconic 1936 Art Deco Astoria Park Pool!
 const base=y+h;
 poly('#1c333048',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 // Art Deco cream concrete bathhouse deck & turquoise Olympic swimming pool!
 frame(x,y,w,h,INK,'#d9ceb8',2);
 frame(x+14,y+28,w-28,h-42,INK,'#2ba8cc',2);
 box(x+18,y+32,w-36,h-50,'#52d4eb');
 // Swimming lane dividers!
 for(let j=y+42;j<base-22;j+=14){
  for(let i=x+20;i<x+w-22;i+=10)box(i,j,6,2,i%20?MILK:'#ff5e68')
 }
 // Art Deco north bathhouse facade!
 frame(x-4,y-6,w+8,30,INK,'#c2b299',2);
 box(x,y-4,w,3,'#fff6de');
 frame(x+24,y+1,w-48,18,INK,'#1f4d6b',2);mid('ASTORIA PARK POOL',x+w/2,y+6,GOLD,1,1)
}
function ditmarsSubwayArt(x,y,w,h){
 // Elevated Queens steel viaduct + Astoria - Ditmars Blvd (N/W) Station!
 const base=y+h;
 frame(x-45,y-34,w+90,32,INK,'#566380',2);
 for(let i=x-38;i<x+w+36;i+=14)box(i,y-30,7,24,'#343d59');
 for(const ry of [y-24,y-10]){box(x-43,ry,w+86,3,INK);box(x-43,ry,w+86,1,'#d4dfe8')}
 frame(x,y,w,h,INK,'#225e52',2);
 bricks(x+2,y+26,w-4,h-28,['#b56550','#c9775c','#a15646'],'#e6b891');
 frame(x-4,y-4,w+8,28,'#e8ebe4','#151a31',2);
 // Classic bright yellow N & W subway bullets!
 for(const [i,ch] of [['N',0],['W',1]].map(([c,idx])=>[idx,c])){
  oval(x+16+i*20,y+10,8,8,'#f5c236');mid(ch,x+16+i*20,y+6,NAVY,1,1)
 }
 label('Astoria - Ditmars Blvd',x+52,y+6,MILK,1,1);
 for(const a of [x+14,x+w-64])glass(a,base-38,48,30,true);
 for(let i=0;i<2;i++)shopdoor(x+102+i*32,base,30,'#1c6b5e');
 for(const a of [x+8,x+w-12]){
  box(a,base-30,4,31,INK);oval(a+2,base-31,6,6,INK);oval(a+2,base-32,5,5,'#28bf79');box(a-3,base-31,11,2,MILK)
 }
}
function tavernaArt(x,y,w,h){
 // Famous whitewashed-and-Aegean-blue Taverna Kyclades on Ditmars Blvd!
 const base=y+h;
 poly('#24263b44',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#f5f4ee',2);
 // Classic Aegean blue wooden shutters & Greek key trim!
 box(x+2,y+22,w-4,4,'#1e6ec4');box(x+2,base-6,w-4,4,'#1e6ec4');
 frame(x-4,y-5,w+8,26,INK,'#1a5aa6',2);box(x-2,y-3,w+4,2,'#82d4ff');
 mid('TAVERNA KYCLADES',x+w/2,y+3,MILK,1,1);
 stripeAwning(x-2,y+21,w+4,'#2980d9','#174985','#ffffff');
 shopdoor(x+14,base,24,'#1e6ec4');
 for(const a of [x+48,x+w-72]){
  glass(a,base-38,54,30,true);box(a+2,base-11,50,3,'#82d4ff');
  for(let k=0;k<2;k++)plateIcon(3+k,a+14+k*26,base-22)
 }
 for(const px of [x+6,x+w-8])pot(px,base+3,6)
}
function bohemianHallArt(x,y,w,h){
 // Historic 1910 Bohemian Hall & Beer Garden!
 const base=y+h;
 poly('#1d2e2848',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#7c4c34',2);
 // Shady green courtyard beer garden on left + 1910 brick hall on right!
 box(x+4,y+22,126,h-26,'#4b9956');
 for(const [tx,ty] of [[x+38,y+52],[x+94,y+52],[x+66,y+76]])picnicTable(tx,ty);
 bricks(x+132,y+22,w-134,h-26,['#b55d47','#a14d3d','#c76f52'],'#e3b58e');
 shopdoor(x+146,base,22,'#5e2c32');
 for(const wx of [x+180,x+216])windowpane(wx,base-38,16,22,true);
 frame(x-4,y-5,w+8,25,INK,'#264d3b',2);box(x-2,y-3,w+4,2,GOLD);
 mid('BOHEMIAN HALL  -  1910',x+w/2,y+3,GOLD,1,1)
}
function momiArt(x,y,w,h){
 // Iconic Museum of the Moving Image (MoMI) on 35th Ave!
 const base=y+h;
 poly('#1d243b55',x,base-1,x+w,y+2,x+w+12,y+12,x+w+12,base+8,x+10,base+8);
 frame(x,y,w,h,INK,'#dce4ee',2);
 // Sleek modern triangular glass/aluminum tiles!
 for(let j=y+24;j<base-44;j+=14)for(let i=x+6;i<x+w-10;i+=18){
  box(i,j,15,11,(i+j)%36?'#c4d2e3':'#eef4fa')
 }
 // Iconic dark cinema marquee banner + glowing film-strip lobby!
 frame(x-4,y-4,w+8,27,INK,'#161b33',2);box(x-2,y-2,w+4,2,ICE);box(x-2,y+20,w+4,2,ROSE);
 mid('MUSEUM OF THE MOVING IMAGE',x+w/2,y+4,MILK,1,1);
 frame(x+14,base-42,w-28,40,INK,'#232c4d',2);
 for(let i=0;i<5;i++){
  const gx=x+22+i*48;
  glass(gx,base-38,38,30,true);
  box(gx+2,base-36,4,4,INK);box(gx+32,base-36,4,4,INK);
  box(gx+2,base-14,4,4,INK);box(gx+32,base-14,4,4,INK)
 }
 shopdoor(x+floor(w/2)-14,base,28,'#2c78d6');
 for(const px of [x+8,x+w-10])pot(px,base+3,6)
}
function astoriaShopFront(x,y,w,h,title,c1,c2,accent,id){
 const base=y+h;
 poly('#24223b44',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,c1,2);
 bricks(x+2,y+22,w-4,h-24,[c1,'#b06352','#9c5146'],'#e0bc9b');
 frame(x-3,y-4,w+6,24,INK,c2,2);box(x,y-2,w,2,accent);
 mid(title,x+w/2,y+3,MILK,1,measure(title,1,1)<=w-14?1:0);
 stripeAwning(x-2,y+20,w+4,c1,c2,'#fff5d6');
 shopdoor(x+12,base,22,c2);
 for(const a of [x+42,x+w-60]){
  glass(a,base-36,48,29,true);box(a+2,base-10,44,3,accent);
  for(let k=0;k<2;k++){
   const ix=a+6+k*20,iy=base-31;
   if(id===0)gearIcon(gearById[['astoriaboots','aegeancoat','laurelcap','steinwaykicks'][k+(a>x+60?2:0)]],'',ix,iy);
   else if(id===1)gearIcon(gearById[['hellgatestaff','steinwaystar','aegeanlamp','olympuspike'][k+(a>x+60?2:0)]],'weapon',ix,iy);
   else if(id===2)petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'hellgatevip':'olympuscollar'))||1,ix,iy);
   else{oval(ix+8,iy+9,5,6,INK);oval(ix+8,iy+9,4,5,'#a8643c');box(ix+6,iy+4,4,2,MILK)}
  }
 }
 pot(x+w-7,base+3,6)
}
function astoriaRowhouse(x,y,w,h,brick,trim){
 const base=y+h;
 poly('#24223b42',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,brick,2);
 bricks(x+2,y+10,w-4,h-12,[brick,'#a35444','#b86952'],'#dfc2a3');
 frame(x-3,y-2,w+6,12,INK,trim,2);box(x-1,y,w+2,2,MILK);
 shopdoor(x+floor(w/2)-10,base,20,trim);
 for(const wx of [x+14,x+w-30])windowpane(wx,y+24,16,20,true);
 for(const wx of [x+14,x+w-30])windowpane(wx,base-36,16,20,false);
 for(const px of [x+6,x+w-8])pot(px,base+3,6)
}
function buildAstoria(){
 const oldSeed=seed;seed=701916;
 astoriaProps=[];
 const layer=surface(ASW,ASH);
 on(layer,()=>{
  // 1. East River blue waterfront (west) + Astoria Park lawn + city turf!
  box(0,0,166,ASH,'#287ba8');
  for(let y=0;y<ASH;y+=6)box(0,y,166,5,pick(['#2d88b5','#24739e','#3496bf']));
  // Stone riverside seawall & promenade!
  box(156,0,12,ASH,'#5c657d');box(160,0,4,ASH,'#c7d1e3');
  box(168,0,304,ASH,'#59a861');texture(168,0,304,ASH,.045,['#4e9956','#68b86a','#448a4f','#78c770'],3);
  box(470,0,ASW-470,ASH,'#89c46c');texture(470,0,ASW-470,ASH,.038,grass,3);
  // 2. Astoria Park waterfront promenade & winding park paths!
  paving(168,50,48,ASH-94);
  paving(420,250,52,720);
  // 3. Major Avenues: Ditmars Blvd, 30th Ave (connects east to Forest Hills!), 35th Ave, Steinway St & 31st St!
  paving(446,232,1180,136);street(456,262,1164,74);
  paving(446,544,1220,144);street(456,578,1210,76);
  paving(446,894,1180,118);street(456,924,1164,62);
  for(const [sx,sw] of [[842,74],[1178,66],[1505,46]]){
   paving(sx-sw/2-18,118,sw+36,890);street(sx-sw/2,126,sw,870,true,sx===842);
   junction(sx,299,sw/2,37);junction(sx,616,sw/2,38);junction(sx,955,sw/2,31)
  }
  // 4. Iconic West Waterfront: Hell Gate Bridge (NW) & Astoria Park Pool (SW)!
  hellGateBridgeArt(160,88,255,195);
  astoriaPoolArt(205,580,175,118);
  // 5. Ditmars Blvd Landmarks: Bohemian Hall, Taverna Kyclades & Ditmars N/W Subway!
  bohemianHallArt(520,130,265,96);
  tavernaArt(885,134,225,92);
  ditmarsSubwayArt(1200,125,275,102);
  for(const [tx,ty,col] of [[918,246,'#2980d9'],[962,246,'#2980d9'],[1044,246,'#2980d9'],[1086,246,'#2980d9']]){
   bistroTable(tx,ty,col)
  }
  // 6. 30th Ave & Steinway St Shopping District!
  astoriaShopFront(520,452,195,90,'STEINWAY STYLE','#357380','#1a4259','#ffe27c',0);
  astoriaShopFront(915,452,195,90,'STEINWAY ARMORY','#734a85','#3a2159','#7af2ff',1);
  astoriaShopFront(1255,452,185,90,'ASTORIA PAWS','#d46b48','#822b3e','#ffeb94',2);
  astoriaShopFront(1465,458,130,84,'30TH AVE FRAPPE','#297a94','#174763','#a8f2ff',3);
  // 7. 35th Ave: Museum of the Moving Image & Astoria Rowhouses!
  momiArt(515,775,275,115);
  astoriaRowhouse(925,785,185,90,'#b55d47','#3b4a69');
  astoriaRowhouse(1235,785,175,90,'#c98c65','#245c54');
  astoriaRowhouse(1435,785,155,90,'#a1504a','#59344c');
  // 8. Street Life: Parked Cars, Streetlamps, Benches, Hydrants, Bike Racks, Signs & Park Trees!
  surfCar(710,278,0,false,false);surfCar(1075,278,2,false,true);
  surfCar(680,594,1,false,false);surfCar(1050,594,3,false,true);surfCar(1420,594,4,false,false);
  surfCar(960,968,0,false,true);surfCar(1340,968,2,false,false);
  for(const lx of [504,768,894,1132,1268,1476])lamp(lx,246,lx<960?1:-1);
  for(const lx of [504,768,894,1132,1268,1476])lamp(lx,558,lx<960?1:-1);
  for(const lx of [504,768,894,1132,1268,1476])lamp(lx,910,lx<960?1:-1);
  for(const by of [360,500,660,820,960])parkBench(194,by);
  for(const [bx,by] of [[498,554],[756,554],[1238,554],[884,906],[1218,906]])rockBench(bx,by);
  for(const [hx,hy] of [[784,254],[1124,254],[784,568],[1124,568],[784,918],[1124,918]])hydrant(hx,hy);
  for(const [rx,ry] of [[506,678],[894,678],[1236,678],[496,906]])bikeRack(rx,ry);
  crossingSign(896,258,'Ditmars Blvd','Steinway St',true);
  crossingSign(896,574,'30th Ave','Steinway St',true);
  crossingSign(1228,574,'30th Ave','31st St',true);
  greenSign(220,378,'Astoria Park');greenSign(524,768,'Moving Image');
  // 9. Lush Y-sorted Astoria Park oaks, willows & avenue trees!
  for(const [tx,ty,k,aut] of [
   [240,406,1,false],[290,418,4,true],[332,402,7,false],[258,448,2,false],[320,452,5,true],
   [238,836,3,false],[292,848,6,true],[344,838,9,false],[258,886,0,false],[326,892,8,true],
   [245,980,2,false],[340,990,5,true],[406,960,7,false],[406,506,4,false],
   [492,160,1,false],[834,158,6,true],[1558,170,3,false],[1562,250,8,true],
   [1598,470,2,false],[1598,790,5,true],[1598,980,9,false]
  ]){
   astoriaTreeProp(tx,ty,k,aut)
  }
  for(let x=480;x<ASW-30;x+=54){
   astoriaTreeProp(x,86,floor(x/27),x%108===48);
   astoriaTreeProp(x,1112,floor(x/27)+2,x%162===48)
  }
 });
 astoriaFloor=layer;seed=oldSeed
}
function drawAstoria(actors){
 if(!astoriaFloor)buildAstoria();
 cx=ASX+round(clamp(P.x-ASX-W/2,min(0,(ASW-W)/2),max(ASW-W,(ASW-W)/2)));
 cy=ASY+round(clamp(P.y-ASY-H/2-8,min(0,(ASH-H)/2),max(ASH-H,(ASH-H)/2)));
 box(0,0,W,H,'#287ba8');
 const t=titleMotion.matches?1:time;
 at(ASX-cx,ASY-cy,()=>{
  stamp(astoriaFloor,0,0);
  // Sparkling East River ripples & passing NYC Ferry!
  for(let y=40;y<ASH-40;y+=38){
   box(32+mod(y*17+round(sin(t*2+y)*8),92),y,14,2,'#96ebff')
  }
  const fy=mod(1080-t*24,ASH+80)-40;
  oval(82,fy+16,12,24,'#9eeef544');
  poly(INK,72,fy+14,72,fy-10,82,fy-22,92,fy-10,92,fy+14);
  poly(MILK,74,fy+12,74,fy-9,82,fy-19,90,fy-9,90,fy+12);
  box(76,fy-6,12,14,'#2980d9');box(78,fy-4,8,4,'#96ebff');
  // Pool shimmer in Astoria Park Pool!
  for(let i=0;i<6;i++)box(228+mod(i*29+round(sin(t*2+i)*5),120),618+i*12,10,1,MILK);
  // East exit sign back to Forest Hills!
  cut(1538,606,126,18,INK,3);cut(1540,608,122,14,'#1a5c46',2);
  mid('FOREST HILLS >',1601,612,GOLD,1,1);
  // Boss 7 Hell Gate Bridge Waterfront Marker & electric sparks!
  const clear=won('hellgate');
  if(!clear){
   for(let i=0;i<4;i++){
    const sx=210+i*50,sy=180+round(sin(t*8+i)*12);
    if(sin(t*6+i*2)>.2)shine(sx,sy,i%2?GOLD:ICE,3)
   }
  }
  at(290,312,()=>{
   oval(0,2,14,4,'#161b3366');
   frame(-8,-22,16,22,INK,'#b82e38');box(-6,-20,12,8,clear?MINT:GOLD);
   mid(clear?'OK':'HG',0,-19,INK);
   if(mode==='world'&&(!clear||dist(P,astoriaBoss)<76))balloon(0,-34,clear?'*':'!',!clear)
  });
  // Bohemian Hall & Taverna warm patio string lights!
  for(let x=526;x<775;x+=28)dot(x,156,sin(t*4+x)>0?GOLD:'#ffd699');
  for(let x=890;x<1104;x+=26)dot(x,226,sin(t*4+x)>0?ICE:MILK)
 });
 const all=[...actors];
 for(const p of astoriaProps)if(p.x>cx-75&&p.x<cx+W+75&&p.y>cy-55&&p.y<cy+H+90)all.push(p);
 at(-cx,-cy,()=>{
  all.sort((a,b)=>a.y-b.y);
  for(const a of all)if(a.x>cx-75&&a.x<cx+W+75&&a.y>cy-55&&a.y<cy+H+90){
   if(a.tree&&abs(a.x-P.x)<24&&P.y<a.y&&a.y-P.y<64)g.globalAlpha=.35;
   a.fn();g.globalAlpha=1
  }
 })
}
function hellGateBackdrop(w,h,boss=false,dawn=false){
 const t=titleMotion.matches?1:time;
 const sky=dawn?[[38,62,132],[122,86,162],[242,142,118],[255,222,152]]:
  boss?[[14,16,44],[36,18,58],[84,26,64],[142,42,68]]:
  [[28,74,142],[56,132,192],[118,196,216],[232,232,196]];
 const horizon=round(h*.58);
 titleBands(0,horizon,sky,w);
 // Iconic crimson Hell Gate Bridge arch silhouette spanning the horizon!
 for(let x=0;x<w;x+=6){
  const u=x/w,ay=horizon-8-round(sin(u*Math.PI)*round(h*.28));
  box(x,ay,7,6,boss?'#b82a38':'#9c323e');
  if(x%18===0)line(x+3,ay+4,x+3,horizon,'#7a202d',2)
 }
 box(0,horizon-10,w,6,'#6e1e2b');
 // Shimmering East River waters!
 box(0,horizon,w,h-horizon,boss?'#14274f':'#1f6c9c');
 for(let i=0;i<30;i++){
  const sx=mod(i*63+round(sin(t*2+i)*8),w),sy=horizon+4+mod(i*21,max(8,h-horizon-8));
  box(sx,sy,10,1,boss?'#ff758a88':'#a6f2ff88')
 }
}
function hellGateEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.galeTurn===b.turn){
  for(let i=0;i<10;i++){
   const ang=i*Math.PI/5+u*6,r=14+u*64;
   oval(x+cos(ang)*r,y+sin(ang)*r*.6,5,3,i%2?MINT:GOLD)
  }
  return
 }
 // Crimson electric bridge-arch lightning surges across the arena!
 for(let i=0;i<5;i++){
  const r=round(mod(u*1.5+i*.2,1)*W*.62);
  for(let k=0;k<24;k++){
   const ang=k*Math.PI/12;
   box(x+cos(ang)*r,y+sin(ang)*r*.58,4,4,i%2?'#ff4358':GOLD)
  }
 }
}
