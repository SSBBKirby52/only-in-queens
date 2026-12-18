'use strict';
// The same shoreline, docks and roads are used by the walking map.
const islandLots=[
 [719,3545,877,3750],[431,3667,1135,3970],[402,3950,1322,4147],[1299,3925,1548,4152],
 [427,4110,1288,4690],[438,4674,1187,5024],[505,4983,1151,5388],
 [539,5367,1148,5569],[588,5524,1016,5748],[687,5722,962,5934],
 [906,5652,1120,5777],[980,5733,1264,5880],[711,5918,884,6055],
 // Residential streets run out into Shad Creek, separated by slips.
 [234,4165,463,4310],[248,4341,448,4497],[328,4535,447,4681],
 [193,4715,485,4853],[223,4885,542,5030],[285,5057,569,5195],
 [324,5225,575,5381],[382,5410,604,5558],[428,5589,626,5733],
 [1154,4746,1357,4854],[1146,4934,1328,5031],[1122,5082,1283,5198],
 [1121,5288,1313,5386],[1078,5464,1277,5562]
];
const islandRoads=[
 [3900,445,1109,'5 Rd'],[4100,427,1497,'Noel Rd'],[4270,253,1265,'8 Rd'],
 [4465,264,1266,'9 Rd'],[4640,342,1260,'10 Rd'],[4818,213,1327,'12 Rd'],
 [4990,240,1304,'13 Rd'],[5160,310,1257,'14 Rd'],[5350,343,1290,'17 Rd'],
 [5520,404,1259,'19 Rd'],[5695,452,1078,'21 Rd']
];
const islandDocks=[[185,4604,162,47],[170,4873,66,38],[104,4799,107,38],[1272,4953,131,42],
 [233,5142,79,38],[311,5503,96,36],[637,5750,68,38],[981,5840,336,68],[1284,5687,33,168],
 [1313,5700,86,26],[1313,5791,86,26],[1313,5877,86,26]];
