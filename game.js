'use strict';
const GAME_NAME='Only in Queens';
const chapters=[
 {number:1,area:'Howard Beach',title:'Howard Beach',boss:'train',
  teaser:'Somewhere across the bay, a fourth note rings.',
  unlock:'Chapter 2 open!   Wildlife Refuge (Map 11)'},
 {number:2,area:'Broad Channel',title:'Jamaica Bay & Broad Channel',boss:'tug',
  teaser:'Back on Cross Bay, Stop & Shop sits at 11:59.',
  unlock:'Chapter 3 open!   A train & Stop & Shop'},
 {number:3,area:'Stop & Shop',title:'Stop & Shop',boss:'king',
  teaser:'South of Broad Channel, the Rockaway Bridge lowers.',
  unlock:'Chapter 4 open!   Rockaway Beach (South)'},
 {number:4,area:'Rockaway',title:'Rockaway Beach',boss:'kraken',
  teaser:'North of Howard Beach, the oaks of Forest Park stir.',
  unlock:'Chapter 5 open!   Forest Park (North)'},
 {number:5,area:'Forest Park',title:'Forest Park',boss:'carousel',
  teaser:'Beyond the north archway, the lights of Forest Hills wait.',
  unlock:'Chapter 6 open!   Forest Hills (North Gate)'},
 {number:6,area:'Forest Hills',title:'Forest Hills & Austin St',boss:'headliner',
  teaser:'West down Austin Street, the red arch of Astoria calls.',
  unlock:'Chapter 7 open!   Astoria (West Gate)'},
 {number:7,area:'Astoria',title:'Astoria & Hell Gate',boss:'hellgate',
  teaser:'All six allies united! The Unisphere calls from Flushing.',
  unlock:'Final Chapter open!   Flushing (NE Gate)'},
 {number:8,area:'Flushing',title:'Flushing & The Unisphere',boss:'unisphere',
  teaser:'Everything across Queens is back to normal.',
  unlock:'THE END   /   Queens Saved!'}
];
const chapter=chapters[0];
const currentChapter=()=>!bridgeOpen()?chapters[0]:!won('tug')?chapters[1]:!won('king')?chapters[2]:!won('kraken')?chapters[3]:!won('carousel')?chapters[4]:!won('headliner')?chapters[5]:!won('hellgate')?chapters[6]:chapters[7];
const chapterUnlocked=n=>n===1||n===2&&bridgeOpen()||n===3&&won('tug')||n===4&&won('king')||n===5&&won('kraken')||n===6&&won('carousel')||n===7&&won('headliner')||n===8&&won('hellgate');
const chapterCleared=n=>n===1?bridgeOpen():n===2?won('tug'):n===3?won('king'):n===4?won('kraken'):n===5?won('carousel'):n===6?won('headliner'):n===7?won('hellgate'):won('unisphere');
const SAVE='hb.phantom.v1',startX=960,startY=446;
const fresh={chumley:newPup(),x:startX,y:startY,face:0,hp:40,sp:12,xp:0,xpVersion,bag:[2,1,0],money:10,beaten:[],met:[],tokens:[],done:false,read:false,mute:false,ending:false};
let P=JSON.parse(JSON.stringify(fresh));
let canSave=true,hasGame=false;
try{
 const data=JSON.parse(localStorage.getItem(SAVE));
 if(data&&data.bag){migrateXP(data);migratePup(data);P=data;hasGame=true}
}catch(e){canSave=false}
function save(player=P){if(player.hp<=0)return;hasGame=true;try{localStorage.setItem(SAVE,JSON.stringify(player))}catch(e){canSave=false}}
let dog={x:P.x-24,y:P.y+2,face:0,step:0},step=0,walk=0,cx=0,cy=0,route=[],arrive=null,routeX=null,routeY=null,keys={},hoverX=-1,hoverY=-1,buttons=[],mode='world',selected=0,message='',toastTime=0,sub='',backMode='world',battle=null,conversation=null,fx=[],lock=0;
let touch=matchMedia('(pointer:coarse)').matches,last=0,ignoreTap=0;
const $=id=>document.getElementById(id);
function size(){
 const w=innerWidth,h=innerHeight;
 let scale=min(w/292,h/234,max(w/650,h/324));
 if(w<h)scale=min(w/270,h/327);
 if(w>=h&&h<525)scale=min(w/300,h/242);
 W=round(w/scale);H=round(h/scale);canvas.width=W;canvas.height=H;screen.imageSmoothingEnabled=false;
}
addEventListener('resize',size);size();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),won=id=>P.beaten.includes(id),told=id=>P.met.includes(id),notes=()=>['gull','crab','radio'].filter(won).length;
const pharmacist={id:'walgreens',name:'Mina',x:967,y:951};
const gearClerk={id:'baygear',name:'Roxy',x:636,y:628,storeName:'Bay Gear',slots:apparelSlots};
const weaponClerk={id:'starline',name:'Stella',x:924,y:628,storeName:'Starline Weapons',slots:['weapon']};
const starline={x:896,y:602,w:132,h:71};
const folk=[
 {id:'chef',who:'chef',name:'Sal at New Park',x:1019,y:449},
 {id:'deli',who:'clerk',name:'Rae',x:1148,y:429},
 {id:'library',who:'librarian',name:'Ms. Page',x:610,y:229},
 {id:'vetro',who:'host',name:'Vinny at Vetro',x:991,y:1733},
 {id:'park',who:'ranger',name:'Ranger Dee',x:1477,y:1891},
 {id:'station',who:'conductor',name:'The conductor',x:1985,y:776},
 {id:'block',who:'neighbor',name:'Mrs. Rossi',x:649,y:427},
 {id:'coleman',who:'pilot',name:'Jules',x:1803,y:751},
 {id:'spring',who:'kid',name:'Leo',x:185,y:1431},
 {id:'bridge',name:'Frank',x:1903,y:1467},
 {id:'dock',name:'Mia',x:1022,y:1256},
 {id:'bakery',name:'Marco',x:424,y:790},
 {id:'chapel',name:'Gia',x:120,y:625},
 {id:'party',name:'Theo',x:993,y:1419},
 {id:'bruno',name:'Nico',x:639,y:773},
 ...neighbors,pharmacist,gearClerk,weaponClerk,petcoClerk,bridgeOfficer,...refugeFolk,...channelFolk,glassArtist,...rockFolk,...forestFolk,...hillsFolk,...astoriaFolk,...flushingFolk
];
const spots=[[424,248],[134,970],[677,1305],[823,1897],[1246,1020],[1555,412],[2003,1395],[1670,1924]];
function locationName(){
 if(inFlushing())return flushingLocation();
 if(inAstoria())return astoriaLocation();
 if(inHills())return hillsLocation();
 if(inForest())return forestLocation();
 if(inRockaway())return rockLocation();
 if(inMarket())return marketZone();
 if(dist(P,marketDoor)<76)return 'Stop & Shop';
 if(inChannel())return channelLocation();
 if(inRefuge())return refugeLocation();
 if(P.y<342&&abs(P.x-620)<143)return 'Queens Library';
 if(P.y<425&&P.x<536)return 'Lindenwood';
 if(P.x<244&&P.y>1190)return 'Spring Creek';
 if(P.x>1860&&P.y>900)return 'Hamilton Beach';
 if(P.x>1665&&P.y<900&&P.y>655)return 'Coleman Square';
 if(P.y>1804&&P.x>1160)return 'Charles Park';
 if(!inMarket()&&P.y>1833&&P.x<980&&P.x>690)return 'Addabbo Bridge';
 if(P.x>1748&&P.x<1880&&P.y>900)return 'Hawtree Basin';
 if(P.x>1057&&P.x<1260&&P.y>558)return 'Shellbank Basin';
 if(dist(P,pharmacist)<59)return 'Walgreens';
 for(const clerk of [gearClerk,weaponClerk,petcoClerk])if(dist(P,clerk)<70)return clerk.storeName;
 if(P.x>=702&&P.x<1097)return 'Cross Bay Blvd';
 if(dist(P,brendanHome)<78)return 'Home / 89 St';
 if(P.x<702)return 'Rockwood Park';
 return 'Old Howard Beach'
}
function objective(){
 if(won('unisphere'))return ['Queens is back to normal!',-1];
 if(inFlushing())return flushingGoal();
 if(inAstoria())return astoriaGoal();
 if(inHills())return hillsGoal();
 if(inForest())return forestGoal();
 if(inRockaway())return rockGoal();
 if(inMarket())return storeGoal();
 if(!inChannel()&&!inRefuge()&&P.shopKey&&!won('king'))return ['Enter Stop & Shop on Cross Bay', 'market'];
 if(inChannel())return channelGoal();
 if(inRefuge())return refugeGoal();
 if(!won('gull'))return ['Talk to Sal at New Park Pizza',0];
 if(!won('crab'))return ['Visit Vetro on 165th Ave',3];
 if(!won('radio'))return ['Find the ranger at Charles Park',4];
 if(!P.done)return ['Meet the conductor at the A train',5];
 if(!P.read)return ['Visit the library on 156th Ave',2];
 if(P.tokens.length<8)return ['Find the lost subway tokens',2];
 if(!told('reward'))return ['Return to the library',2];
 if(!told('bestdog'))return [told('tie')?"Bring the bow tie to Russo's":'Meet Gia at St. Helen',told('tie')?13:12];
 const left=streetGoal-streetWins();
 if(left>0)return ['Beat '+left+' new foe'+(left===1?'':'s')+' at red map dots',-1];
 if(won('hellgate')&&!won('unisphere'))return ['Ride Subway or head north to Flushing',5];
 if(won('headliner')&&!won('hellgate'))return ['Ride Subway or head west to Astoria',5];
 if(won('carousel')&&!won('headliner'))return ['Ride Subway or head north to Forest Hills',5];
 if(won('kraken')&&!won('carousel'))return ['Head north over Woodhaven to Forest Park',13];
 if(won('king')&&!won('kraken'))return ['A train or bridge to Rockaway Beach',5];
 return won('osprey')?['Free roam in Howard Beach',-1]:['Cross Addabbo Bridge to the refuge',10];
}
function goal(n){return n===flushingEvelyn&&!won('unisphere')&&!told('evelyn')||n===astoriaDimitri&&!P.dimitri||n===astoriaNikos&&!told('nikos')||n===hillsGideon&&!told('gideon')||n===hillsTessa&&!told('tessa')||n===forestAnna&&!P.anna||n===forestHollis&&!told('hollis')||n===rockRico&&!told('rico')||n===glassArtist&&!P.rosa|| n===adriennes&&channelGoal()[1]===7||n===bcAgent&&!told(n.id)||n===captain&&!won('osprey')||n===fern&&!told('fern')||n.id==='chef'&&!won('gull')||n.id==='vetro'&&!won('crab')||n.id==='park'&&!won('radio')||n.id==='station'&&!P.done&&notes()===3||n.id==='library'&&P.tokens.length===8&&!told('reward')}
function actorShadow(x,y,w,h){oval(x+2,y,w,h,'#291b4552');oval(x,y,w-3,h-1,'#281e3754')}
function world(){
 cx=clamp(round(P.x-W/2),0,DW-W);cy=clamp(round(P.y-H/2-7),0,ground.height-H);
 let acts=[{x:brendanHome.x,y:1516,fn:homeMarker}];
 if(officerWalk){
  const o=officerWalk;
  acts.push({x:o.x,y:o.y,fn:()=>{actorShadow(o.x,o.y,10,4);drawResident(bridgeOfficer,o.x,o.y-(mode==='officer'?abs(round(2*sin(o.elapsed*12))):0))}})
 }
 folk.forEach((a,i)=>acts.push({...a,fn:()=>{
 if(a===glassArtist&&P.rosa||a===forestAnna&&P.anna||a===astoriaDimitri&&P.dimitri||a===bridgeOfficer&&officerWalk)return;
 actorShadow(a.x,a.y,11,4);drawResident(a,a.x,a.y,mod(time+i*3,4.3)<.13);
 if(mode!=='world')return;
 const top=a.y-residentHeight(a)-6;
 if(a===bridgeOfficer){
  if(bridgeOpen()){if(dist(P,a)<53)balloon(a.x,top,'...',false)}
  else if(abs(P.x-a.x)>21||P.y<a.y-71)balloon(a.x,top,'!');
  return
 }
 if(isStation(a)&&railOpen())railMarker(a.x,top+4);
 else if(a===pharmacist)balloon(a.x,top+6,'Rx',false);
 else if(a.storeName)balloon(a.x,top+6,goal(a)?'!':'$',goal(a));
 else if(goal(a))balloon(a.x,top);
 else if(a.id==='chapel'&&!told('tie')||a.id==='party'&&told('tie')&&!told('bestdog'))balloon(a.x,top,'*');
 else if(dist(P,a)<(a.id==='chef'?65:45)||a.id==='library'&&!P.read)balloon(a.x,top,'...',false)
 }}));
 spots.forEach(([x,y],i)=>{if(!P.tokens.includes(i))acts.push({x,y,fn:()=>{oval(x,y,6,2,SH);icon('coin',x,y-9+round(sin(time*3+i)));if(sin(time*4+i)>.5)shine(x+5,y-16,GOLD)}})});
 for(let e of wild)if(e.active)acts.push({x:e.x,y:e.y,fn:()=>drawStreetEnemy(e)});
 acts.push({x:P.x,y:P.y,fn:()=>{actorShadow(P.x,P.y,11,4);person(P.x,P.y,'hero',P.face,step,mod(time+1,5.2)<.14)}});
 if(rosaActive()){
  const r=companionPos('rosa');
  acts.push({x:r.x,y:r.y,fn:()=>{actorShadow(r.x,r.y,11,4);person(r.x,r.y,'rosa',r.face,-step,mod(time+1.7,4.9)<.14,false,P.rosa.gear)}})
 }
 if(nickActive()){
  const r=companionPos('nick');
  acts.push({x:r.x,y:r.y,fn:()=>{actorShadow(r.x,r.y,11,4);person(r.x,r.y,'nick',r.face,step,mod(time+2.3,4.1)<.14,false,P.nick.gear)}})
 }
 if(annaActive()){
  const r=companionPos('anna');
  acts.push({x:r.x,y:r.y,fn:()=>{actorShadow(r.x,r.y,11,4);person(r.x,r.y,'anna',r.face,-step,mod(time+2.9,4.3)<.14,false,P.anna.gear)}})
 }
 if(dimitriActive()){
  const r=companionPos('dimitri');
  acts.push({x:r.x,y:r.y,fn:()=>{actorShadow(r.x,r.y,11,4);person(r.x,r.y,'dimitri',r.face,step,mod(time+3.4,4.5)<.14,false,P.dimitri.gear)}})
 }
 if(pupOut()){
  const dPos=companionPos('pup');
  acts.push({x:dPos.x,y:dPos.y,fn:()=>{actorShadow(dPos.x,dPos.y,9,3);puppy(dPos.x,dPos.y,dPos.face,step)}})
 }
 if(route.length){
 for(let i=1;i<route.length;i+=3){let {x,y}=route[i];acts.push({x,y,fn:()=>{oval(x,y,2,1,'#2830589c');box(x-1,y-1,3,2,'#fff5d8bb')}})}
 acts.push({x:routeX,y:routeY,fn:()=>icon('pin',routeX,routeY-8)})
 }
 if(inFlushing())drawFlushing(acts);else if(inAstoria())drawAstoria(acts);else if(inHills())drawHills(acts);else if(inForest())drawForest(acts);else if(inRockaway())drawRockaway(acts);else if(inMarket())drawMarket(acts);else drawTown(cx,cy,acts)
}
function button(x,y,w,h,run,desc,enabled=true){
 let hot=hoverX>=x&&hoverX<x+w&&hoverY>=y&&hoverY<y+h;if(enabled)buttons.push({x,y,w,h,run,desc});return hot&&enabled
}
function iconButton(kind,x,y,run,desc,s=28){
 let hot=button(x,y,s,s,run,desc);panel(x,y,s,s,hot?GOLD:MILK,hot?'#374063':PANEL);icon(kind,x+s/2,y+s/2-1);
}
function bar(x,y,w,v,total,c,shade){
 cut(x,y,w,7,'#0c142d',1);let n=round((w-2)*v/total);
 if(n>0){box(x+1,y+1,n,5,shade);box(x+1,y+1,n,3,c);box(x+1,y+1,n,1,'#ffffff47')}
}
const portrait=surface(25,28);
let portraitKey=null;
function updatePortrait(){
 const key=apparelSlots.map(slot=>P.gear?.[slot]).join('/');
 if(key===portraitKey)return;
 portraitKey=key;portrait.width=25;
 on(portrait,()=>person(12,37,'hero',0,0,false,false,{...P.gear,weapon:null}))
}
function status(x,y,compact=false){
 const w=compact?111:149;
 panel(x,y,w,49);at(x,y,()=>{
 if(!compact){
 cut(7,7,34,35,INK,3);cut(8,8,32,33,'#5c88af',2);box(9,9,30,15,'#82c5d2');
 updatePortrait();crop(8,8,32,33,()=>{stamp(portrait,8,8,1,33,34)});
 }
 let a=compact?8:46;
 label('Brendan',a,9,MILK,1,1);label('Lv.'+level(),w-9,9,GOLD,1,1,'right');
 for(let [i,t,v,tot,c,b] of [[0,'HP',P.hp,hpMax(),'#69e995','#27976b'],[1,'SP',P.sp,spMax(),'#6bcdff','#3978c9']]){
 let k=22+i*11;label(t,a,k,c,1,1);bar(a+17,k,min(44,w-a-30-measure(v+'/'+tot)),v,tot,c,b);label(v+'/'+tot,w-9,k,MILK,1,0,'right')
 }
 })
}
function keycap(x,y,key){
 let w=measure(key,1,1)+9;cut(x,y+1,w,14,'#101932',2);cut(x,y,w,13,'#a4a4ae',2);cut(x,y,w,11,MILK,2);mid(key,x+w/2,y+2,NAVY,1,1);return w
}
function hud(){
 let mobile=W<421,d=mobile?7:10,small=W<346;
 panel(d,d,small?119:128,39);
 icon('pin',d+17,d+20);label(inFlushing()?'Flushing':inAstoria()?'Astoria':inHills()?'Forest Hills':inForest()?'Forest Park':inRockaway()?'Rockaway Beach':inMarket()?'Stop & Shop':inChannel()?'Broad Channel':inRefuge()?'Jamaica Bay':'Howard Beach',d+31,d+9,MILK,1,1);label(locationName(),d+31,d+23,GOLD);
 button(d,d,small?119:128,39,()=>openUI('map'),'Map');
 let x=W-d-28;
 iconButton('menu',x,d,()=>openUI('menu'),'Menu (Esc)');
 iconButton(P.mute?'muted':'sound',x-(small?31:32),d,soundToggle,'Sound (V)');
 iconButton('bag',x-(small?62:64),d,()=>openUI('bag'),'Bag (B)');
 iconButton('map',x-(small?93:96),d,()=>openUI('map'),'Map (M)');
 const partyTop=partyHud(d,H-69-d);
 if(activeConditions().length){
  const y=partyTop-24;
  const width=conditionStrip(d,y,activeConditions());
  button(d,y,max(90,width),24,()=>openUI('medicine'),'Medicine')
 }

 let n=nearest(),walkMode=route.length>0;
 const action=n===flushingSouth?'Exit':n===flushingBoss?(won('unisphere')?'Credits':'Unisphere'):n===astoriaEast?'Exit':n===astoriaBoss?(won('hellgate')?'Visit':'Bridge'):n===hillsAstoria?(astoriaOpen()?'Cross':'Check'):n===hillsSouth?'Exit':n===hillsFlushing?'Check':n===hillsStadium?(won('headliner')?'Visit':'Stage'):n===forestSouth?'Exit':n===forestNorth?'Check':n===forestCarousel?(won('carousel')?'Visit':'Pull'):n===forestGateTrigger?(forestOpen()?'Cross':'Check'):n===rockBridge?'Cross':n===rockConch?(won('kraken')?'Visit':'Blow'):n===rockBridgeTrigger?(rockOpen()?'Cross':'Check'):n===marketDoor?(P.shopKey?'Enter':'Check'):n===frontDoors?'Exit':n===kingLane?'Check':shopStops.includes(n)?(n===freezerBoy&&!P.nick?'Talk':'Check'):railOpen()&&isStation(n)?'Ride':n===jettyBell?(won('tug')?'Visit':'Ring'):n===brendanHome?'Enter':n?.kind?'Battle':n?'Talk':'';
 if(!mobile&&!touch){
 let choices=[['WASD','Move'],['Space',action||'Interact'],['M','Map']];
 let width=choices.reduce((s,[k,t])=>s+measure(k,1,1)+measure(t)+26,8),x=W-d-width,y=H-d-27;
 panel(x,y,width,27);let a=x+9;
 for(let [k,t] of choices){let r=keycap(a,y+7,k);label(t,a+r+4,y+10,MILK);button(a-2,y+3,r+measure(t)+10,21,k==='Space'?interact:k==='M'?()=>openUI('map'):()=>openUI('help'),t);a+=r+measure(t)+17}
 }else{
 const w=small?76:88,x=W-w-d,y=H-39-d;
 let hot=button(x,y,w,39,interact,'Interact');panel(x,y,w,39,hot?GOLD:MILK);mid(action||(walkMode?'Stop':'Action'),x+w/2,y+16,GOLD,1,1)
 }
 if(!touch&&toastTime<=time&&hoverY>=d&&hoverY<d+28&&hoverX>=W-d-124){
 const hovered=under();if(hovered){const tw=measure(hovered.desc)+17,xx=clamp(hoverX-round(tw/2),6,W-tw-d);panel(xx,d+32,tw,21,GOLD);mid(hovered.desc,xx+tw/2,d+39)}
 }
 if(toastTime>time){
  const text=message,w=min(W-14,measure(text)+20);
  panel(round((W-w)/2),56,w,25,GOLD);mid(text,W/2,65,MILK)
 }
}
function nearest(){
 if(inFlushing()){if(dist(P,flushingSouth)<48)return flushingSouth;if(dist(P,flushingBoss)<58)return flushingBoss}
 if(inAstoria()){if(dist(P,astoriaEast)<48)return astoriaEast;if(dist(P,astoriaBoss)<56)return astoriaBoss}
 if(inHills()){if(dist(P,hillsSouth)<48)return hillsSouth;if(dist(P,hillsAstoria)<48)return hillsAstoria;if(dist(P,hillsFlushing)<48)return hillsFlushing;if(dist(P,hillsStadium)<56)return hillsStadium}
 if(inForest()){if(dist(P,forestSouth)<48)return forestSouth;if(dist(P,forestNorth)<48)return forestNorth;if(dist(P,forestCarousel)<48)return forestCarousel}
 if(!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inRockaway()&&!inMarket()&&!inChannel()&&!inRefuge()&&dist(P,forestGateTrigger)<44)return forestGateTrigger;
 if(inRockaway()){if(dist(P,rockBridge)<44)return rockBridge;if(dist(P,rockConch)<44)return rockConch}
 if(inChannel()&&dist(P,rockBridgeTrigger)<40)return rockBridgeTrigger;
 if(!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&dist(P,marketDoor)<39)return marketDoor;
 if(inMarket()){
  const n=shopStops.find(a=>dist(a,P)<=42&&clearStreet(P,a));if(n)return n
 }
 if(dist(P,jettyBell)<38)return jettyBell;
 if(byBarricade())return bridgeOfficer;
 if(dist(P,brendanHome)<39)return brendanHome;
 return [...folk,...wild.filter(e=>e.active)].filter(e=>(e!==glassArtist||!P.rosa)&&(e!==forestAnna||!P.anna)&&(e!==astoriaDimitri||!P.dimitri)&&dist(P,e)<=(e.id==='chef'?65:43)&&(!e.kind||clearStreet(P,e))).sort((a,b)=>dist(P,a)-dist(P,b))[0]
}
function init(){
 buildTown();
 // Previously the last few steps of the approach were an empty road.
 if(atRoadblock(P.x,P.y)){P.y=gateY-5;P.x=clamp(P.x,733,863)}
 syncParty();
 if(inFlushing()||inAstoria()||inHills()||inForest()||inRockaway()||inMarket()||P.y>1833&&(abs(P.x-CB)<80||inRefuge()||inChannel())){
  const offsets=[[0,-24],[24,0],[-24,0],[0,24],[0,0]];
  const [dx,dy]=offsets.find(([x,y])=>!blocked(P.x+x,P.y+y))||[0,0];dog.x=P.x+dx;dog.y=P.y+dy
 }
 // A returning player may have saved in the old garden on this lot.
 if(blocked(P.x,P.y)&&P.x>=starline.x-3&&P.x<=starline.x+starline.w+3&&P.y>=starline.y-starline.h&&P.y<=starline.y+5){
  P.y=weaponClerk.y+15;dog.x=P.x-24;dog.y=P.y+2
 }
 // Saves on the former residential lot should open on the front sidewalk.
 if(blocked(P.x,P.y)&&atPetco(P.x,P.y)){
  P.x=petcoClerk.x;P.y=petcoClerk.y+14;dog.x=P.x-24;dog.y=P.y+2
 }
 prepareStreets();
 showTitle();
 requestAnimationFrame(frameLoop)
}
function frameLoop(t){
 let dt=min(.05,(t-last)/1000);last=t;time=t/1000;buttons=[];
 if(typeof update==='function')update(dt);
 if(mode==='intro')introView();
 else if(mode==='ride')rideView();
 else if(mode==='credits')creditsView();
 else if(mode==='home')homeView();
 else if(atTitle()){
  titleView();
  if(mode!=='title'){buttons=[];overlay()}
 }else if(mode==='battle'||mode==='win'||mode==='lose')battleView();else{world();if(mode==='world')hud();else overlay()}
 canvas.style.cursor=buttons.some(b=>hoverX>=b.x&&hoverX<b.x+b.w&&hoverY>=b.y&&hoverY<b.y+b.h)?'pointer':mode==='world'?'crosshair':'default';
 requestAnimationFrame(frameLoop)
}
