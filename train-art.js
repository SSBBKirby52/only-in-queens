'use strict';
// The ticket and the ride share a pixel grid. The camera tracks the lead
// car while the shoreline, trestle and foreground pass at different speeds.
let railFrame;
function railScene(x,y,w,h,q,moving){
 const zoom=moving?min(w/234,h/175,2.65):min(w/213,h/80,1.46);
 const wide=round(w/zoom),high=round(h/zoom);
 if(railFrame?.width!==wide||railFrame.height!==high)railFrame=surface(wide,high);
 const t=titleMotion.matches ? .7 : time,dir=q.south?1:-1;
 const u=moving?clamp(q.elapsed/rideSeconds,0,1):.5;
 const distance=moving?dir*round(545*u*u*(3-2*u)):0;
 const rail=moving?round(high*.5+23):round(high*.5+26);
 on(railFrame,()=>{
  bayCrossing(wide,high,rail,t,distance,q.south,moving);
  const offset=moving?dir*round((u-.5)*min(65,wide*.18)):0;
  at(wide/2+offset,rail,()=>{
   g.scale(dir,1);
   const bob=moving?round(sin(t*16)*.58):0;
   for(let n=0;n*181<wide*.6+90;n++)at(-90-n*181,bob,()=>subwayCar(n===0,t))
  });
  box(0,rail,wide,4,'#302441');box(0,rail,wide,1,'#ffd19e');box(0,rail+2,wide,1,'#716082');
  for(let j=mod(-distance,12);j<wide;j+=12)box(j,rail+2,2,2,'#261d40');
  if(moving){
   // Signal masts close to the camera.
   for(let j=mod(-distance*1.32,232)-18;j<wide;j+=232){
    box(j,rail-23,4,high-rail+23,INK);box(j,rail-19,1,high-rail+19,'#5d4d6a');
    cut(j-3,rail-34,10,19,INK,3);
    oval(j+1,rail-29,2,2,'#6b405a');oval(j+1,rail-21,2,2,MINT);dot(j+1,rail-22,MILK)
   }
  }
 });
 stamp(railFrame,x,y,1,w,h)
}
function bayCrossing(w,h,rail,t,d,south,moving){
 const horizon=rail-8;
 const sky=south?[[67,56,141],[173,87,164],[255,137,115],[255,214,124]]:
  [[38,81,158],[68,162,200],[157,227,217],[255,221,160]];
 const sea=south?[[232,115,110],[111,68,139],[40,40,92],[24,22,63]]:
  [[95,189,213],[43,117,181],[43,70,134],[26,35,85]];
 titleBands(0,horizon,sky,w);titleBands(horizon,h-horizon,sea,w);
 const sun=round((south ? .78 : .22)*w-d*.032),r=max(8,min(25,round(h*.1)));
 const v=round(moving?horizon*.43:horizon*.3);
 for(const e of [8,4])oval(sun,v,r+e,r+e,'#fff8ba25');
 oval(sun,v,r,r,south?'#ffe288':'#fff7c9');
 for(let i=0;i<12;i++){
  const mx=mod(i*83-d*.08+t*1.8,w+70)-32,my=mod(i*31+7,horizon*.68);
  const color=south?'#ffbd9bbe':'#e1fff6b9';
  box(mx-13,my,37,2,color);box(mx-5,my-2,18,2,color);box(mx+8,my+4,26,1,color)
 }
 if(moving)titlePlane(round(w*.34+mod(t*5,w*.4)),round(horizon*.42));
 // Treetops and waterside homes, with a train-window glint in each reflection.
 for(let i=-1;i<w/12+2;i++){
  const a=i*12-round(mod(d*.15,12)),k=i+floor(d*.15/12);
  const ht=round(6+4*sin(k*14)+2*cos(k*.4));
  oval(a,horizon-2,10,ht,south?'#934874':'#438197');
  if(mod(k,4)===2){
   const y=horizon-9-ht,c=south?'#593761':'#345677';
   box(a-7,y,15,horizon-y,c);poly(c,a-9,y,a,y-5,a+9,y);
   for(let j=-5;j<6;j+=5)box(a+j,y+2,2,3,'#ffe795')
  }
 }
 for(let i=0;i<round(w*(h-horizon)/97);i++){
  const px=mod(i*59+2*sin(t*3+i)-d*.31,w);
  const py=horizon+mod(i*31+floor(i/5),h-horizon);
  const lit=abs(px-sun)<r*.7+(py-horizon)*.25;
  box(px,py,3+i%12,1,lit?'#fff6b398':i%2?'#fcb7b659':'#aaddfe70')
 }
 const beam=rail+10;
 for(let i=-round(mod(d,16));i<w;i+=16){
  line(i,rail+3,i+8,beam,'#241935',2);line(i+8,beam,i+16,rail+3,'#241935',2)
 }
 box(0,beam,w,3,'#231e3d');
 for(let i=mod(-d,78)-12;i<w+14;i+=78){
  const bottom=beam+round((h-beam)*.64);
  box(i-5,beam,11,bottom-beam,INK);box(i-5,beam+3,3,bottom-beam-3,'#634165');
  for(const a of [-1,1])line(i,beam+14,i+a*15,beam,INK,3);
  box(i-8,bottom,17,4,INK);
  for(let k=0;k<5;k++)box(i-8+3*sin(t*3+k),bottom+5+k*2,13,1,'#201842b0')
 }
}
function subwayCar(lead,t){
 const trim='#62718e',steel='#c6d1d8',dark='#242642';
 box(-4,-10,188,5,dark);box(15,-9,137,7,'#363453');
 for(const a of [22,43,132,153]){
  oval(a,-5,5,5,INK);oval(a,-5,3,3,trim);dot(a,-4,steel)
 }
 cut(4,-51,166,10,INK,4);box(10,-50,153,4,'#9395ae');box(13,-50,131,1,'#e4dae2');
 for(let x=11;x<134;x+=56){box(x,-53,24,3,INK);box(x+2,-52,20,2,trim)}
 cut(0,-48,178,42,INK,4);cut(2,-46,174,38,steel,3);
 box(4,-46,167,2,'#fff8d8');
 for(const j of [-42,-15,-12,-9])box(3,j,170,1,'#8a94ad');
 box(2,-19,173,4,'#2960b1');box(3,-19,171,1,'#3ea5cf');
 // Cab and passenger doors.
 for(const a of [5,124]){
  frame(a,-43,25,36,dark,'#8999af');
  for(const k of [a+2,a+13]){
   box(k,-42,10,34,steel);cut(k+1,-40,8,18,dark,2);box(k+2,-38,6,13,'#4782a7');
   box(k+2,-38,6,2,'#a7e5ed');box(k+2,-26,6,2,'#77b1c1');
   box(k+1,-18,8,1,trim);box(k+1,-12,8,1,trim)
  }
 }
 for(let i=0;i<3;i++){
  const left=33+30*i,center=left+13;
  cut(left,-43,28,27,dark,3);cut(left+2,-41,24,23,'#ffca6d',2);
  box(left+2,-40,24,2,'#fff2b9');box(left+2,-30,24,11,'#c76653');
  box(left+2,-26,24,6,'#9b474e');
  crop(left+2,-41,24,23,()=>{
   const pals=lead?syncParty().filter(id=>id!=='pup'):[];
   if(lead&&i===0)person(center,-4,'hero',0,0,mod(t,4)<.11,false,{...P.gear,weapon:null});
   else if(lead&&i===1&&pupOut())puppy(center,-17+round(sin(t*4)*.7),0);
   else if(lead&&i===1&&pals[0])person(center,-4,pals[0],0,0,mod(t+1,4)<.11,false,{...P[pals[0]].gear,weapon:null});
   else if(lead&&i===2&&pals.length){
    const shown=pupOut()?pals.slice(0,2):pals.slice(1,3);
    if(shown.length===2){
     at(center,-18,()=>{
      g.scale(.65,.75);
      person(-9,14,shown[0],0,0,false,false,{...P[shown[0]].gear,weapon:null});
      person(9,14,shown[1],0,0,false,false,{...P[shown[1]].gear,weapon:null})
     })
    }else if(shown.length===1)person(center,-4,shown[0],0,0,mod(t+1,4)<.11,false,{...P[shown[0]].gear,weapon:null});
   }
   else{
    box(left+8,-41,2,25,'#a25560');box(left+9,-41,1,25,'#fff4a5');
    frame(left+13,-38,9,7,dark,'#659dc3')
   }
   line(left+2,-34,left+8,-40,'#fffbed8c',2)
  });
  box(left+2,-17,24,1,'#546582')
 }
 cut(150,-44,24,32,dark,3);
 oval(161,-33,8,8,'#2266d1');mid('A',161,-36,MILK,1,1);
 box(154,-21,14,2,lead?GOLD:'#95acc3');box(153,-18,16,2,lead?'#f27e48':trim);
 if(lead){
  box(174,-40,3,20,dark);box(174,-36,2,12,'#87e1ea');
  box(173,-14,5,4,'#ffad55');box(174,-13,4,2,'#ffffda');box(178,-13,5,2,'#ffecaf8c')
 }
}