const channelBoats=[],islandLights=[];
function tiedBoat(x,y,color,sail=0){channelBoats.push({x,y,color,sail})}
function channelLife(visible){
 const t=titleMotion.matches?0:time;
 for(const {x,y,color,sail} of channelBoats){
  if(!visible(x,y,85))continue;
  const v=y+round(1.5*sin(t*2+x)),u=x+round(sin(t*1.3+y));
  if(sail===2){
   // Shallow slips fit a skiff side-on. Keep its entire hull between banks.
   oval(u,v+2,18,2,'#21608088');
   poly(INK,u-19,v-5,u+19,v-5,u+13,v+3,u-14,v+3);
   poly(MILK,u-17,v-4,u+16,v-4,u+12,v+1,u-13,v+1);
   box(u-13,v-2,26,3,color);frame(u-8,v-7,13,4,INK,'#95dfef');
   box(u-15,v-6,5,2,INK);box(u-9,v+5,12,1,'#dcf6ff');continue
  }else if(!sail)boat(u,v,color);
  else at(u,v,()=>{
   oval(4,5,39,8,'#21608088');
   poly(INK,-39,-12,39,-12,28,4,-29,4);poly(MILK,-36,-10,36,-10,27,2,-28,2);
   box(-29,-5,59,4,color);box(-24,-1,48,2,'#382f4b');
   for(let k=-24;k<=25;k+=9)box(k,-9,4,2,'#3d5e7c');
   frame(-17,-21,30,11,INK,'#fff1d1');box(-14,-19,23,5,'#34779c');
   box(-4,-19,2,5,MILK);box(-2,-66,3,48,INK);
   poly(INK,2,-63,34,-16,2,-16);poly(MILK,3,-58,31,-18,3,-18);
   poly(color,4,-47,19,-25,4,-25);poly('#fff2bb',-4,-55,-4,-23,-30,-23);
   poly(color,0,-67,-15,-63,0,-60)
  });
  for(let i=0;i<4;i++)box(u-18+(i%2)*28+3*sin(t*2+i),v+9+i*4,6+i,1,'#a8f9e8')
 }
 for(const [x,y] of islandLights)if(visible(x,y)&&sin(2.8*t+x)>.82)shine(x,y,MILK,2);
 if(visible(204,4626))pierBeacon(204,4626,t);
 if(railOpen()&&visible(1512,4100)){
  oval(1512,4097,3,3,EDGE);oval(1512,4105,3,3,'#32ed94');dot(1511,4104,MILK)
 }
 if(visible(1440,5873,150))southPier(t)
}
function lifeRing(x,y,r=9){
 oval(x,y,r+1,r+1,INK);oval(x,y,r,r,MILK);box(x-2,y-r,5,2*r+1,'#eb3e39');box(x-r,y-2,r*2+1,5,'#eb3e39');
 oval(x,y,r-3,r-3,INK);oval(x,y,r-4,r-4,'#3a7181')
}
function stringLights(x,y,w,steps=10){
 for(let n of [x,x+w]){frame(n-2,y-3,5,37,INK,'#a95c37');box(n-1,y,1,32,GOLD)}
 let a=x,b=y;
 for(let i=1;i<=steps;i++){
  const u=x+round(w*i/steps),v=y+round(9*sin(i*Math.PI/steps));
  line(a,b,u,v,'#383244');a=u;b=v;
  if(i<steps){
   box(u,v,1,4,INK);oval(u,v+5,3,3,'#ffae4966');oval(u,v+5,2,2,'#ffcc48');box(u-1,v+4,2,2,MILK);
   islandLights.push([u,v+5])
  }
 }
}
function deckTable(x,y,c){
 oval(x+1,y,22,5,SH);
 for(let d of [-1,1]){
  const a=x+d*16;
  frame(a-5,y-13,11,15,INK,'#44778a');box(a-4,y-7,9,4,MILK);box(a-4,y-11,9,2,'#7fcdb8')
 }
 frame(x-2,y-12,5,12,INK,'#83483e');
 oval(x,y-11,13,6,wallEdge);oval(x,y-12,12,5,MILK);oval(x-6,y-13,3,2,'#d88043');
 box(x-1,y-42,3,30,'#56303a');box(x,y-41,1,27,'#ffda84');
 oval(x,y-33,23,8,wallEdge);oval(x,y-35,22,8,MILK);
 for(let i=-2;i<=2;i++){const u=x+i*9;poly(i%2?MILK:c,x,y-45,u-5,y-33,u+5,y-33);cut(u-4,y-34,9,6,i%2?'#ffedbd':c,2)}
 oval(x,y-44,2,2,'#b65b43');block(x-18,y-9,37,13)
}
function adriennesDeck(){
 const x=1032,y=5822,w=220;
 planks(994,5740,278,167);
 foundation(x,y,w,102);box(x+2,y-94,w-4,91,'#fff1c6');
 for(let i=0;i<26;i++)box(x+6+i*8,y-84,1,79,'#e2b987');
 // Tiled roof above the sunroom.
 poly(INK,x-8,y-77,x+10,y-115,x+w-9,y-115,x+w+8,y-77);
 for(let i=0;i<34;i++){
  const a=floor(i/2);
  box(x+11-a,y-113+i,w-22+2*a,1,['#87344a','#cc5840','#e67146','#f69758','#bc423b'][i%5]);
  for(let j=0;j<23;j++)box(x+12-a+j*9,y-113+i,1,1,'#922e4244')
 }
 box(x-5,y-79,w+10,4,INK);box(x-3,y-77,w+6,2,'#ffda7d');
 for(let d of [0,1]){
  const a=x+7+d*125;
  for(let i=0;i<4;i++){glass(a+20*i,y-45,19,37,true);box(a+2+i*20,y-13,15,3,'#c36c43')}
  stripeAwning(a-3,y-52,86,'#ffc446','#d48830','#fff9db');
  frame(a-3,y-8,87,7,wallEdge,'#3b989a');for(let n=0;n<11;n++)shrub(a+1+n*8,y-6,4,true)
 }
 shopdoor(x+95,y,30,'#257b87');
 cut(x+17,y-80,w-34,31,'#2e3b58',4);cut(x+19,y-78,w-38,27,'#156571',3);
 box(x+23,y-76,w-46,1,'#79d5bf');mid("Adrienne's",x+92,y-72,MILK,2,1);label('NYC',x+160,y-68,GOLD,1,1);
 for(let a of [x+8,x+w-8]){oval(a,y-65,7,8,'#21755a');oval(a-2,y-63,4,5,GOLD);dot(a-4,y-65,MILK)}
 for(let a of [1023,1262]){pot(a,y+5,9);shrub(a,y-2,11,true)}
 for(let a of [1034,1089,1214])deckTable(a,5872,'#e96842');
 stringLights(997,5802,105,9);stringLights(1180,5802,99,9);
 lifeRing(1298,5836);greenSign(936,5767,'Van Brunt Rd');
 tiedBoat(1350,5667,'#f27846',1);tiedBoat(1349,5760,'#353d77');
 tiedBoat(1380,5760,'#00a482');tiedBoat(1465,5788,'#ec5341',1);
 tiedBoat(1212,5980,'#326bb0',1);tiedBoat(1040,5940,'#cc5345')
}
function islandStation(){
 // Above-ground platforms and a pedestrian overpass on the Noel Road side.
 const y=4054,x=1322;
 for(let track of [1554,1613]){
  frame(track-19,3546,39,1866,'#453d4d','#796a67',2);
  for(let b=3550;b<5410;b+=9)box(track-16,b,33,5,'#423748');
  for(let a of [track-10,track+9]){box(a,3547,4,1864,INK);box(a+1,3547,2,1864,'#c9bac1')}
 }
 for(let a of [1518,1634]){
  frame(a,3850,20,482,INK,'#a49a95',2);box(a===1518?a+14:a+2,3852,4,478,'#ffd15c');
  for(let i=0;i<32;i++)box(a+2,3854+i*15,16,1,'#827a80')
 }
 for(let a of [1520,1635])for(let b of [3890,4110]){
  frame(a,b,23,120,INK,'#21655e',2);
  for(let d=0;d<110;d+=8)box(a+2,b+d+4,19,2,'#428683')
 }
 frame(1450,3964,212,53,INK,'#55766d',2);box(1453,3967,206,12,'#2a575d');
 for(let a=1472;a<1658;a+=10){frame(a,3981,10,28,'#23585d','#86cabd');box(a,3967,2,10,'#508377')}
 frame(1453,4009,207,6,INK,'#53a697');
 foundation(x,y,184,88);bricks(x+2,y-85,180,81,['#a55247','#c7664c','#b65945','#d47852'],'#dc9278');
 poly(INK,x-9,y-80,x+17,y-111,x+166,y-111,x+193,y-80);
 for(let j=0;j<27;j++){
  const d=round(j*.8);box(x+17-d,y-109+j,150+d*2,1,j%5?'#287368':'#46968a');
  for(let k=0;k<14;k++)box(x+21+k*11,y-109+j,2,1,'#1e5958')
 }
 frame(x-7,y-83,198,8,INK,'#5eb59b',2);
 for(let a of [x+10,x+135]){
  glass(a,y-41,39,32);box(a+18,y-41,3,32,MILK);box(a,y-27,39,2,MILK)
 }
 frame(x+58,y-46,69,46,INK,'#234853',3);
 for(let a of [x+62,x+94]){shopdoor(a,y,28,'#c1d5c1');box(a+4,y-29,19,2,'#7bede8')}
 frame(x-6,y-72,196,28,'#fffde3','#13172a',2);
 for(const [a,c,s] of [[x+9,'#2566dc','A'],[x+29,'#657083','S']]){
  oval(a,y-58,9,9,c);mid(s,a,y-62,MILK,1,1)
 }
 mid('Broad Channel',x+111,y-65,MILK,2);
 for(const a of [x+2,x+181]){frame(a-2,y-28,5,34,INK,'#197363');oval(a,y-28,7,7,INK);oval(a,y-29,6,6,'#39ba7a');box(a-5,y-28,11,3,MILK)}
 greenSign(1300,4085,'Noel Rd');bench(1484,4081);postbox(1308,4121);
 // The live signal turns green in channelLife once service resumes.
 for(const y of [4066,4167]){
  cut(1540,y,30,97,INK,5);cut(1542,y+2,26,93,'#bebec9',4);box(1545,y+4,20,77,'#e4e2d8');
  for(let b=y+7;b<y+77;b+=21){frame(1547,b,16,12,'#787d98','#9aabc2');box(1549,b+2,12,2,MILK)}
  cut(1543,y+82,24,12,INK);mid('A',1555,y+84,ICE,1,1);dot(1546,y+89,ROSE);dot(1563,y+89,ROSE)
 }
 box(1511,4097,3,33,INK);cut(1507,4092,11,19,INK);oval(1512,4097,3,3,'#ff5145');oval(1512,4105,3,3,EDGE)
}
// Raised wood siding, steep front steps and narrow verandas along the creeks.
function stiltHouse(x,y,w=81,variant=0){
 const [wall,roof,edge]=[['#99d8d5','#24597b','#387e99'],['#ffddb0','#93454c','#cd6245'],['#efaa93','#584165','#775979'],['#f7edc9','#326c63','#448e77'],['#a7c8ef','#40528a','#6276a6']][variant%5];
 block(x-2,y-77,w+4,79);
 oval(x+w/2,y,w/2+7,5,SH);box(x+4,y-24,w-8,22,'#40344b88');
 for(const a of [x+3,x+19,x+w-24,x+w-8])frame(a,y-26,6,27,INK,'#a97756');
 frame(x,y-67,w,51,wallEdge,wall,2);
 for(let b=y-64;b<y-18;b+=4)box(x+2,b,w-4,1,'#613e4938');
 frame(x+w-18,y-91,9,20,INK,'#ba7352');
 poly(INK,x-4,y-61,x+9,y-87,x+w-9,y-87,x+w+4,y-61);
 for(let j=0;j<23;j++){
  const k=10-floor(j*.53);box(x+k,y-85+j,w-2*k,1,j%5?roof:edge)
 }
 const m=x+floor(w/2);
 poly(INK,m-21,y-59,m,y-86,m+21,y-59);poly(MILK,m-18,y-59,m,y-82,m+18,y-59);
 poly(wall,m-15,y-59,m,y-78,m+15,y-59);
 oval(m,y-67,5,5,roof);oval(m,y-67,3,3,ICE);box(m,y-70,1,7,MILK);
 for(const a of [x+8,x+w-22]){windowpane(a,y-52,14,20,variant%2===1);box(a-2,y-32,18,2,MILK)}
 shopdoor(m-8,y-26,16,edge);frame(x-2,y-24,w+4,7,wallEdge,'#ffce91');
 for(let d of [-1,1]){
  const a=d<0?x-1:m+12;
  frame(a,y-33,w/2-10,3,roof,MILK);
  for(let i=0;i<w/2-10;i+=6)frame(a+i,y-32,3,9,roof,MILK)
 }
 for(let i=0;i<6;i++)frame(m-11,y-23+4*i,23,5,'#67433f',i%2?'#d39b70':'#f2c497');
 for(const d of [-1,1])frame(m+d*12-1,y-27,3,26,wallEdge,MILK);
 shrub(x+4,y+2,7,true);shrub(x+w-5,y,8,true)
}
function islandWelcome(){
 const x=599,y=3716;
 for(let a of [x+10,x+101])frame(a,y-55,8,56,INK,'#7a5045',2);
 cut(x-2,y-62,124,48,INK,6);cut(x,y-60,120,44,MILK,5);cut(x+2,y-58,116,40,'#185368',4);
 mid('WELCOME TO',x+60,y-53,'#8ce7d2',1,1);mid('Broad Channel',x+60,y-40,MILK,1,1);
 for(let j=0;j<7;j++){const a=x+14+j*14;line(a,y-25,a+7,y-28,ICE);line(a+7,y-28,a+14,y-25,ICE)}
 lifeRing(x+6,y-17);lifeRing(x+112,y-17);blooms(x+16,y,17);blooms(x+100,y,16);
 block(x+7,y-8,108,11);
 frame(890,3644,5,76,INK,'#735056');for(const [i,s] of ['Noel Rd >','Shops / 9 Rd',"Adrienne's"].entries()){
  const a=3650+16*i;frame(876,a,88,15,'#482e3a',MILK);box(878,a+1,84,13,i===2?'#bc5143':'#206955');mid(s,920,a+4,MILK,1,1)
 }
}
function ballField(){
 const x=567,y=3770;
 oval(x,y,97,68,'#67b75b');oval(x,y-5,86,60,'#79ca57');oval(x,y+19,53,33,'#d6a36c');
 poly('#86cf65',x-46,y+19,x,y-11,x+46,y+19,x,y+48);
 for(const d of [-1,1]){
  line(x,y+48,x+77*d,y-3,MILK,2);line(x,y-11,x+45*d,y+19,MILK,2);
  for(const a of [x,x+d*45]){const b=a===x?y-11:y+19;cut(a-4,b-2,9,6,MILK)}
 }
 oval(x,y+18,12,7,'#d5a06a');box(x-3,y+16,8,3,MILK);cut(x-5,y+46,11,6,MILK);
 fence(445,3705,134);bench(470,3747);bench(647,3832);
 frame(460,3708,97,31,INK,'#1f695d',2);mid('SHAMROCKS',508,3713,MILK,1,1);mid('HOME  7   AWAY  2',508,3725,GOLD);
 tree(445,3860);tree(697,3838);greenSign(593,3861,'Athletic Club')
}
function playCourt(){
 frame(892,5207,176,98,'#27725c','#65bc8f',3);
 for(let i=0;i<5;i++)box(899,5214+17*i,162,2,'#96d390');
 for(let a of [928,1030]){
  line(a-21,5285,a,5226,INK,4);line(a+22,5285,a,5226,INK,4);
  line(a-20,5285,a,5226,'#e87744',2);line(a+22,5285,a,5226,'#e87744',2)
 }
 frame(924,5225,111,6,INK,'#e75142');
 for(let a of [957,1000]){
  for(let d of [-1,1])box(a+d*8,5231,2,39,INK);
  frame(a-11,5269,24,6,INK,'#f6ac45')
 }
 greenSign(891,5322,'17 Rd Playground');tree(1145,5323)
}
function islandShopFront(x,y,name,color,shade,id){
 const w=160;foundation(x,y,w,85);rooftop(x+2,y-90,w-4,20);
 box(x+1,y-72,w-2,70,color);
 for(let a of [x+8,x+98]){
  glass(a,y-42,54,34);box(a,y-12,54,4,'#fae5b3');
  frame(a-3,y-8,60,6,wallEdge,shade)
 }
 shopdoor(x+68,y,24,shade);stripeAwning(x-3,y-51,w+6,color,shade);
 frame(x-3,y-75,w+6,25,INK,shade,2);
 box(x,y-73,w,2,color);mid(name,x+w/2,y-68,MILK,measure(name,2,1)<156?2:1,1);
 for(let i=0;i<4;i++){
  const a=x+15+floor(i/2)*90+i%2*22;
  if(id===1)petIcon(i<2?i:collars[2+i],a,y-32);
  else gearIcon(gearById[(id===2?['shellstar','solar','tidegem','aurora']:['deck','slicker','skipper','reef'])[i]],id===2?'weapon':'body',a,y-32)
 }
 for(let a of [x+4,x+155]){frame(a-3,y-34,6,12,INK,'#ef8c45');box(a-1,y-33,3,6,MILK);pot(a,y+3,6)}
 if(id===1){pawPrint(x+10,y-62,'#ffda71');pawPrint(x+150,y-62,'#ffda71')}
 if(id===0)for(let a of [x+12,x+147])lifeRing(a,y-62,7);
 if(id===2)for(let a of [x+17,x+142])shine(a,y-62,GOLD,4)
}
function buildChannel(){
 // Water is solid by default. Open only the dry lots, sidewalks and piers.
 const bottom=ground.height;
 box(0,channelStart,DW,bottom-channelStart,'#3297bd');
 for(let y=channelStart;y<bottom;y+=5)box(0,y,DW,5,pick(['#40a8c5','#389ec0','#4bacc7','#43b1c9']));
 texture(0,channelStart,DW,bottom-channelStart,.004,['#87d6d4','#238cb0','#6ecacb'],12);
 for(const [x,y,w] of [[172,3815,112],[1360,3752,65],[1448,4641,69],[1523,5565,160],[286,5904,144],[489,5990,160],[1217,6164,62]]){
  for(let i=0;i<13;i++){const a=x+int(-w,w),b=y+int(-32,32);oval(a,b,35,14,'#67bfa7');oval(a,b,31,10,'#96bf55');sedge(a,b)}
 }
 for(const [a,b,r,d] of islandLots){
  oval(a,b+22,13,19,'#74d1bc');
  const lip=b===channelStart?0:3;
  box(a-7,b-2*lip,r-a+14,d-b+9+2*lip,'#76d5cb');box(a-3,b-lip,r-a+6,d-b+4+lip,'#edd18a')
 }
 for(const [a,b,r,d] of islandLots){
  lawn(a,b,r-a,d-b);unblock(a+2,b+2,r-a-4,d-b-4)
 }
 // Leave a pixel of overlap with the head of the causeway to the north.
 unblock(CB-66,channelStart-4,133,158);
 for(let i=0;i<2800;i++){
  const x=int(40,1720),y=int(channelStart,6170);
  if(!islandLots.some(([a,b,r,d])=>x>a-9&&x<r+9&&y>b-9&&y<d+9)&&abs(x-1582)>71)ripples.push([x,y,rand()*7])
 }
 for(let [x,y,w,h] of islandDocks)pier(x,y,w,h,true);
 // The rooflines extend out over the slips. Moor each skiff in clear water
 // beside its finger pier or just outside the inlet, including room to bob.
 for(const [x,y,moor] of [[339,4310,243],[286,4497,329],[389,4681,168],[324,4853,139],
  [272,5030,242],[384,5195,319],[458,5381,373],[502,5558,415]]){
  pier(x,y-9,16,32,true);tiedBoat(moor,y+17,pick(['#e14f41','#357e9c','#ffc043']),2)
 }
 for(let [x,y,c,s] of [[166,4570,'#c9513c',1],[112,4653,'#eea835'],[154,4631,'#298b76'],[78,4851,'#375896'],[1452,4780,'#b94741',1],[1370,4921,'#bd4260'],[472,5779,'#dda334'],[590,5850,'#208196',1],[173,5189,'#a83f35',1],[1375,5260,'#37528c',1]])tiedBoat(x,y,c,s);
 for(const [y,a,b] of islandRoads)paving(a-3,y-35,b-a+6,66);
 for(const [x,y,n] of [[475,3978,1012],[1104,3900,1620],[CB,3545,2510]])paving(x-(x===CB?76:34),y,x===CB?152:68,n);
 for(const [x,y,n] of [[475,3978,1012],[1104,3900,1620],[CB,3545,2510]])street(x-(x===CB?61:18),y,x===CB?122:36,n,true,x===CB);
 for(const [y,a,b,road] of islandRoads){
  street(a,y-17,b-a,34);junction(CB,y,61,17);
  if(y>=4100&&y<=4990)junction(475,y,18,17);
  if(y>=3900&&y<=5520)junction(1104,y,18,17);
  if([4100,4465,4818,5350,5695].includes(y))crossingSign(875,y-21,road,'Cross Bay Blvd',true);
  else greenSign(684,y+35,road)
 }
 // Van Brunt doglegs off East 21st. A plank walk leads right to the deck.
 for(let i=0;i<=163;i++){
  const x=945+round(i*.48),y=5689+i;
  box(x-29,y,58,1,'#e7d5b8');box(x-18,y,36,1,'#5a617c');box(x-16,y,32,1,'#747a8e');
  if(i%22<10)box(x,y,2,1,MILK);
  unblock(x-21,y,42,1)
 }
 for(let a of [727,869]){
  frame(a-3,3546,7,117,INK,'#6596a2');box(a-2,3547,2,115,MILK);
  frame(a-4,5916,9,144,INK,'#6196aa');box(a-2,5916,3,144,MILK)
 }
 // Low houses front the side streets, preserving a continuous clear sidewalk.
 const lots=[
 [3900,[904,1012]],[4100,[529,630,1001,1154,1244]],
 [4270,[264,365,529,630,1171]],[4465,[276,371,1167]],[4640,[1170]],
 [4818,[222,331,526,631,889,994,1172]],[4990,[255,360,524,629,895,998]],
 [5160,[324,430,551,641,897,995]],[5350,[360,454]],[5520,[416,542,631,896,994]],[5695,[452,548,636]]
 ];
 for(const [y,xs] of lots)for(const x of xs){
  const b=y-49,w=int(70,80),v=int(0,4);
  paving(x+floor(w/2)-9,b,19,18);
  if(v===3&&y<=4640)home(x,b,w,false);else stiltHouse(x,b,w,v);
  if(rand()<.55)blooms(x+w+2,b+4,6)
 }
 // St. Virgilius faces Noel Road. The shops cluster near 9th and 10th.
 chapel(889,4051,'ST. VIRGILIUS');
 shop(889,4221,156,'TIDE CLEANERS',1);
 shop(537,4591,96,'BAIT SHOP',0);shop(641,4591,73,'PIES',3);
 islandShopFront(548,4420,'HIGH TIDE','#30a998','#1a526c',0);
 islandShopFront(889,4420,'SALTY PAWS','#ef8255','#913558',1);
 islandShopFront(889,4596,'DRIFT WEAPONS','#a081ed','#472976',2);
 shop(888,5645,121,'BAY DELI',0);
 flats(544,5300,159,73);frame(543,5240,162,24,INK,'#29488a',2);
 mid('BROAD CHANNEL LIBRARY',624,5248,MILK,1,1);postbox(536,5315);
 for(const [x,y] of [[696,3769],[1021,3735],[1074,3760],[489,3936],[444,4234],[525,4419],[1229,4347],[366,4590],[654,4769],[1056,4850],[458,4953],[539,5098],[1204,5118],[1156,5501],[668,5819],[722,5864]]){
  if(!islandLots.some(([a,b,r,d])=>x>a+10&&x<r-10&&y>b&&y<d))continue;
  if(x>485&&x<716&&y>4700&&y<5180)continue;
  tree(x,y);blooms(x+14,y+7,10)
 }
 for(const [x,y] of [[638,3880],[948,4122],[604,4292],[1018,4666],[1220,5017],[1024,5140],[1003,5557]])car(x,y,int(0,4));
 for(let y of [3859,4180,4502,4717,5048,5244,5462,5631,5848])lamp(725,y,1);
 for(let y of [3816,4020,4379,4734,4910,5267,5433,5755])lamp(872,y,-1);
 greenSign(397,4596,'Shad Creek Rd');lifeRing(231,4612);lifeRing(332,4613);
 greenSign(1131,4270,'Church Rd');greenSign(1151,4802,'Channel Rd');
 greenSign(602,5760,'Big Egg Marsh');
 ballField();playCourt();islandWelcome();islandStation();adriennesDeck();
 // The next bridge stays outside the present playable area.
 frame(731,6036,136,12,INK,'#fff1c1');
 for(let x=734;x<859;x+=16)poly('#dc5844',x,6037,x+7,6037,x+14,6046,x+7,6046);
 greenSign(739,6038,'Rockaway Bridge');block(700,6038,188,26)
}
