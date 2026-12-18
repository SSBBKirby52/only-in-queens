'use strict';
// These polylines also draw the field map. A sandy loop around West Pond
// connects the observation deck and the two sides of Cross Bay.
const pondTrails=[
 [[730,2640],[555,2640],[475,2535],[311,2535],[194,2640],[140,2780],[140,3020],[204,3162],[302,3250],[626,3250],[670,3150],[670,2640]],
 [[618,3250],[730,3250]],[[178,2675],[258,2730]],[[868,2640],[1000,2640],[1068,2530],[1068,2415]],
 [[1000,2640],[1000,3150],[1040,3210],[1200,3210]],[[1000,2958],[1120,2958]],
 [[868,3250],[1010,3250],[1040,3210]],[[868,2958],[1000,2958]],[[670,2958],[730,2958]]
];
const westWater=[405,2898,202,252],eastWater=[1290,2783,178,356];
const saltBirds=[],swarm=[];
function coast(y){
 // The tip of the island tapers away from the foot of the bridge.
 const f=Math.sqrt(max(0,1-((y-2890)/644)**2)),wave=sin(y*.031)*11+cos(y*.087)*5;
 return [round(CB-756*f+wave),round(CB+751*f+wave)]
}
function lakeEdge(pond,y){
 const [x,b,w,h]=pond,u=(y-b)/h,span=Math.sqrt(max(0,1-u*u));
 const d=sin(.054*y)*6+cos(.023*y)*10;
 return [round(x-(w-d)*span),round(x+(w+d)*span)]
}
function onMeadow(x,y,margin=0){
 const [l,r]=coast(y);
 return y>2252&&y<3530&&x>=l+margin&&x<=r-margin&&
  [westWater,eastWater].every(p=>Math.abs(y-p[1])>p[3]+margin||x<lakeEdge(p,y)[0]-margin||x>lakeEdge(p,y)[1]+margin)
}
function nearTrail(x,y,r){
 if(abs(x-CB)<91+r||abs(x-605)<102+r&&y<2670+r&&y>2480-r||
  abs(x-582)<93+r&&abs(y-3211)<90+r||abs(x-1100)<85+r&&abs(y-2926)<82+r)return true;
 for(const trail of pondTrails)for(let j=1;j<trail.length;j++){
  const [a,b]=trail[j-1],[u,v]=trail[j],dx=u-a,dy=v-b;
  const t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1);
  if((x-a-t*dx)**2+(y-b-t*dy)**2<(28+r)**2)return true
 }
 return false
}
function sedge(x,y,high=false){
 oval(x,y,9,2,'#30694f69');
 for(let i=0;i<6;i++){
  const a=x+int(-7,7),h=int(5,high?18:10),dx=int(-3,3);
  line(a,y,a+dx,y-h,'#3c7750',2);line(a,y-1,a+dx,y-h-1,i%2?'#c7de6a':'#81af3d');
  if(high&&i%3===0){
   box(a+dx-1,y-h-4,3,6,'#663841');box(a+dx-1,y-h-4,2,4,'#dc8d40');dot(a+dx-1,y-h-5,MILK)
  }
 }
}
function lagoon(pond){
 const [x,b,w,h]=pond;
 for(let y=b-h;y<=b+h;y++){
  const [l,r]=lakeEdge(pond,y);
  block(l-5,y,r-l+10,1);
  box(l-5,y,r-l+10,1,'#457a51');box(l-3,y,r-l+6,1,'#eed486');
  box(l,y,r-l,1,'#63d1bf');box(l+4,y,max(0,r-l-8),1,'#44b5ae');
  box(l+10,y,max(0,r-l-20),1,['#2e959d','#349da5','#329ca4'][floor(y/6)%3]);
  if(y%8===0)for(const a of [l,r])sedge(a,y,int(0,3)===0)
 }
 for(let i=0;i<1700;i++){
  const y=int(b-h+7,b+h-7),[l,r]=lakeEdge(pond,y),a=int(l+10,r-16);
  box(a,y,int(2,8),1,pick(['#278293','#58c5bd','#4cb4bb']));
  if(i%14===0)ripples.push([a,y,rand()*7]);
  if(i%29===0&&min(abs(a-l),abs(a-r))<75){
   oval(a,y,6,3,'#286c75');oval(a,y-1,6,2,'#91bc4c');box(a-2,y-3,5,1,'#d5e67c');
   if(i%58===0){oval(a,y-5,3,2,'#ff83a1');box(a-1,y-7,3,3,MILK);dot(a,y-4,GOLD)}
  }
 }
}
function walkTrails(){
 // Draw all borders before the sand so intersections are seamless.
 for(const [r,color] of [[26,'#999950'],[24,'#deb770'],[21,'#f4d392']])for(const path of pondTrails){
  for(let i=1;i<path.length;i++){
   const [x,y]=path[i-1],[u,v]=path[i],steps=Math.ceil(Math.hypot(u-x,v-y)/6);
   for(let j=0;j<=steps;j++){
    const px=round(x+(u-x)*j/steps),py=round(y+(v-y)*j/steps);
    oval(px,py,r,r,color);
    if(r===21){
     unblock(px-15,py-15,31,31);
     for(let a=0;a<10;a++)box(px+int(-18,18),py+int(-18,18),int(1,3),1,pick(['#ffe9ae','#dbb279','#ffda8a']))
    }
   }
  }
 }
}
function trailBoard(x,y,title,second='',main=false){
 const width=max(measure(title,1,1),measure(second,1,1))+20,ht=second?39:24;
 at(x-floor(width/2),y,()=>{
  block(x-floor(width/2),y-11,width,14);
  const paint=main?'#165950':'#7b4433';
  oval(width/2,1,width*.52,4,SH);
  for(const a of [8,width-16]){frame(a,-20,8,22,wallEdge,'#986140');box(a+1,-19,2,19,'#ffca74')}
  cut(0,-ht-11,width,ht+2,INK,4);cut(1,-ht-10,width-2,ht,'#ffd387',3);
  cut(3,-ht-8,width-6,ht-4,paint,2);
  for(let j of [5,width-7])box(j,-ht-1,2,2,'#ffcc6e');
  mid(title,width/2,-ht-2,MILK,1,1);
  if(second){box(9,-ht+9,width-18,1,'#ffffff60');mid(second,width/2,-ht+14,'#ffe175',1,1)}
  if(main){
   const m=floor(width/2);
   at(0,-5,()=>{
    oval(m,-ht-12,15,12,INK);oval(m,-ht-12,14,11,'#ffcb57');
    poly('#214650',m-11,-ht-17,m-4,-ht-16,m,-ht-12,m+6,-ht-19,m+12,-ht-19,m+6,-ht-16,m,-ht-7,m-7,-ht-14)
   })
  }
 })
}
function planks(x,y,w,h){
 frame(x,y,w,h,'#543342','#99523b',2);
 for(let j=0;j<=h-8;j+=7){
  box(x+2,y+j+2,w-4,6,j%2?'#d5904d':'#e2a764');box(x+2,y+j+2,w-4,1,'#f7c57c');
  for(let i=0;i<w-20;i+=32)box(x+int(4,14)+i,y+j+4,9,1,'#bc764c');
  for(let a of [x+5,x+w-6])dot(a,y+j+4,wallEdge)
 }
}
function visitorCenter(){
 // Cedar siding, green standing-seam roof and a little wooden porch.
 planks(502,2572,199,53);foundation(511,2599,181,73);
 for(let i=0;i<10;i++){
  box(513,2528+i*7,177,6,i%2?'#c37440':'#ad613c');box(513,2529+i*7,177,1,'#ec9d51')
 }
 for(let x of [521,551,629,659])windowpane(x,2562,22,25,true);
 shopdoor(589,2597,26,'#2d6b5c');
 for(let i=0;i<4;i++)box(581-i*2,2600+i*4,42+i*4,3,i%2?'#b07545':'#f8cd86');
 poly(INK,497,2545,518,2501,684,2501,705,2545);
 poly('#205454',500,2542,520,2503,682,2503,702,2542);
 for(let i=0;i<17;i++){
  line(522+i*10,2505,504+i*12,2540,'#43927a',6);
  line(522+i*10,2504,504+i*12,2539,'#75b889',1)
 }
 frame(496,2540,211,7,wallEdge,'#e6a95e');
 frame(539,2531,124,23,INK,'#114748',2);
 mid('VISITOR CENTER',601,2539,'#fff1b2',1,1);
 for(let a of [511,574,622,685]){frame(a,2546,7,56,wallEdge,'#df9954');box(a+1,2548,2,51,'#ffce79')}
 bench(536,2617);pot(683,2617);blooms(683,2607,6);
}
function birdBlind(){
 planks(1040,2875,132,110);
 for(let a of [1054,1151])frame(a,2880,9,60,wallEdge,'#e8ae6a');
 frame(1049,2883,114,48,wallEdge,'#8f523e');
 for(let i=0;i<5;i++)box(1051,2887+i*9,110,7,'#d28b49');
 frame(1054,2895,102,14,'#704348','#253147',2);
 box(1101,2896,6,13,'#c98345');box(1051,2908,110,3,'#ffcd83');
 cut(1041,2873,128,16,INK,4);box(1044,2876,122,10,'#34685b');mid('EAST POND',1105,2878,MILK,1,1);
 block(1049,2875,113,63);unblock(1045,2939,123,42)
}
function nestPlatform(){
 planks(495,3187,171,95);
 for(let a of [502,653]){
  frame(a,3158,6,69,wallEdge,'#ce8749');box(a+1,3159,2,63,'#f6cd80');
  frame(a-2,3156,10,6,INK,'#efc483')
 }
 for(let y=0;y<6;y++)frame(518+y*2,3178+y*5,128-y*4,6,wallEdge,'#ad5934');
 frame(515,3176,134,9,INK,'#ecb05c');
 frame(508,3143,145,19,INK,'#743b2d',2);mid('OSPREY PLATFORM',581,3149,MILK,1,1);
 for(let a of [544,615])frame(a,3206,7,19,wallEdge,'#9b5537');
 oval(582,3225,33,8,INK);oval(582,3224,32,7,'#d69545');
 for(let i=0;i<40;i++){
  const a=int(552,604),b=int(3220,3228);line(a,b,a+int(3,11),b+int(-4,3),pick(['#874435','#fac977','#9c603d']))
 }
 block(515,3174,134,36)
}
function buildRefuge(){
 // Keep the original marsh artwork and seeded tree positions intact.
 const bottom=3982;
 block(0,bridgeEnd,DW,DH-bridgeEnd);
 box(0,bridgeEnd,DW,bottom-bridgeEnd,'#409fbe');
 for(let y=bridgeEnd;y<bottom;y+=6)box(0,y,DW,5,pick(['#44b0c1','#40a9c0','#49b5c5']));
 for(let i=0;i<15100;i++){
  const x=int(0,DW-12),y=int(bridgeEnd,bottom);
  box(x,y,int(1,11),1,pick(['#7addda','#378db4','#55cbc7']));
  if(i%14===0&&x<1750&&!onMeadow(x,y)&&abs(x-CB)>105&&y<3540)ripples.push([x,y,rand()*7])
 }
 // A few scattered salt marsh islands in the bay.
 for(const [x,y,w] of [[330,2290,119],[1040,2241,94],[1313,2356,139],[134,2520,77],[135,3300,88],[1410,3384,108],[547,3610,109],[1102,3547,167]]){
  oval(x,y,w,36,'#30697a');oval(x,y-4,w,35,'#f5d17c');oval(x,y-7,w-4,34,'#82ab55');
  for(let j=0;j<80;j++)sedge(x+int(12-w,w-12),y+int(-23,15),true)
 }
 for(let y=2250;y<=3534;y++){
  const [l,r]=coast(y);
  if(r<=l)continue;
  box(l-8,y,r-l+16,1,'#2c858c');box(l-4,y,r-l+8,1,'#f3d08b');
  box(l,y,r-l,1,'#679f4d');box(l+7,y,max(0,r-l-14),1,'#96c65c');
  if(r-l>22)unblock(l+10,y,r-l-20,1);
  if(y%5===0){sedge(l,y,true);sedge(r,y,true)}
 }
 for(let j=0;j<33000;j++){
  const x=int(30,1560),y=int(2260,3534);
  if(!onMeadow(x,y,11))continue;
  const col=pick(['#77b359','#a7d866','#c9e97c','#8bb353']);
  box(x,y,int(1,4),1,col);
  if(j%123===0&&!nearTrail(x,y,12))sedge(x,y,true)
 }
 lagoon(westWater);lagoon(eastWater);
 walkTrails();
 // Continue the road down the spine of the island. Restore the north lip
 // of the bridge over the marsh, leaving the rails and shoulders visible.
 paving(CB-77,2250,154,bottom-2250);street(CB-61,2250,122,bottom-2250,true,true);
 unblock(CB-66,bridgeEnd-2,133,refugeSouth-bridgeEnd+2);
 for(let x of [CB-73,CB+73]){
  block(x-4,2250,9,79);
  frame(x-3,2250,7,79,INK,'#669299');box(x-1,2250,2,79,'#cde5bf');
  for(let y=2250;y<2330;y+=24)frame(x-4,y,9,7,INK,'#96babb')
 }
 for(let y of [2640,2958,3250]){
  for(let x=CB-57;x<CB+57;x+=9)box(x,y-9,5,18,'#fff4d8');
  box(CB-58,y-17,53,3,MILK);box(CB+5,y+14,53,3,MILK)
 }
 for(let y of [2382,2716,3031,3349]){
  for(const d of [-1,1]){
   const x=CB+72*d;
   for(let i=0;i<98;i+=17){shrub(x+d*13,y+i,8,i%3===0)}
  }
 }
 for(let i=0;i<480;i++){
  const x=int(39,1520),y=int(2322,3522);
  if(!onMeadow(x,y,20)||nearTrail(x,y,30)||y<2450&&abs(x-CB)<250)continue;
  if(i%5===0){blooms(x,y,18);swarm.push([x,y])}
  else if(i%4===0)shrub(x,y,10,true);
  else if(i%3===0)sedge(x,y,true);
  else{
   // Keep the trails, signs and character sprites clear of tall canopies.
   const style=int(0,11);
   if(y>3330&&x>560&&x<1030||y>2630&&y<2730&&x>485&&x<703||
    pondTrails.some(path=>path.some(([u,v])=>abs(x-u)<48&&y>v&&y<v+92)))continue;
   tree(x,y,style)
  }
 }
 // Pier over the northwest inlet. The approach and the deck are walkable.
 planks(173,2700,139,49);unblock(175,2702,135,45);
 bench(274,2719);visitorCenter();birdBlind();nestPlatform();
 trailBoard(644,2411,'Jamaica Bay','Wildlife Refuge',true);
 trailBoard(947,2420,'Visitor Center','< West Pond');
 trailBoard(384,2504,'North Garden');trailBoard(211,2814,'West Pond');
 trailBoard(952,2603,'East Pond >');trailBoard(940,3240,'< Osprey');
 trailBoard(648,3406,'South Garden');trailBoard(930,3473,'Broad Channel','South',true);
 for(let [x,y] of [[566,2400],[695,2411],[907,2433],[474,2623],[942,3101],[704,3110],[510,3306],[688,3421],[928,3365],[650,3480]]){
  blooms(x,y,12);sedge(x-10,y,true);swarm.push([x,y])
 }
 for(let [x,y] of [[532,2433],[617,2493],[986,2507],[902,2844],[473,3337],[697,3340],[1040,3407],[688,3492]])tree(x,y,6);
 for(let a of [[340,2823],[466,2730],[506,2995],[328,3061],[1228,2684],[1206,2995],[1202,2890],[638,2244],[1126,2265],[210,3350]])saltBirds.push(a);
 for(let i=ripples.length-1;i>=0;i--){
  const [x,y]=ripples[i];if(y>=2240&&y<=bridgeEnd&&(onMeadow(x,y)||abs(y-2290)<36&&abs(x-330)<119||abs(y-2241)<36&&abs(x-1040)<94))ripples.splice(i,1)
 }
}
function refugeLife(visible){
 for(const [x,y] of saltBirds)if(visible(x,y)){
  const t=time+x,a=x+round(6*sin(t*.57)),b=y+round(sin(t*1.6));
  at(a,b,()=>{
   if(cos(t*.57)<0)g.scale(-1,1);
   oval(0,1,12,2,'#20568486');box(-12,2,17,1,'#a3eee4');
   oval(0,-3,9,4,INK);oval(0,-4,8,4,'#fff4d7');oval(-2,-4,5,2,'#c6d1d5');
   const bow=sin(t*1.1)>.64?5:0;
   line(4,-5,7,-12+bow,INK,4);line(4,-5,7,-12+bow,MILK,3);
   oval(9,-12+bow,4,4,INK);oval(9,-12+bow,3,3,MILK);dot(10,-13+bow,INK);
   box(12,-12+bow,5,2,'#ff9635');box(12,-12+bow,4,1,GOLD)
  })
 }
 for(let [x,y] of swarm)if(visible(x,y)){
  const t=time+x,a=x+round(12*cos(t*1.3)),b=y-16+round(sin(t*2)*5);
  const w=round(2+sin(t*14));for(let d of [-1,1]){oval(a+d*w,b,w,3,INK);oval(a+d*w,b-1,w-1,2,'#ff9442');dot(a+d*w,b-2,GOLD)}
  box(a,b-2,1,6,INK)
 }
}
