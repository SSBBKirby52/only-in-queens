'use strict';
// Rockaway Beach coastal enemies and Boss 4 (King Tide).
(()=>{
 const k=INK,w=MILK,hi='#ffffff',red='#f04155',coral='#ff795e',teal='#1cb6b8',sea='#1a6596',navy='#233158',gray='#8598b5',silver='#c6d6e6',sand='#e9b86c',gold=GOLD,sides=[-1,1];
 function disk(x,y,a,b,c){oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 function plate(x,y,a,b,c,r=2){cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))}
 function shark(t,stride){
  const bob=round(sin(t*5));
  // Neon flip-flops and tail fin behind him.
  for(const d of sides){
   const fx=d*6+round(stride*2*d),up=max(0,round(d*stride*3));
   box(fx-2,-10,5,7-up,k);box(fx-1,-9,3,6-up,'#6684a8');
   plate(fx-5,-4-up,10,5,'#ff6642',1);box(fx-3,-3-up,6,1,gold)
  }
  poly(k,9,-12,21,-21,18,-10,23,-4,10,-6);poly('#4d6f96',10,-12,19,-18,16,-10,20,-6,11,-8);
  // Surfboard tucked under one fin.
  at(-15,-16+bob,()=>{
   oval(0,0,5,15,k);oval(0,0,4,14,'#ffcf45');box(-1,-12,2,24,red);box(-2,-4,4,2,MILK)
  });
  at(0,bob,()=>{
   // Floral hibiscus board shorts.
   plate(-10,-15,21,9,'#18a49c',2);
   for(const [fx,fy] of [[-6,-12],[1,-10],[6,-13]]){box(fx-1,fy,3,2,coral);dot(fx,fy,gold)}
   // Great white torso, belly, dorsal fin and grin.
   poly(k,-2,-37,5,-43,7,-33,-5,-33);poly('#496a91',-1,-36,4,-41,5,-34,-3,-34);
   disk(0,-24,13,12,'#51749c');oval(-2,-26,10,9,'#7fa5cc');
   oval(0,-19,8,6,w);oval(0,-18,6,5,hi);
   // Cool aviator shades.
   box(-11,-28,23,2,k);
   for(const d of sides){plate(d*5-4,-28,9,6,'#1e2747',1);line(d*5-2,-24,d*5+2,-27,ICE)}
   // Toothy grin.
   cut(-7,-21,15,7,k,3);box(-5,-20,11,2,hi);
   for(let x=-5;x<=4;x+=3)box(x,-19,2,2,hi);
   box(-4,-16,8,2,red);
   // Fin arms.
   for(const d of sides){
    poly(k,d*10,-22,d*19,-17,d*14,-11,d*8,-15);poly('#6a91ba',d*10,-21,d*17,-17,d*13,-13,d*9,-16)
   }
  })
 }
 function urchin(t,stride){
  const pulse=round(sin(t*6));
  // Glowing sun-heated spines around a purple-crimson body.
  at(0,-17+round(abs(stride)*2),()=>{
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6+sin(t*3)*.06,len=17+(i%2?3:0)+pulse;
    const x1=round(cos(a)*8),y1=round(sin(a)*8),x2=round(cos(a)*len),y2=round(sin(a)*len);
    line(x1,y1,x2,y2,k,4);line(x1,y1,x2,y2,i%2?'#ff664a':'#b83a78',2);dot(x2,y2,gold)
   }
   disk(0,0,12,11,'#7d225c');oval(-1,-1,10,9,'#c73a76');oval(-2,-3,7,5,'#ff6e85');
   // Neon sun visor + zinc oxide nose stripe.
   plate(-10,-9,21,5,'#35e2c6',1);box(-8,-8,17,1,hi);
   for(const d of sides){disk(d*4,-2,3,3,hi);box(d*4-1,-3,2,3,k);dot(d*4-1,-3,hi)}
   box(-3,1,7,2,hi);box(-2,4,5,1,k)
  })
 }
 function bucket(t,stride){
  // Crab-claw boots + sandcastle battlements + plastic shovel sword.
  for(const d of sides){
   const fx=d*6+round(stride*2*d),up=max(0,round(d*stride*3));
   plate(fx-4,-5-up,9,5,red,1);box(fx-2,-4-up,4,1,coral)
  }
  const sway=round(sin(t*4));
  // Plastic shovel sword on the right.
  at(16,-14+sway,()=>{
   box(-1,-13,3,18,k);box(0,-12,1,16,gold);
   plate(-4,-18,9,7,'#38a8e8',2);box(-2,-17,5,2,ICE);
   plate(-3,3,7,4,red,1)
  });
  // Seashell shield on the left.
  at(-15,-13-sway,()=>{
   disk(0,0,6,7,'#d473b8');oval(-1,-1,4,5,'#ffc2e6');line(0,-5,0,5,'#984284')
  });
  // Sandcastle tower torso.
  plate(-12,-24,25,20,'#c99149',2);box(-10,-22,21,16,sand);
  for(let j=-20;j<=-8;j+=5)for(let i=-9;i<=7;i+=8)box(i+(j%2?2:0),j,5,1,'#b5793e');
  // Arched doorway grin & eyes peeking from castle slits.
  cut(-4,-13,9,8,k,3);box(-2,-11,5,5,'#3d2842');
  for(const d of sides){box(d*5-2,-20,4,5,k);dot(d*5-1,-18,gold)}
  // Upside-down red beach bucket helmet + tiny flag.
  poly(k,-13,-24,-9,-36,9,-36,13,-24);poly(red,-11,-25,-8,-35,8,-35,11,-25);
  box(-8,-33,16,2,coral);plate(-14,-26,29,4,gold,1);
  box(0,-44,2,9,k);poly('#36d9ce',2,-44,10,-41,2,-38)
 }
 function pelican(t,stride){
  const bob=round(sin(t*4));
  for(const d of sides){
   const fx=d*6+round(stride*3*d),up=max(0,round(d*stride*3));
   box(fx-1,-8,3,6-up,k);plate(fx-5,-4-up,10,4,'#f59b32',1)
  }
  at(0,bob,()=>{
   // Plump body in striped boardwalk tank top.
   disk(1,-14,14,11,'#cbd7e5');oval(0,-15,12,9,w);
   for(let y=-18;y<=-9;y+=3)box(-10,y,21,2,y%2?red:ICE);
   // Flapping wings.
   const flap=round(sin(t*7)*2);
   poly(k,10,-16,20,-20+flap,18,-9+flap,10,-8);poly(silver,11,-15,18,-18+flap,16,-11+flap,11,-10);
   // Head & giant bulging bill pouch.
   disk(-6,-25,9,8,w);oval(-7,-27,6,4,hi);
   disk(-8,-26,3,3,hi);box(-9,-27,2,3,k);dot(-9,-27,hi);
   poly(k,-12,-25,-24,-22,-22,-13,-10,-11,-8,-21);
   poly('#f7a233',-12,-24,-22,-21,-20,-14,-11,-12,-9,-21);
   oval(-15,-16,6,5,'#ffcb63');box(-20,-21,10,1,k);
   // A taco peeking out of its beak!
   oval(-21,-22,3,2,gold);box(-22,-23,4,1,'#49b85b')
  })
 }
 function kraken(t,stride,hot){
  const bob=round(sin(t*(hot?7:3.5))*2),main=hot?'#c42d5e':'#138c9b',light=hot?'#ff637c':'#44e0d8',glow=hot?'#ffde66':'#9cfcff';
  // Eight animated tentacles curling around the base.
  for(const d of sides){
   for(let i=0;i<3;i++){
    const a=d*(11+i*7),wiggle=round(sin(t*5+i*1.6+d)*3);
    line(d*6,-10,a,-16+i*4+wiggle,k,6);line(d*6,-10,a,-16+i*4+wiggle,main,4);
    line(a,-16+i*4+wiggle,a+d*6,-22+i*5-wiggle,k,5);line(a,-16+i*4+wiggle,a+d*6,-22+i*5-wiggle,light,3);
    dot(a,-15+i*4+wiggle,gold);dot(a+d*4,-20+i*5-wiggle,gold)
   }
  }
  // Surfboard in left tentacle, umbrella in right tentacle!
  at(-23,-22+bob,()=>{
   oval(0,0,5,13,k);oval(0,0,4,12,gold);box(-1,-10,2,20,red)
  });
  at(24,-25-bob,()=>{
   box(-1,-4,3,16,k);oval(0,-6,10,5,k);oval(0,-7,9,4,coral);box(-6,-8,4,3,w);box(2,-8,4,3,w)
  });
  // Huge bulbous kraken head + fierce eyes + red lifeguard visor + whistle.
  at(0,bob,()=>{
   disk(0,-25,18,16,main);oval(-2,-27,15,13,light);oval(-4,-32,9,5,glow);
   for(const d of sides){
    disk(d*7,-22,5,5,hi);oval(d*7,-22,3,4,k);box(d*7-1,-24,2,2,hot?gold:ICE);
    line(d*3,-27,d*12,-29,k,2)
   }
   // Red lifeguard visor with seventh-note emblem.
   plate(-15,-37,31,7,red,2);box(-12,-36,24,2,coral);
   plate(-18,-32,37,4,'#9e213e',1);box(-15,-32,31,1,hi);
   oval(0,-34,4,4,navy);box(0,-36,1,4,gold);box(1,-36,2,1,gold);
   // Gold lifeguard whistle hanging at the front.
   line(-6,-14,0,-9,w);line(6,-14,0,-9,w);plate(-4,-11,9,5,gold,1);dot(2,-9,hi);
   // Surf foam at waterline.
   for(let x=-22;x<=18;x+=6)oval(x,-2,4,2,x%12?ICE:w);
   if(hot||sin(t*4)>.4)shine(12,-38,glow,3)
  })
 }
 Object.assign(foeArt,{shark,urchin,bucket,pelican,kraken})
})();
