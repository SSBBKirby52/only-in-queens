'use strict';
let hillsFloor=null,hillsProps=[];
function hillsTreeProp(x,y,kind=0,autumn=false){
 const k=floor(abs(kind));
 oval(x+7,y,19,6,'#21354e42');oval(x+3,y,11,4,'#1829484d');
 const art=autumn?(autumnOakArt[k%2]||(autumnOakArt[k%2]=makeAutumnOak(k%2))):(treeArt[k%12]||(treeArt[k%12]=makeTree(k%12)));
 hillsProps.push({x:HX+x,y:HY+y,tree:true,fn:()=>stamp(art,HX+x-31,HY+y-80)})
}
function tudorFront(x,y,w,h,title,brick,trim,roof,accent,shopId=-1){
 const base=y+h;
 poly('#291f3648',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,brick,2);
 bricks(x+2,y+24,w-4,h-26,[brick,'#a35144','#ba654f','#8c423b'],'#d9a684');
 // Classic Forest Hills Gardens Tudor half-timber upper half!
 box(x+2,y+16,w-4,24,'#f5e8cc');
 for(let i=x+12;i<x+w-8;i+=18){
  box(i,y+16,3,24,'#4d312e');
  if((i-x)%36<18)line(i,y+18,i+16,y+38,'#4d312e',2)
 }
 box(x+2,y+16,w-4,3,'#4d312e');box(x+2,y+38,w-4,3,'#4d312e');
 // Steep red-clay Tudor roof!
 poly(INK,x-5,y+20,x+12,y-10,x+w-12,y-10,x+w+5,y+20);
 for(let i=0;i<26;i++){
  const inset=floor((25-i)*.52);
  box(x-3+inset,y-8+i,w+6-2*inset,1,i%4?roof:trim)
 }
 if(title){
  frame(x+8,y-2,w-16,19,INK,'#1e2742',2);box(x+10,y,w-20,1,accent);
  mid(title,x+w/2,y+4,MILK,1,measure(title,1,1)<=w-20?1:0)
 }
 if(shopId>=0){
  stripeAwning(x-1,y+37,w+2,trim,roof,'#fff6dc');
  shopdoor(x+12,base,22,roof);
  for(const a of [x+42,x+w-60]){
   glass(a,base-35,48,28,true);box(a+2,base-10,44,3,accent);
   for(let k=0;k<2;k++){
    const ix=a+6+k*20,iy=base-30;
    if(shopId===0)gearIcon(gearById[['chelsea','tudorcoat','beret','metroshoes'][k+(a>x+60?2:0)]],'',ix,iy);
    else if(shopId===1)gearIcon(gearById[['austinstaff','stadiumaxe','velvetlamp','crystalpike'][k+(a>x+60?2:0)]],'weapon',ix,iy);
    else if(shopId===2)petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'tudorcollar':'gardencollar'))||1,ix,iy);
    else if(shopId===3)plateIcon(3+k,ix+8,iy+8);
    else{oval(ix+8,iy+8,7,7,INK);oval(ix+8,iy+8,5,5,'#262b47');oval(ix+8,iy+8,2,2,k?GOLD:'#ff6e82')}
   }
  }
 }else{
  shopdoor(x+floor(w/2)-10,base,20,roof);
  for(const wx of [x+16,x+w-32])windowpane(wx,base-36,16,20,true)
 }
 for(const px of [x+6,x+w-8])pot(px,base+3,6)
}
function stationSquareInn(x,y,w,h){
 // Iconic 1912 Forest Hills Inn & Station Square Brick Clock Tower!
 const base=y+h;
 poly('#291f364a',x,base-1,x+w,y+2,x+w+12,y+12,x+w+12,base+8,x+10,base+8);
 frame(x,y,w,h,INK,'#a64f42',2);
 bricks(x+2,y+22,w-4,h-24,['#a64f42','#b85c4b','#94433a','#c46d55'],'#dec0a2');
 // Tudor arched veranda along the Station Square ground level!
 for(let i=0;i<5;i++){
  const ax=x+14+i*54;
  cut(ax,base-42,42,42,INK,10);cut(ax+2,base-40,38,40,'#2e2742',8);
  glass(ax+6,base-36,30,26,true);box(ax+2,base-10,38,10,'#d9c4a3')
 }
 // Steep red-clay gabled roof.
 poly(INK,x-6,y+26,x+18,y-14,x+w-18,y-14,x+w+6,y+26);
 for(let i=0;i<36;i++){
  const inset=floor((35-i)*.6);
  box(x-4+inset,y-12+i,w+8-2*inset,1,i%4?'#b53f3a':'#d96248')
 }
 // Famous Forest Hills Inn Clock Tower rising on the west side!
 const tx=x+36,tw=54;
 frame(tx,y-58,tw,92,INK,'#b05446',2);
 bricks(tx+2,y-56,tw-4,88,['#b05446','#9c453c','#c26652'],'#e0c2a4');
 poly(INK,tx-5,y-56,tx+tw/2,y-86,tx+tw+5,y-56);
 for(let i=0;i<28;i++){
  const hw=round((i/28)*(tw/2+4));
  box(tx+tw/2-hw,y-84+i,hw*2,1,i%4?'#a83834':'#db6448')
 }
 // Illuminated clock face!
 oval(tx+tw/2,y-34,15,15,INK);oval(tx+tw/2,y-34,13,13,'#fff6d6');
 line(tx+tw/2,y-34,tx+tw/2,y-43,INK,2);line(tx+tw/2,y-34,tx+tw/2+7,y-34,INK,2);dot(tx+tw/2,y-34,'#c93842');
 frame(x+108,y-2,w-124,20,INK,'#1f2842',2);box(x+110,y,w-128,1,GOLD);
 mid('STATION SQUARE  -  1912',x+108+floor((w-124)/2),y+4,GOLD,1,1)
}
function lirrArcade(x,y,w,h){
 // Station Square Tudor LIRR Brick Bridge & Tea Room Arcade!
 const base=y+h;
 poly('#291f3644',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#8f4842',2);
 bricks(x+2,y+18,w-4,h-20,['#994c42','#ad5a4a','#87403b'],'#d6b394');
 box(x-3,y-2,w+6,20,INK);box(x-1,y,w+2,16,'#6e7b94');
 for(let i=x+4;i<x+w-8;i+=14)box(i,y+3,8,10,'#3b4661');
 frame(x+26,y+18,w-52,18,INK,'#1e2944',2);mid('FOREST HILLS LIRR',x+w/2,y+23,MILK,1,1);
 for(let i=0;i<3;i++){
  const ax=x+16+i*68;
  cut(ax,base-42,52,42,INK,10);cut(ax+2,base-40,48,40,'#382e4a',8);
  glass(ax+7,base-34,38,24,true)
 }
}
function subway71Art(x,y,w,h){
 // Iconic Forest Hills - 71st Ave Subway Entrance (E/F/M/R)!
 const base=y+h;
 poly('#212b4248',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#22524c',2);
 bricks(x+2,y+26,w-4,h-28,['#b56652','#c7775c','#a35849'],'#e3b58e');
 frame(x-4,y-4,w+8,28,'#e8ebe4','#151a31',2);
 const bullets=[['E','#2668dd'],['F','#f27a24'],['M','#f27a24'],['R','#f5c236']];
 bullets.forEach(([ch,col],i)=>{
  oval(x+14+i*18,y+10,8,8,col);mid(ch,x+14+i*18,y+6,ch==='R'?NAVY:MILK,1,1)
 });
 label('71 Av - Forest Hills',x+86,y+6,MILK,1,1);
 for(const a of [x+14,x+w-64])glass(a,base-38,48,30,true);
 for(let i=0;i<2;i++)shopdoor(x+96+i*32,base,30,'#1f6c66');
 for(const a of [x+8,x+w-12]){
  box(a,base-30,4,31,INK);oval(a+2,base-31,6,6,INK);oval(a+2,base-32,5,5,'#28bf79');box(a-3,base-31,11,2,MILK)
 }
}
function stadiumArt(x,y,w,h){
 // Historic 1923 Forest Hills Stadium (West Side Tennis Club horseshoe bowl)!
 const base=y+h,cx0=x+w/2;
 poly('#1c243855',x-6,base-2,x+w+6,y+12,x+w+18,y+24,x+w+18,base+10,x+12,base+10);
 // Horseshoe curved concrete & brick stadium walls!
 oval(cx0,y+92,w/2+6,92,INK);oval(cx0,y+92,w/2+3,89,'#d4c4a8');
 oval(cx0,y+88,w/2-14,72,'#626c85');oval(cx0,y+86,w/2-28,58,'#2c6b49');
 // Tennis court / concert turf lines inside the bowl!
 frame(cx0-74,y+52,148,66,MILK,'#388c58',2);
 box(cx0-72,y+84,144,2,MILK);box(cx0-1,y+54,2,62,MILK);
 // Tiered concrete seating rows arching around the bowl.
 for(let i=0;i<3;i++)oval(cx0,y+88,w/2-18-i*6,68-i*5,'#ffffff12');
 // Brick & ivy front facade along Burns Street.
 frame(x,base-88,w,88,INK,'#b05446',2);
 bricks(x+2,base-86,w-4,84,['#b05446','#9c463d','#c46854'],'#dfbfa1');
 // Grand Tudor concrete arches across the front!
 for(let i=0;i<7;i++){
  const ax=x+14+i*62;
  if(i===3)continue;
  cut(ax,base-52,44,44,INK,10);cut(ax+2,base-50,40,42,'#2a3552',8);
  for(let j=0;j<3;j++)box(ax+6,base-42+j*10,32,2,'#6d85a8')
 }
 // Center grand stadium entrance archway!
 cut(cx0-42,base-64,84,64,INK,14);cut(cx0-39,base-61,78,61,'#191d38',12);
 // Glowing stage spotlight beams peeking inside the arch!
 poly('#ffd97544',cx0-32,base-2,cx0-8,base-54,cx0+8,base-54,cx0+32,base-2);
 // Iconic green & gold stadium crest banner!
 frame(cx0-136,base-98,272,26,INK,'#195443',2);box(cx0-134,base-96,268,2,GOLD);box(cx0-134,base-75,268,2,GOLD);
 mid('FOREST HILLS STADIUM  -  1923',cx0,base-90,GOLD,1,1);
 // Four towering floodlight masts around the rim!
 for(const [mx,my] of [[x+44,y+24],[x+148,y+4],[x+w-148,y+4],[x+w-44,y+24]]){
  box(mx-2,my,4,36,INK);box(mx-1,my+1,2,34,'#93a1ba');
  frame(mx-14,my-10,28,12,INK,'#2c3552');
  for(let k=0;k<4;k++)box(mx-11+k*6,my-7,4,6,'#fff7b8')
 }
}
function stadiumMarquee(x,y,w,h){
 poly('#1c243844',x,y+h-1,x+w,y+2,x+w+8,y+8,x+w+8,y+h+5,x+6,y+h+5);
 frame(x,y,w,h,INK,'#8c3242',2);
 frame(x+5,y+5,w-10,26,INK,'#fff4cc',2);
 mid('TONIGHT',x+w/2,y+9,'#c93242',1,1);
 mid('HEADLINER',x+w/2,y+20,NAVY,1,1);
 frame(x+14,y+35,w-28,18,INK,'#243554');box(x+16,y+37,w-32,12,'#ffd875');
 for(let i=0;i<8;i++){dot(x+4+i*9,y+2,GOLD);dot(x+4+i*9,y+33,GOLD)}
}
function bistroTable(x,y,c){
 oval(x+2,y+3,13,5,'#2c243640');
 box(x-1,y-8,3,11,INK);
 oval(x,y-9,11,5,INK);oval(x,y-9,10,4,MILK);oval(x,y-9,8,3,c);
 dot(x-3,y-10,MILK);dot(x+3,y-9,GOLD);
 for(const d of [-1,1]){frame(x+d*13-3,y-6,6,8,INK,'#4a3538');box(x+d*13-2,y-5,4,4,c)}
}
function gardenFountain(x,y,w,h){
 const cx0=x+w/2,cy0=y+h/2;
 oval(cx0+3,cy0+3,w/2+2,h/2+2,'#21333044');
 oval(cx0,cy0,w/2,h/2,INK);oval(cx0,cy0,w/2-2,h/2-2,'#c7ba9e');
 oval(cx0,cy0,w/2-8,h/2-8,'#2c8cb5');oval(cx0,cy0-1,w/2-14,h/2-12,'#5cc4e6');
 frame(cx0-7,cy0-14,14,16,INK,'#b5a88d');oval(cx0,cy0-15,9,4,INK);oval(cx0,cy0-15,8,3,'#e3d7be');
 oval(cx0,cy0-19,4,4,'#a8f4ff');dot(cx0,cy0-21,MILK)
}
function buildHills(){
 const oldSeed=seed;seed=601923;
 hillsProps=[];
 const layer=surface(HW,HH);
 on(layer,()=>{
  // 1. Forest Hills Gardens lush lawns & stone curbs.
  box(0,0,HW,HH,'#76ba63');
  texture(0,0,HW,HH,.042,['#68ad59','#86c76b','#5d9e54','#96d173'],3);
  // 2. Station Square historic brick-and-cobble plaza (SW).
  box(74,724,638,312,'#a89782');
  for(let j=728;j<1032;j+=10)for(let i=78;i<708;i+=14){
   box(i+(j%20?0:6),j,12,8,pick(['#c4b299','#b8a48c','#d1c0a5','#ad9a82']))
  }
  frame(74,724,638,312,'#5e4942','#ffffff00',3);
  // 3. Roads: Austin Street (E-W), Burns St / Queens Blvd (N), Continental / 71st Ave (N-S), Flushing Overpass (NE).
  paving(44,500,HW-88,188);street(48,546,HW-96,76);
  paving(44,324,HW-88,92);street(48,342,HW-96,52);
  paving(766,110,148,1030);street(788,120,104,1020,true,true);
  paving(1176,48,158,340);street(1196,48,118,340,true,true);
  // Cross streets tying Station Square & Gardens to Austin Street.
  for(const sx of [320,680,1090,1420]){
   paving(sx-26,336,52,690);street(sx-18,348,36,670,true,false);
   junction(sx,584,18,38);junction(sx,368,18,26)
  }
  junction(840,584,52,38);junction(840,368,52,26);junction(1255,368,59,26);
  // 4. Forest Hills Stadium & Vintage Marquee (NW)!
  stadiumArt(140,130,460,195);
  stadiumMarquee(625,250,74,58);
  // 5. North Parkette & Queens Blvd Tudor Apartments!
  paving(916,204,184,104);frame(920,210,175,92,'#5c4a42','#65ab5b',2);
  blooms(956,246,12);blooms(1056,246,12);parkBench(1008,286);
  tudorFront(1395,185,195,96,'QUEENS BLVD FLATS','#9e4d42','#c9684b','#7d3336',GOLD,-1);
  // 6. Austin Street Storefronts & 71st Ave Subway Station!
  tudorFront(120,420,185,88,'AUSTIN STYLE','#386b78','#48a2ad','#204259','#ffe27c',0);
  tudorFront(375,420,195,88,'TUDOR STRINGS','#6b4380','#a85cc2','#3d2359','#ff8eb8',1);
  tudorFront(640,420,165,88,'CONTINENTAL PAWS','#b85a44','#e68b4a','#7a2f32','#ffeb94',2);
  tudorFront(915,420,185,88,"MARTHA'S COUNTRY BAKERY",'#a83c4c','#d95b6a','#6b1f33','#ffe382',3);
  subway71Art(1185,412,260,96);
  tudorFront(1485,426,120,82,'AUSTIN VINYL','#4a4870','#7d78b8','#27254a',ICE,4);
  // 7. Station Square (Forest Hills Inn Clock Tower + LIRR Tudor Arcade)!
  stationSquareInn(110,745,290,105);
  lirrArcade(440,745,225,92);
  for(const [tx,ty,col] of [[158,882,'#d6454c'],[212,882,'#3c9eb5'],[324,882,'#f2ae42'],[492,866,'#42a876'],[552,866,'#c9547d']]){
   bistroTable(tx,ty,col)
  }
  // 8. Forest Hills Gardens Tudor Cottages & Garden Fountain (SE)!
  tudorFront(965,765,165,86,'','#b05648','#d67554','#853438',GOLD,-1);
  tudorFront(1205,765,165,86,'','#a35e46','#cc8b58','#6e3a32',GOLD,-1);
  tudorFront(1435,765,145,86,'','#964d4a','#c76b64','#5c2c38',GOLD,-1);
  gardenFountain(1145,925,110,62);
  for(const [fx,fy] of [[992,870],[1104,870],[1232,870],[1344,870],[1462,870],[1548,870],[1130,956],[1270,956]])blooms(fx,fy,10);
  // 9. Street Life: Parked Cars, Streetlamps, Benches, Bike Racks, Hydrants, Mailboxes, Signs & Trees!
  surfCar(290,560,0,false,false);surfCar(565,560,1,false,true);
  surfCar(1110,560,2,false,false);surfCar(1485,560,4,false,true);
  surfCar(340,955,3,false,false);surfCar(625,955,1,false,true);
  for(const lx of [140,350,620,896,1156,1468])lamp(lx,514,lx<840?1:-1);
  for(const lx of [180,450,746,942,1260,1510])lamp(lx,676,lx<840?1:-1);
  for(const lx of [220,420,660,960,1190,1410])lamp(lx,742,lx<840?1:-1);
  for(const [bx,by] of [[342,516],[606,516],[882,516],[1142,516],[1464,516],[724,846],[934,846],[1080,995],[1318,995]])rockBench(bx,by);
  for(const [hx,hy] of [[352,538],[618,538],[898,538],[1164,538],[766,736],[906,736]])hydrant(hx,hy);
  for(const [mx,my] of [[330,520],[902,520],[1462,520],[424,856]])postbox(mx,my);
  for(const [rx,ry] of [[112,672],[600,672],[1136,672],[1458,672]])bikeRack(rx,ry);
  crossingSign(894,530,'Austin St','71 Av',true);
  crossingSign(894,358,'Burns St','71 Av',true);
  greenSign(108,864,'Station Sq');greenSign(976,756,'FH Gardens');greenSign(1176,120,'Flushing ^');
  // 10. Y-sorted Forest Hills Gardens oaks & autumn trees lining the perimeter & avenues!
  for(let x=42;x<HW-30;x+=48){
   if(x<1165||x>1345)hillsTreeProp(x,86,floor(x/24),x%96===42);
   if(x<740||x>940)hillsTreeProp(x,1112,floor(x/24)+3,x%144===42)
  }
  for(let y=126;y<HH-70;y+=54){
   if(y<520||y>650)hillsTreeProp(38,y,floor(y/18),y%108===18);
   hillsTreeProp(HW-38,y,floor(y/18)+5,y%108===72)
  }
  for(const [tx,ty,k,aut] of [[956,232,1,false],[1058,232,4,true],[1008,218,7,false],[940,860,2,true],[1148,860,6,false],[1388,860,8,true],[1592,860,3,false],[718,220,5,true],[718,320,9,false],[1362,250,10,true],[84,698,1,false],[732,960,4,true]]){
   hillsTreeProp(tx,ty,k,aut)
  }
 });
 hillsFloor=layer;seed=oldSeed
}
function drawHills(actors){
 if(!hillsFloor)buildHills();
 cx=HX+round(clamp(P.x-HX-W/2,min(0,(HW-W)/2),max(HW-W,(HW-W)/2)));
 cy=HY+round(clamp(P.y-HY-H/2-8,min(0,(HH-H)/2),max(HH-H,(HH-H)/2)));
 box(0,0,W,H,'#354259');
 const t=titleMotion.matches?1:time;
 at(HX-cx,HY-cy,()=>{
  stamp(hillsFloor,0,0);
  // South exit sign back to Forest Park.
  cut(778,1094,124,18,INK,3);cut(780,1096,120,14,'#1a5c46',2);
  mid('v FOREST PARK',840,1100,GOLD,1,1);
  // West Austin Street Overpass to Astoria (Chapter 7)!
  if(!astoriaOpen()){
   frame(44,548,14,72,INK,'#fff1c1');
   for(let y=552;y<614;y+=14)box(46,y,10,6,'#dc5844');
   cut(46,526,104,18,INK,3);cut(48,528,100,14,'#7a2638',2);
   mid('< ASTORIA (CH.7)',98,532,GOLD,1,1);
   if(mode==='world'&&dist(P,hillsAstoria)<88)balloon(62,522,'!',false)
  }else{
   for(const dy of [-34,34]){
    roadCone(56,584+dy);
    if(sin(t*4)>0)oval(56,572+dy,3,3,MINT)
   }
   cut(40,574,98,18,INK,3);cut(42,576,94,14,'#1a5c46',2);
   mid('< ASTORIA',89,580,GOLD,1,1);
   if(mode==='world'&&!P.enteredAstoria)balloon(62,566,'!')
  }
  // North-East Flushing Gate (opens for Final Chapter 8 once Astoria is cleared!).
  if(!flushingOpen()){
   frame(1192,86,126,12,INK,'#fff1c1');
   for(let x=1195;x<1310;x+=16)poly('#dc5844',x,87,x+7,87,x+14,96,x+7,96);
   for(const dx of [-58,58]){
    roadCone(1255+dx,102);
    if(sin(t*4+dx)>0)oval(1255+dx,90,3,3,GOLD)
   }
   cut(1190,62,130,18,INK,3);cut(1192,64,126,14,'#7a2638',2);
   mid('^ FLUSHING (CH. 8)',1255,68,GOLD,1,1);
   if(mode==='world'&&dist(P,hillsFlushing)<84)balloon(1255,60,'!',false)
  }else{
   for(const dx of [-62,62]){
    roadCone(1255+dx,98);
    if(sin(t*4)>0)oval(1255+dx,86,3,3,MINT)
   }
   cut(1194,62,122,18,INK,3);cut(1196,64,118,14,'#1a5c46',2);
   mid('^ FLUSHING',1255,68,GOLD,1,1);
   if(mode==='world'&&!P.enteredFlushing)balloon(1255,58,'!')
  }
  // Animated fountain splash in Forest Hills Gardens.
  const fx=1200,fy=956;
  for(let i=0;i<5;i++){
   const ang=t*4+i*1.25,dr=8+round(sin(t*5+i)*4);
   dot(fx+round(cos(ang)*dr),fy-16+round(sin(ang)*5),i%2?MILK:ICE)
  }
  // Sweeping Stadium floodlight beams & pulsing Stage Boss marker!
  const clear=won('headliner');
  if(!clear){
   for(const [sx,ang] of [[184,sin(t*2.1)*.5],[556,-sin(t*2.1)*.5]]){
    poly('#fff49e1c',sx,146,sx+round(ang*80)-28,318,sx+round(ang*80)+28,318)
   }
  }
  at(370,348,()=>{
   oval(0,2,14,4,'#191d3866');
   frame(-8,-22,16,22,INK,'#263254');box(-6,-20,12,8,clear?MINT:ROSE);
   mid(clear?'OK':'ON',0,-19,INK);
   if(mode==='world'&&(!clear||dist(P,hillsStadium)<76))balloon(0,-34,clear?'*':'!',!clear)
  });
  // Twinkling Austin Street bistro string lights.
  for(let x=126;x<1440;x+=36){
   const lit=sin(t*4+x*.1)>0;
   dot(x,508,lit?GOLD:'#b58a52')
  }
 });
 const all=[...actors];
 for(const p of hillsProps)if(p.x>cx-75&&p.x<cx+W+75&&p.y>cy-55&&p.y<cy+H+90)all.push(p);
 at(-cx,-cy,()=>{
  all.sort((a,b)=>a.y-b.y);
  for(const a of all)if(a.x>cx-75&&a.x<cx+W+75&&a.y>cy-55&&a.y<cy+H+90){
   if(a.tree&&abs(a.x-P.x)<24&&P.y<a.y&&a.y-P.y<64)g.globalAlpha=.35;
   a.fn();g.globalAlpha=1
  }
 })
}
function stadiumBackdrop(w,h,boss=false,dawn=false){
 const t=titleMotion.matches?1:time;
 const sky=dawn?[[42,46,112],[146,74,142],[246,142,114],[255,216,142]]:
  boss?[[14,12,38],[34,20,76],[74,28,108],[122,42,116]]:
  [[26,48,96],[44,88,142],[92,148,184],[216,204,174]];
 const horizon=round(h*.56);
 titleBands(0,horizon,sky,w);
 // Historic Forest Hills Stadium horseshoe stands silhouette!
 for(let x=0;x<w;x+=20){
  const arch=round(18+10*cos((x-w/2)/(w*.45)));
  box(x,horizon-arch,19,arch+2,boss?'#231b42':'#4f445c');
  cut(x+3,horizon-arch+5,13,arch-6,boss?'#140f2c':'#2c2742',3)
 }
 // Sweeping concert spotlights across the twilight sky!
 for(const [sx,dir] of [[round(w*.18),1],[round(w*.82),-1]]){
  const sway=round(sin(t*(boss?2.8:1.1)*dir)*38);
  poly(boss?'#ff75b822':'#fff4a820',sx,horizon-18,sx+sway-34,0,sx+sway+34,0)
 }
 // Concert stage & grass floor.
 box(0,horizon,w,h-horizon,boss?'#1f1c3a':'#2e6e4e');
 for(let i=0;i<22;i++){
  const sx=mod(i*61+round(sin(t*2+i)*6),w),sy=horizon+mod(i*21,max(8,h-horizon-4));
  box(sx,sy,10,2,boss?'#4b3478':'#429461')
 }
 // Crowd phone lights / stars in the stands!
 for(let i=0;i<30;i++){
  const fx=mod(i*47+i*i*7,w),fy=horizon-4-mod(i*13,18);
  if(sin(t*3.5+i)>.25)shine(fx,fy,i%3?GOLD:i%2?ICE:'#ff82b8',1)
 }
}
function headlinerEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.riffTurn===b.turn){
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6+u*5,r=14+u*60;
   staffNote(x+cos(a)*r,y+sin(a)*r*.65,2,i%2?GOLD:'#ff75a0')
  }
  return
 }
 // Blazing neon equalizer soundwave rings blasting across the stadium!
 for(let i=0;i<4;i++){
  const r=round(mod(u*1.4+i*.25,1)*W*.6);
  for(let k=0;k<24;k++){
   const ang=k*Math.PI/12;
   box(x+cos(ang)*r,y+sin(ang)*r*.6,4,4,i%2?'#ff528c':ICE)
  }
 }
}
