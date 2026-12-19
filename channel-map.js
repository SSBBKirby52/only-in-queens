'use strict';
let channelMapOpen=false;
const channelStop=i=>i===5&&!P.rosa?['Rosa / Pier',glassArtist]:channelStops[i];
function visitChannel(i){
 const [name,n]=channelStop(i);
 if(n){roam();toNPC(n);return}
 // Switching maps browses walking routes. Board the train at an agent.
 channelMapOpen=false;trailMapOpen=i===10;
 selected=0;inputList=[];buttons=[];sfx('tap');announce(name+'. Choose a destination to walk to.')
}
function channelMap(){
 const stack=W<400&&H>=372,hh=stack?min(502,H-12):min(354,H-12);
 const {x,y,w,h}=modal('Broad Channel   /   Map',stack?310:410,hh);
 const row=stack?(h>=428?24:20):min(28,floor((h-56)/channelStops.length));
 const mh=h-62-(stack?row*Math.ceil(channelStops.length/2)+7:0),mw=min(round(mh*.868),w-(stack?26:148));
 const left=stack?round((W-mw)/2):x+11+floor((w-148-mw)/2),top=y+34;
 const X=u=>left+round((u-60)*mw/1640),Y=v=>top+round((v-3500)*mh/2620);
 function patch(a,b,r,d,c){box(X(a),Y(b),max(1,X(r)-X(a)),max(1,Y(d)-Y(b)),c)}
 frame(left-1,top-1,mw+2,mh+2,INK,'#377b9d');
 crop(left,top,mw,mh,()=>{
  for(let j=0;j<mh;j+=4)box(left,top+j,mw,1,'#4189a4');
  for(const [a,b,r,d] of islandLots)patch(a,b,r,d,'#89be78');
  for(const [a,b,r,d] of islandDocks)patch(a,b,a+r,b+d,'#f3ad72');
  for(const [v,a,b] of islandRoads)patch(a,v-19,b,v+19,'#fff4c4');
  patch(458,3980,492,4990,'#fff4c4');patch(1086,3900,1122,5520,'#fff4c4');
  patch(730,3512,866,6055,'#fff4c4');patch(771,3512,825,6055,'#e78648');
  line(X(942),Y(5695),X(1012),Y(5850),'#fff4c4',2);
  for(const [a,b,r,d] of channelSites)patch(a,b,r,d,'#c47e60');
  patch(1540,3520,1628,5350,NAVY);
  for(let k=3545;k<5360;k+=64)patch(1554,k,1614,k+32,MILK);
  for(const e of wild)if(e.index>=channelPatrolStart&&e.index<marketStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  button(left,top,mw,mh,()=>{
   const a=60+(hoverX-left)*1640/mw,b=3500+(hoverY-top)*2620/mh;
   const enemy=wild.find(e=>e.index>=channelPatrolStart&&e.index<marketStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(enemy)toNPC(enemy);else go(a,b)
  },'Walk to this spot');
  for(const i of channelStops.keys()){
   const [name,n]=channelStop(i);
   if(!n)continue;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitChannel(i),'Walk to '+name);
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,hot||i===selected?GOLD:n===rockBridgeTrigger?(rockOpen()?MINT:ROSE):n===bcAgent&&railOpen()?MINT:n===jettyBell?(won('tug')?MINT:ROSE):n.storeName?MINT:MILK,2);
   mid(i+1,u,v-3,NAVY,1,1)
  }
  const u=X(P.x),v=Y(P.y);
  oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
 });
 const bx=stack?x+11:x+w-127,by=stack?top+mh+7:top;
 const entries=channelStops.map((_,i)=>[(i<10?i+1+'  ':'')+channelStop(i)[0],()=>visitChannel(i)]);
 simpleList(entries,bx,by,stack?w-22:116,row-2,2,stack?2:1);
 const desc=['Athletic Club   /   Meet Kit',railHint(bcAgent),'High Tide   /   Clothing and shoes','Salty Paws   /   Food and collars','Drift Weapons   /   Magic gear',P.rosa?'Visit Beck on the docks':'Help Rosa relight the pier','Library   /   West 17th Rd',"Adrienne's NYC   /   Takeout",won('tug')?'South Pier   /   Boss defeated':'South Pier   /   Boss 2',rockOpen()?'Cross Bay Bridge to Rockaway Beach!':'Opens after clearing Stop & Shop','Show Jamaica Bay walking routes','Show Howard Beach walking routes'];
 mid(desc[selected]||'Choose a stop to walk there.',W/2,y+h-17,GOLD,1,1)
}
function channelJournal(){
 const {x,y,w,h}=modal('Broad Channel journal',326,224);
 const {beaten,seen}=guideProgress();
 label('Island wildlife',x+13,y+35,ICE,1,1);
 channelSpecies.forEach((kind,i)=>{
  const a=y+52+i*15,clear=beaten.has(kind),known=seen.has(kind);
  frame(x+14,a,7,7,FADE,NAVY);if(clear)box(x+16,a+2,3,3,MINT);
  label(known?bestiary[kind][0]:'Unknown',x+28,a,clear?MINT:known?MILK:FADE);
  label(clear?'Beaten':known?'Seen':'Unseen',x+w-14,a,clear?MINT:GOLD,1,0,'right')
 });
 box(x+13,y+112,w-26,1,EDGE);
 const stats=[['Patrols beaten',channelWins()+' / '+channelPatrols.length],['Neighbors met',channelFolk.filter(n=>told(n.id)).length+' / '+channelFolk.length],['A train',railOpen()?'Open   /   $'+ticketPrice+' each':told('noel')?'Suspended':'Noel Rd'],['Boss 2   /   South Pier',won('tug')?'Cleared':seen.has('tug')?'Seen':'Stop 9']];
 stats.forEach(([name,value],i)=>{label(name,x+14,y+119+13*i);label(value,x+w-14,y+119+13*i,GOLD,1,1,'right')});
 mid(won('tug')?'Fifth note   /   First Mate Collar':channelGoal()[0],W/2,y+175,ICE,1,1);
 simpleList([['Map',()=>openUI('map')],['Neighbors',()=>openUI('neighbors')],['Bestiary',openBestiary],['Close',closeUI]],x+12,y+191,w-24,22,3,4)
}
