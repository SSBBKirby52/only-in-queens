'use strict';
let forestFloor=null,forestProps=[],autumnOakArt=[];
const autumnGreens=[
 ['#3b242c','#7a332a','#a8482f','#d66d34','#f09e3c','#ffe073'],
 ['#332726','#633b28','#8a582e','#b87f35','#dea942','#fae078']
];
function makeAutumnOak(i){
 const k=floor(abs(i))%2,s=surface(70,84);
 on(s,()=>{
  const u=31,v=80,r=19+k*3;
  poly('#392f39',u-11,v,u-6,v-4,u-5,v-25,u+4,v-29,u+6,v-5,u+11,v,u+3,v,u,v+2,u-3,v);
  box(u-4,v-24,8,22,'#6e3e33');box(u-3,v-20,2,17,'#ad623b');box(u+3,v-24,2,22,'#4a2c34');
  line(u-5,v-20,u-13,v-30,'#4c3334',4);line(u+3,v-17,u+13,v-28,'#4c3334',4);
  foliage(u,v-16-r,r,autumnGreens[k])
 });
 return s
}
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
function pineTree(x,y,tall=false){
 const s=tall?1.15:1;
 oval(x+4,y+2,round(15*s),5,'#19323055');
 box(x-3,y-10,6,11,INK);box(x-2,y-9,4,9,'#6e4135');
 const tiers=tall?4:3;
 for(let i=0;i<tiers;i++){
  const ty=y-11-i*10,w=round((17+tiers-i*3)*s);
  poly(INK,x-w,ty+4,x,ty-15,x+w,ty+4);
  poly(i===0?'#1b5c49':i===1?'#267a56':i===2?'#3ca064':'#4eb56b',x-w+2,ty+3,x,ty-13,x+w-2,ty+3);
  poly('#65c874',x-w+6,ty+1,x,ty-11,x+2,ty+1)
 }
}
function oakProp(x,y,kind=0,autumn=false){
 const k=floor(abs(kind));
 oval(x+7,y,20,7,'#1d304244');oval(x+3,y,11,4,'#14243a4d');
 const art=autumn?(autumnOakArt[k%2]||(autumnOakArt[k%2]=makeAutumnOak(k%2))):(treeArt[k%12]||(treeArt[k%12]=makeTree(k%12)));
 forestProps.push({x:FX+x,y:FY+y,tree:true,fn:()=>stamp(art,FX+x-31,FY+y-80)})
}
function pineProp(x,y,tall=false){
 forestProps.push({x:FX+x,y:FY+y,tree:true,fn:()=>pineTree(FX+x,FY+y,tall)})
}
function parkBench(x,y){
 oval(x+3,y,20,4,SH);
 for(const a of [-14,12]){frame(x+a,y-18,4,19,INK,'#3e545c');box(x+a+1,y-6,1,5,'#849084')}
 for(let j=0;j<3;j++)frame(x-17,y-17+j*4,35,5,'#542e36','#b5633a');
 for(let j=0;j<3;j++)box(x-16,y-16+j*4,33,1,'#f2b263');
 frame(x-18,y-8,37,6,wallEdge,'#d98746');box(x-17,y-7,35,1,'#ffd280')
}
function parkBoulder(x,y,big=false){
 const rx=big?19:13,ry=big?11:8;
 oval(x+3,y+2,rx+2,ry*.55,'#192b2b55');
 oval(x,y-ry*.45,rx,ry,INK);
 oval(x,y-ry*.5,rx-2,ry-2,'#6c768a');
 oval(x-2,y-ry*.68,rx-5,ry-4,'#939eb3');
 box(x-rx+5,y-ry*.95,rx-6,2,'#c7d1e0');
 // Moss cap & little tufts on the glacial rock.
 oval(x-3,y-ry+1,round(rx*.55),3,'#3e9657');
 oval(x-4,y-ry,round(rx*.38),2,'#78cc62')
}
function fallenLog(x,y){
 oval(x+2,y+3,26,5,'#1a2b284d');
 cut(x-24,y-8,48,11,INK,4);cut(x-23,y-7,46,9,'#6e3f32',3);
 box(x-20,y-6,40,3,'#9e6141');
 for(let i=-16;i<16;i+=9)box(x+i,y-3,4,1,'#4d2928');
 oval(x+21,y-3,4,5,INK);oval(x+21,y-3,3,4,'#d9b37c');dot(x+21,y-3,'#8a5b3b');
 // Moss & two tiny red mushrooms perched on the log.
 oval(x-8,y-8,7,2,'#459c56');oval(x-9,y-9,5,1,'#84d665');
 for(const mx of [-2,5]){box(x+mx,y-11,2,3,MILK);oval(x+mx+1,y-12,3,2,'#e0404d');dot(x+mx,y-13,MILK)}
}
function mossStump(x,y){
 oval(x+2,y+2,11,4,'#18292b55');
 cut(x-9,y-12,18,13,INK,3);box(x-8,y-11,16,11,'#6e4133');box(x-6,y-10,4,9,'#9e603f');
 oval(x,y-12,9,4,INK);oval(x,y-12,8,3,'#e0bb84');oval(x,y-12,4,1,'#a67549');
 oval(x+6,y-5,4,3,'#3c9455');oval(x+6,y-6,3,2,'#7cd162')
}
function fernClump(x,y){
 for(const [dx,dy] of [[-7,-2],[-3,-5],[2,-6],[7,-2],[0,-2]]){
  line(x,y,x+dx,y+dy,'#236143',2);dot(x+dx,y+dy,'#75cf63')
 }
}
function shroomRing(x,y){
 for(const [dx,dy] of [[-11,2],[-5,-5],[4,-6],[11,1],[1,6]]){
  box(x+dx,y+dy-3,2,4,MILK);oval(x+dx+1,y+dy-4,3,2,'#df424d');dot(x+dx,y+dy-5,MILK)
 }
}
function picnicTable(x,y){
 oval(x+3,y+2,24,7,'#1a2b2b48');
 // Wooden benches front & back.
 frame(x-20,y-17,40,4,INK,'#a6613d');box(x-19,y-16,38,1,'#e6a365');
 for(const lx of [-13,11]){box(x+lx,y-14,3,15,INK);box(x+lx+1,y-13,1,13,'#6b3c2e')}
 // Tabletop with red-and-white checkered cloth & lunch thermos.
 frame(x-22,y-12,44,10,INK,'#c77a48');box(x-21,y-11,42,2,'#f7ca88');
 box(x-10,y-11,20,8,MILK);
 for(let j=0;j<8;j+=4)for(let i=-10;i<10;i+=4)if(((i+j)/4)%2===0)box(x+i,y-11+j,4,4,'#de454d');
 box(x+13,y-15,4,6,INK);box(x+14,y-14,2,4,ICE);box(x+14,y-15,2,1,GOLD);
 frame(x-20,y-1,40,4,INK,'#a6613d');box(x-19,y,38,1,'#e6a365')
}
function parkLamp(x,y){
 oval(x+2,y+1,6,2,'#17243355');
 box(x-2,y-34,4,35,INK);box(x-1,y-33,2,33,'#2f474d');box(x-1,y-32,1,28,'#608782');
 frame(x-4,y-5,8,6,INK,'#263b42');
 oval(x,y-38,7,7,'#ffea8a33');
 oval(x,y-38,4,4,INK);oval(x,y-38,3,3,'#fff2a6');dot(x-1,y-39,MILK)
}
function parkBin(x,y){
 oval(x+2,y+1,7,3,'#17243350');
 frame(x-6,y-15,12,15,INK,'#1e6349');box(x-5,y-14,10,2,'#3ba66b');
 for(let j=-11;j<-2;j+=3)for(let i=-4;i<=3;i+=3)box(x+i,y+j,2,2,'#144234')
}
function waterFountain(x,y){
 oval(x+3,y+1,11,4,'#18263350');
 // Stone pedestal + basin + low dog drinking bowl for Chumley!
 frame(x-6,y-20,12,20,INK,'#7f8c9e');box(x-5,y-19,4,18,'#b5c2d4');
 oval(x,y-21,8,4,INK);oval(x,y-21,7,3,'#cfdbe8');oval(x,y-21,4,2,'#5cc4e6');
 box(x-1,y-24,2,3,INK);dot(x,y-25,ICE);
 // Low side bowl.
 oval(x+10,y-2,5,3,INK);oval(x+10,y-2,4,2,'#5cc4e6');dot(x+9,y-3,MILK)
}
function trailPost(x,y,dir=1){
 oval(x+2,y+1,5,2,'#18292b55');
 frame(x-3,y-22,6,23,INK,'#7c4c34');box(x-2,y-21,2,21,'#b5744a');
 // Painted NYC Parks Blue Trail blaze + arrow sign!
 frame(x-2,y-17,4,7,INK,'#2c78d6');box(x-1,y-16,2,5,ICE);
 const sx=dir>0?x+2:x-14;
 frame(sx,y-22,12,6,INK,'#e8cd96');box(sx+2,y-20,8,2,'#1e5c45')
}
function splitFence(x,y,w){
 for(let i=x;i<=x+w;i+=22){
  frame(i-2,y-13,4,14,INK,'#7d4d36');box(i-1,y-12,2,12,'#b3744d')
 }
 for(const ry of [-10,-5]){
  frame(x-2,y+ry,w+4,3,INK,'#a66944');box(x-1,y+ry+1,w+2,1,'#deb078')
 }
}
function cattails(x,y){
 for(let i=0;i<4;i++){
  const rx=x+i*5,rh=11+(i%2)*4;
  line(rx,y,rx-1,y-rh,'#276e46',2);
  if(i%2===0){box(rx-2,y-rh+1,3,5,'#6b372c');dot(rx-1,y-rh+2,'#a85d44')}
 }
}
function ticketBooth(x,y){
 // Cute vintage 1903 Carousel Ticket Booth!
 poly('#1a2b2b55',x,y+35,x+44,y+4,x+50,y+10,x+50,y+39,x+6,y+39);
 frame(x,y,44,36,INK,'#c9414a',2);
 for(let i=x+4;i<x+42;i+=6)box(i,y+18,2,16,'#8c2432');
 // Ticket window & counter ledge.
 frame(x+8,y+10,28,14,INK,'#223254',2);box(x+10,y+12,24,10,'#ffd980');
 box(x+18,y+14,8,6,'#523246');
 frame(x+5,y+23,34,4,INK,GOLD);
 // Striped peaked roof.
 poly(INK,x-5,y+7,x+22,y-14,x+49,y+7);
 for(let i=0;i<19;i++){
  const hw=round((i/19)*25);
  box(x+22-hw,y-12+i,hw*2,1,i%4<2?'#fff1cc':'#d63b47')
 }
 frame(x+2,y+1,40,9,INK,'#214273');mid('TICKETS',x+22,y+2,GOLD)
}
function trailKiosk(x,y){
 // NYC Parks wooden trailhead map kiosk near the south entrance.
 oval(x+23,y+23,26,6,'#18292b48');
 for(const px of [x+4,x+38]){frame(px,y+6,4,18,INK,'#6b3c2e');box(px+1,y+7,2,16,'#a3603e')}
 frame(x+3,y-10,40,22,INK,'#7c4a32',2);
 frame(x+6,y-7,34,16,INK,'#469959');
 // Mini map trail lines inside the glass case!
 box(x+21,y-6,3,14,'#f0d89e');box(x+10,y-1,19,2,'#f0d89e');
 oval(x+31,y,4,3,'#38a5cf');dot(x+22,y-4,ROSE);dot(x+22,y+5,GOLD);
 // Slanted cedar canopy roof.
 poly(INK,x-3,y-8,x+4,y-18,x+42,y-18,x+49,y-8);
 poly('#5c3329',x-1,y-9,x+5,y-16,x+41,y-16,x+47,y-9);
 box(x+4,y-15,38,2,'#9c5e3e')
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
 mid(title,x+w/2,y+5,MILK,1,1);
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
 forestProps=[];
 const layer=surface(FW,FH);
 on(layer,()=>{
  // 1. Lush Forest Park canopy floor with dappled mossy glades.
  box(0,0,FW,FH,'#488f53');
  texture(0,0,FW,FH,.052,['#3d824b','#57a359','#68b55d','#327348','#7bc762','#3a7a4f'],3);
  for(const [gx,gy,rx,ry] of [[210,728,125,44],[205,372,115,42],[595,740,95,40],[1268,708,108,44],[1315,370,110,42],[542,186,86,44],[1058,176,92,42]]){
   oval(gx,gy,rx,ry,'#377a4a');oval(gx,gy-2,rx-14,ry-8,'#428a51')
  }
  // 2. Winding sandy-ochre Blue Trail & Park Lane South paths.
  paving(46,900,FW-92,150);
  paving(724,960,152,180);street(738,975,124,165,true,true);
  // Main north-south Blue Trail to Carousel & Forest Hills gate.
  box(748,60,104,860,'#d4b682');box(756,60,88,860,'#e8cd96');
  texture(756,60,88,860,.03,['#f4deab','#c9a66f'],3);
  // East-west trail connecting Bandshell -> Blue Trail -> Strack Pond.
  box(160,558,975,68,'#d4b682');box(160,566,975,52,'#e8cd96');
  // North loop around the Carousel & woods.
  box(380,268,840,56,'#d4b682');box(380,276,840,40,'#e8cd96');
  box(380,268,62,640,'#d4b682');box(388,276,46,625,'#e8cd96');
  box(1060,268,58,640,'#d4b682');box(1068,276,42,625,'#e8cd96');
  // 3. Strack Pond (glacial kettle pond with reeds, rocks & lily pads).
  oval(1250,530,126,80,'#3b784c');
  oval(1250,530,118,74,'#2d8bb3');oval(1245,526,102,62,'#3ba6c9');
  for(const [lx,ly] of [[1195,510],[1230,555],[1295,505],[1318,545],[1260,520],[1215,535],[1282,552]]){
   oval(lx,ly,8,5,'#2e8f57');oval(lx,ly-1,6,4,'#60bd62');dot(lx+2,ly-2,'#ff8eb3')
  }
  for(const [cx0,cy0] of [[1158,478],[1182,464],[1312,468],[1346,492],[1344,570],[1164,588]])cattails(cx0,cy0);
  parkBoulder(1352,538,false);parkBoulder(1148,468,false);
  // Wooden overlook deck on west edge of Strack Pond.
  pier(1092,506,42,50,false);
  greenSign(1138,446,'Strack Pond');
  // 4. Split-rail wooden fences framing Park Lane South & trails.
  splitFence(112,1044,598);splitFence(892,1044,610);
  splitFence(560,896,176);splitFence(862,896,108);
  splitFence(452,324,120);splitFence(948,324,104);
  // 5. South Park Shops along Park Lane South + park amenities.
  parkLodgeFront(150,810,180,88,'OAK RIDGE GEAR','#a36446','#3a6e4c','#ffda7c',0);
  parkLodgeFront(395,810,155,88,'BARK & TRAIL','#bf6c4d','#85344b','#ffdf8a',1);
  parkLodgeFront(980,810,175,88,'WOODHAVEN MUSIC','#6e4585','#3a2458','#ff75a0',2);
  parkLodgeFront(1220,810,175,88,'TRAILSIDE CAFE','#c4784a','#8f333e','#ffe382',3);
  // 6. George Seuffert Sr. Bandshell & amphitheater benches.
  bandshellArt(140,445,220,105);
  for(const by of [618,646])for(const bx of [190,265,335])parkBench(bx,by);
  // 7. 1903 Forest Park Carousel pavilion & Vintage Ticket Booth!
  carouselPavilionArt(670,170,260,145);
  ticketBooth(575,260);
  // 8. Trailhead Map Kiosk near Ranger Hollis.
  trailKiosk(640,948);
  // 9. Woodland picnic tables, benches, boulders, logs & stumps.
  for(const [px,py] of [[552,742],[646,742],[1218,712],[1314,712],[1388,970],[114,970]])picnicTable(px,py);
  for(const [bx,by] of [[704,768],[894,650],[1032,535],[968,358],[518,358],[716,422],[892,164]])parkBench(bx,by);
  for(const [rx,ry,big] of [[612,482,true],[654,462,false],[894,458,true],[936,434,false],[114,642,false],[356,412,false],[542,764,false],[1255,382,true],[1362,366,false],[1458,842,true],[92,846,false],[168,266,true],[1396,248,true]])parkBoulder(rx,ry,big);
  for(const [lx,ly] of [[156,742],[288,386],[595,722],[1272,684],[1032,190],[516,198]])fallenLog(lx,ly);
  for(const [sx,sy] of [[252,740],[126,388],[658,494],[884,474],[1188,732],[1346,388],[496,204],[1088,188]])mossStump(sx,sy);
  // 10. Vintage NYC Parks globe lamps, trash cans, drinking fountains & Blue Trail posts.
  for(const [lx,ly] of [[712,960],[888,960],[362,906],[566,906],[966,906],[1202,906],[1408,906],[134,564],[370,564],[742,630],[858,630],[742,354],[858,354],[654,326],[946,326],[732,124],[868,124]])parkLamp(lx,ly);
  for(const [bx,by] of [[344,904],[556,904],[970,904],[1208,904],[366,612],[656,330],[944,330],[702,970]])parkBin(bx,by);
  for(const [wx,wy] of [[876,912],[374,548],[952,318],[1108,488]])waterFountain(wx,wy);
  for(const [tx,ty,d] of [[742,882,1],[858,554,-1],[742,334,1],[444,554,1],[1058,554,-1],[1058,330,-1]])trailPost(tx,ty,d);
  // 11. Shrubs, ferns, mushroom rings & wildflowers across every clearing.
  for(const [sx,sy,r,fl] of [[136,892,9,true],[348,882,8,false],[560,860,9,true],[965,860,8,false],[1205,860,9,true],[1410,892,9,false],[122,550,9,true],[372,530,8,true],[652,296,8,true],[942,296,8,true],[1124,458,9,false],[1124,590,9,true]])shrub(sx,sy,r,fl);
  for(const [fx,fy] of [[118,708],[210,702],[314,724],[130,350],[256,356],[524,716],[668,720],[604,452],[924,462],[1190,680],[1338,730],[1238,348],[1388,386],[500,162],[600,208],[1004,160],[1112,196],[172,220],[1354,220],[1464,740],[90,760]])fernClump(fx,fy);
  for(const [mx,my] of [[234,752],[168,366],[626,466],[902,432],[1224,734],[1324,358],[562,172],[1046,162],[194,254],[1422,232]])shroomRing(mx,my);
  for(const [fx,fy] of [[650,960],[940,960],[440,740],[980,740],[620,370],[980,370],[182,664],[340,664],[1164,616],[1340,624],[630,248],[952,248],[716,144],[884,144],[260,964],[1140,964]])blooms(fx,fy,11);
  // 12. Dense multi-species perimeter forest (oaks, autumn oaks & tall pines).
  for(let x=26;x<FW-20;x+=36){
   if(x<706||x>894){
    if(x%72===26)oakProp(x,76,floor(x/36),x%144===26);else pineTree(x,74,true);
    pineTree(x+14,98,false);
    if(x%72===26)oakProp(x,1096,floor(x/18),x%216===26);else pineTree(x+8,1090,true)
   }
  }
  for(let y=104;y<FH-70;y+=44){
   if(y%88===16){oakProp(34,y,floor(y/11),y%176===16);oakProp(FW-34,y+10,floor(y/11)+3,y%176===104)}
   else{pineProp(34,y,true);pineProp(FW-36,y+8,true)}
  }
  // 13. Rich interior woodland groves (Y-sorted oaks, autumn oaks & evergreens).
  const groves=[
   [120,190,150,95],[1310,170,170,105],
   [590,440,86,66],[870,415,86,66],
   [82,692,258,72],[96,336,216,74],
   [475,146,136,78],[986,140,146,72],
   [515,708,168,68],[1175,668,185,78],[1218,334,195,72],
   [1425,795,76,82],[66,805,58,78]
  ];
  groves.forEach(([bx,by,bw,bh],gi)=>{
   let n=0;
   for(let j=by+18;j<by+bh-4;j+=34)for(let i=bx+22;i<bx+bw-14;i+=42){
    const tx=i+((j+gi*7)%9)-4,ty=j+((i+gi*5)%7)-3;
    // Leave clean clearings around picnic tables inside the two picnic groves.
    if((gi===8||gi===9)&&abs(ty-(by+38))<20&&tx>bx+24&&tx<bx+bw-24){n++;continue}
    if(n%3===0)oakProp(tx,ty,gi*3+n,n%6===0);
    else if(n%3===1)pineProp(tx,ty,n%2===0);
    else oakProp(tx,ty,gi*5+n+2,true);
    n++
   }
  });
  // Scenic standalone sentinel oaks framing the landmarks & trails.
  for(const [tx,ty,k,aut] of [[112,480,2,false],[366,466,5,true],[648,210,1,false],[956,210,4,true],[714,724,7,false],[892,724,3,true],[1472,492,6,false],[1482,696,9,true],[348,798,8,false],[1184,798,10,false]]){
   oakProp(tx,ty,k,aut)
  }
  // 14. North Forest Hills stone archway & trail signs.
  for(const ax of [734,852])frame(ax,56,18,52,INK,'#7f8a9e',2);
  frame(726,48,152,22,INK,'#5f6a82',2);box(730,50,144,2,'#c7d4e6');
  mid('^ FOREST HILLS',802,55,GOLD,1,1);
  greenSign(668,992,'Forest Park');greenSign(845,620,'Blue Trail');greenSign(186,436,'Bandshell')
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
  // Pond water shimmer & two gliding pond ducks on Strack Pond!
  for(let i=0;i<10;i++)box(1165+mod(i*37+round(sin(t*2+i)*6),165),482+i*10,9,1,'#b5f5ff');
  for(const [dx0,dy0,phase,spd] of [[1218,528,0,1],[1284,544,2.4,-1]]){
   const dx=dx0+round(sin(t*.7*spd+phase)*18),dy=dy0+round(cos(t*.5+phase)*5);
   oval(dx,dy+2,6,2,'#1b5c7a77');
   oval(dx,dy,5,3,INK);oval(dx,dy,4,2,'#9c714d');
   oval(dx+spd*3,dy-3,3,3,INK);oval(dx+spd*3,dy-3,2,2,'#2a8c5b');
   box(dx+spd*5,dy-3,2,1,GOLD)
  }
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
  // Fireflies & drifting golden oak leaves across the canopy.
  for(let i=0;i<24;i++){
   const fx=100+mod(i*173+round(sin(t*.9+i)*26),FW-200),fy=120+mod(i*97+round(cos(t*1.1+i)*18),FH-220);
   if(sin(t*3+i*2)>.2)shine(fx,fy,i%4?'#fff6a0':'#ffbe6b',1)
  }
 });
 const all=[...actors];
 for(const p of forestProps)if(p.x>cx-75&&p.x<cx+W+75&&p.y>cy-55&&p.y<cy+H+90)all.push(p);
 at(-cx,-cy,()=>{
  all.sort((a,b)=>a.y-b.y);
  for(const a of all)if(a.x>cx-75&&a.x<cx+W+75&&a.y>cy-55&&a.y<cy+H+90){
   if(a.tree&&abs(a.x-P.x)<24&&P.y<a.y&&a.y-P.y<64)g.globalAlpha=.35;
   a.fn();g.globalAlpha=1
  }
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
