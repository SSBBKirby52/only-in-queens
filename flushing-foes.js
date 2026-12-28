'use strict';
// Flushing enemies & Final Boss: The Unisphere.
(()=>{
 const k=INK,w=MILK,hi='#ffffff',gold=GOLD,ice=ICE,rose=ROSE,sides=[-1,1];
 function disk(x,y,a,b,c){oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 function plate(x,y,a,b,c,r=2){cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))}
 function dumpling(t,stride){
  const bob=round(sin(t*6)*2);
  // Steaming woven bamboo basket + fiery cute dumpling dragon!
  plate(-14,-13,29,11,'#c7914a',3);box(-12,-11,25,3,'#e8ba74');
  for(let i=-10;i<=10;i+=5)box(i,-11,1,7,'#8c5a2b');
  at(0,bob,()=>{
   // Fluffy white soup-dumpling dragon body & pleated crest!
   disk(0,-22,13,11,'#fff2d6');oval(-2,-24,9,7,hi);
   poly(k,-6,-33,0,-38,6,-33);poly(gold,-4,-33,0,-36,4,-33);
   // Little crimson dragon wings & whiskers!
   for(const d of sides){
    poly(k,d*11,-22,d*20,-29+round(stride*3),d*17,-16,d*10,-16);
    poly('#d93842',d*12,-22,d*18,-27+round(stride*3),d*16,-17,d*11,-17);
    box(d*4-2,-24,4,3,k);dot(d*4-1,-23,gold)
   }
   box(-3,-18,6,2,'#d93842');
   // Steam puffs rising!
   for(let i=0;i<3;i++)oval(-8+i*8,-37-mod(round(t*14+i*5),9),3,2,'#ffffffaa')
  })
 }
 function boba(t,stride){
  const squish=round(sin(t*7)*2);
  // Giant translucent milk-tea cup slime with bouncing tapioca pearls!
  poly(k,-13,-31,13,-31,10,-2-squish,-10,-2-squish);
  poly('#d49a6a',-12,-30,12,-30,9,-3-squish,-9,-3-squish);
  poly('#f2cba2',-10,-28,10,-28,8,-14,-8,-14);
  // Bouncing dark tapioca pearls at the bottom!
  for(const [px,py] of [[-6,-7],[0,-6],[6,-7],[-3,-11],[4,-11]]){
   disk(px,py+round(sin(t*8+px)),3,3,'#24192b');dot(px-1,py-1,w)
  }
  // Domed clear lid & oversized neon-pink boba straw!
  oval(0,-31,13,5,k);oval(0,-31,12,4,'#d6f4ff');
  line(3,-32,8,-45,k,5);line(3,-32,8,-45,'#ff6399',3);
  for(const d of sides){box(d*4-2,-22,4,4,k);dot(d*4-1,-21,hi)}
  box(-3,-16,6,2,k)
 }
 function homerun(t,stride){
  const pop=round(abs(sin(t*5))*4);
  // Classic giant black Mets top hat base!
  frame(-16,-11,33,10,k,'#222842',2);box(-18,-3,37,3,k);box(-14,-9,29,3,'#ff7024');
  at(0,-pop,()=>{
   // Giant gleaming red Home Run Apple popping out!
   disk(0,-23,15,13,'#d92638');oval(-4,-26,9,7,'#ff6e6e');
   box(-1,-39,3,6,'#5c3322');
   poly(k,1,-36,10,-41,9,-33,2,-33);poly('#3ca856',2,-36,9,-39,8,-34,2,-34);
   // Bold blue-and-orange baseball eyes & grin!
   for(const d of sides){box(d*5-2,-26,4,4,k);dot(d*5-1,-25,gold)}
   box(-6,-18,12,3,k);box(-4,-17,8,1,hi)
  })
 }
 function neonsign(t,stride){
  const hover=round(sin(t*5)*3),flick=sin(t*14)>-.2;
  at(0,-6-hover,()=>{
   // Crackling Main Street neon marquee frame!
   plate(-17,-34,35,24,'#181c38',4);
   frame(-15,-32,31,20,flick?'#ff4f9a':'#7a2652','#22284d',2);
   frame(-12,-29,25,14,flick?ice:'#36688a','#141833',1);
   // Glowing neon eyes & lightning brow!
   for(const d of sides){box(d*5-2,-24,4,4,flick?gold:rose);dot(d*5-1,-23,hi)}
   box(-5,-18,10,2,flick?'#52ffb8':ice);
   // Electric dangling power cord tails!
   for(const d of sides)line(d*8,-10,d*12+round(sin(t*9+d)*3),0,flick?gold:ice,2)
  })
 }
 function fairdroid(t,stride){
  const bob=round(stride*2);
  for(const d of sides){
   const fx=d*6+round(stride*2*d),up=max(0,round(d*stride*2));
   plate(fx-4,-6-up,9,6,'#4b5c7d',1)
  }
  at(bob,0,()=>{
   // 1964 Space-Age chrome robot torso with World's Fair blue-and-orange trim!
   plate(-13,-29,27,23,'#8fa4bf',4);box(-11,-27,23,19,'#c7d9ed');
   disk(0,-18,6,6,'#1f62b5');oval(0,-18,4,4,ice);dot(-1,-19,hi);
   // Chrome rocket arms!
   for(const d of sides){
    plate(d*16-4,-24+round(sin(t*8+d)*2),8,13,'#6b7e9c',2);box(d*16-2,-13,4,3,'#ff7729')
   }
   // Retro dome helmet + antenna!
   disk(0,-34,10,8,'#a8bdd6');box(-7,-36,15,4,k);box(-6,-35,13,2,'#ff7729');
   box(-1,-46,2,5,k);oval(0,-47,3,3,gold)
  })
 }
 function unisphere(t,stride,hot){
  const pulse=round(sin(t*(hot?10:4))*2),steel=hot?'#dceeff':'#9bb2cc',core=hot?'#ff7542':ice;
  // Grand tripod fountain base!
  poly(k,-20,-1,20,-1,10,-15,-10,-15);poly('#6a7691',-18,-2,18,-2,9,-14,-9,-14);
  box(-14,-15,28,3,gold);
  // Three massive spinning stainless-steel orbital rings!
  for(const [tilt,col] of [[-.42,hot?gold:ice],[.42,hot?'#ff6399':w],[0,steel]]){
   for(let i=0;i<24;i++){
    const a=i*Math.PI/12+t*(hot?3.2:1.4),rx=cos(a)*32,ry=sin(a)*10;
    const px=round(rx*cos(tilt)-ry*sin(tilt)),py=-34+pulse+round(rx*sin(tilt)+ry*cos(tilt));
    box(px-1,py-1,3,3,k);dot(px,py,col)
   }
  }
  at(0,pulse,()=>{
   // Colossal Stainless-Steel Unisphere Globe!
   disk(0,-34,24,24,steel);oval(-4,-38,17,17,'#e8f4ff');
   // Latitude & longitude ribs!
   for(let ly=-48;ly<=-20;ly+=7){
    const lw=round(Math.sqrt(max(0,22*22-(ly+34)*(ly+34))));
    box(-lw,ly,lw*2,1,'#3a4c6e')
   }
   for(const dx of [-14,-5,5,14])line(dx*.4,-56,dx,-34,'#3a4c6e',1);
   // Blazing 11th Master Chime Note & Radiant Core!
   disk(0,-34,10,10,'#171e3d');oval(0,-34,8,8,core);oval(0,-34,5,5,hot?'#fff7a8':hi);
   staffNote(-2,-38,1,k);staffNote(-2,-39,1,gold);
   // Crowned glowing eyes & orbiting starlights!
   for(const d of sides){
    box(d*9-2,-44,4,4,k);dot(d*9-1,-43,hot?gold:ice);
    if(sin(t*(hot?14:5)+d)>0)shine(d*28,-34-d*12,hot?gold:ice,3)
   }
   if(hot||sin(t*5)>.2)shine(0,-61,gold,4)
  })
 }
 Object.assign(foeArt,{dumpling,boba,homerun,neonsign,fairdroid,unisphere})
})();
