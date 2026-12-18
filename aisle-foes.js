'use strict';
const storeKinds=['waffle','snow','frank','broc','cobra','milk','king'];
function iceShard(x,y,w,h,dark=false){
 poly(INK,x-w-1,y-h*.57,x,y-h-2,x+w+1,y-h*.62,x+w,y,x-w,y);
 poly(dark?'#3474d0':'#68cbfb',x-w,y-h*.56,x,y-h,x+w,y-h*.6,x+w-1,y-1,x-w+1,y-1);
 poly('#c1fbff',x-w,y-h*.56,x,y-h,x,y-2,x-w+1,y-1);
 line(x-w+1,y-h*.55,x,y-h+1,MILK);line(x,y-h*.46,x+w-1,y-h*.6,ICE)
}
Object.assign(foeArt,(()=>{
 const k=INK,cream='#fff4cb',honey='#aa4424',red='#d63c4c',sides=[-1,1];
 function disk(x,y,w,h,c){oval(x,y,w,h,k);oval(x,y,w-1,h-1,c)}
 function tile(x,y,w,h,c){cut(x,y,w,h,k,2);cut(x+1,y+1,w-2,h-2,c,2)}
 function waffle(t){
  const s=round(1.5*sin(t*3));
  at(0,s,()=>{
   for(const d of sides){
    const y=-18+2*d*sin(t*6);line(d*12,-22,d*17,y,k,2);
    disk(18*d,y,3,3,cream);box(18*d-1,y-4,2,4,cream)
   }
   cut(-15,-33,31,26,k,5);cut(-14,-32,29,24,'#a9472a',4);
   cut(-13,-32,27,22,'#ffce66',4);cut(-12,-31,25,20,'#f89c38',3);
   for(let a=-11;a<=10;a+=5)for(let b=-30;b<=-13;b+=5){
    box(a,b,4,4,'#ffe284');box(a,b,3,3,'#c65523');box(a+1,b+1,2,2,'#ea7721')
   }
   for(let i=0;i<5;i++){
    const a=-10+5*i,b=round(3+2*sin(i*2+t*4));
    box(a-1,-31,4,b,honey);box(a,-31,2,b,'#f56c1d');oval(a,-31+b,1,1,honey)
   }
   cut(-11,-32,23,4,honey,1);box(-9,-32,17,1,'#fc9834');
   for(let i=0;i<3;i++){
    const a=[-11,9,6][i],v=round(mod(t*6+5*i,9));
    box(a,-14,3,6,honey);oval(a+1,-8,1,2,honey);dot(a,-9,GOLD);
    if(i!==2){oval(a+1,-7+v,1,1,honey);dot(a+1,-7+v,GOLD)}
   }
   for(const d of sides){
    const a=d*6;disk(a,-21,4,5,MILK);oval(a+1,-20,2,3,k);dot(a,-21,MILK)
   }
   cut(-4,-17,9,5,k,2);box(-2,-14,5,2,'#ff8097');dot(-1,-14,MILK);
   tile(-6,-36,12,6,'#ffcd33');box(-4,-35,9,2,'#fff9a6')
  })
 }
 function snow(t,stride){
  for(const d of sides){
   const x=d*17,y=-18+round(stride*d*3);line(7*d,-11,x,y,k,3);line(7*d,-11,x,y,'#7ee2f7');
   iceShard(x,y+3,3,10,true);iceShard(x+d*4,y+3,2,6)
  }
  for(const [w,h,v] of [[13,9,-8],[10,7,-18],[10,8,-27]]){
   disk(0,v,w,h,'#478eda');oval(-1,v-1,w-2,h-2,'#90e3fc');
   poly('#d8feff',1-w,v,-3,v-h+1,3,v-h+1,-4,v+h-2);
   box(4,v+1,3,2,'#58b4f6')
  }
  for(const y of [-6,-11,-16])oval(0,y,1,1,'#304286');
  tile(-10,-21,21,5,'#d43862');box(-7,-20,13,1,'#ff8b84');box(5,-18,5,10,k);box(6,-18,3,9,'#ff6363');box(6,-13,3,1,GOLD);
  for(const d of sides){box(4*d-1,-28,3,2,k);dot(4*d,-26,k);dot(4*d,-23,k)}
  poly('#d05c33',-1,-26,10,-23,-1,-22);line(0,-25,6,-24,'#ffbe57');
  iceShard(-4,-32,3,5);iceShard(2,-32,3,7,true);iceShard(7,-31,2,4);
  if(sin(t*3)>.1)shine(-7,-12,MILK,3)
 }
 function frank(t,stride){
  const y=round(sin(t*7)*2);
  for(const d of [3,2])line(-13,-10,-22,-17+y,d===3?k:'#aa392b',d);
  for(let i=0;i<4;i++){
   const x=[-14,-8,7,13][i],v=i%2?stride:-stride;
   tile(x+round(v*2),-8,6,9-round(abs(v*3)),'#b85331')
  }
  cut(-19,-18,37,14,k,6);cut(-18,-17,35,11,'#ef5550',5);box(-14,-16,22,2,'#ff9482');
  cut(-18,-14,34,11,k,5);cut(-17,-13,32,9,'#cf6b37',4);cut(-16,-13,30,7,'#ffc66a',3);
  for(let i=0;i<7;i++){
   const a=-15+4*i,b=i%2?-14:-17;line(a,b,a+4,i%2?-17:-14,'#ffda35',2);
   if(i%2)box(a,-10,2,1,cream)
  }
  at(13,-20+round(y*.6),()=>{
   disk(0,0,8,8,'#cc5e34');oval(1,-1,6,6,'#eb8448');disk(-6,2,4,8,'#762c31');
   oval(-7,0,2,5,'#984437');disk(4,3,6,4,'#ffb674');oval(9,1,2,2,k);dot(9,0,MILK);
   oval(2,-2,2,3,k);dot(2,-3,MILK);box(0,-6,4,1,k);
   line(2,5,6,5,k);box(3,6,3,3,'#ff6d85');dot(5,7,MILK)
  })
 }
 function broc(t,stride){
  for(const d of sides){
   const v=round(stride*2*d),a=round(2*sin(t*3+d));
   tile(d*5-3,-11,7,11-v,'#78b03e');tile(d*5-4,-4-v,9,5,'#488048');
   line(5*d,-14,14*d,-11+a,k,4);line(6*d,-13,14*d,-10+a,'#74b43c',2);disk(15*d,-10+a,4,4,'#b4da50')
  }
  tile(-8,-25,17,19,'#62a23f');cut(-5,-24,10,17,'#d4e875',2);
  for(let x=-5;x<=5;x+=5)line(x,-10,x,-7,'#80bd41');
  for(const [x,v,w] of [[-10,-24,7],[10,-25,7],[-6,-29,7],[6,-29,7],[0,-31,7]]){
   disk(x,v,w,w-1,'#145c41');oval(x,v-2,5,3,'#2e9644');oval(x-1,v-3,3,2,'#77ce43');
   for(let i=0;i<4;i++)dot(x-3+i*2,v-3+i%2,'#b7ea56')
  }
  box(-8,-20,17,4,k);box(-6,-19,4,1,ICE);dot(4,-19,MILK);
  line(-2,-14,3,-15,k);box(3,-11,5,3,MILK);box(4,-10,2,1,red)
 }
 function cobra(t,stride){
  for(let i=0;i<3;i++){
   const a=round(sin(t*4+i)*2);
   tile(-16+i*3+a,-7-i*5,33-6*i,8,'#efc894');
   box(-14+i*3+a,-6-i*5,28-6*i,3,MILK);
   for(let j=0;j<5;j++)box(-11+i*2+a+j*4,-6-i*5,j%2+1,4,'#5f4058')
  }
  const x=round(3*sin(t*3)+stride);
  line(-1,-11,x-2,-23,k,7);line(0,-11,x-1,-22,cream,5);
  at(x,-25,()=>{
   for(const d of sides){
    poly(k,0,12,13*d,5,12*d,-6,6*d,-9,0,-4);
    poly('#fd7694',0,10,12*d,4,11*d,-5,6*d,-7,0,-3);
    box(d*9-1,-3,2,6,cream)
   }
   tile(-8,-8,17,14,cream);box(-6,-7,13,3,red);
   for(const d of sides){oval(d*4,0,2,2,'#64365b');box(d*4,-1,1,3,k);dot(d*4,-1,MILK);box(d*3,5,1,2,MILK)}
   line(0,4,0,10,red);line(0,9,2,11,red);line(0,9,-2,11,red)
  })
 }
 function milk(t,stride){
  const u=round(sin(t*4)*2);
  for(const d of sides){
   line(7*d,-10,14*d,-16+u*d,k,3);disk(15*d,-15+u*d,3,3,cream);
   tile(d*5-4,-6,10,6-round(stride*d*2),'#cd4377')
  }
  tile(-11,-27,23,23,'#72b5de');box(-9,-26,14,20,MILK);box(6,-26,4,20,'#4b6ac3');
  poly(k,-11,-27,-6,-34,6,-34,11,-27);poly('#75bcf2',-9,-27,-5,-33,5,-33,9,-27);
  tile(-6,-37,13,5,'#ff669b');box(-9,-14,14,7,'#2b72b9');
  for(const j of [-7,-1]){oval(j,-21,2,3,k);dot(j+1,-22,MILK)}
  oval(-4,-16,2,2,'#502d5e');box(-6,-11,9,1,ICE);box(-2,-13,1,5,ICE);
  for(let i=0;i<3;i++)oval(11+3*i,-30+round(3*sin(i+t*5)),1+i%2,2,'#c5f355')
 }
 function king(t,stride,hot){
  const neon=hot?'#ff356b':'#50f2d5',shell=hot?'#d94069':'#7050a0',edge=hot?'#fff185':'#d5abfb';
  for(const d of sides){
   const v=-20+round(2*sin(t*4+d));
   // Accordion receipt arms.
   for(let i=0;i<6;i++){
    const a=d*(12+2*i),y=v+round(sin(i*1.4+t*4)*3);
    tile(a-2,y-3,6,10,cream);box(a-1,y,3,1,'#755270')
   }
   tile(23*d-5,v-6,11,12,shell);tile(23*d-4,v-5,9,6,neon);
   box(23*d-3,v-3,7,2,MILK);box(23*d-2,v+2,5,3,k)
  }
  cut(-18,-14,37,14,k,3);box(-16,-13,33,10,'#544475');
  for(let i=-14;i<15;i+=4)box(i,-7,2,4,'#1d1f44');
  tile(-17,-17,35,9,'#ad90c4');box(-14,-15,29,4,k);box(-12,-14,25,1,'#ff3e63');
  for(let i=-10;i<=10;i+=4)poly(cream,i,-15,i+3,-15,i+1,-12);
  tile(-15,-34,31,19,shell);box(-13,-33,27,2,edge);tile(-13,-31,27,14,'#162340');
  for(const d of sides){
   const x=d*6;
   poly(neon,x-4,-25-d*2,x+4,-25+d*2,x+2,-21,x-2,-21);box(x-1,-24,2,3,k);
   box(x-2,-26-d,3,1,MILK)
  }
  tile(-9,-37,19,6,'#ec8b29');
  poly(k,-11,-33,-13,-43,-5,-38,0,-45,5,-38,13,-43,10,-33);
  poly(GOLD,-9,-34,-11,-41,-4,-36,0,-43,4,-36,11,-41,9,-34);
  oval(0,-36,2,2,red);dot(-1,-37,MILK);
  for(const d of sides)shine(12*d,-41,'#fff499',2);
  tile(-5,-8,11,10,cream);for(let i=-3;i<4;i+=2)box(i,-6,1,5,k);
  if(hot)for(const d of sides)line(d*23,-13,d*28,-4,'#ff3c67',1)
 }
 return {waffle,snow,frank,broc,cobra,milk,king}
})())
