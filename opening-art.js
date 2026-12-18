'use strict';
// Compose on a fixed pixel grid. Wide displays see more of the block,
// portrait displays see more sky and foreground. No cropping the characters.
let storyFrame;
function storyScene(height,draw,t){
 const z=min(W/270,height/156),w=round(W/z),h=round(H/z);
 if(storyFrame?.width!==w||storyFrame.height!==h)storyFrame=surface(w,h);
 const x=floor((w-270)/2),y=floor((height/z-156)*.62);
 on(storyFrame,()=>at(x,y,()=>draw(t,-x,w-x,-y,h-y)));
 stamp(storyFrame,0,0,1,W,H)
}
function storyPlace(place,when,home=false){
 const x=8,y=8,w=max(measure(place,1,1),measure(when))+19;
 cut(x,y,w,29,'#0c122cef',4);
 box(x+4,y+5,2,19,home?MINT:GOLD);
 label(place,x+10,y+6,MILK,1,1);
 label(when,x+10,y+17,home?MINT:GOLD)
}
function housePlant(x,y){
 at(x,y,()=>{
  oval(0,0,13,3,'#43264177');
  for(let d of [-1,1]){
   line(0,-10,5*d,-36,'#20524f',2);
   for(let i=0;i<4;i++){
    const a=d*(8-i%2*4),b=-15-i*6;
    oval(a,b,7,4,'#194456');oval(a,b-1,6,3,i%2?'#42985e':'#75b956');
    line(0,b+3,d*11,b-1,'#205647')
   }
  }
  frame(-8,-12,17,12,'#5b2b39','#c35038');box(-6,-10,3,8,'#ff9662');
  frame(-10,-14,21,5,'#63253b','#f78950')
 })
}
function homeShelf(x){
 frame(x,35,47,76,'#442641','#834139',2);
 for(let j=0;j<4;j++){
  const y=53+17*j;
  box(x+4,y-14,39,14,'#502c40');
  for(let i=0;i<8;i++){
   const h=8+mod(i*29+j*23,6),a=x+4+5*i;
   box(a,y-h,4,h,['#de7356','#5a8ca9','#6cb59f','#bc5453','#d8a053'][(i+2*j)%5]);box(a,y-h+2,4,1,'#ffe9b8')
  }
  box(x+2,y,43,2,'#e0925b')
 }
 frame(x-1,33,49,5,'#582d40','#d78450')
}
function livingRoom(t,l,r,top,bottom,news){
 // Wainscoting, parquet boards and a bay window looking onto 89th Street.
 const width=r-l;
 box(l,top,width,112-top,'#f5bc7d');
 for(let x=-400;x<r;x+=12){
  box(x,top,4,80-top,'#efaa74');for(let y=71;y>top;y-=19)box(x+1,y,2,2,'#ffd793')
 }
 const trim=min(-2,top+16);
 box(l,top,width,trim-top,'#ad695a');box(l,trim,width,7,'#87494a');box(l,trim+4,width,4,'#ffc78c');
 box(l,78,width,34,'#ae6252');box(l,77,width,4,'#763e46');box(l,77,width,2,'#ffce84');
 for(let x=l;x<r;x+=8)box(x,81,1,26,'#904849');
 box(l,106,width,6,'#603344');box(l,106,width,2,'#d68459');
 for(let y=112;y<bottom;y+=10){
  box(l,y,width,10,'#99524a');box(l,y+1,width,9,'#cb7451');box(l,y+1,width,1,'#ef9b61');
  for(let x=-450+y%4*20;x<r;x+=48){box(x,y,1,10,'#8d4543');box(x+6,y+5,15,1,'#be624b');box(x+32,y+7,9,1,'#dd8459')}
 }
 frame(126,18,85,53,'#6a3643','#ffe9b6',3);box(131,23,75,42,'#90d9ed');
 oval(177,35,8,8,'#fff6b7');cut(143,35,21,4,MILK);cut(148,32,9,6,MILK);
 for(let i=0;i<10;i++){const x=131+i*8;box(x,52-i%3*3,8,13+i%3*3,'#7a8daf');box(x+2,55-i%3*3,3,4,'#ffe9c7')}
 for(let i=0;i<8;i++){oval(134+10*i,62-i%3,9,7,'#44905c');oval(133+10*i,60-i%3,7,5,'#93c958')}
 box(167,22,3,45,MILK);box(131,44,75,3,MILK);frame(121,66,95,6,'#763948','#ffeba9');
 for(const d of [-1,1]){
  const x=168+d*37;
  poly('#7b3448',x-9,16,x+10,16,x+5,48,x+9,67,x-8,67,x-6,46);
  for(let i=-1;i<=1;i++)box(x+i*5-1,18,3,46,'#d65b50');
  box(x-7,47,15,4,GOLD)
 }
 frame(116,14,105,4,'#743843','#c66e4d');housePlant(107,114);
 // The clock shows the morning bulletin time.
 oval(77,30,12,12,'#613042');oval(77,30,10,10,MILK);
 line(77,30,72,34,'#774853',2);line(77,30,77,22,INK);dot(77,30,'#c73d43');
 for(let h=0;h<12;h++)dot(77+9*cos(h*Math.PI/6),30+9*sin(h*Math.PI/6),INK);
 for(const x of [-58,282])homeShelf(x);
 frame(225,30,27,33,'#733344','#d78550',2);frame(228,33,21,27,MILK,'#5386a8',2);pawPrint(238,46,MILK);
 if(top<-42){
  // Pendant and framed skyline above the TV.
  const y=round((top+12)*.45);
  box(162,top,2,y-top,'#57334a');oval(163,y+4,9,7,'#fff6bc');
  poly('#9b3d3d',138,y+4,151,y-10,175,y-10,188,y+4);
  poly('#ff9a4b',141,y+2,153,y-8,173,y-8,185,y+2);
  frame(26,y-18,75,36,'#713644',MILK,2);box(30,y-14,67,28,'#b26f92');oval(61,y,9,9,'#ffd074');
  for(let i=0;i<13;i++){const h=6+(i*11%12);box(31+i*5,y+14-h,5,h,'#443553');box(32+i*5,y+16-h,2,2,GOLD)}
 }
 poly('#ffde822e',135,68,192,68,124,145,34,145);
 // Woven rug and teal sofa.
 oval(143,142,107,24,'#863944');oval(143,140,104,23,'#ffc072');oval(143,140,99,20,'#a4384c');oval(143,140,94,17,'#df5d46');
 oval(143,140,64,12,'#b33744');oval(143,140,59,9,'#fe9960');
 for(let x=65;x<230;x+=13)box(x,139,4,2,'#ffbb69');
 oval(197,123,62,7,'#54284165');
 for(let x of [150,239])frame(x,115,8,10,INK,'#823f40');
 cut(142,74,108,45,INK,6);cut(144,76,104,38,'#24606a',5);
 for(let i=0;i<3;i++){
  const x=147+i*32;
  cut(x,77,31,30,'#3a9494',4);box(x+3,78,25,2,'#66c6ab');box(x+13,89,3,2,'#28727d')
 }
 cut(146,101,100,20,'#174259',3);cut(146,102,100,10,'#55b5a0',3);box(150,103,93,2,'#93d8ab');
 for(let x of [137,238]){cut(x,93,17,27,INK,4);cut(x+2,95,13,23,'#2c7983',3);cut(x+2,95,13,8,'#64c5aa',3)}
 cut(209,86,24,19,'#913e47');cut(210,87,22,17,'#ffb84a');pawPrint(221,96,'#ce5441');
 // CRT and console.
 oval(54,126,45,6,'#55304577');
 frame(15,94,77,32,INK,'#ad6245',2);
 frame(18,99,71,21,'#6d3442','#573048',2);
 for(let i=0;i<10;i++){box(21+i*4,104,3,14,i%3?'#60819a':'#b56c57');box(21+i*4,106,3,2,MILK)}
 frame(64,105,22,10,INK,'#4c5572');box(68,108,13,1,INK);dot(83,112,MINT);
 frame(11,93,85,6,'#55283b','#f4a25c',2);
 line(48,54,33,36,INK,2);line(49,54,62,33,INK,2);oval(49,54,10,4,INK);
 cut(20,50,67,45,INK,4);cut(22,52,63,40,'#434667',3);cut(24,54,51,36,'#171d3c',4);cut(26,56,47,32,'#2276b8',4);
 for(const y of [59,67]){oval(80,y,3,3,INK);oval(80,y-1,2,2,FADE)}
 for(let i=0;i<4;i++)box(77,77+i*2,6,1,INK);dot(80,86,MINT);
 if(news){
  cut(27,57,45,30,'#346ec4',3);oval(43,70,7,9,INK);oval(43,70,5,6,'#d68055');
  box(41,69,1,2,INK);box(45,69,1,2,INK);box(42,73,3,1,INK);cut(34,75,18,8,'#da3952',3);
  mid('Q',61,61,MILK,2,1);box(27,79,45,6,'#ef4943');box(30,81,38,2,MILK)
 }else{
  box(26,59,47,24,'#3c406e');oval(50,71,12,12,'#54729d');pawPrint(50,71,GOLD)
 }
 for(let y=60;y<86;y+=3)box(27,y,45,1,'#12193736');
 // Shoes lined up by the door (no-shoes house).
 const doorShoes=(x,y,c)=>{
  for(const a of [x,x+13]){
   cut(a-3,y,10,13,INK);box(a-2,y+2,7,7,c);cut(a-8,y+8,15,7,INK);
   box(a-7,y+10,12,3,MILK);box(a-1,y+4,4,1,MILK);box(a-1,y+6,4,1,MILK)
  }
 };
 const guests=!news?[['nick',P.nick,'#2479b7'],['rosa',P.rosa,'#6952a4']].filter(g=>g[1]):[];
 if(guests.length===2)doorShoes(248,121,worn('foot',P.nick?.gear)?.colors[1]||'#2479b7');
 if(guests.length>=1){
  const [,member,fallback]=guests.at(-1);
  doorShoes(246,guests.length===2?132:129,worn('foot',member?.gear)?.colors[1]||fallback)
 }
 doorShoes(242,guests.length===2?143:141,(!news&&worn('foot')?.colors[1])||'#345693');
 const heroX=!news&&P.nick&&P.rosa?132:122;
 oval(heroX+1,140,20,4,'#6125388c');at(heroX,139,()=>{g.scale(2,2);person(0,0,'hero',news?3:0,0,mod(t,4.7)<.13,false,{socks:true})});
 oval(180,110,21,4,'#20304b6b');at(181,110,()=>{g.scale(2,2);puppy(0,0,news?3:0,sin(t*2.2)>.5?1:0,news?null:wornCollar())});
 if(!news&&P.rosa){
  oval(217,141,18,4,'#6125388c');
  at(216,140,()=>{g.scale(2,2);person(0,0,'rosa',0,0,mod(t+1.6,4.9)<.14,false,{socks:true})})
 }
 if(!news&&P.nick){
  const nx=P.rosa?88:216,ny=P.rosa?143:140;
  oval(nx+1,ny+1,18,4,'#6125388c');
  at(nx,ny,()=>{g.scale(2,2);person(0,0,'nick',0,0,mod(t+2.4,4.4)<.14,false,{socks:true})})
 }
 if(news){cut(199,52,17,17,INK);cut(200,53,15,15,GOLD);mid('!',208,57,INK,1,1);poly(GOLD,200,65,204,67,199,72)}
 else if(sin(t*1.7)>.3)icon('heart',199,62+round(2*sin(t*3)));
 if(bottom>186){
  // Coffee table in the foreground on taller screens.
  frame(69,183,125,32,INK,'#95503c',2);frame(64,177,135,31,'#6b3540','#ee9660',3);
  frame(77,182,32,21,'#5b3852',MILK);box(80,185,26,4,'#366187');
  for(let i=0;i<4;i++)box(80,191+2*i,25,1,'#86758a');
  cut(143,190,28,8,INK);box(147,192,3,3,ROSE);box(155,192,11,3,'#48557c');
  frame(128,183,7,8,'#673341',MILK);cut(117,181,14,14,'#fff2c8');oval(124,181,7,3,MILK);oval(124,181,5,2,'#8a4c36')
 }
}
