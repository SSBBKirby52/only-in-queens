'use strict';
// All street sprites, Journal pictures and dialogue portraits share a foot anchor.
const residentHeights={chef:42,library:38,block:38,spring:41,dock:31,chapel:37,walgreens:38,baygear:37,starline:39,petco:39,officer:39,fern:39,watcher:38,osprey:42,
 dottie:38,skip:34,bea:32,carmine:34,inez:37,ziggy:41,pearl:38,june:38,manny:38,nell:42,vince:37,tino:38};
const residentHeight=n=>residentHeights[n.id]||(channelFolk.includes(n)||rockFolk.includes(n)||forestFolk.includes(n)||hillsFolk.includes(n)||astoriaFolk.includes(n)||flushingFolk.includes(n)?40:35);
const complexions=[
 ['#ffe8ad','#ffc087','#d17a5a','#f59273'],['#ffcb91','#ed9969','#ac5251','#df7061'],
 ['#e89a69','#bc6849','#813c42','#a44948'],['#c87a54','#934b3e','#67303e','#833e46']
];
const locks={
 ink:['#272036','#47304c','#74516a'],copper:['#8a3040','#cd4e39','#ff8750'],
 blonde:['#ab5742','#ed9a48','#ffe184'],silver:['#685f78','#b8afbe','#fff0d4'],
 berry:['#642056','#a83778','#f7669c'],brown:['#542637','#88402e','#bf7142'],
 aqua:['#223c66','#196c7c','#4db6b0']
};
const threads={
 ocean:['#24315a','#396db7','#78d8ff'],teal:['#205270','#1da59d','#84f4cd'],
 tomato:['#902846','#e64342','#ff8862'],lemon:['#bd5b32','#ffa729','#fff27e'],
 plum:['#482d73','#8553b8','#d8a0ff'],pink:['#a13869','#f56084','#ffbfad'],
 dark:['#20213b','#393856','#726888'],cream:['#82799a','#e8dfd4','#fffadf'],
 leaf:['#245054','#478259','#a0d265']
};
// Skin, hair, coat, stance. The individual details are drawn over these layers.
const looks={
 skiff:[1,'silver','lemon'],shortstop:[3,'ink','leaf',3],noel:[2,'silver','ocean'],organ:[0,'berry','plum'],
 oilskin:[2,'aqua','tomato'],saltypaw:[2,'ink','teal'],drift:[0,'berry','dark'],jetty:[1,'brown','ocean'],
 washday:[3,'copper','pink'],pages:[0,'silver','plum'],kite:[1,'ink','lemon',4],adriennes:[1,'brown','cream'],
 fern:[2,'ink','leaf'],watcher:[0,'silver','lemon'],
 officer:[1,'ink','ocean'],
 walgreens:[2,'ink','cream'],
 baygear:[1,'copper','teal'],
 starline:[2,'silver','plum'],
 petco:[3,'brown','ocean'],
 dottie:[1,'copper','teal'],skip:[2,'ink','lemon',2],bea:[0,'brown','ocean',4],
 carmine:[1,'silver','leaf',1],inez:[2,'ink','ocean'],ziggy:[1,'berry','dark'],
 pearl:[0,'silver','lemon'],june:[3,'ink','pink'],manny:[1,'aqua','teal'],
 nell:[2,'brown','lemon',4],vince:[0,'ink','dark'],tino:[1,'brown','cream'],
 bridge:[0,'silver','ocean'],dock:[1,'ink','pink',4],bakery:[0,'blonde','cream'],
 chapel:[1,'brown','plum'],party:[2,'ink','dark'],bruno:[1,'ink','teal'],
 rico:[1,'brown','teal'],margo:[2,'ink','ocean'],kaya:[1,'blonde','teal'],dante:[2,'ink','plum'],
 toby:[0,'copper','tomato'],marisol:[2,'brown','tomato'],zeke:[0,'blonde','lemon'],
 devin:[3,'ink','tomato'],nona:[0,'silver','pink'],gabe:[1,'brown','ocean',3],
 hollis:[1,'brown','leaf'],gwen:[0,'copper','teal'],sora:[2,'ink','tomato'],miles:[3,'ink','plum'],
 hector:[1,'brown','lemon'],priya:[2,'ink','pink'],otto:[0,'silver','leaf'],salma:[2,'brown','tomato'],
 gideon:[0,'silver','dark'],chloe:[1,'blonde','teal'],julian:[2,'ink','plum'],nadia:[3,'brown','tomato'],
 salina:[1,'copper','pink'],arthur:[2,'silver','ocean'],milo:[0,'brown','dark'],tessa:[1,'silver','leaf'],kenny:[3,'ink','lemon'],
 spiro:[1,'silver','leaf'],eleni:[1,'brown','ocean'],kostas:[2,'silver','lemon'],nikoleta:[0,'ink','teal'],
 darius:[3,'ink','plum'],yasmine:[2,'brown','tomato'],vasilis:[1,'brown','ocean'],daphne:[0,'blonde','teal'],
 nikos:[1,'silver','tomato'],elena:[1,'copper','pink'],
 mei:[1,'ink','plum'],lin:[1,'silver','tomato'],kevin:[1,'ink','ocean'],jin:[0,'silver','leaf'],
 grace:[0,'ink','teal'],victor:[2,'ink','plum'],hana:[1,'brown','pink'],danny:[1,'brown','ocean'],
 clara:[0,'blonde','leaf'],raymond:[2,'silver','lemon'],evelyn:[0,'silver','ocean']
};
function drawResident(n,x,y,blink=false){
 const id=n.id,t=time+n.x*.037,beat=round(sin(t*3)),k=INK,w=MILK;
 if(n===freezerBoy){person(x,y,'nick',0,0,blink,false,{...P.nick?.gear,weapon:null});return}
 if(id==='rosa'){person(x,y,'rosa',0,0,blink,false,P.rosa?.gear||{});return}
 if(id==='anna'){person(x,y,'anna',0,0,blink,false,P.anna?.gear||{weapon:'acoustic'});return}
 if(id==='dimitri'){person(x,y,'dimitri',0,0,blink,false,P.dimitri?.gear||{weapon:'boomstaff'});return}
 if(id==='osprey'){
  at(x,y,()=>{if(mode==='talk'&&x===0)g.scale(.62,.62);enemySprite('osprey',0,0)});
  return
 }
 // The regulars at the original stops keep their familiar uniforms.
 if(n.who){
  person(x,y,n.who,0,0,blink);
  at(x,y,()=>regularDetails(id,beat));
  return
 }
 const [tone,hue,suit,lift=0]=looks[id];
 const [hi,f,d,blush]=complexions[tone],[shade,hair,light]=locks[hue],[seam,coat,trim]=threads[suit];
 const pal={...iconColors,k,w,f,d,h:hi,i:shade,j:hair,l:light};
 const art=(x,y,rows)=>bitmap(x,y,rows,pal);
 function puff(x,y,r,c,l){
  oval(x,y,r,r,k);oval(x,y,r-1,r-1,c);oval(x-1,y-1,max(1,r-3),max(1,r-3),l)
 }
 function flower(a,b,c){
  bitmap(a-3,b-3,'..kkk.. .kwcck. kwccwck kccycck kcwccck .kccck. ..kkk..',{k,w,c,y:GOLD})
 }
 function specs(color,glass){
  for(let a of [-7,1]){
   cut(a,-24,7,6,color,1);box(a+1,-23,5,4,glass);box(a+1,-23,2,1,w);dot(a+1,-22,w)
  }
  box(-1,-22,3,1,color)
 }
 function fringe(){
  for(let a of [-7,-3,1,5,8]){let b=-28+round(sin(a)*1.5);puff(a,b,3,hair,light)}
 }
 function band(a,b,len,c){frame(a,b,len,3,k,c)}
 function hands(){
  for(let a of [-8,6]){cut(a,-10,4,5,k,1);box(a+1,-9,2,3,d);box(a+1,-9,2,2,f)}
 }
 at(x,y,()=>{
  // Legs stay grounded even on the shorter characters.
  for(const dir of [-1,1]){
   const a=4*dir;
   box(a-2,-10,5,10,k);box(a-1,-9,3,7,'#36395b');box(a-1,-9,1,6,'#5a6892');
   cut(a-3,-3,7,4,k,1);box(a-2,-2,5,2,suit==='dark'?'#66506b':seam);
   box(a-2,-1,5,1,w);box(a+(dir<0?-2:1),-2,2,1,w)
  }
  at(0,lift,()=>{
   if(id==='bea'||id==='dock')for(let a of [-10,10]){
    puff(a,-22,4,shade,hair);puff(a,-17,3,shade,hair);box(a-2,-20,5,2,GOLD)
   }
   if(id==='june'||id==='chapel'||id==='inez'){
    for(let a of [-9,9]){puff(a,-25,5,shade,hair);puff(a,-19,5,shade,hair);puff(a,-14,4,shade,hair)}
   }
   // Jacket with a two-tone collar and puffed sleeves.
   cut(-9,-16,19,11,k,3);cut(-8,-15,17,9,seam,2);
   box(-7,-14,15,5,coat);box(-5,-13,11,6,coat);
   for(let a of [-8,6]){box(a,-13,3,3,coat);box(a,-12,2,1,trim)}
   box(-5,-14,1,6,trim);box(5,-14,1,7,seam);
   box(-3,-14,7,1,trim);box(0,-13,1,6,seam);dot(1,-11,w);dot(1,-8,w);
   hands();
   // Ears, jaw, cheeks, and eyes.
   cut(-10,-23,21,6,k,2);cut(-9,-22,19,4,d,1);
   cut(-9,-33,19,19,k,5);cut(-8,-32,17,17,d,5);
   cut(-7,-30,15,14,f,4);box(-7,-23,1,4,hi);
   for(let a of [-4,3]){
    box(a-1,-24,4,1,shade);
    if(blink)box(a-1,-20,4,1,k);else{box(a,-22,2,3,k);dot(a,-22,w)}
    box(a-1,-19,4,1,blush)
   }
   box(-1,-18,3,1,k);dot(2,-19,k);
   cut(-9,-34,19,10,k,4);cut(-8,-33,17,8,shade,3);cut(-7,-33,15,6,hair,3);
   box(-5,-32,8,1,light);box(-8,-27,2,5,shade);box(7,-27,2,5,shade);
   for(let a of [-6,-2,2,5])box(a,-28,3,a===-2?4:3,hair);
   switch(id){
   case 'skiff':
    cut(-9,-38,19,10,k,4);cut(-8,-37,17,9,GOLD,4);frame(-12,-31,25,5,k,'#ffbf43');
    cut(-7,-19,15,7,shade,3);cut(-6,-18,13,5,light);box(-3,-18,7,2,shade);
    lifeRing(8,-10+beat,7);break;
   case 'shortstop':
    fringe();cut(-10,-37,21,10,k,4);cut(-9,-36,19,9,coat,4);frame(-12,-30,19,4,k,trim);
    label('B',-3,-35,w);oval(9,-10+beat,5,5,k);oval(9,-11+beat,4,4,'#c66435');
    oval(10,-12+beat,3,3,w);dot(11,-13+beat,ROSE);break;
   case 'noel':
    cut(-11,-38,23,11,k,3);cut(-10,-37,21,7,seam);box(-9,-32,19,2,GOLD);
    frame(-9,-30,19,4,k,coat);box(-2,-36,5,4,GOLD);
    specs('#243556','#546c9f');box(-5,-18,11,2,hair);poly(w,-5,-15,5,-15,0,-8);box(-1,-14,3,6,ROSE);
    frame(6,-13,7,8,k,'#414e69');box(9,-17,1,5,k);dot(8,-11,MINT);break;
   case 'organ':
    fringe();for(let a of [-9,9]){puff(a,-24,4,shade,hair);puff(a,-17,4,shade,hair)}
    flower(7,-30,GOLD);frame(-6,-13,13,8,k,w);
    for(let i=-5;i<=4;i+=3)box(i,-12,2,4,k);break;
   case 'oilskin':
    puff(-5,-35,6,shade,hair);fringe();specs(seam,'#923858');
    poly(GOLD,-8,-15,8,-15,0,-10);box(-4,-14,3,8,GOLD);
    for(let i=-14;i<-7;i+=2)dot(-2,i,k);break;
   case 'saltypaw':
    fringe();puff(-6,-33,5,shade,hair);puff(4,-34,5,shade,hair);
    cut(-6,-18,13,5,shade);box(-3,-18,7,2,w);
    cut(-7,-15,15,11,seam);pawPrint(0,-10,GOLD);break;
   case 'drift':
    for(let i=0;i<4;i++)puff(-9+i%2,-28+i*5,4,shade,hair);
    poly(k,-11,-29,-4,-40,8,-38,12,-29);poly('#9d54bb',-9,-30,-4,-38,7,-37,10,-30);
    band(-11,-30,23,GOLD);shine(3,-34,ICE,3);
    oval(10,-12+beat,5,5,k);oval(10,-12+beat,4,4,'#5cbfc3');shine(9,-13+beat,w,2);break;
   case 'jetty':
    frame(-10,-35,21,8,k,'#d54b38');frame(-11,-31,23,5,k,'#ff783c');
    cut(-7,-19,15,8,shade,4);box(-3,-18,6,2,w);
    for(let a of [-7,2]){box(a,-15,6,10,'#ee6233');box(a,-11,6,2,w)}
    frame(8,-29,3,28,k,'#bc713e');cut(6,-35,7,14,k);cut(7,-34,5,12,'#f6b14d');break;
   case 'washday':
    fringe();puff(8,-32,6,shade,hair);flower(-7,-31,ICE);
    frame(-10,-12,21,9,k,'#be713b');for(let a=-8;a<8;a+=4)box(a,-10,2,6,'#ffd39c');
    for(let i=-1;i<2;i++)cut(6*i-3,-14+beat,8,5,i===0?ICE:w);break;
   case 'pages':
    puff(5,-35,6,shade,hair);specs('#9a344b','#90ced4');
    for(let i=0;i<3;i++){const v=-9-i*4;frame(-12,v,12,6,k,[ROSE,ICE,GOLD][i]);box(-10,v+2,9,2,w)}
    break;
   case 'kite':
    fringe();box(-9,-29,18,2,ICE);
    line(8,-11,14,-29,k);poly(k,10,-33,14,-40,19,-33,14,-25);
    poly(ROSE,11,-33,14,-38,18,-33,14,-27);box(14,-37,1,10,GOLD);box(11,-33,7,1,w);break;
   case 'adriennes':
    for(let a of [-9,9]){puff(a,-24,4,shade,hair);puff(a,-18,4,shade,hair);dot(a,-19,GOLD)}
    band(-9,-30,19,'#257f8c');flower(7,-32,GOLD);
    cut(-6,-14,13,9,'#216c76');box(-6,-11,13,2,w);plateIcon(5,10,-12+beat);
    break;
   case 'fern':
    for(let d of [-1,1]){puff(d*9,-21,4,shade,hair);puff(d*10,-16,3,shade,hair)}
    cut(-10,-37,21,10,k,4);cut(-9,-36,19,8,'#ba7842',3);
    box(-7,-36,14,2,'#ffcf83');box(-9,-31,19,3,seam);box(-13,-29,27,4,k);box(-12,-28,25,2,'#ffd992');
    shine(0,-32,GOLD,2);poly(w,-5,-15,5,-15,0,-10);
    for(let d of [-1,1]){frame(4*d-2,-12+beat,6,7,k,'#39487a');box(4*d-1,-8+beat,4,2,ICE)}
    break;
   case 'watcher':
    puff(-8,-25,3,shade,hair);puff(8,-25,3,shade,hair);
    cut(-9,-36,19,9,k,3);cut(-8,-35,17,7,'#d4543e',2);
    box(-9,-30,23,2,k);box(-8,-30,20,1,'#ff9670');specs(k,'#93e6e7');
    for(let d of [-1,1])box(d*5,-14,2,8,seam);
    frame(-8,-11,17,8,k,EDGE);puff(0,-8,4,k,'#7babd7');dot(-1,-9,w);box(4,-10,3,2,w);
    break;
   case 'officer':{
    // Marino trades the raised palm for a wave toward the open lane.
    const clear=bridgeOpen(),wave=clear?beat:0;
    cut(-12,-38,25,10,k,4);cut(-11,-37,23,8,seam,3);
    box(-8,-36,16,2,'#486a9c');box(-9,-31,19,2,GOLD);
    cut(-10,-30,21,5,k,2);box(-8,-29,17,1,'#424b6e');
    art(-3,-37,'.kkkkk. kyyyyyk kywwwyk .kyyyk. .kkykk. ...k...');
    for(const a of [-1,1]){
     oval(a*3,-18,3,1,shade);dot(a*6,-19,shade);
     box(a*4-1,-14,3,8,'#d0ec53');box(a*4-1,-11,3,2,w);
     box(a*7-1,-14,3,2,GOLD)
    }
    box(-6,-7,13,2,k);box(-1,-7,3,2,GOLD);box(0,-6,1,1,seam);
    box(0,-14,1,5,k);dot(0,-12,GOLD);dot(0,-10,GOLD);
    frame(6,-12,5,7,k,'#495877');box(9,-15,1,4,k);box(7,-11,2,1,ICE);
    if(clear){box(-2,-17,5,2,k);box(-1,-17,3,1,w)}
    line(-8,-10,-13,-13+wave,k,5);line(-8,-10,-13,-13+wave,coat,3);
    at(-13,-14+wave,()=>{
     if(clear)art(-6,-5,'....kk... ...kwwkk. kkkwwwwwk kwwwwwwwk .kkkwwwsk ...kwwssk ....kkkk.');
     else art(-4,-8,'...kkk... .kkkwkkk. .kwkwkwk. .kwwwwwkk kwwwwwwwk kwwwwwwsk .kwwwwssk .kkwwwsk. ..kkkkk..')
    });
    break
   }
   case 'petco':
    puff(-8,-31,6,shade,hair);puff(7,-31,6,shade,hair);fringe();
    cut(-10,-36,21,7,k,3);cut(-9,-35,19,5,coat,2);box(-11,-31,23,2,trim);
    box(-2,-35,5,5,'#fe595e');box(-1,-33,3,1,w);dot(0,-34,w);
    poly('#f34c53',-6,-15,5,-15,1,-10);box(3,-11,4,3,w);
    petIcon(0,-20,-17+beat);break;
   case 'starline':
    puff(9,-26,5,shade,hair);puff(10,-20,4,hair,light);fringe();
    cut(-9,-37,19,8,k,3);cut(-8,-36,17,6,coat,2);
    box(-10,-31,21,2,seam);box(-6,-36,9,1,trim);shine(4,-33,GOLD,2);
    specs('#482d73','#56c5ea70');box(-8,-18,2,3,GOLD);
    box(-6,-15,13,3,seam);box(-6,-15,13,1,trim);shine(0,-13,GOLD,2);
    shine(-11,-15+beat,GOLD,3);dot(-14,-19+beat,w);dot(-8,-18+beat,ICE);break;
   case 'baygear':
    puff(-9,-25,5,shade,hair);puff(-10,-20,4,hair,light);fringe();
    cut(-10,-36,21,8,k,3);cut(-9,-35,19,6,coat,2);
    box(-10,-30,24,3,k);box(-9,-30,22,1,trim);box(0,-34,3,4,GOLD);
    box(7,-18,2,3,GOLD);box(2,-12,4,3,w);
    at(-13,-14+beat,()=>{
     frame(0,0,13,8,k,'#da5445');frame(-1,-1,15,4,k,'#ffad65');box(6,4,5,2,w)
    });break;
   case 'walgreens':
    puff(-5,-32,5,shade,hair);puff(2,-31,5,shade,hair);
    band(3,-29,6,'#f66973');specs('#50204f','#bcfffa80');
    for(let a of [-8,8])box(a,-18,2,2,GOLD);
    cut(-6,-15,13,10,w,1);poly('#1e7d87',-4,-15,4,-15,0,-9);
    box(0,-9,1,4,'#8a8ba0');box(2,-12,4,3,'#ed4261');box(3,-11,2,1,w);
    at(-11,-14+beat,()=>{
     frame(0,0,7,10,k,'#f88e46');box(1,0,5,2,w);box(1,4,5,3,w);box(2,5,3,1,'#c4484e')
    });break;
   case 'dottie':
    // A high bun, cherry-red camera and cat-eye frames.
    puff(6,-33,5,hair,light);band(2,-31,9,GOLD);fringe();
    specs('#4c224d','#a1edff89');box(-8,-25,3,2,'#4c224d');box(6,-25,3,2,'#4c224d');
    for(const a of [-1,1]){box(a*8,-17,2,3,GOLD);line(5*a,-15,2*a,-11,k,2)}
    at(0,beat,()=>{
     art(-8,-14,'..kkk...kkkkk.... .kwwwkkkwwwwwk... kkkkkkkkkkkkkkkk. krhhrrrkkkkrrwwrk krrrrrkcssskrrrrk krrprkscbbsskprrk krrprksbnnbskprrk kprprkssnbbskprpk kpppprksssskppppk .kkkkkkkkkkkkkkk.');
     if(sin(t*2)>.92)shine(5,-11,w,3)
    });break;
   case 'skip':
    fringe();cut(-11,-36,23,11,k,5);cut(-10,-35,21,9,coat,4);
    box(-8,-32,17,5,'#3dc4cb');box(-5,-34,11,2,ICE);box(-2,-35,3,9,w);
    band(-11,-28,23,'#2466a1');box(-6,-20,3,2,w);box(5,-21,2,1,w);
    box(-5,-12,11,3,'#0c868c');box(-3,-11,7,1,w);
    at(13,0,()=>{
     cut(-3,-23,7,23,k,3);cut(-2,-22,5,21,'#8241af',2);box(-1,-21,1,18,'#d18fff');
     for(let b of [-20,-6]){box(-4,b,9,3,k);for(let a of [-4,3])box(a,b,2,3,GOLD)}
     poly(ICE,-1,-14,2,-14,0,-11,2,-11,-2,-7,0,-10,-2,-10);
     box(-5,-11,3,3,f)
    });break;
   case 'bea':
    for(let a of [-7,6]){puff(a,-31,4,hair,light);box(a-2,-29,5,2,'#fe656a')}
    specs('#763045','#9bedff6e');box(-1,-18,3,2,'#a0474b');
    for(let i=0;i<3;i++){
     let a=-7+i%2,b=-12-i*4,c=['#a0305e','#127566','#ce5329'][i];
     frame(a,b,15,5,k,c);box(a+2,b+1,12,2,w);box(a+10,b+2,2,3,GOLD)
    }
    for(let a of [-8,6]){cut(a,-13,4,5,k,1);box(a+1,-12,2,3,f)}break;
   case 'carmine':
    cut(-11,-35,23,10,k,5);cut(-10,-34,21,8,'#97634b',4);
    box(-7,-33,12,3,'#dfad74');band(-12,-28,23,'#f6ce88');
    for(let a of [-6,2])box(a,-24,5,2,shade);
    box(-4,-19,9,2,light);box(-5,-18,11,1,hair);box(-1,-20,3,2,d);
    for(let a of [-3,2])poly(trim,a,-13,a+2,-11,a,-9,a-2,-11);
    art(5,-13,'kkkkkkkkkk kwwwwwwwsk knnnnwwwwk kwwwwnnnwk kbbbwssswk kccbwssswk kwwwsssssk kssskffdkk kwwskffdk. kssk.kkk.. .kk.......');break;
   case 'inez':
    puff(-9,-31,5,shade,hair);puff(9,-31,5,shade,hair);
    cut(-10,-35,21,7,k,3);box(-7,-34,15,2,'#e75a44');box(-8,-31,17,3,hair);
    for(let a of [-12,8]){
     cut(a,-26,5,9,k,2);box(a+1,-25,3,7,'#e34a40');box(a+1,-24,2,4,'#ff9360')
    }
    box(-6,-14,13,3,GOLD);box(-5,-12,3,5,'#ff783e');
    at(10,-12+beat,()=>art(-4,-7,'...kkk......... ...kwwk......kk ...kswwk....krk ...kswwkkkkkrrk .kkkwwwwwwwwsrk kccwnwnwnwnnnsk .kkssssssskkkk. ...kkwwskk..... ...kwwsk....... ..kwwsk........ ..kkkk.........'));break;
   case 'ziggy':
    art(-9,-41,'.....k.....k......k .....kk...kjk...kjk .k...kjk.kjlk..kjk. .kk.kjljkjllkkkljk. .kjkkjlljllljjljk.. .kjjljllllljllljk.. .kjjllljlljlljjk... kkjlljjlljlljjjk... kijjjjljjjjjjjik... kijijjjjjjjjiik.... .kiiijjjjiikkk.....');
    for(let a of [-9,8])box(a,-27,3,4,shade);
    specs(k,'#362b58');box(-7,-25,15,2,k);box(-1,-18,4,1,w);
    for(let a of [-7,6])for(let b=-13;b<-9;b+=2)box(a,b,2,1,w);
    at(0,beat,()=>{
     line(-3,-8,13,-18,k,4);line(-2,-7,14,-17,'#c3774e',2);
     art(-11,-14,'..kkk....kkk. .kphhkkkkhrk. .krhhrrrhrk.. ..krrwwwrk... .krrwkkwrkk.. krhrwwwwwprk. krrrpnnwrppk. kprrrwwrrpk.. .kppprrppk... ..kkkkkkk....');
     frame(12,-20,6,5,k,GOLD);box(9,-15,3,3,f)
    });
    if(sin(t*3)>0){const y=-28-round(sin(t*3)*4);box(15,y,1,6,k);box(15,y,4,2,k);oval(14,y+5,2,1,k);dot(14,y+5,ICE)}
    break;
   case 'pearl':
    for(let a of [-8,8]){puff(a,-22,3,hair,light);puff(a,-17,3,hair,light)}
    cut(-10,-37,21,11,k,5);cut(-9,-36,19,9,coat,4);
    box(-6,-35,8,2,trim);box(-9,-30,19,2,seam);
    cut(-13,-29,27,5,k,2);box(-11,-28,23,2,trim);
    box(-5,-14,11,8,'#293d73');for(let b of [-12,-9])box(-5,b,11,1,w);
    box(-7,-15,15,2,'#e94844');box(-5,-13,3,4,'#f35d46');
    at(0,beat,()=>art(-10,-15,'..........k.......... .........kwk......... ........kwwwk........ .......kwwwwsk....... k.....kwwwwwssk.....k kwkkkkwwwwwwssskkkkwk .kwwwwwwwwwwwwwwwwsk. ..kswwwwwwwwwwwwssk.. ...ksssssssssssssk... ....kkkkkkkkkkkkk....'));break;
   case 'june':
    for(let [a,b] of [[-8,-29],[-4,-33],[2,-34],[8,-30],[-10,-25],[10,-25]])puff(a,b,4,shade,hair);
    for(let a of [-9,9])puff(a,-17,2,'#f29444',GOLD);
    flower(6,-30,'#ff7791');flower(11,-27,w);
    box(-5,-14,10,9,'#26735a');box(-4,-10,8,4,'#4aa654');box(-2,-10,4,1,MINT);
    at(11,beat+2,()=>{
     poly(k,-7,-15,7,-17,0,-4,-3,-4);poly('#ffdd94',-6,-15,6,-16,-1,-5,-2,-5);
     for(let a of [-5,0,5])puff(a,-16,3,'#348856','#91d764');
     flower(-3,-18,'#ff6a70');flower(2,-21,GOLD);flower(5,-15,'#f87aad');flower(-1,-13,w);
     band(-4,-9,6,'#f54755')
    });break;
   case 'manny':
    fringe();box(2,-19,4,1,w);box(-6,-14,13,2,'#b9ecf2');box(-4,-11,9,6,seam);
    for(let a of [-5,4]){box(a,-15,2,6,trim);dot(a,-10,GOLD)}
    art(0,-37,'kkkkkk.... krrrrk.... kwwwwk.... krrrrk.... kwwwwkkkk. kwwwwwwwsk kwwwwwwwsk .kksssssk. ...kkkkk..');
    art(-11,-13,'...kkk...kkk....kkk... ..kvvvkkkwwwkkkkrhrk.. .kvvvwwbbwwwwwwrrrprk. kkkkkkkkkkkkkkkkkkkkkk kcccccccccccccccccccck .kbbbbbbbbbbbbbbbbbbk. .kcncncncncncncncncbk. .kcncncncncncncncncbk. ..kbbbbbbbbbbbbbbbbk.. ...kkkkkkkkkkkkkkkk...');
    for(let i=0;i<2;i++){
     const u=mod(t*.7+i*.5,1),a=(i?1:-1)*(13+round(2*sin(u*7))),b=-11-round(24*u);
     oval(a,b,2,2,'#7bd7ff');oval(a,b,1,1,'#d8f9ff');dot(a-1,b-1,w)
    }break;
   case 'nell':
    for(let a of [-8,8])puff(a,-23,3,hair,light);
    box(-6,-16,13,2,'#69cb6e');box(-5,-14,10,1,'#207761');
    for(let b of [-12,-9])box(0,b,2,2,INK);
    // The umbrella's eyes blink a moment after Nell's.
    at(0,beat,()=>{
     box(10,-33,3,26,k);box(11,-31,1,22,w);cut(7,-12,5,5,k,1);box(8,-11,3,3,f);
     oval(0,-33,18,10,k);oval(0,-33,17,9,'#52b95c');
     cut(-19,-36,39,7,k,3);box(-17,-36,35,5,'#50b560');
     for(let a of [-13,-5,5,13]){oval(a,-32,6,3,k);oval(a,-33,5,3,'#86db60')}
     box(-16,-38,33,5,'#78d558');
     for(let a of [-10,10]){
      puff(a,-40,5,'#54ae51','#8ee977');oval(a,-40,3,3,w);
      if(mod(t,3)>.18)oval(a,-40,1,2,k);else box(a-2,-40,5,1,k);
      box(a-2,-36,5,2,'#ff927a')
     }
     box(-3,-35,7,1,k);dot(-4,-36,k);dot(4,-36,k)
    });break;
   case 'vince':
    cut(-11,-35,22,9,k,4);cut(-10,-34,20,7,'#8d2540',3);box(-7,-34,12,3,'#e54b4b');
    box(-5,-37,3,3,k);band(-9,-30,19,'#bd3742');specs(k,'#645282');
    box(-2,-16,5,2,shade);box(-1,-14,3,2,shade);
    for(let b of [-13,-10,-7])box(-6,b,12,1,w);
    frame(-10,-10,19,8,k,'#384166');box(-8,-8,15,1,w);box(-7,-6,5,1,w);box(2,-6,1,2,w);
    for(let i=0;i<18;i++){
     let b=-13-round(i*max(0,sin(t*3))*.23);
     box(i-10,b,1,4,k);box(i-10,b+1,1,2,i%6<3?w:NAVY)
    }break;
   case 'tino':
    fringe();art(-10,-38,'..kkkkkkkkkkkkkkkkk.. .kwwwwwwwwwwwwwwwsk.. .kwwwwrrwwwwwwwwsk... .kwwwrwwrwwwwwwsk.... .kwwwwrrwwwwwwsk..... .ksssssssssssssk..... .krrrrrrrrrrrrrk..... .kkkkkkkkkkkkkkk.....');
    for(let a=-7;a<=7;a+=3)box(a,-14,1,8,'#ef5561');
    box(-4,-12,9,5,w);box(-2,-11,5,2,'#48bcb9');
    for(let a of [-3,1])box(a,-15,3,3,'#d53953');
    at(12,beat,()=>{
     poly(k,-4,-17,4,-17,1,-5,-1,-5);poly('#e9a750',-3,-16,3,-16,0,-6);
     box(-2,-13,5,1,'#b76c44');box(-1,-10,3,1,GOLD);
     puff(0,-17,4,'#4fbf97',MINT);puff(beat,-22,4,'#e36482','#ffa39f');puff(beat*2,-27,4,'#eeb573',w);
     oval(beat*2+1,-31,1,1,'#dc3148');box(-4,-11,4,3,f)
    });break;
   case 'bridge':
    cut(-10,-35,21,9,k,4);cut(-9,-34,19,7,'#df423b',3);
    for(let a=-6;a<=6;a+=3)box(a,-33,1,4,'#ff9661');
    band(-10,-29,21,'#982645');
    for(let a of [-6,2])box(a,-24,5,2,hair);
    poly(k,-8,-20,-4,-18,0,-20,6,-18,8,-21,7,-15,0,-10,-7,-15);
    poly(hair,-7,-19,-4,-17,0,-19,6,-17,7,-19,5,-15,0,-11,-6,-15);
    box(-4,-18,9,2,light);box(-2,-16,5,1,shade);
    for(let a of [-6,4]){box(a,-14,3,8,'#ab3739');box(a,-13,2,6,'#f46742');dot(a,-10,GOLD)}
    break;
   case 'dock':
    for(let a of [-9,9]){puff(a,-29,5,shade,hair);flower(a,-26,ICE)}
    box(-5,-14,11,3,w);box(-2,-13,5,2,'#f6788e');
    art(5,-14,'...kkkkk... ..k.....k.. .k.......k. .k.......k. kkkkkkkkkkk kcyyyyyyyck .kbbbbbbbk. .kccwwwcbk. .kccwcwcbk. ..kccwcbk.. ..kkkkkkk..');break;
   case 'bakery':
    fringe();band(-10,-30,21,'#f74042');box(-8,-31,17,1,w);box(-7,-32,15,1,'#d83938');
    for(let a of [-5,4])box(a,-13,2,7,'#c44931');
    art(-11,-14,'................kkkk.. .............kkkoayyk. ..........kkkoayyyyak. .......kkkoayyyyyaokk. ....kkkoayyyyyyaokk... .kkkoayyyyyyaokk...... koayyyyyyaokk......... kayyyyaokk............ .kkkkkk...............');
    for(let a=0;a<4;a++)line(-7+4*a,-9-a, -5+4*a,-7-a,w);
    box(3,-10,4,3,f);break;
   case 'chapel':
    puff(-6,-31,5,shade,hair);flower(-8,-30,'#ff8790');flower(-3,-33,w);
    for(let a of [-9,9])puff(a,-17,2,'#c47749',GOLD);
    poly(k,-5,-13,5,-13,9,-4,-9,-4);poly('#9e5cca',-5,-13,5,-13,7,-5,-7,-5);
    band(-6,-11,13,'#ee8fc4');for(let a=-4;a<=4;a+=2)dot(a,-14+round(2*cos(a*.42)),w);
    flower(7,-11,'#ff9cad');break;
   case 'party':
    fringe();box(-8,-24,2,4,shade);box(-2,-18,5,1,w);
    poly(w,-5,-14,5,-14,0,-7);
    for(let a of [-1,1])line(6*a,-14,a,-7,'#6c6082',2);
    flower(6,-12,'#f85665');box(-6,-9,4,1,w);
    break;
   case 'bruno':
    fringe();band(-10,-31,21,'#ea3d3a');box(-8,-32,17,1,w);box(-7,-33,15,1,'#298352');
    for(let a of [-3,3]){oval(a,-18,3,1,k);dot(a*2,-19,k)}
    box(-4,-14,9,8,w);box(-1,-14,3,6,'#ff5341');
    oval(1,-7,12,4,k);oval(1,-8,11,3,w);oval(1,-9,9,3,'#c73828');
    for(let i=-6;i<7;i+=3){oval(i,-10,2,2,GOLD);box(i,-11,1,3,'#de7134');dot(i,-12,'#5c9d43')}
    break;
   case 'rico':
    fringe();specs(k,'#224a78');
    for(const [fx,fy] of [[-5,-12],[3,-11],[-1,-8]]){box(fx,fy,2,2,GOLD);dot(fx,fy,w)}
    box(-7,-15,15,2,'#ff874d');break;
   case 'margo':
    cut(-10,-36,21,8,k,3);cut(-9,-35,19,6,'#214b8a',2);box(-10,-29,21,2,k);
    oval(0,-32,3,3,'#2668dd');dot(0,-32,w);
    box(-4,-14,9,2,GOLD);box(3,-11,3,3,GOLD);break;
   case 'kaya':
    for(let a of [-9,9]){puff(a,-24,4,shade,hair);puff(a,-18,4,shade,hair)}
    band(-9,-31,19,'#ff7a5c');flower(6,-32,GOLD);
    box(-5,-14,11,2,'#ffdf78');box(-2,-12,5,4,'#228a99');break;
   case 'dante':
    fringe();band(-9,-31,19,'#7af2ff');box(-2,-31,5,2,GOLD);
    for(let a of [-5,4])box(a,-13,2,6,'#a478e8');shine(6,-11,ICE,2);break;
   case 'toby':
    fringe();cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#d94b42');box(-10,-29,21,2,k);
    poly(k,-5,-15,6,-15,0,-9);poly('#ffcf52',-4,-15,5,-15,0,-10);dot(0,-13,k);break;
   case 'marisol':
    for(let a of [-9,9])puff(a,-25,4,shade,hair);
    band(-9,-31,19,'#ffcb57');flower(-7,-30,'#ff5964');
    box(-6,-14,13,9,w);box(-5,-13,11,2,'#d8424a');
    oval(9,-9,7,3,k);oval(9,-10,6,2,w);oval(9,-11,4,2,GOLD);break;
   case 'zeke':
    for(let a of [-8,-4,0,4,8])puff(a,-31,3,hair,light);
    specs(k,'#1c3d68');
    oval(11,-17,4,13,k);oval(11,-17,3,12,'#44e0d8');box(10,-27,2,20,'#ff6565');break;
   case 'devin':
    cut(-10,-35,21,6,k,2);box(-9,-34,19,4,'#e43b44');box(-11,-30,23,2,k);box(-2,-33,5,2,w);
    box(-5,-14,11,2,w);box(-1,-12,3,4,GOLD);
    cut(7,-17,6,14,k,2);box(8,-16,4,12,'#f24452');box(8,-11,4,2,w);break;
   case 'nona':
    oval(0,-33,14,5,k);oval(0,-34,13,4,'#f5d284');band(-9,-34,19,'#ef6084');
    specs('#44345a','#86d5eb');
    line(7,-11,13,-1,k,2);oval(14,0,5,2,k);oval(14,0,4,1,GOLD);break;
   case 'gabe':
    cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#2b6ec7');box(-13,-30,8,2,k);
    oval(10,-12,4,10,k);oval(10,-12,3,9,'#ff9447');dot(10,-16,ICE);dot(10,-8,ICE);break;
   case 'hollis':
    cut(-12,-35,25,7,k,3);box(-11,-34,23,5,'#875b3e');box(-14,-30,29,3,k);box(-13,-29,27,1,'#d4a266');
    box(-1,-34,3,3,GOLD);box(3,-12,3,3,GOLD);break;
   case 'gwen':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    band(-9,-31,19,'#79d68b');flower(-7,-30,GOLD);box(-5,-14,11,2,'#fff2c4');break;
   case 'sora':
    fringe();cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#e0584c');
    box(-5,-14,11,7,'#2e5446');pawPrint(0,-11,GOLD);break;
   case 'miles':
    fringe();specs(k,'#2a2252');band(-9,-31,19,'#ff75a0');
    line(-6,-15,6,-8,k,3);line(-6,-15,6,-8,GOLD,1);staffNote(8,-14,1,GOLD);break;
   case 'hector':
    fringe();cut(-10,-36,21,7,k,3);box(-9,-35,19,5,w);box(-6,-14,13,9,w);
    oval(9,-11,5,5,k);oval(9,-11,4,4,'#d6833c');dot(9,-11,w);break;
   case 'priya':
    puff(8,-30,5,shade,hair);band(-9,-31,19,'#58e0d6');
    box(-5,-13,11,2,w);box(4,-12,4,4,GOLD);break;
   case 'otto':
    cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#4c7852');specs(k,'#96e8f2');
    for(const d of [-1,1]){frame(d*4-2,-12,5,6,k,'#3c4768');box(d*4-1,-10,3,2,ICE)}break;
   case 'salma':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#d63b47');box(-9,-31,19,2,GOLD);
    box(-4,-14,9,2,GOLD);dot(0,-10,GOLD);break;
   case 'gideon':
    cut(-10,-37,21,8,k,3);box(-9,-36,19,6,'#5c3d36');box(-11,-30,23,2,GOLD);
    specs(k,'#96e8f2');box(-3,-14,7,2,GOLD);oval(10,-11,4,4,k);oval(10,-11,3,3,GOLD);break;
   case 'chloe':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    cut(-11,-36,21,7,k,3);box(-10,-35,19,5,'#d63b5c');flower(6,-33,GOLD);
    box(-5,-14,11,2,w);break;
   case 'julian':
    fringe();specs(k,'#3c2b66');band(-9,-31,19,GOLD);
    line(-6,-15,6,-8,k,3);line(-6,-15,6,-8,'#ff75a0',1);break;
   case 'nadia':
    for(let a of [-9,9])puff(a,-25,4,shade,hair);
    band(-9,-31,19,'#ffcb57');box(-5,-14,11,7,'#5c1c3d');pawPrint(0,-11,GOLD);break;
   case 'salina':
    puff(-6,-33,5,shade,hair);band(-9,-31,19,w);box(-6,-14,13,9,w);
    oval(9,-11,5,4,k);oval(9,-11,4,3,'#d9384a');box(7,-13,5,2,w);break;
   case 'arthur':
    cut(-10,-36,21,8,k,3);box(-9,-35,19,6,'#214b8a');box(-10,-29,21,2,k);
    oval(0,-32,3,3,'#f27a24');dot(0,-32,w);box(-4,-14,9,2,GOLD);break;
   case 'milo':
    fringe();cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#353052');
    oval(10,-11,6,6,k);oval(10,-11,5,5,'#23263d');oval(10,-11,2,2,'#ff6387');break;
   case 'tessa':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    cut(-10,-35,21,6,k,2);box(-9,-34,19,4,'#195443');box(-11,-30,23,2,w);
    box(-4,-14,9,2,GOLD);box(3,-12,4,4,GOLD);break;
   case 'kenny':
    cut(-10,-36,21,7,k,3);box(-9,-35,19,5,'#ff942e');box(-11,-30,23,2,k);
    box(-6,-14,13,7,'#ff942e');box(-5,-12,11,2,MILK);box(-5,-9,11,2,MILK);break;
   case 'spiro':
    cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#3c7a52');box(-4,-18,9,2,light);
    frame(7,-14,6,8,k,'#f2ae38');box(8,-14,4,2,w);break;
   case 'eleni':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    band(-9,-31,19,'#2980d9');box(-6,-14,13,9,w);box(-5,-12,11,2,'#2980d9');break;
   case 'kostas':
    cut(-10,-36,21,8,k,3);box(-9,-35,19,6,'#214b8a');box(-10,-29,21,2,k);
    oval(0,-32,3,3,'#f5c236');dot(0,-32,k);box(-4,-14,9,2,GOLD);break;
   case 'nikoleta':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    specs(k,'#96e8f2');flower(7,-32,GOLD);box(-5,-14,11,2,GOLD);break;
   case 'darius':
    fringe();band(-9,-31,19,GOLD);box(-4,-14,9,2,ICE);shine(8,-12,GOLD,2);break;
   case 'yasmine':
    for(let a of [-9,9])puff(a,-25,4,shade,hair);
    band(-9,-31,19,'#ffe382');box(-5,-14,11,7,'#6e243d');pawPrint(0,-11,GOLD);break;
   case 'vasilis':
    fringe();specs(k,'#223c66');frame(8,-14,5,8,k,'#d99552');box(9,-15,3,2,w);break;
   case 'daphne':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);
    band(-9,-31,19,ICE);box(-4,-14,9,2,w);break;
   case 'nikos':
    cut(-10,-36,21,7,k,3);box(-9,-35,19,5,'#b82e38');box(-11,-30,23,2,k);
    box(-4,-18,9,2,light);break;
   case 'elena':
    puff(7,-31,5,shade,hair);band(-9,-31,19,'#ff8eb8');box(-5,-14,11,2,GOLD);break;
   case 'mei':
    cut(-10,-36,21,8,k,3);box(-9,-35,19,6,'#522469');box(-10,-29,21,2,k);
    oval(0,-32,3,3,'#a8329e');dot(0,-32,w);box(-4,-14,9,2,GOLD);break;
   case 'lin':
    cut(-10,-38,21,9,k,3);box(-9,-37,19,7,w);box(-6,-14,13,9,w);box(-5,-12,11,2,'#d93842');break;
   case 'kevin':
    fringe();specs(k,'#224a78');frame(8,-14,5,8,k,'#d49a6a');box(9,-16,2,3,'#ff6399');break;
   case 'jin':
    puff(0,-34,5,shade,hair);specs('#593242','#96e8f2');box(-5,-14,11,2,GOLD);break;
   case 'grace':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);flower(7,-32,'#ff75a0');box(-5,-14,11,2,GOLD);break;
   case 'victor':
    fringe();band(-9,-31,19,ICE);box(-4,-14,9,2,GOLD);shine(8,-12,ICE,2);break;
   case 'hana':
    for(let a of [-9,9])puff(a,-25,4,shade,hair);band(-9,-31,19,'#ff9ec4');box(-5,-14,11,7,'#5c1c3d');pawPrint(0,-11,GOLD);break;
   case 'danny':
    cut(-10,-36,21,8,k,3);box(-9,-35,19,6,'#18428c');box(-11,-29,23,2,'#ff7024');box(-4,-14,9,2,'#ff7024');break;
   case 'clara':
    for(let a of [-9,9])puff(a,-24,4,shade,hair);specs(k,'#a8f2ff');box(-5,-14,11,2,GOLD);break;
   case 'raymond':
    cut(-10,-35,21,7,k,3);box(-9,-34,19,5,'#4c7852');box(-4,-18,9,2,light);break;
   case 'evelyn':
    puff(0,-34,5,shade,hair);specs('#253661','#b5f2ff');box(-5,-14,11,2,ICE);shine(8,-13,GOLD,2);break
   }
  })
 })
}

