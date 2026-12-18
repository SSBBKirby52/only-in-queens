'use strict';
// Silhouettes, expressions and props are shared across the field, fights and book.
(()=>{
 const k=INK,w=MILK,hi='#fff',red='#f33b47',wine='#99234c',rust='#af432f',
  orange='#f88531',peach='#ffd090',lime='#bdf35f',jade='#269570',pine='#185465',
  mint='#70e698',gray='#c6d4e5',sides=[-1,1];
 function disk(x,y,a,b,c,r=k){
  oval(x,y,a,b,r);oval(x,y,a-1,b-1,c)
 }
 function plate(x,y,a,b,c,r=2){
  cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))
 }
 function limb(x,y,a,b,c){
  line(x-1,y-1,a-1,b-1,k,4);line(x,y,a,b,c,2)
 }
 function squirrel(t,stride){
  const bob=round(abs(stride)*2),curl=round(sin(6*t)*2);
  // A cinnamon-roll tail, two packed cheeks and exactly one spare acorn.
  at(-13,-19+curl,()=>{
   disk(0,0,10,12,rust);oval(-1,-3,8,8,orange);
   oval(-1,-4,7,6,peach);oval(1,-2,6,5,rust);
   oval(1,-1,5,4,orange);oval(0,-2,3,2,rust);box(-3,-1,4,2,peach);
   box(-6,-8,5,1,w);box(-8,-6,2,3,w)
  });
  disk(-9,-9,9,7,rust);oval(-11,-11,6,6,orange);
  for(let d of sides){
   let x=4+d*7+round(stride*3),up=max(0,round(d*stride*4));
   disk(x,-3-up,5,3,red);box(x-3,-2-up,7,1,w);box(x+1,-4-up,2,1,ROSE)
  }
  at(4,-bob,()=>{
   disk(0,-9,9,7,rust);oval(0,-9,6,6,peach);
   for(const d of sides){
    disk(d*7,-28,4,6,orange);oval(d*7,-28,2,4,wine);oval(d*7,-27,1,3,ROSE)
   }
   disk(0,-21,11,10,orange);
   poly(k,-7,-27,-17,-31,-15,-27,-18,-25,-9,-24);
   poly(red,-8,-26,-15,-30,-13,-27,-15,-26,-10,-25);
   plate(-12,-28,25,5,red);box(-10,-27,20,1,w);
   for(const d of sides){
    disk(d*8,-15,6,6,peach);oval(d*8,-15,5,4,w);box(8*d-2,-16,4,2,ROSE);
    let x=5*d;
    disk(x,-21,4,5,hi);oval(x-d,-20,2,3,k);box(x-d-1,-22,2,2,hi)
   }
   oval(0,-16,5,3,w);oval(0,-15,3,2,k);oval(0,-18,2,1,k);dot(-1,-18,gray);
   box(-2,-15,2,3,hi);box(1,-15,2,3,hi);
   let bite=round(sin(12*t));
   disk(0,-7+bite,4,4,orange);plate(-5,-11+bite,11,4,'#824138',1);
   box(-1,-12+bite,2,2,k);dot(-2,-7+bite,peach);
   for(const d of sides)disk(d*5,-7+bite,3,3,orange)
  });
  for(let i=0;i<3;i++)box(-23+i*2,-11+i*4,4+round(2*sin(t*12+i)),1,w)
 }
 function wasp(t,stride){
  let lift=round(1.5*sin(t*5)+stride),flap=round(3*cos(t*30));
  at(0,-lift,()=>{
   for(const d of sides){
    const a=d*12,b=-27+flap;
    disk(a,b,8,6,'#83c9f4');oval(a,b-1,6,4,'#dafcfc');
    line(a+d*3,b-2,d*6,-21,'#61a4dc',2);box(a-4,b-3,4,1,hi);
    disk(d*14,-20-flap,6,4,ICE);oval(d*14,-21-flap,4,2,hi)
   }
   poly(k,-23,0,-16,-13,-7,-7);poly(gray,-20,-3,-15,-11,-11,-8);
   disk(-9,-9,10,7,GOLD);oval(-7,-10,7,6,'#ffa32e');
   for(let i=0;i<2;i++)line(-16+i*5,-13-i*2,-12+i*6,-5-i*2,k,3);
   disk(2,-12,7,7,NAVY);
   for(const d of sides){
    const x=2+5*d;
    line(x,-24,x+3*d,-32,k,2);line(x+3*d,-32,x+6*d,-33,k,2);
    disk(x+7*d,-33,2,2,GOLD)
   }
   disk(2,-20,12,9,GOLD);oval(2,-20,11,6,'#ffab28');box(-3,-28,10,2,'#ffed85');
   for(const d of sides){
    disk(2+d*5,-21,5,4,w);box(1+d*3,-22,2,4,k);
    line(1,-23,1+d*9,-27,k,3)
   }
   plate(-3,-17,11,5,w,1);box(-2,-15,9,1,wine);box(3,-16,1,2,k);
   for(const d of sides){
    const x=1+d*16,y=(d<0?-15:-11)+round(3*d*sin(t*7));
    limb(d*6,-10,x,y+3,k);plate(x-4,y+2,9,5,w);
    disk(x,y,6,6,wine);oval(x,y-1,5,4,red);box(x-2,y-4,4,1,ROSE);
    disk(x-d*4,y+2,3,3,red);box(x-d*4-1,y,2,1,ROSE)
   }
  })
 }
 function terrapin(t,stride){
  let trudge=round(stride*2),up=round(sin(t*2.3));
  for(let d of sides){
   let x=d*11-2+trudge;
   disk(x,-4,5,4,jade);box(x-3,-3,7,2,mint);
   for(let i=-1;i<=1;i++)box(x+2*i,-2,1,2,w)
  }
  // A toll arm rises and falls on a tiled, double-rimmed shell.
  disk(-3,-13,16,14,pine);oval(-3,-14,14,12,jade);
  for(const [x,y] of [[-13,-17],[-2,-18],[8,-16],[-8,-10],[3,-10]]){
   poly(k,x-5,y-2,x,y-5,x+5,y-2,x+5,y+2,x,y+5,x-5,y+2);
   poly('#62c480',x-4,y-2,x,y-4,x+4,y-2,x+4,y+2,x,y+4,x-4,y+2);
   oval(x,y,3,2,pine);box(x-1,y-1,3,2,GOLD)
  }
  plate(-21,-12,36,8,'#db8238',3);box(-19,-11,32,3,GOLD);box(-18,-11,27,1,w);
  for(let x=-16;x<=9;x+=6)box(x,-9,1,4,'#914136');
  plate(-13,-31,7,10,'#f09639',1);
  let h=round(sin(t*2)*3);
  for(let i=0;i<=20;i++)box(i-10,-32+round(i*h/20),2,5,k);
  for(let i=0;i<20;i++)box(i-9,-31+round(i*h/20),1,3,i%8<4?red:w);
  disk(-10,-29,3,3,red);box(-11,-31,2,1,w);
  at(14,-12+up,()=>{
   disk(0,0,9,8,mint);oval(1,2,7,4,lime);
   for(const d of sides){
    const x=4*d;
    disk(x,-2,3,3,w);box(x,-3,2,3,k);
    box(x-3,-6,7,3,jade);box(x-3,-4,7,1,k);dot(x,1,pine)
   }
   line(-3,4,4,4,k);box(-4,3,1,2,k);dot(4,3,k);
   box(-6,1,2,1,jade);box(-8,0,2,1,jade)
  })
 }
 function mantis(t,stride){
  const rock=round(sin(t*3)),step=round(stride*3);
  disk(-2,-11,5,9,jade);oval(-2,-11,3,7,lime);
  for(let d of sides){
   let x=d*12-step;
   limb(d*2,-7,x,-12,jade);limb(x,-12,x+d*3,-2,mint);
   box(x-2+d*3,-2,6,3,k);box(x-1+d*3,-2,4,1,lime);
   limb(d*2,-6,d*5+step,-2,pine);box(d*5+step-2,-2,6,2,k)
  }
  at(rock,0,()=>{
   limb(-1,-8,0,-22,lime);
   for(const d of sides){
    line(3*d,-25,8*d,-34,k,2);line(8*d,-34,14*d,-35,k,2);
    disk(14*d,-35,2,2,'#ff8cc8');
    const x=d*10;
    limb(0,-15,x,-9,jade);limb(x,-9,d*14,-18,lime);
    poly(k,d*16,-19,d*12,-12,d*10,-15,d*8,-14,d*11,-21);
    poly(mint,d*15,-19,d*12,-14,d*10,-15,d*12,-20)
   }
   poly(k,-13,-28,13,-28,9,-20,0,-14,-9,-20);
   poly(lime,-11,-27,11,-27,8,-21,0,-16,-8,-21);
   oval(0,-25,7,5,jade);oval(0,-24,6,5,lime);box(-4,-26,8,2,k);
   for(const d of sides){
    let a=d*8;
    disk(a,-25,6,6,'#46305d');disk(a,-25,5,5,'#fbe9fc');
    oval(a-d,-25,2,3,k);box(a-4,-28,9,3,'#bf77d5');box(a-4,-26,9,1,k);
    box(a-4,-30,7,1,k);dot(a-2,-29,hi);dot(a-3,-28,hi);
    poly(k,0,-14,6*d,-18,6*d,-11);poly('#fc57a2',d,-14,5*d,-16,5*d,-12)
   }
   box(-2,-20,5,1,k);dot(3,-21,k);disk(0,-14,2,2,GOLD)
  });
  const b=round(2*sin(t*3.5));
  // His one-star review is delivered in person.
  box(16,-19+b,2,12,k);plate(11,-28+b,13,12,'#633663');
  poly(GOLD,17,-26+b,18,-24+b,21,-24+b,19,-22+b,20,-19+b,17,-20+b,14,-19+b,15,-22+b,13,-24+b,16,-24+b);
  dot(17,-23+b,hi);disk(16,-12+b,2,2,lime)
 }
 function osprey(t,stride,charged){
  const wing=round(sin(t*(charged?8:4))*5),bob=round(sin(t*4)),brown='#844c35',
   dark='#493045',cap=charged?'#8f2148':'#214782',gold='#ffaa2d';
  for(const d of sides){
   const x=d*20,y=-23-wing;
   poly(k,d*5,-20,x,y-4,d*30,y-7,d*28,y+3,d*18,y+10,d*6,-6);
   poly(brown,d*6,-18,x,y-3,d*29,y-5,d*26,y+3,d*18,y+7,d*7,-7);
   for(let i=0;i<4;i++){
    const a=d*(27-i*4),b=y+2+i*3;
    poly(k,a+3*d,b-6,a+2*d,b+2,a-6*d,b+6,a-7*d,b-1);
    poly(i%2?dark:brown,a+2*d,b-4,a+d,b+1,a-5*d,b+4,a-6*d,b-1);
    line(a-5*d,b,a-d,b-2,i%2?gray:w,2)
   }
   line(d*10,-17,d*21,y,brown,4);line(d*9,-19,d*20,y-1,w,2);
   line(d*21,y-1,d*26,y-3,w,2);
   for(let i=0;i<3;i++)box(d*(13+i*3),y+3+i%2,2,2,'#d39352');
   poly(k,0,-11,d*11,-7,d*13,0,0,-4);
   poly(brown,d,-10,d*10,-6,d*11,-2,d,-5)
  }
  disk(0,-12,11,10,brown);oval(0,-12,9,9,gray);oval(0,-13,8,8,w);
  for(let d of sides){
   for(let i=0;i<3;i++)line(d*(2+i*2),-10-i%2,d*(3+i*2),-9-i%2,brown);
   disk(d*6,-4,5,3,gold);for(let i=-1;i<=1;i++)disk(d*6+i*3,-2,1,2,GOLD)
  }
  at(0,bob,()=>{
   poly(k,7,-19,16,-16,26,-15+wing,23,-11+wing,27,-8+wing,18,-9+wing,6,-13);
   poly(red,8,-18,16,-15,24,-14+wing,21,-11+wing,24,-10+wing,18,-10+wing,8,-14);
   plate(-11,-19,23,7,wine);box(-9,-17,18,2,red);disk(10,-15,4,4,red);
   disk(0,-25,13,10,dark);oval(0,-25,12,9,gray);oval(0,-26,11,8,w);
   for(const d of sides){
    poly(dark,d*2,-24,d*12,-30,d*14,-25,d*11,-25,d*14,-22,d*4,-21);
    disk(d*6,-25,4,4,charged?'#ff8043':GOLD);oval(d*6,-25,1,2,k);dot(d*6-1,-26,hi);
    line(d,-28,d*10,-31,dark,2);box(d*10,-20,2,2,w)
   }
   poly(k,-5,-23,0,-26,5,-23,2,-18,0,-15,-3,-19);
   poly(gold,-4,-23,0,-25,4,-23,1,-19,0,-17,-2,-20);
   box(-2,-23,4,2,GOLD);box(-2,-23,2,1,w);dot(2,-22,k);
   // Pilot's cap with a winged note badge.
   disk(0,-35,13,6,cap);plate(-11,-35,23,6,cap);
   box(-10,-33,21,2,GOLD);oval(0,-31,12,2,k);box(-6,-30,13,1,'#486186');
   for(const d of sides){line(d*3,-36,d*9,-37,GOLD);box(d*5-2,-35,5,1,GOLD)}
   disk(0,-36,4,4,NAVY);box(0,-39,1,5,GOLD);box(1,-39,2,2,GOLD);oval(-1,-35,1,1,GOLD);
   if(charged||sin(t*4)>.5)shine(8,-38,hi,2)
  })
 }
 Object.assign(foeArt,{squirrel,wasp,terrapin,mantis,osprey})
})();
