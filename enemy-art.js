'use strict';
// One pixel grid for the street, arena and Bestiary. The origin is between
// the feet. Poses depend only on the animation clock and the patrol's stride.
const foeArt=(()=>{
 const k=INK,w=MILK,hi='#ffffff',steel='#91a4c6',silver='#c9daeb',slate='#485477';
 const red='#ed4354',rust='#9d2848',orange='#ff923b',amber='#df872d',blue='#366bd1';
 const sides=[-1,1];
 function disk(x,y,rx,ry,color,rim=k){
  oval(x,y,rx,ry,rim);oval(x,y,rx-1,ry-1,color)
 }
 function plate(x,y,width,height,color,r=2){
  cut(x,y,width,height,k,r);cut(x+1,y+1,width-2,height-2,color,max(0,r-1))
 }
 function wheel(x,y){
  disk(x,y,3,3,slate);box(x-1,y-1,2,2,silver)
 }
 function shoes(stride,color,spread=5){
  for(const d of sides){
   const a=d*spread+round(stride*2),lift=max(0,round(d*stride*3)),toe=a+(d<0?-6:-2);
   box(a-1,-9,3,7-lift,k);plate(toe,-5-lift,9,6,color);
   box(toe+1,-2-lift,7,1,w);box(a-1,-4-lift,3,1,'#ffffff8c')
  }
 }
 function glove(x,y){
  disk(x,y,4,4,silver);oval(x-1,y-1,2,2,w);box(x-2,y-2,4,1,hi);
  box(x-1,y+1,3,1,steel)
 }
 function drop(x,y){
  box(x,y-3,1,3,ICE);oval(x,y,2,2,'#1d85dc');oval(x,y-1,1,2,ICE);dot(x-1,y-1,hi)
 }
 function bagel(t,stride){
  const flutter=round(2*sin(t*6)),look=sin(t*2)>.45?1:-1;
  shoes(stride,'#2ab6bf',6);
  // The scarf and the stolen tip bag swing independently.
  poly(k,-7,-11,-22,-17+flutter,-20,-12+flutter,-24,-8+flutter,-10,-6);
  poly(red,-9,-10,-20,-15+flutter,-18,-12+flutter,-22,-9+flutter,-11,-8);
  line(-9,-12,-18,-17,k,3);glove(-17,-18+round(stride));
  disk(0,-17,15,13,'#9e452c');oval(-1,-18,13,11,'#ea7b32');
  oval(-1,-20,12,8,'#ffb34e');oval(-3,-24,8,4,'#ffe194');
  for(const [a,b] of [[-10,-24],[-6,-27],[-3,-25],[1,-27],[5,-26],[8,-24],[-12,-15],[10,-13],[-9,-11],[7,-10],[0,-24]]){
   box(a,b,2,1,(a+b)%2?'#823733':w);dot(a+1,b-1,(a+b)%2?k:hi)
  }
  // A big crooked grin in the hole and a domino mask with a sideways glance.
  oval(0,-14,7,5,'#ffcc65');oval(0,-15,6,4,'#96392c');oval(0,-15,5,3,k);
  box(-4,-16,9,2,w);box(3,-15,2,2,w);box(-2,-13,4,1,'#fc7072');
  poly(k,-14,-22,-8,-24,-2,-22,3,-22,11,-24,14,-22,11,-17,5,-16,0,-18,-6,-16,-12,-17);
  for(const d of sides){
   oval(d*6,-20,4,3,k);
   if(d===1&&mod(t,3)<.34){box(3,-20,5,1,w);dot(7,-21,w);continue}
   oval(d*6,-20,3,2,w);box(d*6+look-1,-22,3,4,k);dot(d*6+look,-21,hi)
  }
  poly(k,-12,-11,-5,-9,5,-9,13,-12,11,-6,4,-4,-5,-4,-11,-7);
  poly(red,-10,-10,-5,-8,5,-8,11,-10,10,-7,3,-5,-5,-5,-10,-8);
  box(-6,-8,8,1,'#ff9d76');disk(-11,-9,3,3,red)
  at(19,-11+round(sin(t*4)),()=>{
   line(-7,-3,-5,-8,k,3);
   poly(k,-2,-5,-3,-12,5,-12,2,-5);
   poly(GOLD,-1,-6,-2,-11,4,-11,1,-6);
   glove(-3,-9);
   disk(0,0,7,6,amber);oval(-1,-1,5,4,GOLD);
   box(-3,-6,7,2,rust);box(-3,-5,4,1,red);
   bitmap(-2,-3,['..k..','.kkkk','k.k..','.kkk.','..k.k','kkkk.','..k..'],{k})
  })
 }
 function cart(t,stride){
  // The shoppers are long gone. Two terrified groceries are still aboard.
  const jump=round(sin(t*8)),wobble=round(stride||sin(t*10));
  for(let i=0;i<3;i++)box(-23+i,-19+i*5,4+i,1,i===1?ICE:silver);
  plate(-14,-8,29,4,steel,1);wheel(-9,-3);wheel(11,-3+wobble);
  box(10+wobble,-4+wobble,2,1,w);
  line(-14,-7,-19,-26,k,3);line(-13,-6,-18,-25,silver);
  plate(-23,-28,9,5,red);box(-21,-27,5,1,'#ff9973');
  at(0,jump,()=>{
   line(-7,-21,-13,-33,k,6);line(-6,-20,-12,-32,amber,4);line(-6,-22,-12,-32,GOLD,2);
   for(let i=0;i<3;i++)box(-11+i*2,-31+i*3,3,1,'#b94826');
   for(const d of sides)disk(11+3*d,-26+d,4,6,d>0?'#69c049':'#239678');
   line(13,-27,11,-19,'#caf989',2);
   for(const d of sides){
    const x=d*5,y=-26+d*jump;
    box(x-1,y-9,2,4,k);oval(x+2,y-8,3,1,MINT);
    disk(x,y,7,7,d<0?'#85cb4e':orange);
    disk(x+1,y,5,5,hi);
    box(x+1+d,y-1,2,3,k);dot(x+d,y-2,slate)
   }
  });
  poly(k,-16,-22,18,-22,14,-8,-12,-8);poly(slate,-14,-21,16,-21,13,-9,-11,-9);
  for(let i=-11;i<=13;i+=4)box(i,-20,2,10,steel);
  box(-13,-16,28,1,silver);plate(-16,-23,35,4,silver,1);box(-14,-22,31,1,hi);
  cut(-7,-21,19,12,k,5);oval(2,-15,8,4,rust);oval(2,-16,7,3,k);
  cut(-3,-19,11,2,w,1);oval(3,-13,4,2,'#fb7684');box(-2,-20,9,1,hi);
  // A receipt flaps out of the basket.
  for(let j=0;j<11;j++){
   const y=-19+j,x=15+round(2*sin(t*7-j*.6))+floor(j*.25);
   box(x-1,y,7,1,k);box(x,y,5,1,w);if(j%3===1)box(x+1,y,3,1,slate)
  }
 }
 function meter(t,stride){
  const scan=round(sin(t*2.7)*3),blink=mod(t+1,4)<.13;
  shoes(stride,red,4);
  plate(-4,-16,9,13,slate,1);box(-2,-12,2,7,silver);
  // Chipped blue enamel, a glass dial and a single roaming red lens.
  plate(-11,-28,23,20,'#316983',4);
  disk(0,-23,13,13,slate);oval(0,-24,12,11,'#60a2b4');oval(-1,-25,11,9,'#9ededa');
  disk(0,-24,10,9,'#3a253f');
  for(let i=-4;i<=4;i++){
   const a=i*.36;
   box(round(8*sin(a)),-24-round(7*cos(a)),1,2,i>1?red:w)
  }
  oval(0,-22,8,5,'#a62c50');oval(0,-22,7,blink?1:4,'#ff5749');
  if(!blink){
   oval(scan,-22,4,4,'#ffbd50');oval(scan,-22,3,3,k);
   box(scan-1,-24,2,3,'#ff3c57');dot(scan+1,-24,hi)
  }
  box(-8,-29,3,1,w);box(-9,-28,2,2,w);
  plate(-10,-16,21,8,'#6699af',2);box(-8,-15,15,1,silver);
  plate(-7,-14,13,4,slate,1);box(-5,-13,10,1,k);box(7,-13,2,2,red);
  const bend=sin(t*4);
  for(let i=0;i<8;i++){
   const x=round((bend+.65)*i*.45);
   box(x-4,-12+i,9,1,k);box(x-3,-12+i,7,1,i===1?red:w);
   if(i===3||i===5)box(x-2,-12+i,4,1,slate)
  }
  box(round((bend+.65)*3.15)-4,-4,9,1,k)
 }
 function hydrant(t,stride){
  const pressure=round(1.5+1.5*sin(t*6));
  for(const d of sides){
   const a=d*7,up=max(0,round(d*stride*3));
   plate(a-4,-7-up,9,8,slate);box(a-2,-4-up,6,2,steel);
   const jet=round(sin(t*7+d)*2);
   poly('#1764be',d*12,-17,d*19,-26-jet,d*22,-28-jet,d*19,-21,d*15,-13);
   line(d*14,-17,d*20,-26-jet,ICE,2);drop(d*21,-27-jet);dot(d*18,-29-jet,w);
   plate(d<0?-16:9,-19,8,10,steel);plate(d<0?-18:13,-20,6,12,red);
   box(d<0?-17:14,-18,4,2,'#ffa071');box(d<0?-17:14,-11,4,2,rust)
  }
  plate(-11,-26,23,23,rust,3);box(-9,-24,17,17,red);
  box(-9,-21,2,15,'#ff8255');plate(-12,-7,25,5,rust);box(-10,-6,16,1,'#ff9056');
  // The hat hops off on each hiss.
  box(-7,-26-pressure,15,6+pressure,ICE);
  for(let j=-6;j<=6;j+=4)box(j,-27-pressure,2,7+pressure,j>1?hi:blue);
  at(0,-pressure,()=>{
   disk(0,-24,11,7,rust);oval(-1,-25,9,5,red);oval(-4,-27,4,2,'#ff9962');
   plate(-3,-33,7,5,steel,1);box(-2,-32,2,2,w);
   plate(-12,-26,25,5,red,1);box(-10,-25,17,1,'#ffc076');box(-10,-23,21,1,rust)
  });
  for(const d of sides){
   line(8*d,-20,4*d,-18,k,2);line(4*d,-18,8*d,-15,k,2);
   line(8*d,-19,5*d,-17,w);line(5*d,-17,8*d,-16,w);
   box(d*8-1,-14,3,2,'#ff997f')
  }
  disk(0,-11,6,6,'#c76727');oval(-1,-12,4,4,GOLD);disk(0,-11,4,4,'#2e4e87');
  box(-4,-14,2,1,hi);box(-1,-10,3,2,ICE);
  const run=mod(t*1.8,1);drop(1+round(run*3),-9+round(run*7))
 }
 function raccoon(t,stride){
  shoes(stride,slate,6);
  // A striped tail, a bin-lid top hat and a monocle on a gold chain.
  for(let i=7;i>=0;i--){
   const x=9+round(i*1.6),y=round(-8-i*i*.34+sin(t*3)*i*.45);
   disk(x,y,5,5,i%2?'#423452':steel)
  }
  for(const d of sides){
   disk(d*10,-27,5,6,steel);oval(d*10,-27,2,3,'#f39a92')
  }
  disk(0,-21,15,10,steel);oval(-1,-23,12,7,'#c9d4de');
  for(const d of sides)oval(d*6,-21,7,5,'#382c45');
  // One heavy eyelid and a self-satisfied smile.
  oval(-6,-21,4,3,w);box(-10,-24,9,3,'#382c45');box(-7,-21,4,2,k);
  box(-10,-22,8,1,steel);dot(-6,-20,hi);
  oval(0,-16,7,4,w);oval(0,-18,3,2,k);box(-1,-19,2,1,steel);
  box(0,-17,1,3,k);box(0,-15,4,1,k);dot(4,-16,k);dot(5,-17,k);
  poly(k,-14,-14,14,-14,11,-4,-11,-4);poly('#226568',-12,-13,12,-13,10,-5,-10,-5);
  for(let j=-9;j<=9;j+=3)box(j,-11,2,5,'#4ca389');
  plate(-15,-14,31,4,'#ace4c6',1);box(-12,-13,10,1,w);
  for(const d of sides){disk(d*9,-12,4,3,slate);box(d*9-2,-13,5,1,steel);dot(d*9,-11,silver)}
  poly(k,-5,-14,5,-14,3,-11,5,-7,0,-3,-5,-7,-3,-11);
  poly(red,-3,-13,3,-13,1,-11,3,-7,0,-5,-3,-7,-1,-11);box(-1,-12,3,1,orange);
  plate(-7,-36,15,9,'#225067',2);box(-5,-35,3,6,'#367689');box(-6,-32,13,2,'#46c697');
  plate(-11,-30,23,4,'#78c3ac',1);box(-8,-29,10,1,'#c6ffce');
  for(let i=0;i<6;i++)box(11+round(3*sin(i*.55)+sin(t*3)),-20+i*2,2,1,GOLD);
  disk(6,-22,6,6,GOLD);disk(6,-22,4,4,'#9ae7ea');
  oval(6,-22,2,3,k);box(3,-24,3,1,hi);dot(4,-23,hi);
  if(mod(t,3.1)<.33)shine(10,-25,w,3)
 }
 function suitcase(t,stride){
  const cry=round(abs(sin(t*3))*2),roll=round(stride);
  wheel(-8,-3);wheel(9,-3+roll);
  // Telescoping handle and a shirt that never quite fit.
  plate(-7,-36,15,10,steel);box(-4,-33,9,8,k);box(-3,-33,7,7,slate);box(-4,-35,9,2,'#f59f69');
  const hem=round(sin(t*5)*2);
  poly(k,10,-20,18,-21,22,-16+hem,19,-14,18,-9+hem,11,-12);
  poly(ICE,11,-19,17,-20,20,-16+hem,17,-15,17,-11+hem,11,-13);
  box(14,-16,3,1,hi);box(15,-14,2,1,hi);
  plate(-15,-29,30,25,'#922f53',4);cut(-13,-28,25,21,'#d54968',4);
  cut(-11,-27,21,18,'#fa876f',3);box(-10,-27,17,1,'#ffc396');
  for(const x of [-13,10]){
   box(x,-26,3,20,'#813552');box(x,-26,1,19,'#b35552');
   frame(x-1,-12,5,5,k,GOLD);box(x,-10,3,1,amber)
  }
  // Pooled tears spill over the edges of the case at different times.
  for(const d of sides){
   const a=d*6;
   line(a-d*3,-26,a+d*2,-24,k,2);
   oval(a,-19,4,5,k);oval(a,-19,3,4,'#613562');oval(a,-20,3,3,k);
   box(a-2,-22,2,2,hi);dot(a+1,-20,hi);dot(a+1,-17,'#ff8ac4');
   box(a-2,-16,5,2,'#208de5');box(a-2,-16,4,1,ICE);
   const fall=mod(t*1.25+d*.22,1);
   if(fall<.9)drop(a+d,-15+round(13*fall*fall))
  }
  oval(0,-12,3,1+cry,k);box(-2,-12+cry,4,1,'#ff92a0');box(-1,-13-cry,3,1,k);
  // A heart sticker and a flapping baggage claim tag.
  box(-13,-27,5,4,rust);box(-13,-27,2,2,w);box(-10,-27,2,2,w);box(-12,-26,3,2,w);dot(-11,-24,w);
  line(12,-18,17,-12,k,2);plate(13,-13,8,11,GOLD);box(16,-11,2,2,k);box(15,-7,4,1,k);box(15,-5,3,1,rust)
 }
 function pigeon(t,stride){
  // Private investigator. Pink feet, iridescent collar and two wing bars.
  const bob=round(stride*2+sin(t*3));
  for(const d of sides){
   let a=d*4+round(2*stride),up=max(0,round(stride*3*d));
   box(a-1,-8,3,7-up,k);box(a,-7,1,5-up,ROSE);plate(a-5,-3-up,8,4,'#e9788b',1)
  }
  poly(k,7,-9,21,-21,21,-12,13,-6,7,-6);poly('#4e547e',8,-9,20,-18,19,-13,12,-7);
  disk(0,-13,14,10,'#7989bb');oval(-4,-13,8,8,'#9fb5d1');
  at(bob,0,()=>{
   disk(-5,-23,10,10,'#48496e');oval(-6,-24,8,7,'#62658e');
   oval(-5,-17,8,6,'#763f8b');oval(-6,-19,8,5,'#19848b');
   box(-10,-17,6,2,'#46d8c5');box(-7,-14,4,1,'#ee8dbb');
   poly(k,-11,-24,-21,-21,-21,-19,-10,-17,-7,-21);poly('#ffa454',-12,-23,-20,-20,-11,-19,-9,-21);
   box(-14,-23,4,2,w);
   // The dent in the hat, silk band and brim.
   poly(k,-16,-28,-13,-36,-7,-34,0,-37,4,-28);
   poly('#986049',-14,-29,-12,-34,-7,-32,-1,-35,2,-29);
   box(-13,-31,15,2,'#562f45');box(-11,-31,4,1,red);
   plate(-18,-29,24,4,'#b57a55',2);box(-15,-28,10,1,'#e4a764')
  });
  poly(k,-12,-16,-1,-12,6,-18,8,-12,0,-8,-10,-11);
  poly('#db9255',-11,-15,-1,-11,5,-16,6,-12,0,-9,-9,-12);
  poly(k,0,-13,6,-20,12,-18,18,-9,12,-6,4,-7);
  poly('#697da0',2,-13,6,-18,11,-17,16,-10,11,-7,5,-8);
  line(8,-15,12,-10,'#333458',2);line(5,-13,8,-9,'#333458',2);
  // The lens enlarges the eye. His wing holds the handle still while he peers.
  const x=-6+bob,y=-22+round(sin(t*4)*.6);
  line(x+2,y+3,5,-10,k,4);line(x+3,y+4,6,-9,amber,2);
  disk(x,y,7,7,GOLD);disk(x,y,5,5,'#a9edf2');oval(x,y,4,4,w);
  const glance=sin(t*2.4)>.6?1:-1;
  oval(x+glance,y,3,3,orange);oval(x+glance,y,2,3,k);box(x-3,y-3,2,2,hi);dot(x-1,y-2,hi);
  disk(5,-10,4,3,'#889cc3');box(3,-11,4,1,silver)
 }
 function clam(t,stride){
  const lid=round(1.4*sin(t*3)+stride),pearl=round(sin(t*3+.4));
  // A fluted velvet-lined shell. The pearl watches through lowered lashes.
  at(0,lid,()=>{
   for(const i of [-2,2,-1,1,0]){
    const x=i*6,y=-27+round(i*i*1.5);
    disk(x,y,7,8,'#8145a8');oval(x-1,y-1,5,6,'#cd71c6');
    oval(x-1,y-3,4,3,'#f7aadc');box(x-3,y-5,4,1,'#ffe7ed');
    line(x,y-2,0,-10,'#833d8f',2)
   }
   disk(0,-16,19,9,'#742a65');oval(0,-14,17,6,'#b53777');
   oval(0,-13,15,4,'#ff849c')
  });
  at(0,pearl,()=>{
   disk(0,-17,11,11,'#6ba3d1');oval(-1,-18,9,9,'#b3e8ef');
   oval(-2,-19,8,8,'#edfffa');oval(-3,-24,3,1,hi);box(-7,-23,2,2,hi);
   for(const d of sides){
    let x=d*5;
    oval(x,-19,3,3,'#d2a8e4');box(x-3,-19,7,2,k);box(x-2,-17,3,1,k);
    line(x+d*2,-18,x+d*4,-21,k);box(x+3*d,-20,2,1,k);
    box(x-1,-15,3,1,'#fa839f')
   }
   box(-2,-14,5,1,'#743764');dot(3,-15,k);box(-1,-13,3,1,'#ee5981')
  });
  // Steepled fins just visible above the lower lip.
  disk(0,-6,17,6,'#643285');oval(0,-7,16,4,'#b964ce');oval(0,-9,15,2,'#f594d6');
  for(let a=-12;a<=12;a+=6){oval(a,-9,2,1,'#ffe4ed');line(a,-7,a*.75,-4,'#883e9d',2)}
  for(const d of sides){
   line(6*d-1,-8,-1,-12,k,3);line(6*d,-7,0,-11,'#ffd7e3')
  }
  shine(13,-24+lid,w,sin(t*4)>0?3:1);if(sin(t*4)<-.7)shine(-11,-28+lid,ICE,2)
 }
 function fare(t,stride){
  const run=stride||sin(t*6),sweep=floor(mod(t*15,44));
  // A sideways sprint. The magnetic stripe doubles as mirrored shades.
  for(const d of sides){
   const reach=13+round(d*run*3),lift=max(0,round(-d*run*2));
   line(d*6,-9,d*reach,-3-lift,k,3);
   plate(d*reach-3,-5-lift,11,6,blue);
   box(d*reach-1,-2-lift,7,1,w);box(d*reach,-4-lift,3,1,ICE)
  }
  for(let j=0;j<3;j++)box(-24+round(mod(3*t+j,4)),-25+6*j,6+j,1,ICE);
  line(-9,-15,-19,-10,k,3);line(14,-12,20,-18,k,3);
  glove(-18,-10);glove(20,-18+round(run));
  // The clipped corner and the worn transfer markings stay visible on the street.
  poly(k,-17,-26,-13,-30,15,-30,18,-27,15,-7,13,-5,-18,-5,-20,-8);
  poly('#eb782c',-16,-26,-13,-29,15,-29,17,-27,14,-7,12,-6,-17,-6,-19,-8);
  poly(GOLD,-16,-26,-13,-29,14,-29,16,-27,12,-9,-18,-8);
  box(-12,-28,24,1,'#fff4ab');box(-16,-25,33,6,'#21448c');
  box(-16,-24,32,1,'#559fe5');box(-16,-10,9,2,'#2755a2');
  poly('#2b6db5',-15,-18,-9,-15,-16,-12);
  for(const x of [-5,8]){
   cut(x-6,-24,12,9,k,3);box(x-4,-23,8,2,'#344684');
   const a=x-4+mod(sweep-x,12);
   if(a<=x+4){line(a,-23,a-3,-18,ICE);line(a+1,-23,a-2,-18,'#63a1e5')}
  }
  box(-11,-24,25,2,k);
  poly(k,-6,-15,3,-14,12,-17,10,-12,6,-10,1,-10);
  box(0,-14,8,1,w);box(6,-15,4,1,w);
  cut(3,-12,6,5,k,2);box(4,-12,4,4,'#f86181');box(6,-12,1,2,rust)
 }
 function ball(t,stride){
  shoes(stride,blue,5);
  const orbit=t*3,hold=round(sin(t*4));
  line(9,-12,16,-10,k,3);glove(16,-9+hold);
  disk(0,-17,14,13,'#acb9d5');oval(-1,-18,12,11,w);
  oval(-4,-21,7,5,hi);
  for(const d of sides){
   for(let j=-7;j<=8;j++){
    const a=d*(9+round(j*j*.045));
    dot(a,-17+j,'#c14252');if(j%3===0)line(a-d,-18+j,a+d,-16+j,red)
   }
   // Dizzy stitched spirals and red cheeks.
   const x=d*5;
   box(x-3,-20,6,1,k);box(x-3,-20,1,6,k);box(x-3,-15,6,1,k);box(x+2,-20,1,4,k);
   box(x-1,-17,4,1,k);dot(x-1,-18,k);box(x-2,-13,4,1,'#fb9a8a')
  }
  plate(-12,-33,24,12,'#1d3984',5);cut(-10,-32,15,10,blue,4);box(-6,-31,5,1,'#7dbff4');
  plate(-4,-35,6,4,orange,1);box(-3,-26,6,3,k);box(-1,-25,4,1,orange);
  plate(6,-26,13,5,blue,2);box(10,-25,7,1,ICE);
  // Catcher's mitt.
  at(-15,-11+hold,()=>{
   for(const d of [-3,0,3]){plate(d-2,-7+abs(d)/3,5,10,amber,2);box(d-1,-4,1,4,GOLD)}
   disk(0,1,6,5,'#b45136');oval(0,0,4,3,'#743544');
   disk(5,-1,2,4,orange);box(-2,3,5,1,GOLD)
  });
  box(-2,-11,5,1,k);
  const bub=4+round(1.5*(1+sin(t*3.6)));
  disk(4,-9,bub,bub,'#e14c84');oval(3,-10,bub-2,bub-2,'#ff93ba');
  box(2,-9-bub+2,2,1,hi);dot(1,-9-bub+3,hi);
  for(const d of sides)shine(round(18*d*cos(orbit)),-31+round(4*d*sin(orbit)),GOLD,2)
 }
 function gull(t){
  const flap=round(1.5*sin(t*4)),chew=round(sin(t*6));
  for(const d of sides){
   const a=5*d;
   box(a-1,-10,3,9,k);box(a,-7,1,6,orange);plate(a-5,-3,8,4,GOLD,1)
  }
  poly(k,6,-10,18,-22,21,-13,15,-6,4,-5);
  poly(slate,8,-10,18,-19,19,-14,13,-7);
  // Scarlet coronation cape with an ermine border.
  poly(k,6,-20,16,-15,23,-4,16,-2,7,-4);
  poly(rust,8,-18,15,-14,21,-5,11,-4);
  poly(red,9,-16,15,-13,20,-6,14,-6);
  for(let i=0;i<4;i++){
   const x=11+i*3;disk(x,-5,3,2,w);if(i%2)dot(x,-5,slate)
  }
  disk(0,-13,13,10,silver);oval(-3,-14,10,9,w);
  at(0,flap,()=>{
   poly(k,1,-14,5,-20,10,-19,18,-15,19,-9,15,-10,14,-6,10,-9,8,-7,4,-10);
   poly(steel,3,-14,6,-19,10,-18,17,-14,17,-11,14,-13,13,-9,10,-12,8,-9);
   poly(silver,4,-13,6,-19,11,-17,16,-13,12,-14,12,-12,8,-14,8,-12);
   box(5,-17,5,1,w)
  });
  disk(-6,-22,10,10,'#c2d6e5');oval(-7,-23,8,9,w);
  // One disdainful half-lidded eye above a beak full of cheese.
  oval(-8,-23,4,4,k);oval(-8,-23,3,3,hi);box(-10,-24,3,4,k);
  box(-13,-27,10,4,w);box(-13,-24,10,2,k);dot(-5,-25,k);
  box(-12,-28,5,1,slate);box(-9,-27,4,1,slate);
  at(0,chew,()=>{
   poly(k,-13,-23,-24,-22,-21,-17,-11,-16,-6,-19);
   poly(orange,-13,-22,-22,-21,-20,-18,-11,-17,-8,-19);
   box(-20,-21,7,1,GOLD);line(-20,-19,-10,-19,k);dot(-14,-21,rust);
   icon('slice',-17,-13);box(-18,-11,2,4+chew,GOLD);dot(-16,-9,w)
  });
  line(-11,-15,0,-12,k,4);line(-10,-14,0,-11,red,2);disk(0,-12,3,3,GOLD);oval(0,-12,1,2,'#24afbc');
  poly(k,-13,-30,-15,-38,-9,-35,-6,-40,-2,-35,4,-38,2,-29);
  poly(GOLD,-12,-31,-13,-36,-9,-33,-6,-38,-2,-33,2,-36,1,-30);
  plate(-13,-33,16,4,amber,1);box(-11,-32,12,1,GOLD);
  oval(-5,-32,2,2,rust);box(-6,-33,2,2,'#ff8d98');
  if(sin(t*3)>.68)shine(-13,-36,w,2)
 }
 function crab(t){
  // Winding key, mismatched claws, jointed legs and two wandering stalks.
  for(const d of sides){
   for(let i=0;i<3;i++){
    const a=d*(9+i*4),h=-7-i*2+round(sin(t*5+i+d));
    line(d*5,-11,a,h,k,4);line(a,h,a+d*2,-3-i*2,k,3);
    line(d*5,-10,a,h+1,red,2);line(a+1,h+1,a+1+d*2,-3-i*2,orange);
    disk(a+1,h+1,2,2,GOLD)
   }
   line(d*10,-14,d*19,-20,k,5);line(d*10+1,-13,d*19+1,-19,red,3);
   const snap=round(sin(t*4+d)*2),cx=d*20,cy=-24+snap;
   at(cx,cy,()=>{
    const size=d<0?7:6;
    disk(0,0,size,size,red);oval(-1,-1,size-2,size-2,'#ff8051');
    box(-4,-1,3,1,'#ffb367');
    poly(k,-size+1,-size-1,0,-1,2+snap,-size-1);
    line(-size+2,-size+1,-1,-2,rust);box(1,2,2,2,red)
   })
  }
  plate(-2,-32,5,13,GOLD,1);
  for(const d of sides){disk(d*3,-33,4,4,amber);oval(d*3,-33,2,2,k);box(d*3-1,-36,3,1,GOLD)}
  for(const d of sides){
   const y=-27+round(sin(t*3+d));
   line(d*7,-18,d*9,y,k,4);line(d*7+1,-18,d*9+1,y,orange,2);
   disk(d*9,y,5,6,rust);oval(d*9,y-1,4,4,w);
   oval(d*9+round(1.6*cos(t*2+d)),y-1+round(sin(t*3)),2,2,k);
   dot(d*9-1,y-3,hi)
  }
  disk(0,-13,16,11,rust);oval(-1,-14,14,9,red);oval(-3,-16,10,6,'#ff894c');
  for(const d of sides)for(let i=0;i<3;i++)box(d*13-1,-17+i*4,3,2,'#ffbe50');
  disk(0,-12,11,11,amber);oval(0,-13,10,9,GOLD);disk(0,-12,9,9,w);
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   box(round(7*sin(a)),-12-round(7*cos(a)),i%3?1:2,1,rust)
  }
  const minute=floor(t*3)*Math.PI/6;
  line(-1,-13,-4,-15,k,2);line(0,-12,round(6*sin(minute)),-12-round(6*cos(minute)),red,2);
  oval(0,-12,2,2,k);dot(0,-12,GOLD)
 }
 function radio(t){
  const beat=round(sin(t*9)),sing=sin(t*9)>.25;
  shoes(beat*.32,'#f95e99',9);
  line(-9,-20,9,-36,k,3);line(-8,-20,10,-35,silver);disk(10,-35,3,3,'#ff6084');
  plate(-13,-30,27,12,'#943885',3);frame(-10,-27,21,6,k,'#273353');
  // Headphones and a mic, with a spectrum analyser bouncing on the beat.
  for(const d of sides){
   plate(d<0?-23:16,-24+beat,8,16,'#9936ab',3);
   box(d*20-1,-20+beat,3,8,'#ff64b1');box(d*20-1,-20+beat,2,2,'#ffaad5')
  }
  plate(-18,-25,37,22,'#326386',3);box(-16,-24,33,3,'#60e5c7');
  cut(-16,-21,33,16,'#152038',2);box(-14,-23,5,1,hi);box(10,-23,5,1,'#ea418d');
  for(const d of sides){
   const x=d*11;
   disk(x,-12,6,6,'#6bd4cd');oval(x,-12,5,5,'#31416c');
   oval(x,-12,3+beat,3+beat,'#b03791');oval(x,-12,2,2,'#ff74a6');dot(x-1,-13,w);
   // Two happy LED crescents.
   for(let j=-2;j<=2;j++)box(d*4+j,-19+round(j*j*.5),1,2,'#86ffda')
  }
  for(let i=-4;i<=4;i+=2){
   const h=2+round((sin(t*11+i)+1)*2);
   box(i,-6-h,1,h,'#34ebc7');dot(i,-6-h,h>4?red:GOLD)
  }
  oval(0,-14,4,sing?3:2,k);box(-3,-16,7,1,w);box(-2,sing?-13:-14,5,1,'#ff5795');
  line(19,-11,11,-6,k,3);line(20,-10,12,-5,silver);disk(9,-5,3,3,'#e371ab');
  for(const d of sides){
   const x=d*19,y=-28-round(mod(t*6+d*2,6));
   oval(x,y,2,1,GOLD);box(x+1,y-5,1,5,GOLD);box(x+2,y-5,3,2,GOLD)
  }
 }
 function train(t,stride,charged){
  const light=charged?'#ff8ab6':'#74ffef',midTone=charged?'#fc476b':'#299fdd',edge=charged?'#9a2f69':'#6349c3';
  // Ghost lights climb up the train's sides. Their hue follows the existing
  // low-health power change, without drawing anything over the route bullet.
  for(const d of sides){
   for(let i=0;i<3;i++){
    const x=(20+i*3)*d,y=-13+i*4;
    const h=12+round(9*(1+sin(4*t+i*1.7+d)));
    const tip=x+round(2*sin(t*4+i));
    poly(edge,x-5,y+3,x-4,y-7,tip,y-h,tip+2,y-h+7,x+4,y-12,x+3,y-1);
    poly(midTone,x-4,y+2,x-3,y-7,tip,y-h+3,x+1,y-11,x+3,y-6,x+2,y);
    poly(light,x-2,y,x,y-h*.5,x+2,y-5,x+2,y);
    if(h<24)box(tip-1,y-h-4,2,2,light)
   }
   for(let i=0;i<4;i++){
    const x=d*(5*i+2),y=-2-round(1.5*sin(t*4+i*.9+d));
    oval(x,y,6,2,edge);box(x-3,y-1,6,1,light)
   }
  }
  plate(-22,-40,45,37,'#444466',6);
  cut(-20,-39,41,33,'#98afd0',5);box(-15,-39,29,1,'#dbedf2');
  plate(-19,-36,39,23,'#161b36',3);
  for(const d of sides){
   const x=d<0?-18:10;
   box(x,-30,9,15,'#293260');box(x+1,-29,7,13,'#315583');
   box(x+1,-28,6,5,midTone);box(x+1,-28,6,1,light);
   poly('#ebfff36e',x+1,-24,x+7,-29,x+8,-27,x+1,-20);
   plate(x+1,-34,7,4,charged?GOLD:red,1);box(x+2,-33,3,1,'#fff1de')
  }
  // A lone conductor stands in the middle window.
  frame(-9,-29,19,17,k,edge);box(-7,-28,15,14,midTone);
  box(-6,-25,13,11,light);oval(0,-21,5,6,'#14132e');
  oval(0,-14,8,5,'#14132e');cut(-7,-27,15,4,k,1);
  box(-5,-23,11,1,slate);box(-1,-26,3,2,GOLD);
  for(const d of sides){
   box(2*d-1,-21,2,3,light);dot(2*d-1,-21,hi);line(d*3,-16,0,-13,slate)
  }
  disk(0,-35,8,8,blue);oval(0,-35,6,6,'#306af2');mid('A',0,-38,hi,1,1);
  plate(-22,-15,45,10,'#667398',1);box(-20,-14,41,1,silver);
  plate(-12,-13,25,10,'#2b3053',2);box(-9,-11,19,1,light);
  for(let x=-8;x<10;x+=4)box(x,-9,2,4,steel);
  for(const d of sides){
   disk(d*16,-10,5,5,midTone);oval(d*16,-10,4,4,light);oval(d*16,-10,2,2,hi);
   if(sin(4*t+d)>.6)shine(d*16,-10,hi,6)
  }
 }
 return {bagel,cart,meter,hydrant,raccoon,case:suitcase,pigeon,clam,fare,ball,gull,crab,radio,train}
})();
function enemySprite(kind,x,y,z=1,flash=false,stride=0,charged=false){
 at(x,y,()=>{
  g.scale(z,z);
  foeArt[kind](time,stride,charged);
  if(flash)for(let a=-17;a<20;a+=7)shine(a,round(-16+sin(a+time*9)*13),MILK,3)
 })
}
