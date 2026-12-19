'use strict';
let rockFloor=null;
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
function beachUmbrella(x,y,c1,c2){
 oval(x+5,y+3,18,5,'#89674544');
 cut(x-16,y+5,32,12,INK,2);cut(x-15,y+6,30,10,c2,1);
 for(let i=-12;i<=12;i+=6)box(x+i,y+6,2,10,MILK);
 box(x-1,y-22,3,26,INK);box(x,y-21,1,24,MILK);
 oval(x,y-19,19,8,INK);oval(x,y-20,18,7,MILK);
 for(let i=-2;i<=2;i++){
  const u=x+i*7;poly(i%2?MILK:c1,x,y-29,u-4,y-19,u+4,y-19);
  cut(u-4,y-20,8,5,i%2?'#ffefbd':c1,2)
 }
 oval(x,y-28,2,2,GOLD)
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
 windowpane(x+12,y+26,15,18,false);windowpane(x+w-27,y+26,15,18,false);
 for(let a of [x+5,x+w-5])pot(a,y+h+2,6)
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
 for(let a of [x+43,x+100]){
  glass(a,base-38,52,31,true);box(a+2,base-11,48,3,accent);
  for(let k=0;k<2;k++){
   const ix=a+6+k*22,iy=base-32;
   if(id===0)gearIcon(gearById[['sandals','wetsuit','shades','hawaiian'][k+(a>x+60?2:0)]],'',ix,iy);
   else if(id===1)gearIcon(gearById[['conchbell','lighthouse','glacier','atlantic'][k+(a>x+60?2:0)]],'weapon',ix,iy);
   else petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'riptide':'coralreef'))||1,ix,iy)
  }
 }
 if(id===2){pawPrint(x+11,y+9,GOLD);pawPrint(x+w-11,y+9,GOLD)}
 else if(id===1){shine(x+11,y+9,GOLD,3);shine(x+w-11,y+9,ICE,3)}
 else{lifeRing(x+11,y+9,6);lifeRing(x+w-11,y+9,6)}
 pot(x+w-7,base+3,7)
}
function rockStationArt(x,y,w,h){
 const base=y+h;
 // Elevated concrete viaduct + green steel Beach 90th St station house.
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
function boardwalkPavilion(x,y,w,h){
 const base=y+h;
 poly('#33223f44',x,base-1,x+w,y+2,x+w+10,y+12,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,'#1e7688',2);
 box(x+3,y+24,w-6,h-27,'#fff0c7');
 for(let i=x+7;i<x+w-6;i+=9)box(i,y+24,1,h-27,'#e4bd87');
 frame(x-4,y-5,w+8,26,INK,'#b83a4a',2);box(x,y-3,w,2,'#ffcb57');
 mid('BOARDWALK BITES',x+w/2,y+3,MILK,1,1);
 stripeAwning(x-2,y+20,w+4,'#ff8746','#c4433f','#fff5cc');
 frame(x+22,base-32,w-44,24,INK,'#26405f',2);
 box(x+25,base-29,w-50,15,'#ffcf77');
 for(let i=0;i<3;i++)plateIcon(i+3,x+52+i*38,base-19);
 frame(x+18,base-10,w-36,9,INK,'#c87a48');box(x+20,base-9,w-40,2,'#ffe49e');
 for(const a of [x+8,x+w-10])pot(a,base+3,6)
}
function buildRockaway(){
 const oldSeed=seed;seed=90116;
 const layer=surface(RW,RH);
 on(layer,()=>{
  // 1. North Jamaica Bay & South Atlantic Ocean backdrops.
  box(0,0,RW,132,'#3496bd');
  for(let y=0;y<128;y+=5)box(0,y,RW,4,pick(['#40a7c4','#369bc0','#4bb0c8']));
  box(0,118,RW,495,'#8bd061');texture(0,118,RW,495,.035,grass,3);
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
  paving(92,208,266,118,22);frame(92,208,266,118,'#606c86','#cfd4d8',2);
  box(110,218,230,96,'#bcc4cf');
  frame(132,226,88,22,INK,'#567396',2);box(134,228,84,6,'#8ec7de');
  frame(266,228,62,20,INK,'#c85c4f',2);box(268,230,58,5,'#ffad72');
  greenSign(98,322,'Bayside Skatepark');
  rockStationArt(1110,118,255,95);
  // 5. Boulevard Shops (Boarder's Choice, Jetty Armory, Surf Paws).
  rockShopFront(310,252,165,84,"BOARDER'S CHOICE",'#20949c','#174764','#ffe27c',0);
  rockShopFront(565,252,165,84,'JETTY ARMORY','#7353b3','#3a2468','#7af2ff',1);
  rockShopFront(885,252,165,84,'SURF PAWS','#e8774d','#8b2f4d','#ffeb94',2);
  // 6. Colorful Rockaway Beach Bungalows along the south side of the boulevard.
  beachBungalow(100,458,105,76,'#ffdc9e','#d4534a','#ff9a68');
  beachBungalow(315,458,165,76,'#9ee6df','#256985','#52b5be');
  beachBungalow(580,458,130,76,'#ffd0b8','#8a4678','#d47cb0');
  beachBungalow(890,458,165,76,'#f9f1c2','#27806c','#62c897');
  beachBungalow(1265,458,175,76,'#b7d6f7','#395794','#74a8e3');
  // 7. Street signs & lampposts.
  crossingSign(836,192,'Beach Channel Dr','Beach 94 St',true);
  crossingSign(836,348,'Rockaway Beach Blvd','Beach 94 St',true);
  greenSign(268,350,'Beach 102 St');greenSign(548,350,'Beach 97 St');greenSign(1210,350,'Beach 90 St');
  for(const lx of [206,486,734,828,1144,1390])lamp(lx,348,lx<780?1:-1);
  // 8. Iconic Rockaway Boardwalk with blue/teal wave stripes & Beach 97th Pavilion.
  box(40,614,RW-80,104,'#938f9f');
  for(let x=44;x<RW-44;x+=12){
   box(x,616,11,98,x%24?'#dbd3c6':'#d0c7b9');box(x,616,11,2,'#f6eedb');
   box(x,710,11,4,'#6d6c80')
  }
  // Painted turquoise & aqua wave ribbon along the boardwalk center.
  for(let x=44;x<RW-44;x+=4){
   const wy=666+round(4*sin(x*.045));
   box(x,wy,4,7,'#2695b3');box(x,wy+2,4,3,'#6ee6e8')
  }
  for(const rx of [62,280,630,940,1220,1450])bench(rx,638);
  boardwalkPavilion(410,582,180,76);
  // Beach 90th Surf Shack with surfboards leaning outside.
  frame(1030,588,120,66,INK,'#2f7e8a',2);box(1033,591,114,60,'#54b5b3');
  frame(1027,584,126,18,INK,'#e0584c',2);mid('SURF SHACK',1090,590,MILK,1,1);
  for(let i=0;i<5;i++){
   const sx=1042+i*22;
   oval(sx,634,6,18,INK);oval(sx,634,5,17,['#ff6565',GOLD,ICE,'#8ce973','#d688ff'][i]);
   box(sx,618,1,32,MILK)
  }
  // Wooden beach railing with wide stairs onto the sand.
  for(let x=48;x<RW-52;x+=12){
   if((x>210&&x<285)||(x>485&&x<560)||(x>740&&x<825)||(x>1145&&x<1225))continue;
   box(x,710,12,4,'#875542');box(x,710,12,1,'#f2c588');box(x,710,3,8,INK)
  }
  // 9. Golden Atlantic Ocean Beach & Props.
  box(40,716,RW-80,206,'#f3d58e');
  texture(44,720,RW-88,198,.04,['#ffe7a8','#e4be73','#f7de9a','#d7ab66'],3);
  box(40,906,RW-80,18,'#d4a969');
  // Volleyball court (west sand).
  frame(220,762,130,86,'#fff4d6','#ecc97c',2);
  box(242,796,86,4,INK);box(243,797,84,2,MILK);
  for(let x=246;x<326;x+=8)box(x,800,1,11,'#fff4d6');
  for(const px of [242,326])frame(px,790,4,22,INK,'#7f8ba8');
  // Lifeguard chair (center sand).
  frame(782,786,34,34,INK,'#d64545',2);box(785,789,28,12,MILK);mid('NYC',799,792,'#2160a8',1,1);
  box(786,803,26,14,'#d9975a');
  for(const [ux,uy,c1,c2] of [[155,775,'#f05252','#48b6c7'],[385,768,'#3a8de0','#ffcb57'],[650,765,'#42b883','#ff8b86'],[935,772,'#a464dc','#80e5fa'],[1160,768,'#ff8c42','#48b6c7'],[1415,774,'#e85278','#ffdb66']]){
   beachUmbrella(ux,uy,c1,c2)
  }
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
  // Border edges.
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
   // Rippling tentacles peeking beyond the East Jetty.
   for(let i=0;i<3;i++){
    const tx=1360+i*24,ty=992+round(sin(t*3+i*2)*6);
    oval(tx,ty+8,11,3,'#88f4ff66');
    cut(tx-4,ty-14,9,22,INK,3);box(tx-3,ty-13,7,20,'#1fc5b8');
    dot(tx,ty-8,GOLD);dot(tx,ty-2,GOLD)
   }
  }
 });
 at(-cx,-cy,()=>{
  actors.sort((a,b)=>a.y-b.y);
  for(const a of actors)if(a.x>cx-65&&a.x<cx+W+65&&a.y>cy-48&&a.y<cy+H+75)a.fn()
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
 // Atlantic Ocean waves & distant boardwalk lights.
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
