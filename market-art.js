'use strict';
function fruitMark(x,y){
 oval(x,y,8,7,'#391448');oval(x-2,y,6,6,'#f13263');oval(x+3,y,4,6,'#ff7e2f');oval(x-4,y-2,2,2,'#ffb161');
 poly('#7add56',x-1,y-6,x+1,y-10,x+7,y-11,x+5,y-7)
}
function marketFront(x,y,w){
 // Use the neighborhood foundation and brickwork to keep the same footprint.
 shop(x,y,w,'',1);
 frame(x-2,y-80,w+4,34,INK,'#582b79',2);box(x,y-78,w,3,'#b46da7');
 box(x,y-50,w,2,'#fac555');
 fruitMark(x+13,y-61);
 mid('Stop & Shop',x+w/2+10,y-68,MILK,2);
 for(let i=0;i<2;i++){
  const a=x+3+i*96;
  frame(a,y-40,47,36,INK,'#373755',2);
  for(let j=0;j<4;j++){
   box(a+2,y-34+7*j,43,2,'#806795');
   for(let k=0;k<9;k++)box(a+3+5*k,y-38+7*j,3,4,['#e7957b','#8666b6','#8fbbbf','#ffc165'][(k*3+j)%4])
  }
  for(let j=0;j<3;j++)box(a+15*j,y-39,2,34,INK);
  box(a+5,y-39,3,32,'#ffffff49');line(a+8,y-19,a+20,y-33,'#f5faff5a',2)
 }
 frame(x+50,y-41,49,42,INK,'#a288b4',2);
 for(let j=0;j<2;j++){
  const a=x+53+j*22;
  frame(a,y-39,21,38,INK,'#315375',1);
  box(a+2,y-34,17,15,'#4c7e94');box(a+1,y-15,19,2,'#badcde');box(a+4,y-37,2,33,'#acf5ff6b')
 }
 for(let j=0;j<17;j++)box(x-2+j*9,y-46,9,6,j%2?'#ce6697':'#8b519c');
 frame(x+49,y,51,6,INK,'#805f86');
 for(let i=0;i<8;i++)box(x+52+i*6,y+1,3,3,'#ac869c')
}
function marketDoorLight(){
 const x=marketDoor.x,y=1082,t=titleMotion.matches?1:time;
 oval(x,y-40,3,3,INK);oval(x,y-40,2,2,P.shopKey?MINT:ROSE);
 if(!P.unlockedMarket){
  for(const s of [-1,1]){
   for(let i=0;i<56;i++){
    const v=y-23+round((i-28)*s*.32);
    box(x+i-28,v,1,5,INK);box(x+i-28,v+1,1,3,(i+floor(v/3))%6<4?'#ffcd4f':'#70394c')
   }
  }
  frame(x-5,y-29,11,11,INK,'#b0bacf');box(x-2,y-26,5,4,NAVY);
  frame(x-7,y-23,15,11,INK,P.shopKey?MINT:GOLD,2);box(x-1,y-20,3,5,INK)
 }
 if(!won('king')){
  const a=x-47+round(sin(t*1.6)*6);
  for(const i of [-4,4]){oval(a+i,y-23,5,4,INK);oval(a+i,y-23,3,3,'#fff98d');box(a+i,y-24,1,3,INK)}
  if(mode==='world'&&P.shopKey)balloon(x,y-86,'!')
 }
}
const aislePalette=[['#397847','#85d83c','#e5ffa3'],['#b24541','#ff7751','#ffe68d'],['#7447ad','#b68afe','#ffe89d'],['#2589ac','#62def3','#d5ffff'],['#bf6d30','#ffc058','#fff2ad'],['#b9396a','#f476ad','#fff7ce']];
let shopFloor=null,nightLights=null;
function littleSign(x,y,w,name,c='#764489'){
 cut(x-w/2+1,y+3,w,19,'#18193352',3);cut(x-w/2,y,w,18,INK,3);
 cut(x-w/2+1,y+1,w-2,15,c,2);box(x-w/2+3,y+1,w-6,1,'#ffffff56');
 mid(name,x,y+5,MILK,1,1)
}
function foodShelf(x,y,w,h,k){
 const produce=k===0;
 cut(x+4,y+4,w+4,h+3,'#25223d48',4);
 frame(x,y,w,h,INK,'#4e4474',2);
 const rows=floor(h/19),rh=floor((h-4)/rows);
 for(let j=0;j<rows;j++){
  let v=y+2+j*rh;
  box(x+2,v,w-4,rh-5,'#34305b');
  const count=floor((w-5)/10),dx=(w-6)/count;
  for(let i=0;i<count;i++){
   const a=round(x+3+dx*i),[dark,base,light]=aislePalette[mod(k+j+floor(i/3),6)];
   if(produce){
    for(let u of [1,7]){oval(a+u,v+8,4,4,dark);oval(a+u,v+7,3,3,base);dot(a+u-1,v+6,light)}
    oval(a+4,v+4,4,4,dark);oval(a+4,v+3,3,3,base);box(a+3,v+1,2,1,light);box(a+4,v-1,2,2,'#638a47')
   }else{
    box(a,v+2,9,rh-7,dark);box(a+1,v+3,6,rh-9,base);box(a,v+2,8,2,light);
    if((k+j)%2)box(a+2,v+6,5,4,light);
    else{oval(a+4,v+8,3,3,light);box(a+3,v+7,3,2,base)}
    box(a+1,v+5,1,4,'#ffffff5a')
   }
  }
  box(x+2,v+rh-5,w-4,3,'#ada0b4');box(x+2,v+rh-5,w-4,1,'#f2dfd2');
  for(let i=7;i<w-9;i+=25){box(x+i,v+rh-5,9,4,MILK);box(x+i+1,v+rh-4,3,2,'#ed565c');box(x+i+5,v+rh-4,3,2,NAVY)}
 }
 for(const a of [x+1,x+w-3])box(a,y+2,2,h-4,'#776287')
}
function coldDoors(x,y,n){
 for(let i=0;i<n;i++){
  const a=x+33*i;
  frame(a,y,34,55,INK,'#629fc6',2);
  for(let j=0;j<3;j++){
   for(let k=0;k<3;k++){
    box(a+4+8*k,y+7+13*j,7,10,['#8285c2','#5abbdb','#98d8cc'][(j+i+k)%3]);
    box(a+4+8*k,y+9+13*j,6,4,'#e3f8fc')
   }
   box(a+3,y+17+13*j,28,2,'#1c426c')
  }
  box(a+3,y+3,28,46,'#68edff63');
  for(let j=0;j<3;j++)line(a+6+j*3,y+29,a+19+j*3,y+9,'#defcff8c',1);
  box(a+27,y+20,3,14,'#304463');box(a+27,y+20,1,13,MILK);
  box(a+3,y+3,28,2,'#ecfffd');box(a+3,y+50,27,3,'#343854')
 }
}
function checkoutDesk(x,y,w){
 frame(x,y,w,42,INK,'#874579',2);box(x+3,y+3,w-6,20,'#3c395b');
 for(let i=7;i<w-10;i+=6)box(x+i,y+5,2,14,'#564c69');
 box(x+3,y+24,w-6,4,'#e0c0bf');box(x+4,y+30,w-8,8,'#bc6082');
 frame(x+8,y-7,32,24,INK,'#a198b4',2);frame(x+11,y-4,25,14,INK,'#268882');mid('0.00',x+23,y-1,'#a1ffe5');
 box(x+14,y+12,20,2,INK);box(x+16,y+12,14,6,MILK)
}
function buildStore(){
 const layer=surface(1000,1000);
 on(layer,()=>{
  box(0,0,1000,1000,'#18132e');
  frame(30,35,940,900,'#342951','#5c5286',6);
  box(40,50,920,855,'#695990');
  for(let y=128;y<912;y+=16)for(let x=44;x<956;x+=16){
   const cold=y<320&&x<440,dark=(x+y-12)%32;
   const c=cold?dark?'#91c9dd':'#b2e0e4':dark?'#dfc9c0':'#f2decb';
   box(x,y,16,16,c);box(x,y,16,1,'#736f9b30');box(x,y,1,16,'#76648724');
   if(mod(x*7+y*3,112)<22)box(x+5,y+3,8,1,'#ffffff4c')
  }
  for(const j of [56,936,474,523]){box(j,344,6,512,'#aa7d9f46');box(j+1,344,2,512,'#ffffff79')}
  for(const y of [372,578,714,850])for(const s of [-1,1]){
   const a=500+s*20;poly('#93679185',a-7,y+9,a,y+1,a+7,y+9,a+7,y+14,a,y+7,a-7,y+14)
  }
  for(let x=50;x<952;x+=104){
   cut(x,53,93,14,INK,2);box(x+2,55,89,8,'#749ead');box(x+6,60,81,6,'#fcf1ce');box(x+11,66,71,3,'#fff9e9ad')
  }
  coldDoors(44,76,12);foodShelf(459,74,497,58,4);
  littleSign(243,80,104,'FROZEN FOODS','#236f9e');
  frame(678,65,126,67,INK,'#905a5a',3);box(682,68,118,61,'#c28965');
  for(let i=0;i<5;i++){
   const a=685+23*i,b=86+(i*9)%13;
   frame(a,b,18,27,INK,MILK);for(let j=0;j<3;j++)box(a+3,b+6+j*4,12,1,'#745c6d');
   dot(a+9,b+2,ROSE)
  }
  littleSign(742,66,99,'BREAK ROOM');
  for(let i=0;i<11;i++){
   const [x,y,w,h]=aisleBlocks[i];
   if(i===2){
    frame(x,y,w,h,INK,'#4687ae');box(x+3,y+3,w-6,h-6,'#69c5dc');
    for(let k=0;k<h-8;k+=16)box(x+3,y+k+4,w-7,4,'#d4f8fa')
   }else if(i<=1)coldDoors(x,y-24,floor(w/33));
   else if(i<=5){
    foodShelf(x,y-15,w,h+16,4);
    for(let a=x+7;a<x+w-8;a+=14){
     oval(a,y+4,6,12,'#9c543e');oval(a,y+2,5,11,'#ffc361');
     for(let r=0;r<3;r++)line(a-3,y-2+r*5,a+2,y-5+r*5,'#fff4b3',2)
    }
   }else if(i<=9){
    const j=i-6,z=['PRODUCE','BREAKFAST','DELI','DAIRY'][j];
    foodShelf(x,y-16,w,h+16,[0,4,1,3][j]);
    littleSign(x+w/2,y-33,w-6,(j+1)+'  '+z,['#307548','#a45242','#ac355b','#315799'][j]);
    foodShelf(x,615,w,60,[0,4,1,3][j])
   }
  }
  for(const x of [198,298]){box(x,271,6,62,INK);box(x+1,271,3,61,ICE)}
  littleSign(251,268,114,'WALK-IN FREEZER','#246998');
  littleSign(647,232,103,'BAKERY','#a85644');
  for(const a of [45,949]){
   box(a-7,128,14,786,'#44345f');box(a-3,128,6,786,'#796191');
   for(let y=150;y<880;y+=40)box(a-6,y,11,4,'#9982ae')
  }
  checkoutDesk(107,783,153);checkoutDesk(759,762,186);
  littleSign(150,756,65,'LANE 1','#5e3c78');
  for(let x=40;x<960;x+=44){
   frame(x,913,45,49,INK,'#3a345b',2);box(x+3,916,39,6,'#887296');box(x+4,925,37,18,'#58527d')
  }
  cut(421,870,158,46,INK,4);cut(425,873,150,39,'#684e8a',3);
  for(let i=0;i<13;i++)box(430+i*11,875,5,36,'#413563');
  littleSign(500,896,132,'EXIT   /   CROSS BAY','#235b66');
  for(const [a,b] of [[403,902],[588,902]]){
   box(a,b-49,7,59,INK);box(a+1,b-48,5,58,'#b7b6d2');box(a+1,b-47,5,4,MINT)
  }
  // An entrance mat and a pair of baskets frame the wayfinding signs.
  for(const [a,b] of [[378,873],[599,873]]){
   oval(a+12,b+1,16,5,'#46185344');
   for(let j=0;j<4;j++){
    const v=b-j*5;
    frame(a,v-14,25,15,INK,'#a83965',2);
    for(let i=3;i<23;i+=4)box(a+i,v-10,3,6,'#692453');
    box(a+1,v-13,23,3,'#ef7687')
   }
   frame(a+4,b-35,17,9,INK,'#725568',2);box(a+6,b-33,13,4,'#edd8d5')
  }
  for(let i=0;i<26;i++){
   const x=60+i*35;box(x,920,21,2,'#c89cc6');box(x,923,21,1,'#c89cc6')
  }
 });
 shopFloor=layer;
 // A few fluorescent tubes are still working on the night shift.
 nightLights=surface(1000,1000);
 on(nightLights,()=>{
  box(42,55,916,858,'#1e174552');
  for(const [x,y] of [[250,195],[723,166],[246,386],[779,365],[504,553],[232,700],[500,810],[831,782]]){
   const tint=x===250?'#52fbff14':x===831?'#ff8baf15':'#fff6ce11';
   for(let j=0;j<4;j++)oval(x,y,157-j*19,94-j*12,tint)
  }
 })
}
function marketClock(t){
 const clear=won('king'),c=clear?MINT:'#ff897e';
 // Both the minute and the store lighting change when the boss goes down.
 littleSign(905,743,67,'LANE 13',clear?'#248161':'#9d3558');
 cut(868,718,73,23,INK,3);cut(869,719,71,21,'#aea2c7',2);
 cut(871,721,67,17,'#271933',2);
 mid(clear?'12:00 AM':'11:59 PM',905,726,c,1,1);
 if(!clear&&mod(t,1)<.5)box(873,728,2,3,c)
}
function drawMarket(actors){
 if(!shopFloor)buildStore();
 cx=MX+round(clamp(P.x-MX-W/2,min(0,(1000-W)/2),max(1000-W,(1000-W)/2)));
 cy=MY+round(clamp(P.y-MY-H/2-8,min(0,(1000-H)/2),max(1000-H,(1000-H)/2)));
 box(0,0,W,H,'#18132e');
 const t=titleMotion.matches?1:time;
 at(MX-cx,MY-cy,()=>{
  stamp(shopFloor,0,0);
  if(!won('king'))crop(42,55,916,858,()=>stamp(nightLights,0,0));
  littleSign(500,748,106,'<  FREEZER','#316092');
  littleSign(500,768,106,'LANE 13  >','#94315e');
  marketClock(t);
  if(!P.staffCache)shine(740,144,GOLD,4);
  if(!P.bakery){cut(654,300,25,13,'#984765',3);box(655,298,23,5,GOLD);shine(666,295,MILK,4)}
  if(!won('king')){
   if(!P.nick){
    for(const x of [755,878]){box(x,783,4,67,INK);oval(x+1,783,5,5,ROSE)}
    box(755,818,124,6,'#fa225e74');box(755,820,124,2,'#ffe3c6')
   }
   enemySprite('king',815,799,1.6,false,0,false);
   if(P.nick&&mode==='world')balloon(815,723,'!')
  }else littleSign(817,761,100,'OPEN','#248161');
  if(!P.nick){
   actorShadow(250,163,10,4);person(250,163,'nick',0,0,mod(t,4)<.12,false,{});
   if(mode==='world')balloon(250,122,'!');
   for(let i=0;i<4;i++)shine(230+i*13,163-mod(t*12+i*14,30),ICE,2)
  }
  for(const [x,y] of [[82,187],[382,264],[119,259],[347,168]]){
   for(let i=0;i<4;i++)iceShard(x+i*5,y+round(4*sin(i)),3,9+i*3,i%2)
  }
  if(!won('king'))for(const y of [378,575,702]){
   const a=mod(t*57+y,1020);box(a,y,14,2,'#ffffffaa');box(a+5,y-1,4,4,'#ffffff88')
  }
 });
 at(-cx,-cy,()=>{
  actors.sort((a,b)=>a.y-b.y);
  for(const a of actors)if(a.x>cx-65&&a.x<cx+W+65&&a.y>cy-48&&a.y<cy+H+75)a.fn()
 });
 if(cy<MY+340&&cx<MX+465)at(MX-cx,MY-cy,()=>{
  for(let i=0;i<78;i++){
   const u=round(60+mod(i*79+sin(t+i)*11,365)),v=round(110+mod(i*37+t*24,210));
   if(i%11===0)shine(u,v,MILK,2);else box(u,v,i%3===0?2:1,2,'#ffffffb5')
  }
 })
}
function shopBackdrop(w,h,boss=false){
 const t=titleMotion.matches?1:time;
 titleBands(0,h,boss?[[21,19,48],[116,32,89],[55,29,75],[24,15,53]]:[[19,47,90],[70,116,159],[72,61,119],[29,31,80]],w);
 const horizon=round(h*.64);
 for(let x=-80;x<w+80;x+=89){
  const a=x+mod(t*6,89);
  box(a,6,77,9,'#a6eace33');box(a+4,7,69,4,'#ffe9cf79');
  for(let i=0;i<4;i++){
   const b=horizon-12-15*i;box(a,b+9,89,3,'#1c153f67');
   for(let j=0;j<8;j++){box(a+j*11,b,7,9,j%3?'#171c4a58':'#ffdce333');box(a+j*11,b,7,2,'#c6deff4f')}
  }
 }
 for(let i=-8;i<=8;i++)line(w/2+i*22,horizon,w/2+i*w*.24,h,'#f6caff36',1);
 for(let i=0;i<9;i++)box(0,horizon+round(((i+mod(t,1))/9)**2*(h-horizon)),w,1,'#ffdcff3d');
 if(boss)for(let i=0;i<22;i++){
  const a=mod(i*77+t*18,w+24)-12,b=mod(31*i+t*(18+i%4),h+18)-18;
  box(a,b,8,13,'#f6c6dd75');for(let j=0;j<3;j++)box(a+2,b+2+j*3,4,1,'#521343aa')
 }
}
