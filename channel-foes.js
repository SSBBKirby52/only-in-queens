'use strict';
// Island patrols share these sprites with the battle stage and field guide.
(()=>{
 const k=INK,w=MILK,gray='#bacade',sea='#227dab',orange='#fc8637',red='#de3447',wine='#8f2549';
 function disc(x,y,rx,ry,c){oval(x,y,rx,ry,k);oval(x,y,rx-1,ry-1,c)}
 function rim(x,y,b,h,c,r=2){cut(x,y,b,h,k,r);cut(x+1,y+1,b-2,h-2,c,r-1)}
 function buoy(t,stride){
  const bob=round(sin(3.6*t)*2);
  for(let d of [-1,1]){
   const x=8*d+round(stride*3*d),a=round(abs(stride)*d);
   line(5*d,-8,x,-3+a,k,3);rim(x-5,-5+a,11,5,orange);
   for(let i=0;i<4;i++)disc(d*(13+i*2),-11-2*i+round(sin(i+3*t)),2,2,gray)
   disc(d*21,-20+round(3*sin(t*3)),3,4,GOLD)
  }
  at(0,bob-1,()=>{
   // Lighthouse cap, brass bell, and one startled eye.
   disc(0,-32,5,5,red);if(sin(t*5)>0)shine(0,-33,GOLD,5);
   rim(-6,-30,13,6,w);
   poly(k,-7,-27,7,-27,14,-7,-14,-7);
   poly(red,-6,-26,6,-26,12,-8,-12,-8);
   box(-8,-19,17,6,w);disc(0,-19,7,7,'#fcf1bb');disc(round(2*sin(t*2)),-19,3,4,sea);
   box(-1,-22,2,2,w);disc(0,-9,4,3,wine);
   rim(-16,-9,33,6,red);box(-13,-8,25,1,'#ff9863');
   for(const x of [-11,9])box(x,-8,3,4,w)
  });
  for(const d of [-1,1])if(d*sin(t*5)>.3){
   line(12*d,-32,16*d,-36,GOLD,2);box(d*16-2,-29,6,2,GOLD)
  }
 }
 function goose(t,stride){
  const nod=round(1.5*sin(t*3));
  for(let d of [-1,1]){
   const x=6*d+round(d*stride*3),h=round(1.6*max(0,d*stride));
   box(x,-9,3,7,k);rim(x-5,-4-h,10,5,orange)
  }
  poly(k,8,-10,21,-22,18,-10,11,-7);poly(gray,10,-10,19,-19,16,-11);
  disc(1,-13,15,9,gray);oval(-1,-15,12,6,w);
  cut(-12,-27,10,18,k,4);cut(-11,-27,7,17,w,3);
  at(-9,-28+nod,()=>{
   disc(0,0,9,8,w);rim(-13,0,10,5,orange);box(-11,3,7,1,wine);
   rim(-7,-4,7,6,'#7addde');rim(0,-4,7,6,'#7addde');
   box(-4,-3,2,4,k);box(2,-3,2,4,k);box(-7,-5,15,1,k);
   line(-5,-8,-1,-7,k);line(1,-7,5,-8,k)
  });
  poly(sea,-13,-20,-3,-18,-9,-15);rim(-11,-16,5,8,red,1);
  // An upside-down agenda under one wing.
  rim(0,-23,15,18,'#95512f',1);box(2,-20,11,13,w);rim(4,-24,7,4,gray,1);
  for(let j=0;j<3;j++){box(4,-18+j*3,7,1,sea);dot(3,-18+j*3,red)}
  disc(12,-11+nod,5,4,w);line(12,-13+nod,17,-24+nod,k,2);line(12,-13+nod,17,-24+nod,GOLD)
 }
 function eel(t,stride){
  // A sinuous cord, plug tail and fluorescent cheeks.
  const nodes=[];
  for(let i=0;i<=24;i++){
   const u=i/24;
   nodes.push([round(16-23*u+sin(8*u+t*4)*6),round(-7-20*u+8*sin(Math.PI*u)+2*cos(u*9+4*t))])
  }
  const [a,b]=nodes[0];
  for(const d of [-2,2]){line(a+2+d,b-6,a+2+d,b-13,k,3);line(a+3+d,b-6,a+3+d,b-12,GOLD)}
  rim(a-2,b-8,11,8,sea);
  for(let pass=0;pass<2;pass++)for(const [i,[x,y]] of nodes.entries()){
   const r=4+floor(i/14)-pass;
   oval(x,y,r,r,!pass?k:i%6===1?'#f8e864':'#3dc9b6')
  }
  const [x,y]=nodes.at(-1);
  at(x,y+round(stride*1.5),()=>{
   disc(6,-2,5,6,'#a982ef');disc(-1,1,11,8,'#70e8c1');
   oval(-2,4,8,4,'#e1fd88');disc(-4,-3,5,5,w);oval(-5,-3,2,3,k);dot(-5,-4,w);
   box(-10,3,10,1,k);box(-2,2,4,1,k);box(-7,4,2,2,w);oval(5,1,2,2,'#ff9462')
  });
  for(let i=0;i<2;i++){
   const u=7+i*7+round(2*sin(7*t+i)),v=-34+i*7;
   poly(k,u,v,u+7,v,u+4,v+4,u+8,v+4,u-6,v+16,u-1,v+7,u-5,v+7);
   poly(GOLD,u+1,v+1,u+5,v+1,u+2,v+5,u+5,v+5,u-3,v+12,u+1,v+6,u-3,v+6)
  }
 }
 function bass(t,stride){
  const beat=round(1.5*sin(t*6));
  for(const d of [-1,1]){
   const x=7*d+round(stride*3*d);rim(x-5,-5+round(stride*d),11,5,'#ba549e');box(x-3,-3,5,1,w)
  }
  at(0,beat-1,()=>{
   poly(k,7,-18,22,-27,20,-18,23,-10,8,-12);
   poly('#f2659c',9,-17,20,-24,18,-17,20,-12,8,-14);
   for(let i=0;i<4;i++)poly('#933e95',-11+i*5,-22,-5+i*5,-34+i,-3+i*5,-21);
   disc(-2,-18,16,12,'#9962cf');oval(-5,-19,11,9,'#c987eb');
   oval(-6,-13,9,4,'#f5bdd2');
   // Shades with a single sky-blue highlight.
   box(-18,-24,29,3,k);
   for(const x of [-16,-6]){cut(x,-23,9,7,k,2);line(x+2,-19,x+5,-22,ICE)}
   disc(-16,-14,4,2,'#ffac78');
   disc(-2,-10,8,6,'#c32a51');disc(4,-11,6,5,'#ef6644');
   line(2,-11,21,-24,k,5);line(3,-10,21,-23,'#f1b445',3);line(4,-10,21,-22,MILK);
   rim(18,-27,8,6,GOLD);oval(-1,-10,3,3,k);box(-6,-12,2,5,w);
   disc(11,-15,3,3,'#e793eb');disc(-5+beat,-12,3,3,'#e793eb')
  });
  const h=-32+round(2*sin(3*t));oval(15,h,3,2,GOLD);box(16,h-6,2,6,GOLD);box(16,h-6,5,2,GOLD)
 }
 Object.assign(foeArt,{buoy,goose,eel,bass})
})()
