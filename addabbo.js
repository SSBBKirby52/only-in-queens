'use strict';
// One source of truth for the road, map, traffic officer and walking routes.
// Include older saves that recorded the boss in only one of the two places.
const bridgeOpen=()=>!!P.done||won('train');
const gateY=1932,bridgeEnd=2322;
const bridgeOfficer={id:'officer',name:'Officer Marino',get x(){return CB+(bridgeOpen()?53:0)},y:gateY+38};
const atRoadblock=(x,y)=>y>=gateY&&(abs(x-CB)<80||y>=refugeStart)&&!bridgeOpen();
const byBarricade=()=>P.y>=gateY-17&&atRoadblock(P.x,gateY);
const bridgeSign={x:CB+30,y:1833,w:104,h:46};
const tapBridgeSign=(x,y)=>x>=bridgeSign.x&&x<bridgeSign.x+bridgeSign.w&&y>=bridgeSign.y&&y<bridgeSign.y+bridgeSign.h;

function buildAddabbo(){
 // The bay remains solid on either side. The center can only be reached
 // through the officer's line.
 water(0,townH,DW,bridgeEnd-townH);
 // Leave the old sidewalk width intact up to the former end of the road.
 const spanStart=1940;
 block(CB-80,spanStart,160,bridgeEnd-spanStart);
 unblock(CB-65,spanStart,131,bridgeEnd-spanStart);
 for(let i=ripples.length-1;i>=0;i--){
  const [x,y]=ripples[i];
  if(y>1830&&abs(x-CB)<81)ripples.splice(i,1)
 }
 const bottom=bridgeEnd;
 box(CB-83,1845,9,bottom-1845,'#25578166');
 box(CB+74,1845,17,bottom-1845,'#25578166');
 box(CB+74,1845,8,bottom-1845,'#183d6c77');
 paving(CB-74,2004,148,bottom-2004);
 street(CB-61,2003,122,bottom-2003,true,true);
 // Painted lane arrows and expansion joints.
 for(let y of [1876,2002,2118,2234])for(let side of [-1,1]){
  const x=CB+side*18;
  box(x-2,y-8,5,17,'#fff4d7');
  for(let i=0;i<8;i++)box(x-8+i,y+side*(1-i),17-2*i,2,'#fff4d7')
 }
 for(let y=1860;y<bottom;y+=116){
  box(CB-60,y,120,4,'#505970');box(CB-60,y,120,1,'#9da3ad');
  for(let x=CB-57;x<CB+58;x+=8)box(x,y+2,3,1,'#9da3ad')
 }
 for(let side of [-1,1]){
  const x=CB+side*71;
  box(x-4,1842,9,bottom-1842,'#283654');box(x-3,1843,7,bottom-1843,'#48738e');
  box(x-1,1844,3,bottom-1844,'#bce0dc');box(x-2,1844,1,bottom-1844,'#fff1d6');
  for(let y=1845;y<bottom;y+=24){
   frame(x-5,y-4,11,9,INK,'#52738b');box(x-3,y-2,7,4,'#8cbbc5');
   box(x-4,y-3,9,2,'#e2f8dc');box(x-1,y,3,2,'#376882')
  }
  for(let y=2080;y<bottom;y+=168)lamp(x,y,-side)
 }
 boat(CB-145,2000,'#df534a');boat(CB+174,2100,'#f09c41');
 props.push({x:bridgeSign.x,y:bridgeSign.y+bridgeSign.h,fn:drawBridgeSign});
 props.push({x:CB,y:gateY+14,fn:drawRoadblock});
 for(const [x,y,c] of [[CB-99,1900,'#ed5245'],[CB+110,1993,'#20936f'],[CB-115,2088,'#ed5245']]){
  props.push({x,y,fn:()=>at(x,y+round(sin(2.3*time+x)),()=>{
   oval(0,1,10,3,'#236f9d');box(-8,2,9,1,'#89e1e3');box(3,0,8,1,'#bdf4ef');
   cut(-7,-5,15,7,INK,2);box(-6,-4,13,3,c);box(-5,-4,5,1,MILK);
   frame(-3,-13,7,10,INK,c);box(-2,-9,5,2,MILK);box(-1,-15,3,3,INK);
   if(sin(time*3+x)>.65)shine(0,-15,GOLD,2)
  })})
 }
}
function drawBridgeSign(){
 const {x,y,w,h}=bridgeSign,open=bridgeOpen();
 at(x,y,()=>{
  if(P.x>x-10&&P.x<x+w+10&&P.y>=y&&P.y<y+h)g.globalAlpha=.36;
  for(const dx of [29,w-15]){
   frame(dx,h-4,6,17,INK,'#658595');box(dx+1,h-4,2,15,'#aacacd');
   frame(dx-2,h+10,10,4,INK,'#718a9e')
  }
  cut(0,2,w,h+1,INK,3);cut(0,0,w,h,INK,3);
  cut(1,1,w-2,h-2,MILK,2);cut(2,2,w-4,h-4,'#126253',2);
  box(4,3,w-8,1,'#43917b');
  mid('Addabbo Bridge',w/2,7,MILK,1,1);box(8,17,w-16,1,'#72ad98');
  box(9,20,3,8,GOLD);
  for(let i=0;i<5;i++)box(6+i,25+i,9-2*i,1,GOLD);
  mid('Broad Channel',w/2+6,21,MILK,1,1);
  cut(16,31,w-32,12,'#12243b',2);
  const c=open?MINT:'#ff8868';
  for(const a of [23,w-24]){oval(a,36,2,2,c);dot(a-1,35,MILK)}
  mid(open?'OPEN':'CLOSED',w/2,33,c,1,1)
 })
}
function roadCone(x,y){
 oval(x+2,y+1,8,2,SH);
 cut(x-7,y-3,15,5,INK,1);box(x-6,y-2,13,2,'#f35d31');
 box(x-1,y-14,3,1,INK);
 for(let i=0;i<11;i++){
  const d=1+floor(i/3);
  box(x-d-1,y+i-13,2*d+3,1,INK);
  box(x-d,y+i-13,2*d+1,1,i>=4&&i<=6?MILK:'#fa7131');
  dot(x-d,y+i-13,i>=4&&i<=6?MILK:'#ffcc62')
 }
}
function drawRoadblock(){
 if(bridgeOpen()){
  roadCone(CB+60,gateY-11);roadCone(CB+43,gateY-11);
  return
 }
 for(let side of [-1,1]){
  const x=CB+side*43,y=gateY+14;
  oval(x+2,y,26,4,SH);
  for(let dx of [-18,18]){
   frame(x+dx-3,y-17,7,18,INK,'#9e684c');
   box(x+dx-2,y-12,2,12,'#fec278');frame(x+dx-5,y-2,11,4,INK,'#545678')
  }
  for(let dy of [-21,-11]){
   frame(x-26,y+dy,53,9,INK,'#b47452');box(x-25,y+dy+1,51,6,MILK);
   for(let i=0;i<6;i++)for(let j=0;j<51;j++)if((i+j)%14<7)dot(x-25+j,y+dy+1+i,'#f55731');
  }
  const lit=titleMotion.matches||sin(time*4)>0;
  for(let dx of [-19,19]){
   frame(x+dx-3,y-25,7,5,INK,'#8f5c43');
   oval(x+dx,y-26,4,4,INK);oval(x+dx,y-26,3,3,lit?'#ffb92d':'#e77424');
   box(x+dx-1,y-28,2,2,lit?MILK:'#ffbb48');
   if(lit)shine(x+dx,y-26,'#ffed7f',2)
  }
  roadCone(CB+side*54,gateY+19)
 }
}