function regularDetails(id,beat){
 const k=INK,w=MILK;
 switch(id){
 case 'chef':
  icon('slice',9,-8+beat);break;
 case 'deli':
  cut(-10,-32,21,6,k,2);box(-9,-31,19,4,'#47bc9a');box(-11,-28,23,2,k);
  box(-6,-14,12,9,'#175578');box(-4,-12,8,5,'#3089ae');box(2,-13,4,2,GOLD);
  break;
 case 'library':
  oval(4,-33,5,5,k);oval(4,-33,4,4,'#874237');box(2,-35,4,2,'#c57349');
  box(-1,-31,11,2,'#bb74d9');frame(-8,-13,9,10,k,'#405b91');frame(0,-13,9,10,k,'#405b91');
  for(let a of [-7,1]){box(a,-12,7,7,w);for(let b=-11;b<-5;b+=2)box(a+1,b,5,1,'#ac9aa3')}
  break;
 case 'vetro':
  box(-6,-10,12,2,'#ad3552');box(4,-13,3,2,w);
  box(7,-10,10,2,k);box(12,-14,2,5,k);oval(13,-15,6,2,k);oval(13,-16,5,1,w);
  cut(8,-21,11,6,k,3);cut(9,-20,9,4,'#99a9bc',2);box(10,-19,5,1,w);box(12,-22,2,2,GOLD);
  break;
 case 'park':
  cut(-11,-36,23,7,k,3);box(-9,-35,19,6,'#af7d44');box(-10,-31,21,2,'#624036');
  cut(-14,-29,29,4,k,1);box(-13,-28,27,2,'#f0c268');box(-1,-33,3,3,GOLD);
  for(let a of [-5,1]){cut(a,-14,5,7,k,1);box(a+1,-13,3,3,'#485471');box(a+1,-10,3,2,ICE)}break;
 case 'station':
  box(-1,-14,3,5,'#f2b045');for(let a of [-4,4])for(let b of [-13,-10])dot(a,b,GOLD);
  frame(6,-13,9,6,k,GOLD);box(7,-12,6,1,w);box(8,-10,4,1,'#ae5028');dot(13,-9,k);break;
 case 'block':
  for(let a of [-6,-1,4,7]){
   oval(a,-30-(a===-1?4:1),4,4,k);oval(a,-30-(a===-1?4:1),3,3,'#d4bdc8');
   box(a-2,-32-(a===-1?4:1),3,2,w)
  }
  for(let a=-5;a<6;a+=2)box(a,-15+round(3*cos(a*.36)),2,2,w);
  oval(8,-9,4,4,k);oval(8,-9,3,3,'#e6b8d0');cut(4,-9,10,8,k,2);box(5,-8,8,5,'#a24072');box(8,-7,2,2,GOLD);break;
 case 'coleman':
  frame(11,-18,5,10,k,'#99bed6');cut(8,-12,11,12,k,2);cut(9,-11,9,9,'#c64835',1);
  box(11,-11,1,9,'#fa9369');box(15,-11,1,9,'#fa9369');box(13,-8,4,3,GOLD);dot(14,-7,k);
  for(let a of [9,15])box(a,-1,3,2,k);break;
 case 'spring':
  // One more pigeon for Leo to count.
  at(1,-35,()=>{
   oval(0,-1,5,3,k);oval(-1,-1,4,2,'#909bbc');box(-5,-1,5,2,'#576484');
   oval(3,-4+beat,2,2,k);dot(4,-4+beat,w);box(5,-4+beat,2,1,GOLD);box(1,-3,3,1,MINT)
  });
  frame(-8,-13,10,11,k,'#b86d4b');box(-6,-12,6,8,w);box(-5,-14,4,2,'#8191b0');
  for(let a=-6;a<-1;a++)box(a,-10,1,4,k);break
 }
}
