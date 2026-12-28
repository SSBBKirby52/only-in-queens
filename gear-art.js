'use strict';
// Small catalogue illustrations also stock the shop windows and tag the slots.
const gearShapes={
 staff:'...........kkk. ..........khhhk .........khbbhk ........khbbk.. .......khbbk... ......khbbk.... .....khbbk..... ....khbbk...... ...khbbk....... ..khbbk........ .kssbk......... ksssk.......... .kkk........... ............... ...............',
 guitar:'...........kk.. ..........khhk. .........khhk.. ........khbk... .......khbk.... ...kkkkhbk..... ..khbbbbk...... .khhbwwbbk..... .khbbwwbbk..... kbbbbbbbsk..... khbbbbbssk..... kbbbbbsssk..... .kssssssk...... ..kkkkkk....... ...............',
 lantern:'.....kkkkk..... ....khkkkhk.... ....kbk.ksk.... ...kkkkkkkkk... ..khhhhhhhbsk.. .kkkkkkkkkkkkk. ..kbskwwwksbk.. ..khkhwwwhkbk.. ..khkwwhwwkbk.. ..khkhwwwhkbk.. ..kbskhhhksbk.. .kkkkkkkkkkkkk. .khhhhhbbbbssk. ..kkkkkkkkkkk.. ......kbk......',
 shellstar:'......kkk...... ...kkkhwhkkk... .kkbhkhwhkhbkk. .khbhkhwhkhbhk. khbhhbhwhbhhbhk khwhhbwhwbhhwhk kbhwhbhwhbhwhbk .kbhwbhwhbwhbk. ..ksbhhwhhbsk.. ...ksbhhhbsk... ....kbsssbk.... ...kbhhhhbbk... ...kkkkkkkkk...',
 tidegem:'.......k....... ......khk...... .....khwhk..... ....khhwhbk.... ...khwhwhbbk... ..khwhhwhbbsk.. .khwhbhwhbbssk. kkkkkkkkkkkkkkk .khhbbbwbssssk. ..khhbbwbsssk.. ...khhbwbssk... ....khhwbsk.... .....khwsk..... ......khk...... .......k.......',
 solar:'.......k....... ...k..khk..k... ..khkkhhhkkhk.. ..khbhhhhhbhk.. ...kbhwwwbhk... ..kbhwhhhwhbk.. .khhwbhhhbwhhk. khhhwbhhhbwhhhk .khhwbhhhbwhhk. ..kbhwhhhwhbk.. ...kbhwwwbhk... ..khbhhhhhbhk.. ..khkkhhhkkhk.. ...k..khk..k... .......k.......',
 weapon:'............... .....kk.kk..... ..kkkhkkhhkk... .khhkhhkhkhhk.. .khbkbskbkbsk.. .kbbbbbbbbbsk.. .khhkkkbbbbsk.. .khbbbsksbbsk.. .kbbssskbbbsk.. ..ksbbbsssssk.. ...ksssssssk... ....kkkkkkk.... ............... ...............',
 pop:'.......k....... ......khk...... ......kwk...... .....khwhk..... .kkkkkhhbkkkkk. khwhhhbbbbbbhsk .khhbbbbbbbssk. ..khbkbbbkssk.. ...kbbbbbbsk... ...kbbbhbbsk... ...khbbksssk... ..khbsk.ksssk.. ..kskk...kksk.. ..kk.......kk..',
 bell:'......kkk...... .....kbhbk..... .....ksksk..... ....kkhhhkk.... ...khhwwhbbk... ..khwhhbbbbsk.. ..khhhbbbbssk.. ..khbbbbbbssk.. .khbbbbbbbsssk. kssbbbbbbsssssk khhhhhhhhhhhhbk .kkkkkkkkkkkkk. .....kshsk..... ......kkk......',
 reel:'.....kkkkk..... ...kkhhwhbkk... ..khwhkkkbbsk.. .khwhbkskbbbsk. .khbbbbbbbbssk. khbkkbbhbbkkbsk khbkskbhbkskbsk khbbkbbbbbkbssk .khbbbbbbbbssk. .kbbkkbbbkkssk. ..kbkskbksksk.. ...kkbsssbbkkk. .....kkkkkhhbsk ..........kkkkk',
 moon:'......kkkkk.... ....kkhbbk..... ...khwhbk...... ..khwhbk...h... .khhhbk...hwh.. .khhbbk....h... .khbbbk........ .khbbssk....... .kbbbssskk...k. ..kbbbbbsskkhk. ...kbbbsssssk.. ....kkbbsssk... ......kkkkk.... ...............',
 foot:'............... ..kkkkkkk...... ..khbbbbk...... ..khbbwwk...... ..khwwbbkk..... ..kbwwbwwkk.... ..kbbbbbbwwkk.. ..kssbbbbbbwwk. ..kssssbbkwwwk. .kwwwwwwwwwwwk. .krrrrrrrrrrrk. .kwwwwwwwwwwwk. ..kkkkkkkkkkk.. ...............',
 boots:'..kkkkkkk...... .khhhhhhhk..... .ksssssssk..... ..khbbbbk...... ..khbbbbk...... ..khbbbbk...... ..khbbbbkk..... ..khbbbbbbkkk.. ..kbbbbbbbbbhk. ..kssbbbbbbbbk. ..kssssssssssk. ..kkkkkkkkkkkk. ..kkk..kk..kk.. ...............',
 body:'....kk...kk.... ..kkbhkkkhbkk.. .kbhbshwhsbhbk. kbhbbbswsbbbbbk kbhkbbbsbbbkbsk kbhkbbbsbhhkbsk kbbkbbbsbbbkbsk kbbkbbbsbbbkbsk ksskbbbsbbbkssk kwwkbsssbsbkwwk .kkkbbbsbbbkkk. ...ksssssssk... ...khhhhhhhk... ....kkkkkkk....',
 head:'............... ......kkk...... ....kkhhbkk.... ...khhbbbbbk... ..khbbbwwbbbk.. ..khbbwbwbbbk.. ..kbbbswwbbsk.. ..kbbbbbwbssk.. ..ksssssssssk.. ..kkkkbbbbbbkk. ......ksssssssk .......kkkkkkk. ............... ...............',
 frames:'............... ............... ............... .kkkkkk.kkkkkk. khhhhhkkhhhhhhk khwwbbhhwwbbbhk khwbbbkshbbbbhk khbbbbk.khbbbhk .khbbsk.kbbbhk. ..kkkk...kkkk.. ............... ............... ............... ...............',
 phones:'.....kkkkk..... ...kkhhhhhkk... ..khhkkkkkhhk.. .khbk.....kbhk. .kbk.......kbk. .kbkk.....kkbk. .ksbhk...khbsk. ksbwhk...khwbsk ksbwhk...khwbsk ksbbhk...khbbsk .ksbhk...khbsk. .ksssk...ksssk. ..kkk.....kkk.. ...............',
 helmet:'............... .....kkkkk..... ...kkhhhhbkk... ..kwhbbbbbbhk.. .kwhbsbbsbbbhk. .khbbsbbsbbbhk. kbbbbbbbbbbbbbk khhhhhhhhhhhhhk ksssssssssssssk .kkkbbkkkkbbkk. ....ksk..ksk... .....kskksk.... ......kkkk..... ...............'
};
function gearIcon(item,slot,x,y,z=1){
 const [s,b,h]=item?.colors||['#56688e','#8594b5','#c1ceed'];
 if(item?.nick){
  at(x,y,()=>{g.scale(z,z);line(2,12,10,4,INK,3);line(3,12,11,4,b,1);
   if(['sleet','auric','permafrost','evergreen','crystalpike','olympuspike','coronalance'].includes(item.id)){iceShard(10,9,4,7);shine(10,4,h,4)}
   else for(let i=0;i<3;i++){const a=6+2*i;line(a,a-2,a+3,a-5,INK,2);line(a,a-2,a+3,a-5,h)}
   box(1,11,3,3,s);dot(2,12,h)
  });return
 }
 const shape=item?.dimitri?gearShapes.staff:item?.anna?gearShapes.guitar:item?.rosa?gearShapes.lantern:gearShapes[item?.id]||gearShapes[({reef:"boots",tidephones:"phones",shades:"frames",sunhat:"cap",conchbell:"shellstar",atlantic:"solar",fins:"boots",trailboots:"boots",studio:"phones",beanie:"cap",parkbaton:"bell",oakstaff:"solar",chelsea:"boots",beret:"cap",tennisvisor:"cap",austinstaff:"bell",usopenstar:"solar",astoriaboots:"boots",laurelcap:"cap",directorhat:"cap",steinwaystar:"solar",queencrownboots:"boots",worldsfaircap:"cap",unishades:"frames",queencrownstar:"solar"})[item?.id]]||gearShapes[item?.slot||slot];
 bitmap(x,y,shape,{s,b,h,k:INK,w:MILK,r:'#e44854'},z)
}
function floatingWeapon(item,profile,far){
 const x=profile?6:far?-22:8,y=-21+round(1.5*sin(time*3.5));
 gearIcon(item,'weapon',x,y);
 if(sin(time*5)>.25)shine(x+(far?2:12),y-1,item.colors[2],1)
}
// Draw the selected foe's impact without consuming any combat randomness.
function weaponBurst(item,x,y,z,age){
 if(age<0||age>=.55)return;
 const u=age/.55,r=(5+14*(1-(1-u)**3))*z;
 const [,color,light]=item.colors,size=min(z,2);
 g.save();g.globalAlpha=clamp((1-u)*2,0,1);
 if(u<.6){
  oval(x,y,11*size,11*size,color+'65');
  gearIcon(item,'weapon',x-7*size,y-7*size,size)
 }
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5+u*(item.id==='moon'?1.9:.6);
  const l=r*(i%2?.74:1),dx=cos(a)*l,dy=sin(a)*l*.86;
  if(item.id==='bell')oval(x+dx,y+dy,size+1,size+1,color);
  else if(item.id==='reel')frame(x+dx-size*2,y+dy-size*2,4*size,4*size,color,INK,size);
  else line(x+dx*.65,y+dy*.65,x+dx,y+dy,color,size);
  shine(x+dx,y+dy,i%2?light:color,i%2?size:size+2)
 }
 g.restore()
}
function gearShoe(item,profile,far,dir){
 const [s,b,h]=item.colors;
 if(!profile&&dir<0)g.scale(-1,1);
 if(item.id==='boots'||item.id==='reef'||item.id==='trailboots'||item.id==='chelsea'||item.id==='astoriaboots'||item.id==='queencrownboots'){
  frame(-3,-7,6,7,INK,b);box(-3,-6,6,1,h);box(-2,-4,1,3,s);
  box(2,-3,3,3,INK);box(2,-2,2,1,b);box(-2,-1,6,1,s);return
 }
 frame(-3,-6,6,7,INK,b);box(-2,-5,4,1,h);
 box(-2,-3,2,2,s);box(2,-3,3,4,INK);
 box(-2,-1,6,1,MILK);box(2,-2,2,1,far?s:MILK);
 if(!far){box(1,-4,1,2,MILK);dot(0,-4,MILK);dot(-1,-3,MILK)}
}
function gearJacket(item,profile,far){
 if(far||profile)return;
 const [s,b,h]=item.colors;
 switch(item.id){
 case 'coat':
  poly('#268193',-4,-14,4,-14,0,-8);
  poly(MILK,-5,-14,-2,-14,0,-9);poly(MILK,5,-14,2,-14,0,-9);
  box(0,-9,1,3,s);box(2,-10,3,2,ROSE);dot(3,-9,MILK);break;
 case 'regatta':case 'varsity':case 'bandjacket':case 'stagejacket':case 'bridgejacket':case 'metsjacket':
  for(const x of [-8,6]){box(x,-13,3,5,h);box(x,-8,3,1,b)}
  for(let i=-13;i<-6;i+=2)dot(0,i,MILK);
  box(-4,-7,9,1,MILK);box(2,-12,3,3,GOLD);dot(3,-11,b);break;
 case 'slicker':case 'winter':case 'parka':case 'tudorcoat':case 'aegeancoat':case 'flushingcoat':
  for(const y of [-12,-9])box(-4,y,9,1,s);
  box(0,-14,1,8,h);box(-6,-15,13,2,MILK);box(-5,-13,11,1,'#c8deee');break;
 case 'hoodie':
  cut(-3,-10,7,3,s,1);box(-2,-9,5,1,b);
  for(const x of [-2,2])box(x,-14,1,3,MILK);dot(0,-12,GOLD);break;
 case 'wetsuit':
  box(-4,-14,9,1,h);box(0,-14,1,8,h);for(const x of [-6,5])box(x,-13,2,5,b);break;
 case 'hawaiian':
  for(const [fx,fy] of [[-4,-12],[3,-11],[-2,-8],[4,-8]]){box(fx,fy,2,2,h);dot(fx,fy,MILK)}
  box(0,-14,1,7,s);break
 }
}
function gearHat(item,profile,far){
 const [s,b,h]=item.colors;
 switch(item.id){
 case 'skipper':case 'cap':case 'sunhat':case 'beanie':case 'beret':case 'tennisvisor':case 'laurelcap':case 'directorhat':case 'worldsfaircap':
  cut(-10,-36,21,10,INK,4);cut(-9,-35,19,8,b,3);
  box(-6,-34,10,1,'#619ced');box(-1,-37,3,2,INK);
  if(far){cut(-4,-30,9,4,INK,1);box(-3,-29,7,2,s)}
  else{
   const dx=profile?5:0;
   box(-10+dx,-28,22,3,INK);box(-9+dx,-28,20,1,h);
   frame(dx-2,-33,5,5,h,b);box(dx+1,-30,3,2,h)
  }break;
 case 'helmet':
  cut(-11,-37,23,12,INK,5);cut(-10,-36,21,9,b,4);
  box(-9,-29,19,2,h);box(-7,-35,12,1,'#ffbc7a');
  for(const u of [-6,-1,4])cut(u,-33,3,3,s,1);break;
 case 'tidephones':case 'phones':case 'studio':
  cut(-10,-36,21,7,INK,4);cut(-9,-35,19,5,b,3);cut(-8,-33,17,5,hair.m,3);
  for(const u of profile?[-6]:[-11,8]){
   cut(u,-27,5,9,INK,2);cut(u+1,-26,3,7,s,1);box(u+1,-25,2,4,b);dot(u+1,-25,h)
  }break;
 case 'shades':case 'unishades':
  if(!far){
   const dx=profile?4:0;
   box(-7+dx,-23,profile?8:15,2,INK);
   for(const u of profile?[3]:[-7,1]){cut(u,-24,6,5,INK,1);box(u+1,-23,4,3,b);dot(u+1,-23,h)}
  }break
 }
}
function bayGearFront(x,y,w){
 const dark='#183258',teal='#12857e',sky='#68f2ce',orange='#f0744f';
 frame(x-2,y-73,w+4,28,INK,dark,2);
 box(x+1,y-70,w-2,1,sky);box(x+1,y-49,w-2,2,teal);
 gearIcon(gearById.red,'foot',x+5,y-67);
 mid('BAY GEAR',x+w/2,y-65,teal,2,1);mid('BAY GEAR',x+w/2,y-66,MILK,2,1);
 gearIcon(gearById.cap,'head',x+w-20,y-67);
 stripeAwning(x-1,y-46,w+2,teal,'#11475e',sky);
 frame(x+35,y-32,w-44,29,INK,'#264367',2);
 for(let i=0;i<5;i++){
  const a=x+37+i*20;
  box(a,y-30,18,21,'#447494');box(a,y-30,18,2,GOLD);
  gearIcon(gearById[['cap','varsity','red','hoodie','phones'][i]],'',a+1,y-26);
  box(a,y-11,18,2,orange);box(a+4,y-8,8,2,sky)
 }
 cut(x+7,y+6,27,7,orange,1);box(x+10,y+7,21,1,GOLD)
}
function starlineFront({x,y,w,h}){
 const plum='#482a65',violet='#8a57bf',pink='#ff83ad',cream='#fff6bb';
 // Keep this lot deterministic so the rest of the town retains its layout.
 box(x-4,y,w+8,13,'#d2bba2');
 for(let a=x-4;a<x+w+4;a+=14)box(a,y+1,13,11,'#efdfc1');
 foundation(x,y,w,h);
 box(x+2,y-h+2,w-4,h-4,plum);
 for(let a=x+3;a<x+w-3;a+=7)box(a,y-32,4,30,violet);
 shopdoor(x+11,y,23,violet);
 cut(x+10,y+6,25,7,plum,1);box(x+14,y+7,17,1,GOLD);
 frame(x+40,y-32,w-48,30,INK,'#35547f',2);
 const stock=[gearById.pop,gearById.firefly,gearById.ruby,gearById.moon];
 stock.forEach((item,i)=>{
  const left=x+42+i*20;
  box(left,y-29,19,21,'#292952');
  box(left,y-30,19,2,item.colors[2]);
  gearIcon(item,'weapon',left+2,y-26);
  box(left+2,y-11,15,2,item.colors[1]);box(left+5,y-7,9,1,cream)
 });
 cut(x-3,y-h,w+6,28,INK,4);cut(x-1,y-h+2,w+2,24,violet,3);
 cut(x+1,y-h+4,w-2,20,plum,2);
 mid('STARLINE',x+w/2,y-63,pink,2);mid('STARLINE',x+w/2,y-64,cream,2);
 gearIcon(gearById.pop,'weapon',x+3,y-64);
 gearIcon(gearById.moon,'weapon',x+w-18,y-64);
 stripeAwning(x-1,y-46,w+2,violet,plum,'#ffafba');
 cut(x+29,y-47,w-58,16,INK,3);cut(x+31,y-45,w-62,12,'#642e66',2);
 mid('WEAPONS',x+w/2,y-43,MILK,1,1);
 for(const a of [x+37,x+w-37])shine(a,y-40,GOLD,2)
}
