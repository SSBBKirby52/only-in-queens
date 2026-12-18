'use strict';
// Channel 7's morning anchor, drawn separately from the world residents.
function newsAnchor(t){
 const skin='#ce805d',sun='#f7b57a',shadow='#994352',hair='#261931',curl='#48233e';
 const blink=mod(t,3.35)<.12,open=sin(t*18)>.16&&sin(t*4.1)<.94;
 at(74,104,()=>{
  // Curls, neck, lapels and microphone.
  oval(0,-45,30,30,hair);cut(-28,-47,56,34,hair,5);
  for(let i=0;i<12;i++){
   const x=round(cos(i*.52)*25),y=-45+round(24*sin(i*.52));
   oval(x,y,9,10,hair);oval(x-1,y-2,7,7,curl);
   if(i>=6)oval(x-3,y-5,4,2,'#76324b')
  }
  frame(-9,-29,19,20,INK,shadow,2);box(-7,-21,15,9,skin);
  poly(INK,-45,1,-41,-15,-15,-26,0,-16,15,-26,40,-15,45,1);
  poly('#bc3051',-42,0,-38,-14,-15,-23,0,-14,15,-23,38,-14,42,0);
  poly('#ed4e55',-37,0,-35,-14,-14,-22,0,-10,14,-22,34,-14,36,0);
  poly(MILK,-10,-20,0,-15,11,-20,6,0,-6,0);
  for(let d of [-1,1]){
   poly('#912046',d*12,-24,d*21,-15,d*14,-13,d*18,-10,d*8,0,d*4,0);
   poly('#ff8565',d*12,-24,d*19,-16,d*12,-14,d*16,-11,d*6,0,d*3,0);
   line(d*29,-7,d*30,-1,'#b82c4f',2)
  }
  cut(13,-12,6,6,INK);box(15,-9,2,7,INK);box(14,-11,3,1,FADE);
  // Face and pearl earrings.
  for(let d of [-1,1]){
   oval(20*d,-42,5,7,shadow);oval(21*d,-43,3,5,skin);
   oval(22*d,-35,3,4,'#a75041');oval(22*d,-36,3,3,GOLD);oval(22*d-1,-37,1,1,MILK)
  }
  cut(-21,-62,43,38,shadow,11);cut(-20,-61,41,35,skin,10);cut(-18,-59,37,32,sun,9);
  for(let d of [-1,1]){
   const a=d*9;
   line(a-4,-52,a+3,-53,hair,2);
   if(!blink){
    cut(a-5,-48,11,7,MILK);cut(a-3,-48,7,7,hair);box(a-2,-47,2,2,'white');
    box(a-5,-49,11,2,hair);box(a+d*5,-50,2,2,hair)
   }else box(a-4,-45,9,2,hair);
   box(a-3,-39,7,2,'#ec8961')
  }
  line(-1,-43,-2,-39,skin);box(-1,-39,4,1,shadow);
  cut(-5,-35,11,open?6:3,'#ab2541',1);box(-3,-34,7,open?2:1,open?MILK:'#f96964');
  for(let j=0;j<5;j++){oval(-18+j*6,-55-j*3,6,6,hair);oval(-19+j*6,-57-j*3,5,4,curl)}
  for(let j=0;j<3;j++)oval(10+5*j,-67+j*5,6,6,hair)
 })
}
function newsGlobe(t){
 // Crossed orbit rings around the spinning Unisphere.
 poly('#164679',-12,30,-4,13,5,13,13,30);
 box(-15,28,31,2,ICE);oval(0,0,20,20,'#1e6f9f');oval(0,0,19,19,'#164681');
 const c='#8cf7f6';
 for(let i=0;i<147;i++){
  const a=i*.043;
  dot(20*cos(a),20*sin(a),MILK);dot(20*cos(a),7*sin(a),ICE);
  dot(18*cos(a),-10+4*sin(a),ICE);dot(18*cos(a),10+4*sin(a),ICE);
  for(let k=0;k<3;k++)dot(20*cos(a)*cos(t*2+k*1.047),20*sin(a),c);
  for(let d of [-1,1])dot(27*cos(a),14*d*cos(a)+6*sin(a),GOLD)
 }
 for(let i=0;i<7;i++){const a=i*4.3+t*1.6;box(13*cos(a)-2,9*sin(i*7)-1,5,3,'#72d7c9')}
}
function newsStudio(t,l,r,top,bottom){
 const w=r-l,globe=intro.index===6;
 // Skyline through the studio windows.
 box(l,top,w,bottom-top,'#0d1a45');
 const sky=min(0,top+13);
 for(let i=0;i<22;i++){
  const step=(85-sky)/22;
  box(l,sky+i*step,w,step+1,'rgb('+(74+8*i)+','+(111+3*i)+','+(197-2*i)+')')
 }
 const horizon=round(56+top*.24);
 oval(124,horizon-10,23,23,'#ffcd95');oval(124,horizon-10,18,18,'#fff6bb');
 for(let x=l,i=0;x<r;x+=11,i++){
  const y=horizon+mod(19*i,32)-12;
  box(x,y,12,113-y,'#685787');box(x+2,y-3,4,3,'#685787');
  for(let j=y+3;j<96;j+=5)box(x+2,j,4,2,'#ea9e87');
  const y2=horizon+mod(i*7,23)+9;
  box(x+3,y2,12,max(1,115-y2),'#23386f')
 }
 for(let x=5;x<r;x+=58){box(x,sky,4,109-sky,'#27437a');box(x,sky,1,109-sky,'#84caf1')}
 for(let x=-53;x>l;x-=58)box(x,sky,4,109-sky,'#27437a');
 for(const y of [sky,round(39+top*.4),87]){
  box(l,y,w,4,'#173261');box(l,y+3,w,1,'#669bc3')
 }
 box(l,90,w,14,'#24448a');box(l,90,w,2,ICE);
 if(top<-49){
  const yy=floor(top*.52);
  cut(54,yy-13,162,28,'#182654eb');cut(56,yy-11,158,24,'#255699');
  mid('QUEENS TODAY',135,yy-7,MILK,2,1);box(60,yy+10,150,2,GOLD)
 }
 // Over-the-shoulder monitor.
 frame(132,35,125,66,'#112245','#548fc7',2);
 frame(136,39,117,58,INK,'#1c417a',2);
 for(let i=0;i<10;i++)box(138,41+i*5,113,1,'#24548d');
 for(let i=0;i<14;i++)box(139+8*i,42,1,49,'#285998');
 if(globe)at(195,64,()=>newsGlobe(t));
 else at(195,86,()=>foeArt.train(t,0,false));
 box(138,86,113,9,'#141936');
 mid(globe?'FLUSHING MEADOWS':'HOWARD BEACH',195,87,ICE,1,1);
 cut(141,43,27,11,'#d52a43');mid('LIVE',154,45,MILK,1,1);
 newsAnchor(t);
 // News desk, lower third and crawl.
 box(l,103,w,bottom-103,'#182047');box(l,102,w,6,'#65acd0');box(l,102,w,2,'#cdf1f3');
 poly('#e0f0e7',51,103,91,103,96,107,46,107);
 box(l,109,w,16,'#bd213f');box(l,110,w,1,'#ff7272');box(l,124,w,2,'#701739');
 mid('ANOMALIES ACROSS QUEENS',156,113,MILK,1,1);
 poly('#ffc644',12,106,59,106,50,127,4,127);
 poly('#18254f',11,106,55,106,46,127,3,127);
 mid('Q7',29,109,MILK,2,1);
 box(l,128,w,16,'#131d40');box(l,143,w,1,ICE);
 const crawl='    ASTORIA + PARKING METERS NOW ACCEPT APOLOGIES    /    JAMAICA + BUS ARRIVES YESTERDAY    /    HOWARD BEACH + SEAGULL DECLINES COMMENT    /';
 const span=measure(crawl)+22;
 for(let x=l-mod(floor(t*24),span);x<r;x+=span)label(crawl,x,133,ICE);
 for(let y=148;y<bottom;y+=5)box(l,y,w,2,'#233566');
 if(bottom>213){
  const y=144+round((bottom-144)*.25);
  cut(98,y-18,74,34,'#142550',6);mid('Q7',135,y-12,'#5378ad',3,1)
 }
 // Brief signal lock at the first news cut. No flash or strobe.
 if(intro.index===5&&intro.age<.3&&!titleMotion.matches){
  for(let i=0;i<55;i++)box(l+mod(i*97,w),top+mod(i*39+round(80*intro.age),bottom-top),16+i*5%100,2,'#9fd4ff70')
 }
}
