'use strict';
// This floor lives in a disconnected part of the walking grid. Only the front
// doors transfer the party between it and Cross Bay Boulevard.
const MX=550,MY=6400,inMarket=()=>P.y>=MY;
const marketDoor={x:631,y:1097,id:'market',name:'Stop & Shop',place:'Cross Bay Blvd'};
const shopPoint=(id,name,x,y)=>({id,name,x:MX+x,y:MY+y});
const freezerBoy=shopPoint('nicholas','Nicholas',250,163);
const kingLane=shopPoint('kingLane','Lane 13',815,814);
const frontDoors=shopPoint('doors','Exit',500,881);
const staffBoard=shopPoint('staff','Break room',740,158);
const lostBasket=shopPoint('basket','Bakery',666,310);
const fruitStand=shopPoint('fruit','Produce',153,555);
const shopStops=[freezerBoy,kingLane,frontDoors,staffBoard,lostBasket,fruitStand];
const shopZones=['Freezer','Lane 13','Exit','Break room','Bakery','Produce'];
const shopPatrols=[
 ['waffle',373,788],['frank',724,656,'y'],['broc',151,390],['snow',306,243],
 ['cobra',494,485,'y'],['milk',813,390],['waffle',505,322],['broc',789,598],
 ['frank',175,685],['milk',633,207],['cobra',637,794]
].map(([k,x,y,d])=>[k,MX+x,MY+y,d]);
const aisleBlocks=[
 [50,303,148,29],[304,303,158,29],[431,110,31,210],
 [524,262,142,35],[680,262,95,35],[853,262,97,35],
 [102,453,114,86],[298,453,110,86],[577,453,113,86],[793,453,110,86],
 [102,633,114,42],[298,633,110,42],[577,633,113,42],[793,633,110,42],
 [107,783,153,46],[759,770,111,30],[877,770,68,30]
];
function storeSolid(x,y){
 x-=MX;y-=MY;
 return x<51||x>949||y<136||y>910||aisleBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
function marketZone(){
 const x=P.x-MX,y=P.y-MY;
 return y<330?(x<450?'Freezer':y<251?'Break room':'Bakery'):y>740?(x>694?'Lane 13':'Checkouts'):
  x<248?'Produce':x<460?'Breakfast':x<550?'Center aisle':x<750?'Deli':'Dairy'
}
const storeGoal=()=>!P.nick?['Find the voice in the freezer',0]:!won('king')?['Stop the scanner at lane 13',1]:['Sixth note found! Return outside',2];
const marketClears=()=>wild.filter(e=>e.index>=marketStart&&won(e.id)).length;
const marketHint=()=>won('king')?'Lane 13 is back in service.':P.shopKey?'Store key   /   Enter Stop & Shop':'Locked   /   Something is moving inside';
let officerWalk=null;
// New and returning saves use the same single handoff. Pick an unobstructed
// approach on the sidewalk or pier the player actually saved on.
function sendOfficer(){
 if(!won('tug')||P.shopKey||mode!=='world'||inMarket())return;
 halt();buttons=[];inputList=[];toastTime=0;mode='officer';
 let best;
 for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-.8,-.6],[.8,-.6],[.8,.6],[-.8,.6]]){
  for(let d=116;d>=28;d-=8){
   const start={x:P.x+dx*d,y:P.y+dy*d};
   if(!clearStreet(P,start))continue;
   const spot=offset=>({x:P.x+dx*offset,y:P.y+dy*offset});
   const gap=pt=>min(dist(pt,dog),P.rosa?dist(pt,rosaPosition()):60);
   // Leave room for Chumley on the narrow approach to the pier bell.
   const near=spot(min(d,34)),end=gap(near)<22?spot(min(d,54)):near;
   const score=d+min(36,gap(end))+(dy===0?16:0);
   if(!best||score>best.score)best={start,end,score};break
  }
 }
 officerWalk=best||{start:{x:P.x-30,y:P.y},end:{x:P.x-22,y:P.y}};
 Object.assign(officerWalk,{...officerWalk.start,elapsed:0});
 announce('Officer Marino is walking over to your party.');chime([72,76,79],.1);
 if(titleMotion.matches)meetOfficer()
}
function officerTick(dt){
 const o=officerWalk;o.elapsed+=dt;
 const p=min(1,o.elapsed/1.28);
 for(const k of ['x','y'])o[k]=o.start[k]+(o.end[k]-o.start[k])*p;
 if(o.elapsed>=1.44)meetOfficer()
}
function meetOfficer(){
 if(mode!=='officer')return;
 Object.assign(officerWalk,officerWalk.end);
 talk(bridgeOfficer.name,[
  "Hold up! You took down the S.S. Overdraft? We sent a whole harbor unit. It towed them back to the precinct.",
  "I saw what you did out there. That was incredible. And the little guy in the collar? Extremely professional.",
  "We locked the Stop & Shop on Cross Bay. The groceries started walking around. Lane 13 keeps paging an employee who's still inside.",
  "Here's the store key. You should be able to get in now. Please find him and put a stop to whatever's happening at that checkout."
 ],()=>{
  P.shopKey=true;save();chime([65,69,72,77,81],.1);
  talk('Store key',["Got the Stop & Shop key! Howard Beach, map stop 13. It stays on your key ring.",inChannel()?"The A train at stop 2 will take you back to Howard Beach. You can also walk north across the bay.":"The store is on the west side of Cross Bay Boulevard, between 160th and 161st."],()=>{
   officerWalk=null;scatterEnemies(4);roam();notify('Store key   /   Howard Beach 13')
  })
 })
}
function marketWarp(inside){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 P.x=inside?frontDoors.x:marketDoor.x;
 P.y=inside?MY+837:marketDoor.y+17;P.face=inside?2:0;
 dog={x:P.x-24,y:P.y+2,face:0,step:0};scatterEnemies(4);roam();
 chime(inside?[72,79,75,68]:[68,75,79,84],.11);
 if(inside&&!P.enteredMarket){
  P.enteredMarket=true;
  talk('Store PA',["Attention, shoppers. The time is 11:59 PM. The time has been 11:59 PM for three days. Thank you for your patience.",
   "Cleanup in frozen foods. Someone keeps knocking from INSIDE the freezer. Northwest corner. Please bring a sweater."],roam)
 }else notify(inside?'Stop & Shop   /   Night shift':'Howard Beach   /   Cross Bay Blvd')
}
function storeEvent(n){
 halt();buttons=[];inputList=[];
 if(n===marketDoor){
  if(!P.shopKey||!won('tug')){
   if(won('tug')){sendOfficer();return}
   talk(n.name,["Police tape seals the doors. Inside, a waffle floats past the glass. It stops. It floats back.",
    "A note from Officer Marino reads, 'Store closed until further notice. All available units are at the South Pier in Broad Channel.'"]);return
  }
  if(!P.unlockedMarket){
   talk('Store key',"The key turns. Both doors slide open. From somewhere in the dark, a scanner beeps six times.",()=>{
    P.unlockedMarket=true;marketWarp(true)
   })
  }else marketWarp(true);
  return
 }
 if(n===frontDoors){marketWarp(false);return}
 if(n===freezerBoy){
  if(P.nick){talk('Freezer',"Someone wrote THANK YOU in the frost. Underneath it, in much smaller letters, is a drawing of Chumley.");return}
  talk('Nicholas',[
   "A human! Oh, thank goodness. The last thing that answered me was a head of broccoli. It had my name tag.",
   "I'm Nicholas. When the anomalies hit, all the food came to life. I hid in this walk-in freezer. The handle came off in my hand.",
   "After a few hours I stopped feeling cold. I tried to knock on the door and froze the entire dairy aisle. Watch this."
  ],()=>{chime([79,86,91,98],.105);joinNick();save();scatterEnemies(4);
   talk('Nicholas',[
    "I can bend ice! I made this Frost Fork out of two icicles and a price tag. The weapon shops sell stronger ones.",
    "The thing at lane 13 keeps scheduling me to close AND open. I think it's time we had a little talk.",
    "Nicholas joined at level "+nickLevel()+"! Press N for his moves. Use Ice Lock when the red scanner lights up."
   ],()=>{roam();notify('Nicholas joined!   /   N')})
  });return
 }
 if(n===kingLane){
  if(won('king')){talk('Lane 13',"PLEASE REMOVE YOUR ITEMS. HAVE A NICE DAY. The machine prints a receipt exactly three inches long. A miracle.");return}
  if(!P.nick){talk('Lane 13',["ASSISTANCE REQUIRED. PLEASE WAIT FOR NICHOLAS.","The barcode scanner is drawing a red line across the aisle. You hear knocking from the freezer in the northwest corner."]);return}
  openUI('checkout');announce('Lane 13. The Clopen King. Boss three. Fight or leave.');return
 }
 if(n===staffBoard){
  if(!P.staffCache){
   P.staffCache=true;P.bag[2]=(P.bag[2]||0)+2;pup().food[1]+=2;save();sfx('item');
   talk('Break room',["A lunch bag labeled FOR THE RESCUE PARTY holds two pasta trays and two cans of dog food. Chumley checks the math.",
    "The back of a cleaning checklist says I QUIT in enormous letters. Someone framed it."]);return
  }
  talk('Break room',"BREAKS ARE FIFTEEN MINUTES. Someone drew a tiny prison window over the clock.");return
 }
 if(n===lostBasket){
  if(!P.bakery){
   P.bakery=true;P.bag[1]=(P.bag[1]||0)+3;save();sfx('item');
   talk('Bakery',"Found three vanilla shakes in a basket of baguettes. Close enough. +3 shakes!");return
  }
  talk('Bakery',"The sign promises fresh bread every hour. At 11:59, the loaves look nervous.");return
 }
 talk('Produce',"The sign says LOCALLY GROWN. Someone crossed out GROWN and wrote EMPLOYED.")
}
function checkoutView(){
 const {x,y,w,h}=modal('Lane 13   /   Boss 3',350,255);
 const l=x+12,top=y+32,rise=h-117;
 crop(l,top,w-24,rise,()=>at(l,top,()=>{
  shopBackdrop(w-24,rise,true);
  const z=min(2.5,(rise-4)/45);
  enemySprite('king',(w-24)/2,rise-5,z)
 }));
 mid('The Clopen King',W/2,y+h-79,GOLD,2,1);
 mid('Lv. 19+   /   Watch the scanner.',W/2,y+h-56,ICE);
 simpleList([['Clock in',()=>{
  if(mode!=='checkout'||!P.nick||won('king'))return;
  talk('The Clopen King',["UNEXPECTED EMPLOYEE IN THE BAGGING AREA.","Nicholas holds up his time card. It has a single shift on it. MONDAY THROUGH FOREVER.","PLEASE SCAN YOUR NEXT TEN YEARS."],()=>startBattle('king'))
 }],['Leave',roam]],x+12,y+h-38,w-24,26,4,2)
}
function closeMarket(){
 chime([64,67,72,76,79,83,86],.17);
 talk('Lane 13',["The scanner goes dark. A receipt curls all the way down the aisle. At the very end is a little silver bell.",
  "You recovered the sixth note! The clock above the register finally ticks over to midnight.",
  "Nicholas flips the receipt over, writes I QUIT on the back and signs his name. Chumley adds a paw print."],()=>{scatterEnemies(5);roam();notify('Sixth note recovered!')})
}
function visitShopPoint(i){
 const n=shopStops[i];if(!n||!inMarket())return;roam();toNPC(n)
}
function storeMap(){
 const stack=H>372&&W<392,{x,y,w,h}=modal('Stop & Shop   /   Map',stack?324:409,stack?414:274);
 const size=min(stack?w-28:w-136,stack?h-186:h-72),l=stack?round((W-size)/2):x+11,t=y+32;
 const X=a=>l+round((a-MX)*size/1000),Y=a=>t+round((a-MY)*size/1000);
 frame(l,t,size,size,INK,'#9ac2ce');
 const rect=(a,b,c,d,color)=>box(X(a+MX),Y(b+MY),max(1,c*size/1000),max(1,d*size/1000),color);
 rect(40,120,920,800,'#f8edc9');rect(40,120,400,185,'#b4f6fa');rect(750,750,192,134,'#fda88a');
 for(const r of aisleBlocks)rect(...r,'#586594');
 button(l,t,size,size,()=>{
  const a=(hoverX-l)*1000/size+MX,b=(hoverY-t)*1000/size+MY;
  const foe=wild.find(n=>n.index>=marketStart&&n.active&&Math.hypot(X(n.x)-hoverX,Y(n.y)-hoverY)<6);
  roam();if(foe)toNPC(foe);else go(a,b)
 },'Walk to this spot');
 for(const e of wild)if(e.index>=marketStart&&e.active){
  const u=X(e.x),v=Y(e.y);oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#b882e4':'#f44961')
 }
 shopStops.forEach((n,i)=>{
  const u=X(n.x),v=Y(n.y);
  const hot=button(u-8,v-8,16,16,()=>visitShopPoint(i),'Walk to '+shopZones[i]);
  cut(u-7,v-7,15,15,INK,3);cut(u-6,v-6,13,13,hot||selected===i?GOLD:i===storeGoal()[1]?MINT:MILK,2);
  mid(i+1,u,v-3,NAVY,1,1)
 });
 oval(X(P.x),Y(P.y),4,4,INK);oval(X(P.x),Y(P.y),3,3,ICE);
 const opts=shopZones.map((s,i)=>[(i+1)+'  '+s,()=>visitShopPoint(i)]);
 const ry=stack?t+size+6:t,step=min(27,floor((h+y-30-ry)/(stack?3:6)));
 simpleList(opts,stack?x+12:x+w-114,ry,stack?w-24:103,step-2,2,stack?2:1);
 mid(storeGoal()[0],W/2,y+h-18,GOLD,1,1)
}
function storeJournal(){
 const {x,y,w,h}=modal('Night shift   /   Stop & Shop',309,220);
 const rows=[['Officer Marino','Store key'],['Freezer',P.nick?'Nicholas joined':'Find Nicholas'],['Lane 13',won('king')?'Sixth note':'Boss 3'],['Patrols',marketClears()+' / '+shopPatrols.length],['Lunch bags',Number(!!P.staffCache)+Number(!!P.bakery)+' / 2']];
 rows.forEach(([a,b],i)=>{label(a,x+14,y+39+i*18,MILK,1,1);label(b,x+w-14,y+39+i*18,GOLD,1,1,'right')});
 mid(storeGoal()[0],W/2,y+139,ICE,1,1);
 simpleList([['Map',()=>openUI('map')],['Go to goal',()=>visitShopPoint(storeGoal()[1])],['Bestiary',openBestiary],['Close',closeUI]],x+12,y+h-62,w-24,24,3,2)
}
