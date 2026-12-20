'use strict';
// Forest Park woodland enemies and Boss 5 (The Grand Galloper — 1903 Carousel).
(()=>{
 const k=INK,w=MILK,hi='#ffffff',red='#e83b4c',gold=GOLD,bark='#7c4932',barkL='#b37049',leaf='#3da65d',leafL='#8ce063',plum='#7a3b8c',coral='#ff785c',sides=[-1,1];
 function disk(x,y,a,b,c){oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 function plate(x,y,a,b,c,r=2){cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))}
 function stag(t,stride){
  const bob=round(sin(t*5));
  for(const d of sides){
   const fx=d*6+round(stride*3*d),up=max(0,round(d*stride*3));
   box(fx-2,-11,5,9-up,k);box(fx-1,-10,3,7-up,bark);
   plate(fx-4,-4-up,8,4,'#29263d',1)
  }
  at(0,bob,()=>{
   // Punk leather vest with gold studs over deer torso.
   plate(-10,-22,21,14,'#2b243b',3);box(-8,-20,17,10,'#45385c');
   box(-3,-20,7,10,barkL);
   for(const d of sides){dot(d*6,-18,gold);dot(d*6,-14,gold)}
   // Mossy branching antlers.
   for(const d of sides){
    line(d*5,-32,d*14,-42,k,4);line(d*5,-32,d*14,-42,'#d9c098',2);
    line(d*10,-37,d*17,-36,k,3);line(d*10,-37,d*17,-36,'#e8d5b3',2);
    oval(d*12,-39,3,2,leafL)
   }
   // Deer head & glowing amber eyes.
   disk(0,-28,10,8,bark);oval(0,-29,8,6,barkL);oval(0,-24,5,3,'#f5d4a6');
   for(const d of sides){box(d*4-1,-30,3,3,k);dot(d*4,-29,gold)}
   box(-2,-24,5,2,k)
  })
 }
 function shroom(t,stride){
  const squash=round(sin(t*4));
  for(const d of sides){
   const fx=d*5+round(stride*2*d),up=max(0,round(d*stride*2));
   plate(fx-4,-5-up,8,5,'#3c3452',1)
  }
  at(0,squash,()=>{
   // Chunky mushroom stalk with folded bouncer arms.
   plate(-9,-20,19,15,'#d9c6a3',3);box(-7,-18,15,11,'#fff2d1');
   plate(-12,-14,25,6,'#27253e',2);box(-10,-13,21,2,'#505275');
   // Cool tiny shades & scowl.
   box(-7,-18,15,3,k);for(const d of sides){box(d*4-2,-18,5,3,'#1f2a4a');dot(d*4-1,-17,ICE)}
   // Huge spotted red toadstool cap!
   oval(0,-27,18,11,k);oval(0,-27,17,10,red);oval(0,-29,14,7,'#ff665c');
   for(const [sx,sy,r] of [[-9,-28,3],[0,-32,3],[9,-27,3],[-4,-24,2],[5,-24,2]])oval(sx,sy,r,max(2,r-1),w);
   box(-14,-21,29,2,'#c99f77')
  })
 }
 function owl(t,stride){
  const lift=round(sin(t*5)*2),flap=round(sin(t*12)*3);
  at(0,-6-lift,()=>{
   // Flapping barred owl wings.
   for(const d of sides){
    poly(k,d*8,-18,d*22,-22+flap,d*20,-10+flap,d*8,-8);
    poly('#6e5347',d*9,-17,d*20,-20+flap,d*18,-12+flap,d*9,-10);
    line(d*12,-16,d*18,-15+flap,'#d9c4a3',2)
   }
   // Brass lantern dangling from right claw!
   at(13,-2,()=>{
    box(-1,-7,2,7,k);frame(-4,-2,9,10,k,gold);box(-2,0,5,6,'#fff49e');
    if(sin(t*6)>0)shine(0,3,hi,2)
   });
   // Plump speckled owl torso & ear tufts.
   disk(0,-16,11,12,'#7c5c4a');oval(0,-14,8,8,'#e8d5b3');
   for(let j=-18;j<=-10;j+=4)for(let i=-5;i<=5;i+=5)box(i,j,3,1,'#61453b');
   for(const d of sides){poly(k,d*4,-28,d*10,-36,d*11,-26);poly('#5c4036',d*5,-28,d*9,-34,d*10,-27)}
   // Giant glowing owl eyes & sharp beak.
   for(const d of sides){disk(d*5,-24,5,5,gold);oval(d*5,-24,2,3,k);dot(d*5-1,-25,hi)}
   poly(k,-3,-22,3,-22,0,-17);poly('#f5a638',-2,-22,2,-22,0,-18)
  })
 }
 function stump(t,stride){
  const rock=round(stride*2);
  for(const d of sides){
   const rx=d*9+rock,up=max(0,round(d*stride*2));
   poly(k,rx-5,-1-up,rx,-9-up,rx+6,-1-up);poly(bark,rx-3,-2-up,rx,-7-up,rx+4,-2-up)
  }
  // Gnarled oak stump body with painted Blue Trail blaze!
  plate(-14,-28,29,24,bark,3);box(-12,-26,25,20,'#965c3e');
  for(let x=-10;x<=10;x+=5)box(x,-25,1,18,'#543025');
  // Blue Trail rectangle marker painted on bark.
  frame(4,-17,6,9,k,'#3888e0');box(5,-16,4,7,ICE);
  // Crown of oak leaves & twigs sprouting from top.
  oval(0,-30,15,5,k);oval(0,-30,14,4,'#d9b17c');oval(0,-30,9,2,'#a67549');
  for(const [lx,ly] of [[-12,-33],[-4,-36],[6,-35],[13,-32]])disk(lx,ly,5,4,leaf);
  // Grumpy glowing eyes & furrowed bark brow.
  for(const d of sides){
   box(d*5-3,-23,6,5,k);box(d*5-2,-22,4,3,gold);dot(d*5-1,-21,hi);
   line(d*2,-25,d*8,-22,k,2)
  }
  box(-4,-13,9,2,k)
 }
 function coyote(t,stride){
  const bob=round(sin(t*6));
  // Fluffy red fox tail.
  at(14,-13+bob,()=>{
   oval(0,0,8,5,k);oval(0,0,7,4,'#e86431');oval(4,-1,4,3,w)
  });
  for(const d of sides){
   const fx=d*5+round(stride*3*d),up=max(0,round(d*stride*3));
   box(fx-2,-9,4,8-up,k);box(fx-1,-8,2,6-up,'#362838')
  }
  at(0,bob,()=>{
   // Fox torso + green park neckerchief.
   disk(0,-15,9,8,'#e86431');oval(0,-13,5,6,w);
   poly(k,-8,-20,8,-20,0,-12);poly(leaf,-6,-19,6,-19,0,-13);dot(0,-17,gold);
   // Stolen brass tambourine held in left paw!
   disk(-13,-16,6,6,gold);oval(-13,-16,4,4,'#fff2cc');
   for(let i=0;i<6;i++)dot(-13+round(cos(i*1.05)*5),-16+round(sin(i*1.05)*5),hi);
   // Pointy fox ears & sly grin.
   for(const d of sides){poly(k,d*3,-29,d*9,-39,d*11,-27);poly('#e86431',d*4,-29,d*8,-36,d*10,-28);poly('#362838',d*6,-34,d*8,-36,d*9,-32)}
   disk(0,-25,10,7,'#e86431');oval(0,-23,7,4,w);
   for(const d of sides){box(d*4-1,-27,3,3,k);dot(d*4,-27,hi)}
   box(-2,-22,5,2,k)
  })
 }
 function carousel(t,stride,hot){
  const gall=round(sin(t*(hot?9:4.5))*4),main=hot?'#ff4f6e':'#fff2d6',mane=hot?'#ffcf4a':'#38b8d6',saddle=hot?'#9e1f4d':'#d63b47';
  // Gilded brass carousel pole behind and through the stallion!
  box(-2,-52,5,54,k);box(-1,-51,3,52,gold);box(0,-51,1,52,hi);
  // Miniature striped carousel canopy crown atop the pole!
  poly(k,-22,-42,0,-56,22,-42);
  for(let i=0;i<13;i++){
   const hw=round(i*1.6);box(-hw,-54+i,hw*2,1,i%2?w:red)
  }
  plate(-24,-43,49,5,'#264c7d',1);box(-22,-42,45,1,gold);
  for(let x=-18;x<=18;x+=9)dot(x,-40,sin(t*8+x)>0?gold:ICE);
  // Calliope organ pipes fanning out behind the saddle!
  for(const d of sides)for(let i=0;i<3;i++){
   const px=d*(11+i*5),ph=14+i*4;
   frame(px-2,-28-ph*.4+gall,4,ph,k,gold);box(px-1,-27-ph*.4+gall,2,ph-2,hi)
  }
  at(0,gall,()=>{
   // Prancing wooden hooves with glowing carnival sparks.
   for(const [lx,ly] of [[-16,-6],[-8,-4],[10,-5],[17,-8]]){
    line(lx*.5,-14,lx,ly,k,5);line(lx*.5,-14,lx,ly,main,3);
    plate(lx-3,ly-2,6,4,gold,1)
   }
   // Carved wooden horse body & ornate jeweled saddle.
   disk(0,-19,17,10,main);oval(-1,-21,14,7,hi);
   plate(-8,-26,17,12,saddle,3);box(-6,-24,13,3,gold);dot(0,-20,ICE);
   // Flowing painted tail & mane.
   poly(k,14,-22,26,-26,23,-14,14,-16);poly(mane,15,-21,24,-24,21,-16,15,-17);
   // Arched stallion neck, head, bridle, and glowing 8th chime note!
   poly(k,-10,-20,-18,-36,-8,-40,-2,-24);poly(main,-9,-21,-16,-35,-9,-38,-4,-24);
   poly(mane,-10,-36,-4,-34,-6,-24,-10,-26);
   disk(-16,-33,8,6,main);box(-23,-32,8,4,main);
   box(-17,-35,3,3,k);dot(-16,-35,hot?gold:ICE);
   // Eighth note badge shining on the bridle!
   oval(-19,-32,3,3,'#24355e');dot(-19,-32,gold);
   if(hot||sin(t*5)>.3)shine(-20,-35,hi,3)
  })
 }
 Object.assign(foeArt,{stag,shroom,owl,stump,coyote,carousel})
})();
