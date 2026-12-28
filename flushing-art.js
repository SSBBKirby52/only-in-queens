'use strict';
let flushingFloor=null,flushingProps=[];
function flushingTreeProp(x,y,kind=0,cherry=false){
 const k=floor(abs(kind));
 oval(x+7,y,19,6,'#21354e42');oval(x+3,y,11,4,'#1829484d');
 if(cherry){
  flushingProps.push({x:FLX+x,y:FLY+y,tree:true,fn:()=>{
   const u=FLX+x,v=FLY+y;
   box(u-4,v-24,8,24,'#59343b');box(u-3,v-20,2,18,'#8c5259');
   oval(u,v-38,22,17,INK);oval(u,v-38,20,15,'#e36f9c');oval(u-5,v-42,13,10,'#ff9ec4');oval(u+6,v-35,11,9,'#f582b0');
   for(let i=-12;i<=12;i+=8)dot(u+i,v-42+abs(i)/3,MILK)
  }});return
 }
 const art=treeArt[k%12]||(treeArt[k%12]=makeTree(k%12));
 flushingProps.push({x:FLX+x,y:FLY+y,tree:true,fn:()=>stamp(art,FLX+x-31,FLY+y-80)})
}
function unispherePlazaArt(x,y,w,h){
 // Iconic 1964 World's Fair Unisphere & Grand Reflecting Pool!
 const cx0=x+w/2,cy0=y+h/2+12;
 oval(cx0+4,cy0+6,w/2+4,h/2-6,'#1a2c4044');
 // Circular cream-stone coping & shimmering turquoise reflecting pool!
 oval(cx0,cy0,w/2,h/2-12,INK);oval(cx0,cy0,w/2-3,h/2-15,'#e6d9c3');
 oval(cx0,cy0,w/2-13,h/2-24,'#2288b5');oval(cx0,cy0-2,w/2-22,h/2-32,'#46bee0');
 // Three-legged granite tripod pedestal rising out of the water!
 poly(INK,cx0-34,cy0+16,cx0-12,cy0-14,cx0+12,cy0-14,cx0+34,cy0+16);
 poly('#7c879e',cx0-31,cy0+14,cx0-10,cy0-12,cx0+10,cy0-12,cx0+31,cy0+14);
 box(cx0-14,cy0-18,28,8,'#b5c2d9');
 // Monumental Stainless-Steel Unisphere Globe!
 const gy=cy0-58,gr=58;
 oval(cx0,gy,gr+2,gr+2,INK);oval(cx0,gy,gr,gr,'#7a8ea8');oval(cx0-4,gy-4,gr-8,gr-8,'#b5c9e0');
 // Open steel latitude & longitude wireframe arcs + gleaming silver continents!
 for(let i=-3;i<=3;i++){
  const ly=gy+round(i*15),lw=round(Math.sqrt(max(0,gr*gr-(i*15)*(i*15))));
  box(cx0-lw,ly,lw*2,2,'#26344d');box(cx0-lw,ly-1,lw*2,1,'#eef6ff')
 }
 for(const dx of [-36,-16,16,36]){
  line(cx0+dx*.4,gy-gr+4,cx0+dx,gy,INK,2);line(cx0+dx,gy,cx0+dx*.4,gy+gr-4,INK,2);
  line(cx0+dx*.4-1,gy-gr+4,cx0+dx-1,gy,'#e6f2ff',1)
 }
 // Raised stainless-steel land masses!
 for(const [mx,my,mw,mh] of [[-28,-22,18,16],[-14,4,14,22],[6,-28,28,16],[14,-6,20,18],[32,12,12,10]]){
  cut(cx0+mx,gy+my,mw,mh,INK,3);cut(cx0+mx+1,gy+my+1,mw-2,mh-2,'#e3eef7',2)
 }
 // Three iconic tilted steel satellite orbits ringing the globe!
 for(const tilt of [-.38,.36]){
  for(let k=0;k<32;k++){
   const a=k*Math.PI/16,rx=cos(a)*(gr+16),ry=sin(a)*20;
   const px=cx0+round(rx*cos(tilt)-ry*sin(tilt)),py=gy+round(rx*sin(tilt)+ry*cos(tilt));
   box(px,py,2,2,'#dce8f5')
  }
 }
 frame(cx0-96,y+h-24,192,20,INK,'#1a2542',2);box(cx0-94,y+h-22,188,1,GOLD);
 mid('THE UNISPHERE  -  1964',cx0,y+h-18,GOLD,1,1)
}
function citiFieldArt(x,y,w,h){
 // Iconic Citi Field red-brick Jackie Robinson Rotunda facade & Home Run Apple!
 const base=y+h,cx0=x+w/2;
 poly('#1c223850',x,base-2,x+w,y+12,x+w+14,y+24,x+w+14,base+10,x+12,base+10);
 // Stadium upper bowl & sweeping blue roof fascia!
 frame(x+14,y,w-28,h-48,INK,'#1e468c',2);
 box(x+18,y+4,w-36,14,'#ff6e24');
 // Red-brick Ebbets-inspired arched front facade!
 frame(x,base-116,w,116,INK,'#a8423a',2);
 bricks(x+2,base-114,w-4,112,['#a8423a','#bf5042','#913734'],'#dec0a2');
 // Grand Jackie Robinson Rotunda entrance arches!
 for(let i=0;i<7;i++){
  const ax=x+16+i*54;
  cut(ax,base-56,38,54,INK,10);cut(ax+2,base-54,34,52,i===3?'#19284d':'#2b4170',8);
  if(i!==3)for(let j=0;j<3;j++)box(ax+6,base-44+j*12,26,2,'#96b8e3')
 }
 // Illuminated blue-and-orange CITI FIELD marquee!
 frame(cx0-112,base-104,224,28,INK,'#153675',2);box(cx0-110,base-102,220,2,'#ff7729');box(cx0-110,base-79,220,2,'#ff7729');
 mid('CITI FIELD  -  QUEENS',cx0,base-95,MILK,1,1);
 // Iconic giant red Home Run Apple monument in the plaza!
 const ax=x+w-52,ay=base-14;
 frame(ax-18,ay-6,36,14,INK,'#2b324d',2);box(ax-16,ay-4,32,4,'#ff7729');
 oval(ax,ay-18,16,14,INK);oval(ax,ay-18,14,12,'#d92938');oval(ax-4,ay-22,6,5,'#ff7878');
 box(ax-1,ay-35,3,6,'#593424');oval(ax+4,ay-34,5,3,'#3ca856')
}
function nyPavilionArt(x,y,w,h){
 // Iconic 1964 World's Fair New York State Pavilion (3 Observation Towers + Tent of Tomorrow)!
 const base=y+h;
 poly('#1c2a3b48',x,base-2,x+w,y+12,x+w+12,y+22,x+w+12,base+8,x+10,base+8);
 // Elliptical Tent of Tomorrow concrete ring + colorful mosaic floor!
 oval(x+148,base-46,96,46,INK);oval(x+148,base-46,92,42,'#d4dbe6');
 oval(x+148,base-46,78,32,'#2c75a8');
 for(let i=0;i<12;i++){
  const ang=i*Math.PI/6;
  line(x+148,base-46,x+148+round(cos(ang)*78),base-46+round(sin(ang)*32),i%2?GOLD:'#ff756b',2)
 }
 // Sixteen slender concrete ring columns!
 for(let i=0;i<8;i++){
  const px=x+68+i*22;
  box(px,base-78,4,34,INK);box(px+1,base-77,2,32,'#eef4fa')
 }
 // Three iconic Space-Age concrete Observation Towers with flying-saucer decks!
 for(const [tx,th] of [[x+34,114],[x+64,136],[x+94,96]]){
  box(tx-4,base-th,9,th,INK);box(tx-3,base-th+1,7,th-2,'#c7d2e3');box(tx-2,base-th+1,2,th-2,MILK);
  oval(tx,base-th,18,6,INK);oval(tx,base-th,16,5,'#eef5ff');box(tx-12,base-th-1,24,2,'#2678d9')
 }
 frame(x+26,base-20,w-52,18,INK,'#1e2a4a',2);mid('1964 NY PAVILION',x+w/2,base-15,GOLD,1,1)
}
function mainStSubwayArt(x,y,w,h){
 // Iconic Flushing - Main Street (7 Train) Purple Bullet Subway Station!
 const base=y+h;
 poly('#21263d48',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#4b235c',2);
 bricks(x+2,y+26,w-4,h-28,['#b56550','#c9775c','#a15646'],'#e6b891');
 frame(x-4,y-4,w+8,28,'#e8ebe4','#151a31',2);
 // Classic MTA Purple 7 Local & Express Diamond Bullets!
 oval(x+16,y+10,8,8,'#a8329e');mid('7',x+16,y+6,MILK,1,1);
 poly('#a8329e',x+38,y+2,x+47,y+10,x+38,y+18,x+29,y+10);mid('7',x+38,y+6,MILK,1,1);
 label('Flushing - Main St',x+56,y+6,MILK,1,1);
 for(const a of [x+14,x+w-64])glass(a,base-38,48,30,true);
 for(let i=0;i<2;i++)shopdoor(x+102+i*32,base,30,'#752b80');
 for(const a of [x+8,x+w-12]){
  box(a,base-30,4,31,INK);oval(a+2,base-31,6,6,INK);oval(a+2,base-32,5,5,'#28bf79');box(a-3,base-31,11,2,MILK)
 }
}
function nanXiangArt(x,y,w,h){
 // Famous Nan Xiang Xiao Long Bao Soup Dumpling Restaurant!
 const base=y+h;
 poly('#241c3048',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#9c2832',2);
 bricks(x+2,y+22,w-4,h-24,['#b5363e','#9c2832','#c94a4a'],'#f0cf9e');
 frame(x-4,y-5,w+8,26,INK,'#6e1824',2);box(x-2,y-3,w+4,2,GOLD);
 mid('NAN XIANG DUMPLINGS',x+w/2,y+3,GOLD,1,1);
 stripeAwning(x-2,y+21,w+4,'#c9383e','#7a1c28','#fff2c4');
 shopdoor(x+14,base,24,'#6e1824');
 for(const a of [x+48,x+w-70]){
  glass(a,base-38,54,30,true);box(a+2,base-11,50,3,GOLD);
  for(let k=0;k<2;k++)plateIcon(3+k,a+14+k*26,base-22)
 }
 // Hanging glowing red lanterns!
 for(const lx of [x+14,x+w-14]){
  oval(lx,y+36,6,7,INK);oval(lx,y+36,5,6,'#ff4242');box(lx-2,y+30,5,2,GOLD);box(lx-2,y+41,5,2,GOLD)
 }
}
function flushingShopFront(x,y,w,h,title,c1,c2,accent,id){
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
   if(id===0)gearIcon(gearById[['queencrownboots','flushingcoat','worldsfaircap','mainstkicks'][k+(a>x+60?2:0)]],'',ix,iy);
   else if(id===1)gearIcon(gearById[['queencrownstar','unispherepike','worldsfairlamp','coronalance'][k+(a>x+60?2:0)]],'weapon',ix,iy);
   else if(id===2)petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'express7collar':'worldsfaircollar'))||1,ix,iy);
   else if(id===3){oval(ix+8,iy+9,6,6,INK);oval(ix+8,iy+9,5,5,k?'#ff75a0':'#ffd86b');dot(ix+8,iy+9,MILK)}
   else{frame(ix+3,iy+4,10,10,INK,'#3ca86b');box(ix+5,iy+6,6,6,'#d4ffba')}
  }
 }
 pot(x+w-7,base+3,6)
}
function willowLakeArt(x,y,w,h){
 const cx0=x+w/2,cy0=y+h/2;
 oval(cx0,cy0,w/2,h/2,INK);oval(cx0,cy0,w/2-2,h/2-2,'#82ba6c');
 oval(cx0,cy0,w/2-12,h/2-12,'#2684b0');oval(cx0,cy0-2,w/2-22,h/2-22,'#50c2e0');
 // Tiny wooden footbridge & lily pads!
 for(const [lx,ly] of [[cx0-34,cy0-16],[cx0+30,cy0+14],[cx0+12,cy0-28]]){
  oval(lx,ly,8,5,'#3ca85c');dot(lx+2,ly-1,'#ff9ec4')
 }
}
function buildFlushing(){
 const oldSeed=seed;seed=801964;
 flushingProps=[];
 const layer=surface(FLW,FLH);
 on(layer,()=>{
  // 1. Flushing Meadows–Corona Park lush green lawns + Downtown Flushing urban turf!
  box(0,0,FLW,FLH,'#64b365');
  texture(0,0,FLW,FLH,.042,['#59a65d','#73bf6b','#4d9957','#85cc73'],3);
  // Grand Unisphere paved World's Fair plaza!
  paving(440,80,660,310);
  // 2. Major Avenues: Roosevelt Ave, Main Street (E-W & N-S), Park Promenade!
  paving(436,570,1230,144);street(446,604,1212,76);
  paving(436,912,1230,142);street(446,944,1212,72);
  paving(786,336,148,830);street(808,346,104,812,true,true);
  paving(375,310,1245,86);
  for(const [sx,sw] of [[420,48],[1100,56],[1425,48]]){
   paving(sx-sw/2-16,320,sw+32,720);street(sx-sw/2,336,sw,680,true,false);
   junction(sx,642,sw/2,38);junction(sx,980,sw/2,36)
  }
  junction(860,642,52,38);junction(860,980,52,36);
  // 3. North Landmarks: NY State Pavilion (NW), THE UNISPHERE (N-Center), Citi Field (NE)!
  nyPavilionArt(125,135,255,155);
  unispherePlazaArt(590,96,360,224);
  citiFieldArt(1175,120,405,185);
  // 4. West Park: Willow Lake & Cherry Blossom Lawn!
  willowLakeArt(115,505,235,175);
  blooms(170,840,14);blooms(275,860,14);blooms(220,915,12);
  // 5. Roosevelt Ave & Main St North: 7 Train, Nan Xiang Dumplings, New World Mall, Kissena Tea!
  mainStSubwayArt(470,470,275,102);
  nanXiangArt(825,475,235,96);
  flushingShopFront(1140,468,255,104,'NEW WORLD MALL','#c94a38','#1f366e','#ffe27c',3);
  flushingShopFront(1445,480,165,92,'KISSENA TEA','#367a54','#1b4538','#d4ffba',4);
  // 6. Main St South Shops: Main St Style, Main St Armory, Flushing Paws, Main St Bakery!
  flushingShopFront(470,815,205,92,'MAIN ST STYLE','#2e6d85','#183d59','#ffe27c',0);
  flushingShopFront(975,815,215,92,'MAIN ST ARMORY','#6e3c82','#331c54','#7af2ff',1);
  flushingShopFront(1265,815,195,92,'FLUSHING PAWS','#d45e42','#782336','#ffeb94',2);
  flushingShopFront(1495,822,125,85,'MAIN ST BUNS','#c97c38','#6e3622','#fff2b8',3);
  // 7. Street Life: Parked Cars, Streetlamps, Benches, Hydrants, Bike Racks, Signs & Cherry Blossoms!
  surfCar(615,622,0,false,false);surfCar(1005,622,2,false,true);surfCar(1375,622,4,false,false);
  surfCar(605,960,1,false,true);surfCar(1165,960,3,false,false);
  for(const lx of [465,768,940,1132,1408,1605])lamp(lx,584,lx<900?1:-1);
  for(const lx of [465,768,940,1132,1408,1605])lamp(lx,926,lx<900?1:-1);
  for(const [bx,by] of [[380,460],[380,640],[380,820],[520,382],[1040,382],[1220,382],[1480,382]])parkBench(bx,by);
  for(const [hx,hy] of [[772,592],[948,592],[1126,592],[772,934],[948,934]])hydrant(hx,hy);
  for(const [rx,ry] of [[458,708],[758,708],[1132,708],[1450,708]])bikeRack(rx,ry);
  crossingSign(924,598,'Roosevelt Ave','Main St',true);
  crossingSign(924,938,'Kissena Blvd','Main St',true);
  greenSign(448,376,'Unisphere ^');greenSign(1178,322,'Citi Field');greenSign(136,496,'Willow Lake');
  // 8. Y-sorted Flushing Meadows oaks & vibrant pink Cherry Blossom trees!
  for(const [tx,ty,k,ch] of [
   [155,835,1,true],[215,825,4,false],[280,845,2,true],[175,905,6,false],[270,920,3,true],
   [150,435,5,true],[280,435,8,false],[355,455,2,true],[365,695,7,true],[365,865,4,false],
   [455,150,1,true],[455,250,3,false],[1065,150,2,true],[1065,250,6,false],
   [1640,220,4,false],[1640,380,7,true],[1640,560,2,false],[1640,760,5,true],[1640,980,9,false]
  ]){
   flushingTreeProp(tx,ty,k,ch)
  }
  for(let x=56;x<FLW-30;x+=54){
   if(x<560||x>980)flushingTreeProp(x,86,floor(x/27),x%108===56);
   if(x<760||x>960)flushingTreeProp(x,1148,floor(x/27)+2,x%108===56)
  }
  for(let y=126;y<FLH-70;y+=58){
   flushingTreeProp(42,y,floor(y/19),y%116===10)
  }
 });
 flushingFloor=layer;seed=oldSeed
}
function drawFlushing(actors){
 if(!flushingFloor)buildFlushing();
 cx=FLX+round(clamp(P.x-FLX-W/2,min(0,(FLW-W)/2),max(FLW-W,(FLW-W)/2)));
 cy=FLY+round(clamp(P.y-FLY-H/2-8,min(0,(FLH-H)/2),max(FLH-H,(FLH-H)/2)));
 box(0,0,W,H,'#354259');
 const t=titleMotion.matches?1:time;
 at(FLX-cx,FLY-cy,()=>{
  stamp(flushingFloor,0,0);
  // Shimmering Willow Lake ripples!
  for(let i=0;i<6;i++)box(165+mod(i*37+round(sin(t*2+i)*6),135),550+i*18,12,2,'#a6f4ff');
  // South exit sign back to Forest Hills!
  cut(798,1130,124,18,INK,3);cut(800,1132,120,14,'#1a5c46',2);
  mid('v FOREST HILLS',860,1136,GOLD,1,1);
  // Reflecting pool fountain jets & Unisphere boss energy shimmer!
  const clear=won('unisphere');
  for(let i=0;i<8;i++){
   const ang=t*(clear?2.5:6)+i*Math.PI/4,rx=770+round(cos(ang)*118),ry=220+round(sin(ang)*54);
   dot(rx,ry,clear?MILK:i%2?GOLD:ICE);
   if(!clear&&sin(t*5+i)>.3)shine(770+round(cos(ang)*70),162+round(sin(ang)*38),i%2?GOLD:ICE,2)
  }
  at(770,348,()=>{
   oval(0,2,15,4,'#161b3366');
   frame(-9,-22,18,22,INK,clear?'#1e6b58':'#2c528c');box(-7,-20,14,8,clear?MINT:GOLD);
   mid(clear?'OK':'64',0,-19,INK);
   if(mode==='world'&&(!clear||dist(P,flushingBoss)<78))balloon(0,-34,clear?'*':'!',!clear)
  });
  // Main Street colorful neon storefront twinkle!
  for(let x=478;x<1600;x+=32)dot(x,572,sin(t*4+x*.1)>0?GOLD:'#ff85a8')
 });
 const all=[...actors];
 for(const p of flushingProps)if(p.x>cx-75&&p.x<cx+W+75&&p.y>cy-55&&p.y<cy+H+90)all.push(p);
 at(-cx,-cy,()=>{
  all.sort((a,b)=>a.y-b.y);
  for(const a of all)if(a.x>cx-75&&a.x<cx+W+75&&a.y>cy-55&&a.y<cy+H+90){
   if(a.tree&&abs(a.x-P.x)<24&&P.y<a.y&&a.y-P.y<64)g.globalAlpha=.35;
   a.fn();g.globalAlpha=1
  }
 })
}
function unisphereBackdrop(w,h,boss=false,dawn=false){
 const t=titleMotion.matches?1:time;
 const sky=dawn?[[32,48,118],[114,72,154],[238,132,118],[255,218,148]]:
  boss?[[10,14,42],[24,26,82],[56,34,116],[94,54,142]]:
  [[30,78,148],[64,138,196],[128,198,222],[236,232,200]];
 const horizon=round(h*.58);
 titleBands(0,horizon,sky,w);
 // Distant 1964 NY State Pavilion towers & Citi Field silhouette on the horizon!
 for(const [tx,th] of [[round(w*.12),28],[round(w*.16),36],[round(w*.20),22]]){
  box(tx,horizon-th,4,th,boss?'#1b214a':'#3b5278');
  oval(tx+2,horizon-th,8,3,boss?'#2e3c78':'#5c78a6')
 }
 box(round(w*.74),horizon-18,round(w*.20),18,boss?'#2b1b38':'#6e3b46');
 // Sparkling Flushing Meadows reflecting pool!
 box(0,horizon,w,h-horizon,boss?'#12244f':'#21749e');
 for(let i=0;i<36;i++){
  const sx=mod(i*59+round(sin(t*2+i)*7),w),sy=horizon+4+mod(i*19,max(8,h-horizon-8));
  box(sx,sy,10,1,dawn?'#ffe9a888':boss?'#82f0ff77':'#b8f6ff88')
 }
 // Twinkling twilight stars in the upper sky!
 if(boss||dawn)for(let i=0;i<26;i++){
  const sx=mod(i*71+i*i*13,w),sy=4+mod(i*17,max(10,horizon-28));
  if(sin(t*3+i)>.3)shine(sx,sy,i%2?GOLD:MILK,1)
 }
}
function unisphereEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.galeTurn===b.turn||b.riffTurn===b.turn){
  for(let i=0;i<12;i++){
   const ang=i*Math.PI/6+u*6,r=16+u*68;
   shine(x+cos(ang)*r,y+sin(ang)*r*.62,i%2?MINT:GOLD,3)
  }
  return
 }
 // Blazing orbital rings sweeping across the entire screen!
 for(let i=0;i<5;i++){
  const r=round(mod(u*1.5+i*.2,1)*W*.66);
  for(let k=0;k<28;k++){
   const ang=k*Math.PI/14+u*3;
   box(x+cos(ang)*r,y+sin(ang)*r*.52,4,4,i%2?ICE:GOLD)
  }
 }
}
