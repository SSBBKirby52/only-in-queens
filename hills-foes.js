'use strict';
// Forest Hills enemies and Boss 6 (The Headliner at Forest Hills Stadium).
(()=>{
 const k=INK,w=MILK,hi='#ffffff',gold=GOLD,ice=ICE,rose=ROSE,sides=[-1,1];
 function disk(x,y,a,b,c){oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 function plate(x,y,a,b,c,r=2){cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))}
 function espresso(t,stride){
  const jitter=round(sin(t*22))*1.5,bob=round(sin(t*8));
  // Jittery sneakers!
  for(const d of sides){
   const fx=d*5+round(stride*3*d),up=max(0,round(d*stride*3));
   plate(fx-4,-5-up,8,5,'#e04850',1);box(fx-3,-2-up,6,1,w)
  }
  at(jitter,bob,()=>{
   // Takeaway espresso cup body + Austin St cardboard sleeve!
   poly(k,-11,-27,11,-27,8,-5,-8,-5);
   poly(w,-10,-26,10,-26,7,-6,-7,-6);
   poly('#c9864c',-9,-20,9,-20,8,-11,-8,-11);
   box(-7,-18,14,1,'#7d482b');box(-6,-13,12,1,'#7d482b');
   // Sippy dome lid + rising caffeinated steam wisps!
   plate(-13,-31,27,5,'#2a243d',2);box(-11,-30,23,2,'#504a6b');
   for(let i=-1;i<=1;i++){
    const sy=-34-mod(round(t*18+i*7),10);
    oval(i*5+round(sin(t*6+i)*2),sy,2,2,'#ffffffaa')
   }
   // Wild wide-open eyes & lightning grin!
   for(const d of sides){
    disk(d*4,-23,4,4,hi);dot(d*4,-23,k);dot(d*4-1,-24,gold)
   }
   line(-4,-16,0,-14,k,2);line(0,-14,4,-16,k,2)
  })
 }
 function gargoyle(t,stride){
  const hover=round(sin(t*4)*2),flap=round(sin(t*8)*2);
  at(0,-4-hover,()=>{
   // Bat-like stone wings.
   for(const d of sides){
    poly(k,d*7,-22,d*22,-32+flap,d*20,-14+flap,d*7,-12);
    poly('#6e788f',d*8,-21,d*20,-29+flap,d*18,-15+flap,d*8,-13);
    line(d*10,-20,d*18,-22+flap,'#a2aec4',2)
   }
   // Mossy carved Tudor stone body + fancy red bowtie!
   plate(-10,-24,21,18,'#7c869c',4);box(-8,-22,17,12,'#9ba6bd');
   oval(-7,-22,4,2,'#469e5c');oval(6,-12,4,2,'#469e5c');
   poly(k,-6,-15,0,-12,6,-15,6,-9,0,-12,-6,-9);
   poly('#d63b47',-5,-14,0,-12,5,-14,5,-10,0,-12,-5,-10);dot(0,-12,gold);
   // Stone horns & glowing amber eyes.
   for(const d of sides){poly(k,d*4,-33,d*10,-42,d*10,-31);poly('#606980',d*5,-33,d*9,-39,d*9,-32)}
   disk(0,-29,10,7,'#8590a6');oval(0,-30,8,5,'#adb8cf');
   for(const d of sides){box(d*4-2,-31,4,3,k);box(d*4-1,-30,2,1,gold)}
   box(-4,-25,9,2,k)
  })
 }
 function viper(t,stride){
  const sway=round(sin(t*6)*2);
  // Coiled neon Wimbledon tennis-ball serpent!
  disk(0,-6,13,5,'#9ee638');oval(0,-7,11,3,'#c8ff59');
  disk(sway,-13,10,5,'#87cf2b');oval(sway,-14,8,3,'#c8ff59');
  // White curved tennis ball seam!
  line(-8,-6,8,-6,w,2);
  at(sway,0,()=>{
   // Vintage wooden tennis racket held upright!
   at(13,-16+round(sin(t*8)*2),()=>{
    box(-1,0,3,11,k);box(0,1,1,9,'#c78548');
    oval(0,-8,6,8,k);oval(0,-8,5,7,'#c78548');oval(0,-8,3,5,'#324261');
    for(let i=-2;i<=2;i+=2)line(i,-12,i,-4,w,1);
    for(let j=-11;j<=-5;j+=3)line(-3,j,3,j,w,1)
   });
   // Snake hood, red sweatband & fangs!
   disk(0,-25,11,8,'#9ee638');oval(0,-26,9,6,'#c8ff59');
   box(-10,-30,21,3,k);box(-9,-29,19,2,'#e0404c');box(-5,-29,11,1,w);
   for(const d of sides){box(d*4-1,-26,3,3,k);dot(d*4,-25,gold)}
   box(-3,-21,7,2,k);dot(-2,-20,hi);dot(2,-20,hi)
  })
 }
 function vinyl(t,stride){
  const hover=round(sin(t*4)*3);
  at(0,-6-hover,()=>{
   // Glowing sonic aura behind the floating LP!
   oval(0,-18,19,19,'#ff639228');
   // Spinning 12-inch vinyl record!
   disk(0,-18,16,16,'#1f2136');
   oval(0,-18,13,13,'#323757');oval(0,-18,11,11,'#1f2136');
   // Rotating specular groove sheen!
   const ang=t*5;
   line(cos(ang)*7,-18+sin(ang)*7,cos(ang)*14,-18+sin(ang)*14,'#8ce8ff88',2);
   line(-cos(ang)*7,-18-sin(ang)*7,-cos(ang)*14,-18-sin(ang)*14,'#ff82b888',2);
   // Retro coral center label + expressive ghost eyes!
   disk(0,-18,7,7,'#f0526b');oval(0,-18,2,2,k);
   for(const d of sides){box(d*5-2,-23,4,4,k);box(d*5-1,-22,2,2,gold)}
   // Floating music notes orbiting!
   staffNote(-17,-26+round(sin(t*5)*3),1,ice);
   staffNote(15,-12+round(cos(t*5)*3),1,gold)
  })
 }
 function bistro(t,stride){
  const wobble=round(stride*1.5);
  for(const d of sides){
   const fx=d*7+round(stride*2*d),up=max(0,round(d*stride*2));
   plate(fx-5,-5-up,10,5,'#6b3536',1)
  }
  at(wobble,0,()=>{
   // Three-tier Austin Street Red Velvet & Frosting Pastry Golem!
   plate(-15,-17,31,13,'#9e2a3d',3);box(-13,-16,27,3,w);box(-13,-11,27,2,'#d9485b');
   plate(-12,-28,25,12,'#b83246',3);box(-10,-27,21,3,w);box(-10,-22,21,2,'#ff7a8a');
   plate(-8,-36,17,9,'#fff4db',3);box(-6,-35,13,3,hi);
   // Giant cherry & sparkler on top!
   disk(0,-39,4,4,'#e82c42');dot(-1,-40,hi);
   line(0,-43,4,-47,k,1);
   // Frosting fists & grumpy eyes!
   for(const d of sides){disk(d*17,-18,5,5,w);oval(d*17,-19,3,3,'#ffe0e8')}
   for(const d of sides){box(d*4-2,-24,4,4,k);dot(d*4-1,-23,gold)}
   box(-5,-18,11,2,k)
  })
 }
 function headliner(t,stride,hot){
  const pulse=round(sin(t*(hot?10:4.5))*2),neon=hot?'#ff4a7e':'#4ce8e0',trim=hot?'#ffe36e':'#ff75a0';
  // Twin towering Marshall-style speaker stacks as shoulders!
  for(const d of sides){
   const sx=d*19;
   plate(sx-8,-42+pulse,16,28,'#21253d',2);box(sx-6,-40+pulse,12,24,'#343b5c');
   for(const sy of [-34,-22]){
    const rad=4+(sin(t*(hot?16:7)+sy)>.2?1:0);
    disk(sx,sy+pulse,rad,rad,'#15182b');oval(sx,sy+pulse,rad-1,rad-1,neon);dot(sx,sy+pulse,hi)
   }
   box(sx-6,-41+pulse,12,2,gold)
  }
  // Sturdy stage-truss legs.
  for(const d of sides){
   plate(d*7-4,-14,8,14,'#38405e',1);box(d*7-2,-12,4,10,'#6c7a9c');
   plate(d*8-5,-4,10,5,hot?'#c92a4c':'#23528c',1)
  }
  at(0,pulse,()=>{
   // Amp-Titan torso with live animated equalizer chest + blazing 9th chime note!
   plate(-13,-38,27,26,'#1f233b',3);box(-11,-36,23,22,'#2c3357');
   for(let i=0;i<5;i++){
    const bh=4+round(abs(sin(t*(hot?12:5)+i*1.1))*12);
    box(-9+i*4,-18-bh,3,bh,i===2?gold:i%2?neon:trim)
   }
   // Radiant 9th chime note on chest!
   staffNote(-2,-35,1,hi);if(hot||sin(t*5)>.2)shine(0,-31,gold,3);
   // Blazing Microphone / Tennis-Racket Staff in right hand!
   line(13,-24,25,-48,k,4);line(13,-24,25,-48,gold,2);
   disk(26,-50,5,5,neon);oval(26,-50,3,3,hi);if(sin(t*7)>0)shine(26,-50,gold,3);
   // Crowned spotlight visor head!
   plate(-10,-52,21,15,'#252a47',3);box(-8,-50,17,11,'#3b446e');
   // Neon shades visor!
   box(-9,-47,19,5,k);box(-8,-46,17,3,hot?'#ff3d6e':ice);
   for(let x=-6;x<=6;x+=4)dot(x,-45,hi);
   // Twin stadium floodlight horns!
   for(const d of sides){
    poly(k,d*6,-52,d*12,-58,d*11,-48);poly(gold,d*7,-52,d*11,-56,d*10,-49)
   }
  })
 }
 Object.assign(foeArt,{espresso,gargoyle,viper,vinyl,bistro,headliner})
})();
