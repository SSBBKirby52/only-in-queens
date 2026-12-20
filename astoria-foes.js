'use strict';
// Astoria enemies & Boss 7 (The Hell Gate Colossus).
(()=>{
 const k=INK,w=MILK,hi='#ffffff',gold=GOLD,ice=ICE,rose=ROSE,sides=[-1,1];
 function disk(x,y,a,b,c){oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 function plate(x,y,a,b,c,r=2){cut(x,y,a,b,k,r);cut(x+1,y+1,a-2,b-2,c,max(0,r-1))}
 function gyro(t,stride){
  const spin=round(sin(t*18)*2),bob=round(sin(t*7));
  for(const d of sides){
   const fx=d*5+round(stride*3*d),up=max(0,round(d*stride*3));
   plate(fx-4,-5-up,8,5,'#2980d9',1);box(fx-3,-2-up,6,1,w)
  }
  at(0,bob,()=>{
   // Metal rotisserie spike + sizzling stacked gyro cone!
   box(-1,-38,3,34,k);box(0,-37,1,32,'#c7d4e6');
   poly(k,-13,-28,13,-28,9,-7,-9,-7);
   poly('#9c5236',-12,-27,12,-27,8,-8,-8,-8);
   for(let j=-25;j<=-10;j+=4)box(-10+abs(j+25)/5,j,20-abs(j+25)/2.5,2,j%8?'#c77548':'#783928');
   // Golden pita shield on left & tzatziki swirl cap!
   disk(-13,-17,6,8,'#f2ce85');oval(-13,-17,4,6,'#ffe7ab');
   disk(0,-29,11,4,w);oval(0,-30,8,2,'#52c46b');
   // Fiery competitive eyes!
   for(const d of sides){box(d*4-2+spin,-22,4,4,k);dot(d*4-1+spin,-21,gold)}
   box(-4+spin,-15,8,2,k)
  })
 }
 function reelghost(t,stride){
  const hover=round(sin(t*4)*3);
  at(0,-6-hover,()=>{
   // Flowing 35mm celluloid filmstrip cape!
   for(const d of sides){
    poly(k,d*8,-20,d*20,-8+round(sin(t*6+d)*3),d*14,2,d*6,-10);
    poly('#252a45',d*9,-19,d*18,-9+round(sin(t*6+d)*3),d*13,0,d*7,-11);
    dot(d*14,-11,gold);dot(d*12,-5,gold)
   }
   // Glowing silver 35mm movie reel head!
   oval(0,-22,19,19,'#7af2ff28');
   disk(0,-22,15,15,'#8d9bb5');oval(0,-22,13,13,'#c7d4e6');
   for(let i=0;i<5;i++){
    const ang=t*4+i*Math.PI*2/5;
    disk(round(cos(ang)*7),-22+round(sin(ang)*7),3,3,'#202642')
   }
   disk(0,-22,5,5,'#191d38');
   for(const d of sides){box(d*4-1,-24,3,3,ice);dot(d*4,-23,hi)}
  })
 }
 function piano(t,stride){
  const chomp=round(abs(sin(t*6))*4),bob=round(stride*1.5);
  for(const d of sides){
   box(d*9-2,-9,4,9,k);box(d*9-1,-8,2,7,'#383e5e')
  }
  at(bob,0,()=>{
   // Glossy ebony Steinway Grand Piano body!
   plate(-16,-25,33,18,'#1c1f36',4);box(-14,-23,29,14,'#2f3559');
   // Prop-open hinged lid snapping up & down!
   poly(k,-16,-24,16,-24,14,-35-chomp,-10,-28-chomp);
   poly('#2a2f52',-15,-24,14,-24,12,-33-chomp,-9,-27-chomp);
   box(-12,-24,24,2,gold);
   // Snapping ivory & ebony piano keys!
   frame(-14,-15,28,7,k,hi);
   for(let i=-12;i<=10;i+=4)box(i,-14,2,4,k);
   // Glowing eyes peeking under the lid!
   for(const d of sides){box(d*5-2,-28-chomp/2,4,3,gold);dot(d*5-1,-27-chomp/2,k)}
   staffNote(17,-34+round(sin(t*5)*3),1,gold)
  })
 }
 function amphora(t,stride){
  for(const d of sides){
   const fx=d*6+round(stride*2*d),up=max(0,round(d*stride*2));
   plate(fx-4,-5-up,8,5,'#8c4a2e',1)
  }
  // Classic terracotta & black-figure Greek amphora warrior!
  disk(0,-17,13,13,'#c9633e');oval(0,-17,11,11,'#e67e4c');
  // Black Greek key band around belly!
  box(-11,-18,22,5,k);
  for(let i=-9;i<=9;i+=4)box(i,-17,2,3,gold);
  // Twin curved pottery handles!
  for(const d of sides){
   oval(d*14,-24,4,6,k);oval(d*14,-24,2,4,'#c9633e')
  }
  // Bronze Corinthian helmet crest & spear!
  plate(-8,-33,17,10,'#d99c3c',3);box(-6,-31,13,6,'#ffda78');
  poly(k,-2,-41,8,-37,5,-32,-6,-33);poly('#d93842',-1,-40,6,-36,4,-33,-5,-33);
  for(const d of sides){box(d*3-1,-29,3,3,k);dot(d*3,-28,ice)}
  line(16,-38,16,-4,k,3);line(16,-37,16,-5,gold,1);poly(hi,14,-38,16,-44,18,-38)
 }
 function riveter(t,stride){
  const sway=round(stride*2);
  for(const d of sides){
   const fx=d*7+round(stride*2*d),up=max(0,round(d*stride*2));
   plate(fx-5,-6-up,10,6,'#8a2230',1)
  }
  at(sway,0,()=>{
   // Heavy crimson Hell Gate I-beam torso with steel rivets!
   plate(-14,-30,29,24,'#b82e38',3);box(-12,-28,25,20,'#d9424b');
   for(const rx of [-10,9])for(const ry of [-26,-12])dot(rx,ry,gold);
   // Glowing forge core in chest!
   disk(0,-19,6,6,'#ff9a2e');oval(0,-19,4,4,'#fff299');
   // Rivet-gun arms!
   for(const d of sides){
    plate(d*17-4,-24+round(sin(t*12+d)*2),8,14,'#596580',2);
    box(d*17-2,-11,4,3,gold)
   }
   // Iron dome visor head!
   plate(-9,-39,19,10,'#8f2432',3);box(-7,-36,15,4,k);box(-6,-35,13,2,ice)
  })
 }
 function hellgate(t,stride,hot){
  const pulse=round(sin(t*(hot?11:4.5))*2),crimson=hot?'#ff364c':'#c9323e',glow=hot?'#fff59e':ice;
  // Towering crimson Hell Gate steel arch rising behind its shoulders!
  for(let i=-24;i<=24;i+=4){
   const ay=-34-round(cos(i/24*Math.PI/2)*24)+pulse;
   box(i-2,ay,5,6,k);box(i-1,ay+1,3,4,crimson);dot(i,ay+1,'#ff8a8a')
  }
  // Twin granite bridge-pylon shoulders!
  for(const d of sides){
   const sx=d*20;
   plate(sx-7,-44+pulse,14,28,'#7c859c',2);box(sx-5,-42+pulse,10,24,'#a3aec4');
   box(sx-6,-45+pulse,12,3,gold);
   if(sin(t*(hot?16:6)+d)>0)shine(sx,-48+pulse,glow,3)
  }
  // Massive crimson girder legs.
  for(const d of sides){
   plate(d*8-5,-15,10,15,'#8f2230',2);box(d*8-3,-13,6,11,crimson);
   plate(d*9-6,-4,12,5,'#454e69',1)
  }
  at(0,pulse,()=>{
   // Armored dynamo torso + blazing 10th chime note!
   plate(-14,-39,29,27,'#9e2534',3);box(-12,-37,25,23,crimson);
   disk(0,-26,9,9,'#18203d');oval(0,-26,7,7,hot?'#ff7542':'#2994c9');oval(0,-26,4,4,glow);
   staffNote(-2,-30,1,hi);if(hot||sin(t*5)>.2)shine(0,-26,gold,4);
   // Twin glowing steel-girder gauntlets!
   for(const d of sides){
    plate(d*19-5,-22,10,14,'#606c8a',2);box(d*19-3,-20,6,10,'#98a6c4');dot(d*19,-14,glow)
   }
   // Crowned iron bridge-keeper head!
   plate(-10,-52,21,14,'#7a1c2b',3);box(-8,-50,17,10,crimson);
   box(-8,-46,17,4,k);box(-7,-45,15,2,glow);
   for(let x=-5;x<=5;x+=5)dot(x,-45,hi)
  })
 }
 Object.assign(foeArt,{gyro,reelghost,piano,amphora,riveter,hellgate})
})();
