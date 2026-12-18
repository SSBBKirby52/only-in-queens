'use strict';
// This row already has a two-story house. Keep its footprint and the
// neighborhood random sequence so existing streets and saved positions match.
const brendanHome={id:'home',name:'Home',x:365,y:1574};
const atHome=(x,y)=>x>=312&&x<=416&&y>=1462&&y<=1573;
function street89(){
 const prior=seed;
 street(416,1478,26,125,true);
 seed=prior;
 for(const y of [1478,1595]){
  box(416,y,26,8,'#747a8e');
  for(let x=418;x<441;x+=5)box(x,y,3,8,'#fff1d8')
 }
 crossingSign(439,1491,'163 Av','89 St',true)
}
function frontPorch(x,y,w){
 const cx=x+floor(w/2);
 // Turquoise front door, flower boxes and a paw-print mat.
 frame(cx-11,y-30,23,31,INK,'#fff1c7');
 frame(cx-9,y-28,19,29,'#234456','#298482',2);
 frame(cx-6,y-25,13,11,'#19516a','#ffcb64');
 box(cx-5,y-24,11,4,'#ffedac');box(cx,y-24,1,9,'#784050');box(cx-5,y-20,11,1,'#784050');
 for(let d of [-1,1]){
  frame(cx-2+d*4,y-10,5,9,'#1d5667','#3aaba0');
  const a=cx+d*15;
  frame(a-2,y-25,5,10,INK,GOLD);box(a-1,y-24,3,6,MILK);box(a-3,y-26,7,2,INK);
  for(const k of [y-53,y-28]){
   const m=x+floor(w*(d<0?1:5)/6);
   for(let i of [-5,1]){
    box(m+i,k+2,5,6,'#ffe694');box(m+i,k+3,5,2,MILK);box(m+i,k+9,5,5,'#ed9a53')
   }
   frame(m-10,k+15,21,5,'#6f4043','#d56540');
   for(let j=-8;j<=8;j+=4){oval(m+j,k+14,2,2,'#276557');oval(m+j,k+13,2,1,'#75b754');dot(m+j,k+12,j%8?MILK:'#ff6354')}
  }
 }
 box(cx+5,y-13,3,3,INK);box(cx+5,y-13,2,2,GOLD);
 cut(cx-11,y+7,23,10,INK);cut(cx-10,y+8,21,8,'#2c7281');pawPrint(cx,y+12,MILK);
 const m=cx+21;
 box(m,y-4,3,20,INK);box(m+1,y-4,1,19,'#f8d4a9');
 cut(m-6,y-6,14,10,INK);cut(m-5,y-5,12,8,'#c53c46');box(m-4,y-4,10,2,'#ff8962');
 box(m+4,y-10,1,9,INK);box(m+5,y-10,5,4,GOLD)
}
function homeMarker(){
 const x=brendanHome.x,y=1514+(titleMotion.matches?0:round(1.4*sin(time*3)));
 cut(x-28,y-19,57,18,INK,4);cut(x-26,y-17,53,14,MINT,3);
 poly(INK,x-5,y-2,x+5,y-2,x,y+4);poly(MINT,x-3,y-3,x+3,y-3,x,y+1);
 poly(NAVY,x-20,y-10,x-15,y-15,x-10,y-10);box(x-19,y-10,9,5,NAVY);box(x-16,y-8,3,3,MINT);
 label('Home',x-4,y-13,NAVY,1,1)
}

let homeRested=false;
function homeOptions(){
 return [['Rest',restAtHome],['Watch TV',()=>startIntro('home')],['Leave',leaveHome]]
}
function openHome(fromTV=false){
 const waking=P.wokeAtHome&&!fromTV;
 if(waking){
  // A defeat cancels the trip, including Chumley's path from the old area.
  battle=null;conversation=null;walk=0;trail=[];
  dog={x:P.x-24,y:P.y+2,face:0,step:0};
  scatterEnemies(5)
 }
 halt();mode='home';backMode='world';sub='';buttons=[];toastTime=0;
 homeRested=!!P.wokeAtHome;selected=fromTV?1:waking?2:0;cols=3;inputList=homeOptions().map(a=>a[1]);
 if(!fromTV){save();chime([62,69,74],.14)}
 announce(P.nick?'Home. Everyone fully recovers here, including Nicholas.':P.rosa?'Home. Rest restores Brendan, Chumley and Rosa.':waking?'You and Chumley wake up at home, fully rested. Leave selected.':"Home on 89th Street. Rest for free to restore Brendan's HP and SP and Chumley's HP, watch the opening on TV, or leave.")
}
function leaveHome(){
 delete P.wokeAtHome;buttons=[];sfx('tap');roam()
}
function restAtHome(){
 heal();pup().hp=dogMax();restRosa();restNick();save();selected=0;homeRested=true;sfx('item');
 announce('Everyone fully rested. Brendan has '+P.hp+' HP and '+P.sp+' SP. Chumley has '+pup().hp+' HP and the good cushion.')
}
function homeView(){
 const w=min(405,W-14),x=floor((W-w)/2),h=P.nick?(P.rosa?130:113):P.rosa?113:H<285?86:101,y=H-h-8;
 storyScene(y+6,(t,l,r,top,bottom)=>livingRoom(t,l,r,top,bottom,false),titleMotion.matches?0:time);
 storyPlace('Home','89th Street',true);
 iconButton(P.mute?'muted':'sound',W-69,8,soundToggle,'Sound (V)');
 iconButton('close',W-37,8,leaveHome,'Leave home');
 panel(x,y,w,h);
 const gap=floor((w-76)/2),dogY=y+(h===86?23:26);
 label('Brendan',x+13,y+11,GOLD,1,1);
 label('Chumley',x+13,dogY,GOLD,1,1);
 function meter(a,b,width,name,n,cap,c,d){
  const s=n+'/'+cap;
  label(name,a,b,c,1,1);bar(a+17,b,width-measure(s)-30,n,cap,c,d);label(s,a+width-9,b,MILK,1,0,'right')
 }
 meter(x+68,y+11,gap,'HP',P.hp,hpMax(),'#69e995','#27976b');
 meter(x+68+gap,y+11,gap,'SP',P.sp,spMax(),ICE,'#3978c9');
 meter(x+68,dogY,2*gap,'HP',pup().hp,dogMax(),'#69e995','#27976b');
 if(P.rosa){
  label('Rosa',x+13,y+41,GOLD,1,1);
  meter(x+68,y+41,gap,'HP',P.rosa.hp,rosaMax(),MINT,'#27976b');
  meter(x+68+gap,y+41,gap,'SP',P.rosa.sp,rosaSP(),ICE,'#3978c9')
 }
 if(P.nick){
  const ny=y+(P.rosa?57:41);
  label('Nicholas',x+13,ny,GOLD);
  meter(x+68,ny,gap,'HP',P.nick.hp,nickMax(),MINT,'#27976b');
  meter(x+68+gap,ny,gap,'SP',P.nick.sp,nickSP(),ICE,'#3978c9')
 }
 const text=selected===1?'Watch the Phantom A report again.':selected===2?
  (P.wokeAtHome?'You wake up at home, fully rested.':'Back outside to Howard Beach.'):
  homeRested?'Rested! Chumley got the good cushion.':'Rest for free to fully heal everyone.';
 mid(text,W/2,y+(P.nick&&P.rosa?74:P.rosa||P.nick?58:h===86?37:43),homeRested&&selected===0?MINT:MILK);
 simpleList(homeOptions(),x+11,y+h-(h===86?34:38),w-22,h===86?24:27,4,3)
}
