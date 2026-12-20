'use strict';
let rockFloor=null,rockProps=[];
function rockBridgeGate(){
 const open=rockOpen(),t=titleMotion.matches?0:time;
 if(!open){
  frame(731,6036,136,12,INK,'#fff1c1');
  for(let x=734;x<859;x+=16)poly('#dc5844',x,6037,x+7,6037,x+14,6046,x+7,6046);
  greenSign(739,6038,'Rockaway Bridge');
  if(mode==='world'&&dist(P,rockBridgeTrigger)<96)balloon(CB,6014,'!',false);
  return
 }
 // Open Cross Bay Veterans Memorial Bridge approach to Rockaway Beach.
 for(const dx of [-62,62]){
  roadCone(CB+dx,6034);
  const bx=CB+dx,lit=sin(t*4)>0;
  oval(bx,6022,3,3,lit?MINT:'#278c72');if(lit)dot(bx-1,6021,MILK)
 }
 cut(CB-62,6012,124,20,INK,3);cut(CB-60,6014,120,16,'#126253',2);
 mid('ROCKAWAY BEACH v',CB,6018,GOLD,1,1);
 if(mode==='world'&&!P.enteredRockaway)balloon(CB,6006,'!')
}
function rockTreeProp(x,y,kind=0){
 const k=floor(abs(kind))%12;
 oval(x+7,y,19,6,'#21354e42');oval(x+3,y,11,4,'#1829484d');
 const art=treeArt[k]||(treeArt[k]=makeTree(k));
 rockProps.push({x:RX+x,y:RY+y,tree:true,fn:()=>stamp(art,RX+x-31,RY+y-80)})
}
function rockBench(x,y){
 oval(x+3,y,20,4,SH);
 for(const a of [-14,12]){frame(x+a,y-18,4,19,INK,'#486065');box(x+a+1,y-6,1,5,'#849084')}
 for(let j=0;j<3;j++)frame(x-17,y-17+j*4,35,5,'#542e36','#c16d41');
 for(let j=0;j<3;j++)box(x-16,y-16+j*4,33,1,'#ffbb68');
 frame(x-18,y-8,37,6,wallEdge,'#ed964e');box(x-17,y-7,35,1,'#ffda88')
}
function rockFence(x,y,w){
 for(const dy of [-8,-3])frame(x,y+dy,w,3,'#745753',MILK);
 for(let i=x+2;i<x+w;i+=7){frame(i,y-11,4,13,'#735c54','#fff4dc');box(i+1,y-12,2,2,MILK)}
}
function surfCar(x,y,colIdx=0,hasBoard=false,rev=false){
 const [b,m,l]=[
  ['#1d5e8a','#3caee0','#a8f2ff'],
  ['#a83244','#eb525a','#ffa69e'],
  ['#b56522','#ffae2b','#fff099'],
  ['#226b5c','#3ec29d','#a8ffdc'],
  ['#563580','#9263c9','#e3baff']
 ][floor(abs(colIdx))%5];
 at(x+27,y+15,()=>{
  if(rev)g.scale(-1,1);
  oval(2,-1,28,7,SH);
  cut(-27,-19,54,15,INK,4);poly(INK,-21,-17,-14,-28,9,-28,20,-17);
  cut(-26,-18,52,11,b,3);box(-24,-17,48,6,m);
  poly(m,-19,-17,-13,-26,8,-26,18,-17);box(-13,-26,21,2,l);
  poly(INK,-17,-17,-12,-25,7,-25,16,-17);
  poly('#466481',-15,-18,-11,-24,-3,-24,-3,-18);
  poly('#496783',0,-18,0,-24,6,-24,13,-18);
  box(-23,-17,46,2,l);box(-24,-9,46,1,l);
  if(hasBoard){
   box(-19,-15,36,5,'#9e5c36');box(-18,-14,34,3,'#d48c52');
   box(-10,-30,2,3,INK);box(5,-30,2,3,INK);
   oval(-2,-31,18,3,INK);oval(-2,-31,17,2,GOLD);box(-14,-31,24,1,ROSE)
  }
  box(22,-15,4,4,MILK);box(-26,-14,4,4,'#e64334');
  for(const a of [-16,16]){oval(a,-5,5,5,INK);oval(a,-5,3,3,'#b8c2cc');oval(a,-5,1,1,'#4c4f68')}
 })
}
function busShelter(x,y){
 poly('#212b4244',x,y+17,x+48,y+2,x+53,y+7,x+53,y+20,x+5,y+20);
 frame(x,y-22,48,38,INK,'#32476b',2);
 glass(x+3,y-14,32,26,false);
 frame(x+36,y-14,9,26,INK,'#1e2948');box(x+38,y-11,5,10,GOLD);box(x+38,y+1,5,8,'#3cc4c2');
 frame(x-3,y-26,54,10,INK,'#225fb8',2);box(x-1,y-24,50,2,'#7cd6ff');
 mid('Q53 / Q22',x+24,y-23,MILK);
 frame(x+6,y+6,26,5,INK,'#d99552');box(x+7,y+7,24,1,'#ffe39e')
}
function bikeRack(x,y){
 oval(x+14,y+2,16,3,'#242c4444');
 for(let i=0;i<3;i++){
  const bx=x+i*10;
  frame(bx,y-11,8,12,INK,'#7f8fa8');box(bx+2,y-9,4,9,'#d4c7b0')
 }
 oval(x+4,y-3,4,4,INK);oval(x+4,y-3,2,2,'#cfd9e3');
 oval(x+18,y-3,4,4,INK);oval(x+18,y-3,2,2,'#cfd9e3');
 line(x+4,y-3,x+11,y-9,'#38c9c2',2);line(x+11,y-9,x+18,y-3,'#38c9c2',2);
 line(x+16,y-11,x+18,y-3,INK,2);box(x+13,y-12,5,2,GOLD)
}
function rockBin(x,y){
 oval(x+2,y+1,7,3,'#1724334d');
 frame(x-6,y-15,12,15,INK,'#24738c');box(x-5,y-14,10,2,'#62d6e0');
 for(let j=-11;j<-2;j+=3)for(let i=-4;i<=3;i+=3)box(x+i,y+j,2,2,'#174d66')
}
function beachShower(x,y){
 oval(x,y+2,12,5,'#64a8c766');oval(x,y+2,8,3,'#88d6e877');
 box(x-2,y-26,5,27,INK);box(x-1,y-25,3,25,'#2a84b8');box(x-1,y-24,1,22,'#82e5ff');
 box(x-8,y-25,17,4,INK);box(x-7,y-24,15,2,'#62c6e6');
 for(const sx of [-6,6]){box(x+sx,y-21,2,2,GOLD);dot(x+sx,y-17,ICE);dot(x+sx,y-12,MILK)}
}
function beachUmbrella(x,y,c1,c2,withGear=false){
 oval(x+5,y+3,18,5,'#89674544');
 cut(x-16,y+5,32,12,INK,2);cut(x-15,y+6,30,10,c2,1);
 for(let i=-12;i<=12;i+=6)box(x+i,y+6,2,10,MILK);
 if(withGear){
  frame(x+17,y+4,12,9,INK,'#d9454c');box(x+18,y+5,10,3,MILK);box(x+21,y+3,4,2,GOLD);
  oval(x-21,y+12,5,5,INK);oval(x-21,y+12,4,4,MILK);
  poly('#f05252',x-21,y+12,x-21,y+8,x-17,y+12);poly('#3a8de0',x-21,y+12,x-25,y+12,x-21,y+16);
  dot(x-21,y+12,GOLD)
 }
 box(x-1,y-22,3,26,INK);box(x,y-21,1,24,MILK);
 oval(x,y-19,19,8,INK);oval(x,y-20,18,7,MILK);
 for(let i=-2;i<=2;i++){
  const u=x+i*7;poly(i%2?MILK:c1,x,y-29,u-4,y-19,u+4,y-19);
  cut(u-4,y-20,8,5,i%2?'#ffefbd':c1,2)
 }
 oval(x,y-28,2,2,GOLD)
}
function beachChair(x,y,c){
 oval(x+2,y+3,12,4,'#89674544');
 frame(x-9,y-8,18,12,INK,MILK);box(x-7,y-6,14,8,c);
 box(x-7,y-3,14,2,MILK);
 frame(x-10,y+2,20,4,INK,'#7f8fa8');box(x-8,y+3,16,2,c)
}
function sandcastle(x,y){
 oval(x+2,y+3,18,6,'#9e7a4844');
 cut(x-14,y-7,28,11,INK,2);box(x-13,y-6,26,9,'#e6be75');box(x-13,y-6,26,2,'#fff0ba');
 for(const [tx,th] of [[-12,14],[0,18],[12,14]]){
  frame(x+tx-4,y-th,9,th+2,INK,'#dfae62');box(x+tx-3,y-th+1,7,th,'#f5d089');
  box(x+tx-4,y-th-2,3,3,'#f5d089');box(x+tx+2,y-th-2,3,3,'#f5d089');
  if(th===18){box(x,y-25,1,7,INK);poly('#e8434c',x+1,y-25,x+8,y-23,x+1,y-20)}
 }
 cut(x-3,y-3,6,6,'#6e4d32',2);
 frame(x+17,y-2,7,6,INK,'#3ca8e0');box(x+18,y-1,5,2,GOLD)
}
function plantedBoard(x,y,c1,c2){
 oval(x+3,y+2,8,3,'#89674544');
 oval(x,y-14,6,17,INK);oval(x,y-14,5,16,c1);
 box(x-1,y-28,2,28,c2);box(x-4,y-16,8,3,MILK)
}
function driftwood(x,y){
 oval(x+2,y+2,18,4,'#8967453a');
 cut(x-16,y-4,32,6,INK,2);box(x-15,y-3,30,4,'#b59876');box(x-13,y-3,26,1,'#e6cfb0');
 dot(x+16,y+3,'#ff7a5c');dot(x+15,y+2,'#ff7a5c');dot(x+17,y+2,'#ff7a5c');dot(x+16,y+1,GOLD);
 oval(x-14,y+4,3,2,MILK);dot(x-14,y+4,'#ff94a8')
}
function duneGrass(x,y){
 for(let i=-8;i<=8;i+=4){
  const h=7+abs(i%3)*3;
  line(x+i,y,x+i+(i<0?-2:2),y-h,'#4d9c5a',2);dot(x+i+(i<0?-2:2),y-h,'#a6de78')
 }
}
function lifeguardTower(x,y){
 poly('#89674548',x,y+33,x+34,y+6,x+40,y+12,x+40,y+36,x+6,y+36);
 frame(x,y,34,34,INK,'#d64545',2);box(x+3,y+3,28,12,MILK);mid('NYC',x+17,y+6,'#2160a8',1,1);
 box(x+4,y+17,26,14,'#d9975a');
 for(let ry=y+19;ry<y+31;ry+=4)box(x+8,ry,18,2,'#8f5438');
 oval(x+32,y+19,4,7,INK);oval(x+32,y+19,3,6,'#ff6e38');box(x+31,y+15,2,8,GOLD)
}
function lifeguardBoat(x,y){
 oval(x+22,y+14,24,6,'#8967454d');
 poly(INK,x-2,y+9,x+7,y+1,x+37,y+1,x+44,y+9,x+37,y+17,x+7,y+17);
 poly('#d94148',x,y+9,x+8,y+3,x+36,y+3,x+42,y+9,x+36,y+15,x+8,y+15);
 poly(MILK,x+4,y+9,x+10,y+5,x+34,y+5,x+38,y+9,x+34,y+13,x+10,y+13);
 for(const sx of [x+14,x+26])box(sx,y+5,4,8,'#c9834b');
 line(x+8,y+7,x+34,y+11,'#f2c572',2);line(x+8,y+11,x+34,y+7,'#f2c572',2)
}
function beachBungalow(x,y,w,h,wall,roof,trim){
 poly('#33223f42',x,y+h-1,x+w,y+2,x+w+10,y+11,x+w+10,y+h+6,x+8,y+h+6);
 frame(x,y,w,h,wallEdge,wall,2);
 for(let j=y+4;j<y+h-5;j+=5)box(x+2,j,w-4,1,'#4c36482b');
 poly(INK,x-5,y+18,x+10,y-10,x+w-10,y-10,x+w+5,y+18);
 for(let i=0;i<26;i++){
  const inset=floor((25-i)*.55);
  box(x-3+inset,y-8+i,w+6-2*inset,1,i%4?roof:trim)
 }
 box(x-4,y+18,w+8,3,MILK);
 const midX=x+floor(w/2);
 shopdoor(midX-9,y+h,18,roof);
 if(w>=100){windowpane(x+12,y+26,15,18,false);windowpane(x+w-27,y+26,15,18,false)}
 else windowpane(midX-7,y+24,14,14,false);
 for(const a of [x+5,x+w-5])pot(a,y+h+2,6)
}
function rockShopFront(x,y,w,h,title,c1,c2,accent,id){
 const base=y+h;
 poly('#33223f48',x,base-1,x+w,y+2,x+w+12,y+12,x+w+12,base+8,x+10,base+8);
 frame(x,y,w,h,wallEdge,c1,2);
 for(let j=y+4;j<base-5;j+=6)box(x+2,j,w-4,1,'#2d224033');
 frame(x-3,y-4,w+6,26,INK,c2,2);box(x,y-2,w,2,accent);
 mid(title,x+w/2,y+4,MILK,measure(title,2,1)<w-10?2:1,1);
 stripeAwning(x-2,y+22,w+4,c1,c2,accent);
 shopdoor(x+12,base,23,c2);
 for(const a of [x+43,x+100]){
  glass(a,base-38,52,31,true);box(a+2,base-11,48,3,accent);
  for(let k=0;k<2;k++){
   const ix=a+6+k*22,iy=base-32;
   if(id===0)gearIcon(gearById[['sandals','wetsuit','shades','hawaiian'][k+(a>x+60?2:0)]],'',ix,iy);
   else if(id===1)gearIcon(gearById[['conchbell','lighthouse','glacier','atlantic'][k+(a>x+60?2:0)]],'weapon',ix,iy);
   else if(id===2)petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'riptide':'coralreef'))||1,ix,iy);
   else plateIcon(3+k,ix+8,iy+8)
  }
 }
 if(id===2){pawPrint(x+11,y+9,GOLD);pawPrint(x+w-11,y+9,GOLD)}
 else if(id===1){shine(x+11,y+9,GOLD,3);shine(x+w-11,y+9,ICE,3)}
 else if(id===3){oval(x+12,y+9,5,5,'#ff8eb3');oval(x+w-12,y+9,5,5,MINT)}
 else{lifeRing(x+11,y+9,6);lifeRing(x+w-11,y+9,6)}
 pot(x+w-7,base+3,7)
}
function rockStationArt(x,y,w,h){
 const base=y+h;
 frame(x-65,y-36,w+140,34,INK,'#5b6885',2);
 for(let i=x-58;i<x+w+66;i+=12)box(i,y-32,6,26,'#3a425e');
 for(const ry of [y-26,y-12]){box(x-63,ry,w+136,3,INK);box(x-63,ry,w+136,1,'#d4dfe8')}
 frame(x,y,w,h,INK,'#22615c',2);
 bricks(x+2,y+24,w-4,h-26,['#b5604d','#c97055','#a95547','#d47f5a'],'#e6a67d');
 frame(x-4,y-4,w+8,28,'#e8ebe4','#151a31',2);
 oval(x+16,y+10,9,9,'#2668dd');mid('A',x+16,y+6,MILK,1,1);
 oval(x+36,y+10,9,9,'#6a748a');mid('S',x+36,y+6,MILK,1,1);
 label('Beach 90 St  -  Rockaway',x+52,y+6,MILK,1,1);
 for(const a of [x+14,x+w-64])glass(a,base-38,48,30,false);
 for(let i=0;i<2;i++)shopdoor(x+94+i*32,base,30,'#1f6c66');
 for(const a of [x+8,x+w-12]){
  box(a,base-30,4,31,INK);oval(a+2,base-31,6,6,INK);oval(a+2,base-32,5,5,'#28bf79');box(a-3,base-31,11,2,MILK)
 }
}
function boardwalkPavilion(x,y,w,h,title='BOARDWALK BITES',banner='#b83a4a',stripe1='#ff8746',stripe2='#c4433f',arcade=false){
 const base=y+h;
 poly('#33223f44',x,base-1,x+w,y+2,x+w+10,y+12,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,arcade?'#3c2c6b':'#1e7688',2);
 box(x+3,y+22,w-6,h-25,arcade?'#2b2254':'#fff0c7');
 if(!arcade)for(let i=x+7;i<x+w-6;i+=9)box(i,y+22,1,h-25,'#e4bd87');
 frame(x-4,y-5,w+8,24,INK,banner,2);box(x,y-3,w,2,'#ffcb57');
 mid(title,x+w/2,y+2,MILK,1,1);
 stripeAwning(x-2,y+19,w+4,stripe1,stripe2,'#fff5cc');
 if(arcade){
  for(let i=0;i<4;i++){
   const ax=x+16+i*32;
   frame(ax,base-32,22,26,INK,['#e84c5c','#39a8e0','#52c46b','#f5b73b'][i]);
   box(ax+3,base-28,16,12,'#192347');box(ax+5,base-26,12,8,i%2?ICE:GOLD);
   box(ax+5,base-13,4,3,MILK);box(ax+12,base-13,4,3,ROSE)
  }
 }else{
  frame(x+18,base-30,w-36,22,INK,'#26405f',2);
  box(x+21,base-27,w-42,14,'#ffcf77');
  for(let i=0;i<3;i++)plateIcon(i+3,x+38+i*floor((w-76)/2),base-18);
  frame(x+14,base-9,w-28,8,INK,'#c87a48');box(x+16,base-8,w-32,2,'#ffe49e')
 }
 for(const a of [x+7,x+w-9])pot(a,base+3,6)
}
function buildRockaway(){
 const oldSeed=seed;seed=90116;
 rockProps=[];
 const layer=surface(RW,RH);
 on(layer,()=>{
  // 1. North Jamaica Bay & South Atlantic Ocean backdrops.
  box(0,0,RW,132,'#3496bd');
  for(let y=0;y<128;y+=5)box(0,y,RW,4,pick(['#40a7c4','#369bc0','#4bb0c8']));
  // Scenic Jamaica Bay fishing piers & moored boats along the north shore.
  pier(156,66,54,54,false);pier(942,68,52,52,false);pier(1414,66,52,54,false);
  boat(128,82,'#d94b4b');boat(238,76,'#2a86b5');boat(612,72,'#f2a74b');
  boat(1022,78,'#2ea38c');boat(1490,78,'#c9547d');
  box(0,118,RW,495,'#8bd061');texture(0,118,RW,495,.038,grass,3);
  box(0,116,RW,6,'#e8cc84');box(0,122,RW,3,'#4c7f57');
  // 2. Cross Bay Veterans Memorial Bridge landing from the north.
  box(714,0,132,140,'#2e3c59');paving(720,0,120,140);street(732,0,96,140,true,true);
  for(const rx of [718,840]){
   box(rx-3,0,7,125,INK);box(rx-2,0,5,125,'#6b96a8');box(rx-1,0,2,125,'#d4f0ec')
  }
  // 3. Roads: Beach Channel Dr, Rockaway Beach Blvd, Shore Front Pkwy & 4 cross-streets.
  paving(44,116,RW-88,92);paving(44,330,RW-88,118);paving(44,562,RW-88,58);
  for(const [sx,sw] of [[240,42],[520,42],[780,78],[1180,42]])paving(sx-sw/2-18,124,sw+36,488);
  street(48,136,RW-96,52);street(48,354,RW-96,68);street(48,578,RW-96,36);
  for(const [sx,sw] of [[240,42],[520,42],[780,78],[1180,42]]){
   street(sx-sw/2,136,sw,478,true,sx===780);
   junction(sx,162,sw/2,26);junction(sx,388,sw/2,34);junction(sx,596,sw/2,18)
  }
  // 4. Bayside Skatepark (west) & Beach 90th A/S Station (east).
  paving(92,208,216,118,22);frame(92,208,216,118,'#606c86','#cfd4d8',2);
  box(106,218,188,96,'#bcc4cf');
  frame(132,226,88,22,INK,'#567396',2);box(134,228,84,6,'#8ec7de');
  frame(266,228,62,20,INK,'#c85c4f',2);box(268,230,58,5,'#ffad72');
  line(142,272,210,272,INK,4);line(143,272,209,272,GOLD,2);
  greenSign(98,322,'Bayside Skatepark');
  rockStationArt(1110,118,255,95);
  // 5. Boulevard Shops (Boarder's Choice, Jetty Armory, Surf Paws, Surfside Gelato).
  rockShopFront(310,252,165,84,"BOARDER'S CHOICE",'#20949c','#174764','#ffe27c',0);
  rockShopFront(565,252,165,84,'JETTY ARMORY','#7353b3','#3a2468','#7af2ff',1);
  rockShopFront(885,252,165,84,'SURF PAWS','#e8774d','#8b2f4d','#ffeb94',2);
  rockShopFront(1248,250,178,84,'SURFSIDE GELATO','#eb6a8b','#7d244c','#ffeb94',3);
  // 6. Colorful Rockaway Beach Bungalows + Beach 91st Cottage + Front Yard Fences & Flowers.
  beachBungalow(100,458,105,76,'#ffdc9e','#d4534a','#ff9a68');
  beachBungalow(315,458,165,76,'#9ee6df','#256985','#52b5be');
  beachBungalow(580,458,130,76,'#ffd0b8','#8a4678','#d47cb0');
  beachBungalow(890,458,165,76,'#f9f1c2','#27806c','#62c897');
  beachBungalow(1070,464,66,70,'#ffc7d6','#b83a5c','#ff9eb8');
  beachBungalow(1265,458,175,76,'#b7d6f7','#395794','#74a8e3');
  for(const [fx,fy,fw] of [[96,554,40],[168,554,38],[312,554,60],[418,554,62],[578,554,48],[660,554,50],[888,554,60],[994,554,60],[1262,554,66],[1374,554,66]])rockFence(fx,fy,fw);
  for(const [bx,by] of [[116,548],[336,548],[462,548],[604,548],[916,548],[1032,548],[1288,548],[1418,548],[410,236],[640,236],[964,236]])blooms(bx,by,9);
  for(const [sx,sy,r,fl] of [[86,528,8,true],[294,528,8,true],[492,528,8,false],[566,528,8,true],[876,528,8,true],[1250,528,8,true],[1452,528,9,true],[484,328,7,true],[868,328,7,true],[1442,326,8,true]])shrub(sx,sy,r,fl);
  for(const [px,py,c1,c2] of [[208,528,'#ff6565',GOLD],[483,528,ICE,MILK],[1058,528,'#65d68a',GOLD],[1444,528,'#ff9447',ICE]])plantedBoard(px,py,c1,c2);
  // 7. Street Life: Parked Surf Wagons, Q53 Bus Shelter, Bike Racks, Hydrants, Mailboxes, Lamps & Coastal Trees.
  surfCar(490,144,0,true,false);
  surfCar(942,144,2,true,true);
  surfCar(1408,144,1,false,true);
  surfCar(102,356,3,true,false);
  surfCar(700,404,4,false,true);
  surfCar(605,578,2,true,false);
  surfCar(870,578,0,true,true);
  busShelter(1076,332);
  for(const [rx,ry] of [[304,336],[870,336],[1234,336],[380,628],[984,628]])bikeRack(rx,ry);
  for(const [hx,hy] of [[276,348],[554,348],[866,348],[1222,348],[276,568],[864,568],[1224,568]])hydrant(hx,hy);
  for(const [mx,my] of [[292,342],[856,214],[1132,344],[1442,344]])postbox(mx,my);
  for(const [bx,by] of [[420,214],[620,214],[950,214],[1320,232],[722,566],[852,566]])rockBench(bx,by);
  for(const [tx,ty] of [[300,344],[558,344],[1062,344],[1440,566],[80,566]])rockBin(tx,ty);
  for(const [tx,ty,k] of [[72,226,1],[72,448,4],[72,542,7],[418,224,2],[556,222,5],[862,226,8],[1054,224,3],[1472,228,6],[1476,326,9],[1474,458,11],[1474,544,0],[302,456,10],[566,456,2],[876,456,5],[1248,456,8]]){
   rockTreeProp(tx,ty,k)
  }
  crossingSign(836,192,'Beach Channel Dr','Beach 94 St',true);
  crossingSign(836,348,'Rockaway Beach Blvd','Beach 94 St',true);
  greenSign(268,350,'Beach 102 St');greenSign(548,350,'Beach 97 St');greenSign(1210,350,'Beach 90 St');
  for(const lx of [162,402,684,858,1084,1392])lamp(lx,198,lx<780?1:-1);
  for(const lx of [206,486,734,828,1144,1390])lamp(lx,348,lx<780?1:-1);
  for(const lx of [190,490,740,836,1150,1418])lamp(lx,614,lx<780?1:-1);
  // 8. Iconic Rockaway Boardwalk with blue/teal wave stripes & 4 Boardwalk Pavilions.
  box(40,614,RW-80,104,'#938f9f');
  for(let x=44;x<RW-44;x+=12){
   box(x,616,11,98,x%24?'#dbd3c6':'#d0c7b9');box(x,616,11,2,'#f6eedb');
   box(x,710,11,4,'#6d6c80')
  }
  for(let x=44;x<RW-44;x+=4){
   const wy=666+round(4*sin(x*.045));
   box(x,wy,4,7,'#2695b3');box(x,wy+2,4,3,'#6ee6e8')
  }
  for(const rx of [74,316,634,712,892,960,1208,1446])rockBench(rx,638);
  for(const bx of [282,608,926,1176,1420])rockBin(bx,638);
  boardwalkPavilion(115,578,152,66,'ROCKAWAY ARCADE','#3a2468','#6a46b8','#3a2468',true);
  boardwalkPavilion(410,582,180,76,'BOARDWALK BITES','#b83a4a','#ff8746','#c4433f',false);
  frame(1030,588,120,66,INK,'#2f7e8a',2);box(1033,591,114,60,'#54b5b3');
  frame(1027,584,126,18,INK,'#e0584c',2);mid('SURF SHACK',1090,590,MILK,1,1);
  for(let i=0;i<5;i++){
   const sx=1042+i*22;
   oval(sx,634,6,18,INK);oval(sx,634,5,17,['#ff6565',GOLD,ICE,'#8ce973','#d688ff'][i]);
   box(sx,618,1,32,MILK)
  }
  boardwalkPavilion(1245,578,152,66,'BEACH 90 TACOS','#1e6b58','#f29e38','#c7443a',false);
  for(let x=48;x<RW-52;x+=12){
   if((x>210&&x<285)||(x>485&&x<560)||(x>740&&x<825)||(x>1145&&x<1225))continue;
   box(x,710,12,4,'#875542');box(x,710,12,1,'#f2c588');box(x,710,3,8,INK)
  }
  for(const sx of [200,478,732,1138])beachShower(sx,736);
  // 9. Lively Golden Atlantic Ocean Beach & Props.
  box(40,716,RW-80,206,'#f3d58e');
  texture(44,720,RW-88,198,.045,['#ffe7a8','#e4be73','#f7de9a','#d7ab66'],3);
  box(40,906,RW-80,18,'#d4a969');
  for(const gx of [72,112,158,312,424,600,676,872,960,1040,1260,1340,1448,1486])duneGrass(gx,726);
  frame(220,762,130,86,'#fff4d6','#ecc97c',2);
  box(242,796,86,4,INK);box(243,797,84,2,MILK);
  for(let x=246;x<326;x+=8)box(x,800,1,11,'#fff4d6');
  for(const px of [242,326])frame(px,790,4,22,INK,'#7f8ba8');
  oval(276,826,4,4,INK);oval(276,826,3,3,MILK);dot(275,825,GOLD);
  lifeguardTower(782,786);
  lifeguardBoat(832,798);
  lifeguardTower(1198,782);
  for(const [ux,uy,c1,c2,gear] of [
   [108,766,'#ff8c42','#80e5fa',false],
   [164,782,'#f05252','#48b6c7',true],
   [396,766,'#3a8de0','#ffcb57',true],
   [536,772,'#e85278','#8ce973',false],
   [650,766,'#42b883','#ff8b86',true],
   [714,786,'#ffae2b','#52a8e8',false],
   [935,770,'#a464dc','#80e5fa',true],
   [1008,782,'#f05252','#ffdb66',false],
   [1100,764,'#3a8de0','#ff94a8',true],
   [1288,772,'#ff8c42','#48b6c7',false],
   [1362,782,'#42b883','#ffdb66',true],
   [1446,770,'#e85278','#80e5fa',false]
  ]){
   beachUmbrella(ux,uy,c1,c2,gear)
  }
  for(const [cx0,cy0,col] of [[132,796,'#ff6565'],[426,784,'#3caee0'],[678,784,'#ffcf4a'],[968,786,'#a464dc'],[1320,788,'#42b883'],[1414,792,'#ff8746']]){
   beachChair(cx0,cy0,col)
  }
  for(const [bx,by,c1,c2] of [[86,842,'#ff6565',MILK],[362,846,GOLD,ROSE],[898,836,ICE,MILK],[1158,844,'#8ce973',GOLD],[1472,840,'#d688ff',MILK]]){
   plantedBoard(bx,by,c1,c2)
  }
  for(const [sx,sy] of [[318,882],[524,876],[708,884],[964,878],[1136,884],[1418,876]])sandcastle(sx,sy);
  for(const [dx,dy] of [[122,888],[468,892],[652,894],[848,890],[1018,892],[1388,892]])driftwood(dx,dy);
  // 10. Atlantic Ocean water & two rocky stone Jetties.
  box(0,920,RW,RH-920,'#247da8');
  for(let y=924;y<RH;y+=6)box(0,y,RW,5,pick(['#2988b3','#21749d','#2f94bc','#1f6b96']));
  for(const [jx,jw] of [[346,62],[1248,96]]){
   cut(jx-3,900,jw+6,116,INK,4);
   for(let j=0;j<10;j++)for(let i=0;i<floor(jw/16);i++){
    const rx=jx+8+i*16+(j%2)*4,ry=906+j*11;
    oval(rx,ry,9,6,INK);oval(rx,ry-1,8,5,pick(['#697592','#7b88a6','#5b6582','#8a97b2']));
    box(rx-4,ry-4,6,2,'#c7d4e6')
   }
  }
  greenSign(1240,894,'East Jetty');greenSign(330,894,'West Jetty');
  box(0,116,44,810,'#3496bd');box(RW-44,116,44,810,'#3496bd')
 });
 rockFloor=layer;seed=oldSeed
}
function drawRockaway(actors){
 if(!rockFloor)buildRockaway();
 cx=RX+round(clamp(P.x-RX-W/2,min(0,(RW-W)/2),max(RW-W,(RW-W)/2)));
 cy=RY+round(clamp(P.y-RY-H/2-8,min(0,(RH-H)/2),max(RH-H,(RH-H)/2)));
 box(0,0,W,H,'#247da8');
 const t=titleMotion.matches?1:time;
 at(RX-cx,RY-cy,()=>{
  stamp(rockFloor,0,0);
  // Rolling Atlantic white-foam waves along the shoreline.
  for(let i=0;i<3;i++){
   const y=922+i*36+round(sin(t*2.4+i*1.8)*5);
   for(let x=40;x<RW-40;x+=14){
    if((x>342&&x<412)||(x>1244&&x<1348))continue;
    const dy=round(2*sin(x*.05+t*3+i));
    box(x,y+dy,11,3,'#9eeef5');box(x+1,y+dy,8,1,MILK)
   }
  }
  // Bobbing surfers & sailboats out in the Atlantic swells.
  for(const [sx0,sy0,col,phase] of [[212,968,'#ff6565',0],[618,978,GOLD,1.6],[942,966,ICE,3.1],[1462,974,'#8ce973',4.4]]){
   const sx=sx0+round(sin(t*.9+phase)*16),sy=sy0+round(sin(t*2.8+phase)*3);
   oval(sx,sy+2,10,3,'#1a5a8588');
   oval(sx,sy,9,3,INK);oval(sx,sy,8,2,col);
   box(sx-2,sy-5,4,5,'#263252');oval(sx,sy-7,2,2,'#ffc794')
  }
  for(const [bx0,by0,phase] of [[498,1018,0],[1108,1022,2.2]]){
   const bx=bx0+round(sin(t*.5+phase)*24),by=by0+round(sin(t*2+phase)*2);
   oval(bx,by+4,16,4,'#144a7588');
   poly(INK,bx-14,by,bx+14,by,bx+9,by+6,bx-9,by+6);
   poly(MILK,bx-12,by+1,bx+12,by+1,bx+8,by+5,bx-8,by+5);
   box(bx-1,by-20,2,21,INK);
   poly('#ffcf52',bx+1,by-19,bx+13,by-3,bx+1,by-3);
   poly('#ff6e6e',bx-1,by-17,bx-10,by-3,bx-1,by-3)
  }
  // Fluttering lifeguard flags on both towers.
  for(const [fx,fy] of [[814,786],[1230,782]]){
   box(fx,fy-18,2,19,INK);
   const wave=round(sin(t*6+fx)*2);
   poly('#e83b4c',fx+2,fy-18,fx+15,fy-15+wave,fx+2,fy-10)
  }
  // Pecking & hopping beach seagulls on the sand.
  for(const [gx0,gy0,phase,side] of [[186,892,0,1],[566,888,1.5,-1],[752,894,2.8,1],[1092,890,4.1,-1],[1368,882,5.2,1]]){
   const gx=gx0+round(sin(t*.8+phase)*8),gy=gy0+round(sin(t*2+phase));
   oval(gx+1,gy,5,2,'#89674544');
   at(gx,gy,()=>{
    if(side<0)g.scale(-1,1);
    const peck=sin(t*3.2+phase)>.55?3:0;
    box(-2,-3,1,3,'#e88b38');box(1,-3,1,3,'#e88b38');
    oval(0,-5,5,3,INK);oval(-1,-5,4,2,MILK);box(-4,-6,4,2,'#93a1ba');
    oval(3,-8+peck,2,2,INK);oval(3,-8+peck,1,1,MILK);box(5,-8+peck,2,1,GOLD)
   })
  }
  // North bay shimmer & bridge exit sign.
  for(let x=60;x<RW-60;x+=46){
   if(x>690&&x<860)continue;
   box(x+round(sin(t*2+x)*4),52+(x%37),10,1,'#a7f3e4')
  }
  cut(720,46,120,18,INK,3);cut(722,48,116,14,'#126253',2);
  mid('^ BROAD CHANNEL',780,52,GOLD,1,1);
  // East Jetty Conch Bell & King Tide silhouettes in the surf.
  const clear=won('kraken');
  const ux=1295,uy=952;
  at(ux,uy,()=>{
   oval(1,2,14,4,'#18203c88');
   for(const dx of [-10,8])frame(dx,-22,5,24,INK,'#8d5846');
   frame(-13,-26,28,5,INK,'#a6644c');
   oval(0,-12,8,7,INK);oval(0,-12,7,6,'#ff8c7a');oval(-1,-13,5,4,'#ffd1a8');
   oval(5,-12,4,3,INK);oval(5,-12,3,2,'#ffb199');
   if(!clear&&sin(t*3.2)>.1)shine(5,-18,MILK,3);
   if(mode==='world'&&(!clear||dist(P,rockConch)<62))balloon(0,-34,clear?'*':'!',!clear)
  });
  if(!clear){
   for(let i=0;i<3;i++){
    const tx=1360+i*24,ty=992+round(sin(t*3+i*2)*6);
    oval(tx,ty+8,11,3,'#88f4ff66');
    cut(tx-4,ty-14,9,22,INK,3);box(tx-3,ty-13,7,20,'#1fc5b8');
    dot(tx,ty-8,GOLD);dot(tx,ty-2,GOLD)
   }
  }
 });
 const all=[...actors];
 for(const p of rockProps)if(p.x>cx-75&&p.x<cx+W+75&&p.y>cy-55&&p.y<cy+H+90)all.push(p);
 at(-cx,-cy,()=>{
  all.sort((a,b)=>a.y-b.y);
  for(const a of all)if(a.x>cx-75&&a.x<cx+W+75&&a.y>cy-55&&a.y<cy+H+90){
   if(a.tree&&abs(a.x-P.x)<24&&P.y<a.y&&a.y-P.y<64)g.globalAlpha=.35;
   a.fn();g.globalAlpha=1
  }
 })
}
function surfBackdrop(w,h,boss=false,dawn=false){
 const t=titleMotion.matches?1:time;
 const sky=dawn?[[64,89,165],[175,112,172],[255,156,120],[255,224,148]]:
  boss?[[15,18,52],[35,34,98],[42,88,136],[68,162,174]]:
  [[32,96,178],[64,162,216],[134,224,228],[255,232,168]];
 const horizon=round(h*.60);
 titleBands(0,horizon,sky,w);
 const orbX=round(w*(boss?.24:.76)),orbY=round(horizon*.40),r=max(9,min(22,round(h*.11)));
 for(const e of [6,3])oval(orbX,orbY,r+e,r+e,'#fff8c41c');
 oval(orbX,orbY,r,r,boss?'#d4fff6':'#fff2a6');
 if(boss&&!dawn)for(let i=0;i<44;i++){
  const sx=mod(i*83+i*i*19,w),sy=mod(i*41,horizon);
  if(sin(t*2+i)>.9)shine(sx,sy,MILK,1);else dot(sx,sy,'#9da7e8')
 }
 box(0,horizon,w,h-horizon,boss?'#133a6b':'#1e7cb3');
 for(let i=0;i<round(w*.45);i++){
  const wy=horizon+3+mod(i*29,max(4,h-horizon-4));
  const wx=mod(i*71+round(sin(t*2.4+i)*6),w);
  box(wx,wy,5+i%12,1,i%4===0?MILK:boss?'#4fe6df':'#7be8f2')
 }
 if(!boss){
  const sand=round(h*.84);
  box(0,sand,w,h-sand,'#f0cf86');
  for(let x=0;x<w;x+=12)box(x,sand-2+round(sin(t*3+x*.1)*2),10,3,'#d7fbff')
 }
}
function tideEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.jammed===b.turn){
  for(let j=-5;j<=5;j++)iceShard(x+j*14,bot-4,8,round((42-abs(j)*4)*sin(Math.PI*u)),j%2);
  return
 }
 const swell=sin(u*Math.PI);
 for(let j=0;j<W;j+=4){
  const v=bot-(bot-y)*swell*(.68+.16*cos(j*.08-time*7));
  box(j,v,4,bot-v,'#1564a8e8');box(j,v,4,3,MILK);box(j,v+3,4,3,ICE)
 }
}
