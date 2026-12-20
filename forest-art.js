'use strict';
let forestFloor=null;
function forestGateArt(){
 const open=forestOpen(),t=titleMotion.matches?0:time;
 if(!open){
  frame(731,132,136,12,INK,'#fff1c1');
  for(let x=734;x<859;x+=16)poly('#dc5844',x,133,x+7,133,x+14,142,x+7,142);
  greenSign(740,134,'Forest Park ^');
  if(mode==='world'&&dist(P,forestGateTrigger)<96)balloon(CB,110,'!',false);
  return
 }
 for(const dx of [-62,62]){
  roadCone(CB+dx,136);
  const bx=CB+dx,lit=sin(t*4)>0;
  oval(bx,124,3,3,lit?MINT:'#278c72');if(lit)dot(bx-1,123,MILK)
 }
 cut(CB-58,112,116,20,INK,3);cut(CB-56,114,112,16,'#1a5c46',2);
 mid('^ FOREST PARK',CB,118,GOLD,1,1);
 if(mode==='world'&&!P.enteredForest)balloon(CB,104,'!')
}
function pineTree(x,y){
 oval(x+4,y+2,15,5,'#19323055');
 box(x-3,y-10,6,11,INK);box(x-2,y-9,4,9,'#6e4135');
 for(let i=0;i<3;i++){
  const ty=y-11-i*11,w=17-i*3;
  poly(INK,x-w,ty+4,x,ty-15,x+w,ty+4);
  poly(i===0?'#1b5c49':i===1?'#267a56':'#3ca064',x-w+2,ty+3,x,ty-13,x+w-2,ty+3);
  poly('#65c874',x-w+6,ty+1,x,ty-11,x+2,ty+1)
 }
}
function parkLodgeFront(x,y,w,h,title,c1,c2,accent,id){
 const base=y+h;
 poly('#20332b55',x,base-1,x+w,y+2,x+w+10,y+10,x+w+10,base+7,x+8,base+7);
 frame(x,y,w,h,INK,c1,2);
 for(let j=y+24;j<base-4;j+=6)box(x+2,j,w-4,1,'#3a252038');
 poly(INK,x-5,y+20,x+8,y-8,x+w-8,y-8,x+w+5,y+20);
 for(let i=0;i<24;i++){
  const inset=floor((23-i)*.42);
  box(x-3+inset,y-6+i,w+6-2*inset,1,i%4?c2:accent)
 }
 frame(x+6,y-1,w-12,21,INK,'#1e2940',2);box(x+8,y+1,w-16,1,accent);
 mid(title,x+w/2,y+5,MILK,measure(title,1,1)<w-18?1:1,1);
 shopdoor(x+14,base,22,c2);
 for(let a of [x+44,x+w-62]){
  glass(a,base-38,48,30,true);box(a+2,base-11,44,3,accent);
  for(let k=0;k<2;k++){
   const ix=a+6+k*20,iy=base-32;
   if(id===0)gearIcon(gearById[['trailboots','parka','beanie','bandjacket'][k+(a>x+60?2:0)]],'',ix,iy);
   else if(id===1)petIcon(k===0&&a<x+60?0:collars.find(c=>c.id===(k?'rangercollar':'pinecollar'))||1,ix,iy);
   else if(id===2)gearIcon(gearById[['hollowbody','strat','parkbaton','evergreen'][k+(a>x+60?2:0)]],'weapon',ix,iy);
   else plateIcon(3+k,ix+8,iy+8)
  }
 }
 pot(x+w-7,base+3,6)
}
function bandshellArt(x,y,w,h){
 const base=y+h;
 // George Seuffert Sr. Bandshell: arched acoustic shell + raised wooden stage.
 poly('#1a2b2855',x,base-1,x+w,y+12,x+w+10,y+22,x+w+10,base+7,x+8,base+7);
 oval(x+w/2,y+58,w/2+4,56,INK);oval(x+w/2,y+58,w/2+1,53,'#c46848');
 oval(x+w/2,y+60,w/2-9,45,'#573348');oval(x+w/2,y+62,w/2-18,37,'#2c2448');
 for(let i=0;i<5;i++){
  const r=w/2-22-i*14;if(r>14)oval(x+w/2,y+66,r,round(r*.45),i%2?'#443a68':'#342c54')
 }
 // Raised stage deck & string stage lights.
 frame(x-4,base-24,w+8,24,INK,'#9e6141',2);
 for(let i=x;i<x+w;i+=12){box(i,base-22,10,16,'#cf8855');box(i,base-22,10,2,'#ffdf9e')}
 box(x-2,base-6,w+4,4,'#5a3536');
 // Amp & microphone on stage!
 frame(x+32,base-42,22,22,INK,'#262b42',2);oval(x+43,base-31,6,6,INK);oval(x+43,base-31,4,4,'#57668a');
 box(x+w/2-1,base-46,2,26,INK);oval(x+w/2,base-47,3,3,GOLD);
 frame(x+w-54,base-42,22,22,INK,'#262b42',2);oval(x+w-43,base-31,6,6,INK);oval(x+w-43,base-31,4,4,'#57668a');
 frame(x+28,y+2,w-56,18,INK,'#1e3d52',2);mid('SEUFFERT BANDSHELL',x+w/2,y+7,GOLD,1,1)
}
function carouselPavilionArt(x,y,w,h){
 const base=y+h,cx0=x+w/2;
 oval(cx0+4,base-2,w/2+12,24,'#18292b55');
 // Stone carousel platform + brass railings.
 oval(cx0,base-14,w/2+4,26,INK);oval(cx0,base-16,w/2+1,23,'#c8b594');
 oval(cx0,base-18,w/2-10,17,'#7d3948');oval(cx0,base-18,w/2-18,12,'#f2c572');
 // Columns & interior horses base.
 for(let i=-3;i<=3;i++){
  const px=cx0+i*32;
  box(px-2,y+44,5,base-y-56,INK);box(px-1,y+45,3,base-y-58,GOLD)
 }
 // Iconic red-and-cream striped conical carousel dome!
 poly(INK,x-8,y+48,cx0,y-14,x+w+8,y+48);
 for(let i=0;i<58;i++){
  const hw=round((i/58)*(w/2+5));
  box(cx0-hw,y-11+i,hw*2,1,'#fff1cc');
  for(let k=-hw;k<hw;k+=24)box(cx0+k,y-11+i,min(12,hw-k),1,'#d63b47')
 }
 // Ornate gilded valance around the canopy rim.
 frame(x-10,y+45,w+20,16,INK,'#264c7d',2);box(x-8,y+47,w+16,2,GOLD);box(x-8,y+57,w+16,2,GOLD);
 mid('FOREST PARK CAROUSEL  -  1903',cx0,y+50,GOLD,1,1);
 // Finial flag on top.
 box(cx0-1,y-28,3,16,INK);poly('#ffcf4a',cx0+2,y-28,cx0+18,y-23,cx0+2,y-18)
}
function buildForest(){
 const oldSeed=seed;seed=501903;
 const layer=surface(FW,FH);
 on(layer,()=>{
  // 1. Lush Forest Park canopy floor.
  box(0,0,FW,FH,'#488f53');
  texture(0,0,FW,FH,.045,['#3d824b','#57a359','#68b55d','#327348','#7bc762'],3);
  // 2. Winding sandy-ochre Blue Trail & Park Lane South paths.
  paving(46,900,FW-92,150);
  paving(724,960,152,180);street(738,975,124,165,true,true);
  // Main north-south trail to Carousel & Forest Hills gate.
  box(748,60,104,860,'#d4b682');box(756,60,88,860,'#e8cd96');
  texture(756,60,88,860,.03,['#f4deab','#c9a66f'],3);
  // East-west trail connecting Bandshell -> Blue Trail -> Strack Pond.
  box(160,558,975,68,'#d4b682');box(160,566,975,52,'#e8cd96');
  // North loop around the Carousel & woods.
  box(380,268,840,56,'#d4b682');box(380,276,840,40,'#e8cd96');
  box(380,268,62,640,'#d4b682');box(388,276,46,625,'#e8cd96');
  box(1060,268,58,640,'#d4b682');box(1068,276,42,625,'#e8cd96');
  // 3. Strack Pond (kettle pond with reeds & lily pads).
  oval(1250,530,126,80,'#3b784c');
  oval(1250,530,118,74,'#2d8bb3');oval(1245,526,102,62,'#3ba6c9');
  for(const [lx,ly] of [[1195,510],[1230,555],[1295,505],[1318,545],[1260,520]]){
   oval(lx,ly,8,5,'#2e8f57');oval(lx,ly-1,6,4,'#60bd62');dot(lx+2,ly-2,'#ff8eb3')
  }
  // Wooden overlook deck on west edge of Strack Pond.
  pier(1092,506,42,50,false);
  greenSign(1138,446,'Strack Pond');
  // 4. South Park Shops along Park Lane South.
  parkLodgeFront(150,810,180,88,'OAK RIDGE GEAR','#a36446','#3a6e4c','#ffda7c',0);
  parkLodgeFront(395,810,155,88,'BARK & TRAIL','#bf6c4d','#85344b','#ffdf8a',1);
  parkLodgeFront(980,810,175,88,'WOODHAVEN MUSIC','#6e4585','#3a2458','#ff75a0',2);
  parkLodgeFront(1220,810,175,88,'TRAILSIDE CAFE','#c4784a','#8f333e','#ffe382',3);
  // 5. George Seuffert Sr. Bandshell & amphitheater benches.
  bandshellArt(140,445,220,105);
  for(const by of [618,646])for(const bx of [190,265,335])bench(bx,by);
  // 6. 1903 Forest Park Carousel pavilion.
  carouselPavilionArt(670,170,260,145);
  // 7. Woodland oak & pine groves around borders and trail dividers.
  for(let x=40;x<FW-30;x+=48){
   if(x<710||x>890){pineTree(x,82);pineTree(x+14,1084)}
  }
  for(let y=120;y<FH-80;y+=56){pineTree(38,y);pineTree(FW-38,y)}
  for(const [bx,by,bw,bh] of [[120,190,150,95],[1310,170,170,105],[590,440,86,66],[870,415,86,66]]){
   for(let j=by+18;j<by+bh;j+=34)for(let i=bx+20;i<bx+bw-12;i+=38)pineTree(i+(j%7),j)
  }
  // 8. North Forest Hills stone archway & signs.
  for(const ax of [734,852])frame(ax,56,18,52,INK,'#7f8a9e',2);
  frame(726,48,152,22,INK,'#5f6a82',2);box(730,50,144,2,'#c7d4e6');
  mid('^ FOREST HILLS',802,55,GOLD,1,1);
  greenSign(668,992,'Forest Park');greenSign(845,620,'Blue Trail');
  for(const [fx,fy] of [[650,960],[940,960],[440,740],[980,740],[620,370],[980,370]])blooms(fx,fy,10)
 });
 forestFloor=layer;seed=oldSeed
}
function drawForest(actors){
 if(!forestFloor)buildForest();
 cx=FX+round(clamp(P.x-FX-W/2,min(0,(FW-W)/2),max(FW-W,(FW-W)/2)));
 cy=FY+round(clamp(P.y-FY-H/2-8,min(0,(FH-H)/2),max(FH-H,(FH-H)/2)));
 box(0,0,W,H,'#28523d');
 const t=titleMotion.matches?1:time;
 at(FX-cx,FY-cy,()=>{
  stamp(forestFloor,0,0);
  // Pond water shimmer.
  for(let i=0;i<10;i++)box(1165+mod(i*37+round(sin(t*2+i)*6),165),482+i*10,9,1,'#b5f5ff');
  // South exit sign to Howard Beach.
  cut(740,1076,120,18,INK,3);cut(742,1078,116,14,'#1a5c46',2);
  mid('v HOWARD BEACH',800,1082,GOLD,1,1);
  // Animated carousel horses & twinkling carnival bulbs on the 1903 Carousel!
  const clear=won('carousel'),speed=clear?1.4:5.5;
  for(let i=0;i<5;i++){
   const ang=t*speed+i*Math.PI*2/5,hx=800+round(cos(ang)*84),hy=292+round(sin(ang)*9)+round(sin(t*6+i)*3);
   if(sin(ang)>-.2){
    oval(hx,hy+4,7,3,'#24162d66');
    cut(hx-6,hy-10,12,9,INK,2);box(hx-5,hy-9,10,7,['#fff2cc','#ff8080','#70e6ff','#ffcf52','#d494ff'][i]);
    box(hx-1,hy-22,2,22,GOLD)
   }
  }
  for(let i=0;i<11;i++){
   const lx=680+i*24,lit=sin(t*6+i)>0;
   oval(lx,215,2,2,lit?GOLD:'#69503e');if(lit)dot(lx,214,MILK)
  }
  // Carousel boss starter lever / prompt balloon.
  const ux=800,uy=336;
  at(ux,uy,()=>{
   oval(0,2,11,3,'#1a1a3566');
   frame(-6,-22,12,24,INK,'#8c4146');box(-4,-20,8,6,GOLD);
   line(0,-16,6,-26+round(sin(t*4)*2),INK,3);oval(6,-27+round(sin(t*4)*2),3,3,clear?MINT:ROSE);
   if(mode==='world'&&(!clear||dist(P,forestCarousel)<64))balloon(0,-36,clear?'*':'!',!clear)
  });
  // Fireflies drifting gently through the oak canopy.
  for(let i=0;i<18;i++){
   const fx=110+mod(i*173+round(sin(t*.9+i)*26),FW-220),fy=130+mod(i*97+round(cos(t*1.1+i)*18),FH-240);
   if(sin(t*3+i*2)>.25)shine(fx,fy,'#fff6a0',1)
  }
 });
 at(-cx,-cy,()=>{
  actors.sort((a,b)=>a.y-b.y);
  for(const a of actors)if(a.x>cx-65&&a.x<cx+W+65&&a.y>cy-48&&a.y<cy+H+75)a.fn()
 })
}
function forestBackdrop(w,h,boss=false,dawn=false){
 const t=titleMotion.matches?1:time;
 const sky=dawn?[[42,64,126],[132,88,154],[244,148,116],[255,222,150]]:
  boss?[[22,14,48],[56,22,74],[96,34,92],[146,56,94]]:
  [[24,58,82],[38,108,104],[84,166,118],[184,228,156]];
 const horizon=round(h*.58);
 titleBands(0,horizon,sky,w);
 // Distant Forest Park oak silhouettes.
 for(let x=0;x<w;x+=14){
  const th=14+round(10*sin(x*.09)+6*cos(x*.23));
  oval(x+6,horizon-th+8,13,th,boss?'#271742':'#225848')
 }
 box(0,horizon,w,h-horizon,boss?'#2b1c45':'#2d6947');
 for(let i=0;i<24;i++){
  const sx=mod(i*67+round(sin(t+i)*8),w),sy=horizon+mod(i*23,max(8,h-horizon-4));
  box(sx,sy,8,2,boss?'#543269':'#458f56')
 }
 // Twinkling fireflies or carnival lights!
 for(let i=0;i<26;i++){
  const fx=mod(i*53+round(t*(boss?22:6)),w),fy=mod(i*37+round(sin(t*2+i)*6),horizon);
  if(sin(t*3+i)>.3)shine(fx,fy,boss?(i%2?GOLD:'#ff75a0'):'#fff49e',1)
 }
}
function carouselEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.riffTurn===b.turn){
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5+u*4,r=14+u*56;
   staffNote(x+cos(a)*r,y+sin(a)*r*.65,2,i%2?GOLD:'#ff75a0')
  }
  return
 }
 // Spinning red-and-gold carnival stripes & stars across the screen!
 for(let i=0;i<16;i++){
  const ang=i*Math.PI/8+u*10,r=u*W*.55;
  line(x,y,x+cos(ang)*r,y+sin(ang)*r*.7,i%2?'#ff5e73':GOLD,3)
 }
}
