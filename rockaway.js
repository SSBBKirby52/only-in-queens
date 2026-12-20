'use strict';
// Rockaway Beach sits on its own compact coastal canvas, connected to the
// south end of Broad Channel across the Cross Bay Veterans Memorial Bridge.
const RX=200,RY=7600,RW=1560,RH=1080;
const inRockaway=()=>P.y>=RY&&P.y<FY;
const rockOpen=()=>won('king');
const rockPoint=(id,name,x,y)=>({id,name,x:RX+x,y:RY+y});
const rockKinds=['shark','urchin','bucket','pelican'];
const rockSpecies=[...rockKinds,'kraken'];
const rockBridge=rockPoint('rockbridge','Cross Bay Bridge',780,74);
const rockConch=rockPoint('conch','East Jetty Conch',1295,952);
const rockClothes={...rockPoint('kaya','Kaya',392,356),place:'Rockaway Beach Blvd',storeName:"Boarder's Choice",slots:['foot','body','head'],rock:true};
const rockWeapons={...rockPoint('dante','Dante',648,356),place:'Rockaway Beach Blvd',storeName:'Jetty Armory',slots:['weapon'],rock:true};
const rockPets={...rockPoint('toby','Toby',968,356),place:'Rockaway Beach Blvd',storeName:'Surf Paws',rock:true};
const rockFood={...rockPoint('marisol','Marisol',500,678),place:'Beach 97 Boardwalk',storeName:'Boardwalk Bites',rock:true};
const rockAgent={...rockPoint('margo','Margo',1230,224),place:'Beach 90th Station',lines:[
 ["Beach 90th! Last stop before the ocean. The shuttle's been running on surf time since Tuesday.",
  "Want a lift back to Broad Channel or Howard Beach? Hop on right here."],
 "A Land Shark tried to swipe a MetroCard with his dorsal fin. Still took fewer tries than most tourists."
]};
const rockRico={...rockPoint('rico','Rico',705,198),place:'Cross Bay Bridge',lines:[
 ["Welcome to Rockaway Beach! Two rules: guard your tacos from the pelicans, and do NOT ask why that shark is wearing flip-flops.",
  "Boarder's Choice, Jetty Armory and Surf Paws are right down Rockaway Beach Blvd. Boardwalk Bites is on Beach 97th."],
 "Something huge has been shaking the East Jetty. Every time the tide rolls in, a seventh note echoes down the boardwalk.",
 "Chumley already claimed the sunny spot by the railing. He's practically a local."
]};
const rockZeke={...rockPoint('zeke','Zeke',1090,676),place:'Beach 90 Boardwalk',lines:[
 ["The surf report called for three-foot swells. It did not mention the swells would walk up onto the boardwalk asking for sunscreen.",
  "Watch out for the Sunburn Urchins on the sand. Physical hits bounce right off their spines—try Nicholas's ice moves!"],
 "Sandcastle Knights look tough, too. Rosa's fire turns 'em into glass real quick.",
 "If you're heading out to the East Jetty to blow that conch, save Nicholas's Ice Lock for the big wave!"
]};
const rockDevin={...rockPoint('devin','Devin',760,828),place:'Lifeguard Chair',lines:[
 ["Red flag means no swimming. Purple flag means jellyfish. Today I had to invent a plaid flag for a shark in board shorts.",
  "Everyone out of the water until somebody talks sense into King Tide out on the East Jetty!"],
 "I blew my whistle at a Boardwalk Pelican. He swallowed the whistle. Now he honks in B flat."
]};
const rockNona={...rockPoint('nona','Nona',455,840),place:'Beach 97 Sand',lines:[
 ["My metal detector's been beeping for twenty minutes. Turns out I've been tracking a very shiny crab with a wristwatch.",
  "Wait—you already beat the Clockwork Crab back in Howard Beach? Then what's under my towel?!"],
 "I found three quarters, a bottle cap and half a pretzel. Chumley offered to appraise the pretzel."
]};
const rockGabe={...rockPoint('gabe','Gabe',230,292),place:'Bayside Skatepark',lines:[
 ["I tried to catch the Rockaway Ferry to Manhattan. The ferry caught a six-foot wave instead. We're both still processing it.",
  "My skateboard is officially faster than the Q53. Don't tell the driver."],
 ()=>told('skip')?"You know Skip from Sugar Bun? Tell him Rockaway finally has six feet of smooth concrete.":"I landed a kickflip right over a Land Shark. He gave it an eight out of ten."
]};
const rockFolk=[rockRico,rockAgent,rockClothes,rockWeapons,rockPets,rockFood,rockZeke,rockDevin,rockNona,rockGabe];
const rockPatrols=[
 ['shark',960,405],['bucket',320,670],['pelican',820,675],['urchin',610,845],
 ['shark',1340,395],['bucket',200,860],['urchin',1060,840],['pelican',1370,670]
].map(([k,x,y,d])=>[k,RX+x,RY+y,d]);
// Solid footprints in Rockaway local coordinates (0..RW, 0..RH).
const rockBlocks=[
 [1110,118,255,95], // Beach 90th Station
 [310,252,165,84],[565,252,165,84],[885,252,165,84],[1248,250,178,84], // Boulevard shops & Surfside Gelato
 [100,458,105,76],[315,458,165,76],[580,458,130,76],[890,458,165,76],[1070,464,66,70],[1265,458,175,76], // Bungalows & cottage
 [115,578,152,66],[410,582,180,76],[1030,588,120,66],[1245,578,152,66], // Boardwalk Arcade, Bites, Surf Shack & Tacos
 [242,796,86,18],[782,786,34,34],[832,798,42,18],[1198,782,34,34], // Volleyball net, Lifeguard chairs & rescue boat
 [132,226,88,22],[266,228,62,20], // Skatepark quarter-pipes
 [490,144,54,16],[942,144,54,16],[1408,144,54,16],[102,356,54,16],[700,404,54,16],[605,578,54,16],[870,578,54,16], // Parked surf cars
 [1076,332,48,18] // Q53 Bus Shelter
];
function rockSolid(x,y){
 x-=RX;y-=RY;
 if(x<48||x>RW-48||y<52||y>RH-48)return true;
 // North shore Jamaica Bay except the Cross Bay Bridge ramp.
 if(y<122&&(x<722||x>838))return true;
 // South Atlantic Ocean surf except the West and East rock jetties.
 if(y>916&&!((x>=350&&x<=404&&y<=1008)||(x>=1252&&x<=1338&&y<=1008)))return true;
 return rockBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
const rockStops=[
 ['Cross Bay Bridge',rockBridge],['Beach 90 A Train',rockAgent],["Boarder's Choice",rockClothes],
 ['Jetty Armory',rockWeapons],['Surf Paws',rockPets],['Boardwalk Bites',rockFood],
 ['East Jetty',rockConch],['Broad Channel',null]
];
const rockSites=[
 [310,252,475,336,rockClothes],[565,252,730,336,rockWeapons],[885,252,1050,336,rockPets],
 [410,582,590,658,rockFood],[1110,118,1365,213,rockAgent]
];
function rockTap(x,y){
 const lx=x-RX,ly=y-RY;
 if(lx>=718&&lx<=842&&ly>=45&&ly<=124)return rockBridge;
 if(lx>=1245&&lx<=1348&&ly>=905&&ly<=1015)return rockConch;
 return rockSites.find(([a,b,r,d])=>lx>=a&&lx<=r&&ly>=b&&ly<=d)?.[4]
}
function rockLocation(){
 const lx=P.x-RX,ly=P.y-RY;
 if(dist(P,rockConch)<74)return 'East Jetty';
 if(dist(P,rockBridge)<78)return 'Cross Bay Bridge';
 if(dist(P,rockAgent)<110)return 'Beach 90th St';
 for(const n of [rockClothes,rockWeapons,rockPets,rockFood])if(dist(P,n)<72)return n.storeName;
 if(ly<215)return lx<440?'Bayside':'Beach Channel Dr';
 if(ly<330&&lx<380)return 'Skatepark';
 if(ly<565)return 'Rockaway Beach Blvd';
 if(ly<722)return 'The Boardwalk';
 return lx<640?'Beach 97 Sand':'Rockaway Beach'
}
function rockGoal(){
 if(!told('rico'))return ['Meet Rico by Cross Bay Bridge',0];
 if(!won('kraken'))return ['Blow the conch on East Jetty',6];
 return ['Explore Rockaway Beach',-1]
}
const rockWins=()=>wild.filter(e=>e.index>=rockStart&&won(e.id)).length;
const atRockGate=(x,y)=>!rockOpen()&&y>=6034&&y<=6070&&x>=700&&x<=888;
function rockWarp(enter){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 if(enter){
  P.x=RX+780;P.y=RY+148;P.face=0;
  dog={x:P.x-24,y:P.y+2,face:0,step:0};scatterEnemies(4);roam();
  chime([64,69,73,76,81],.11);
  if(!P.enteredRockaway){
   P.enteredRockaway=true;save();
   notify('Chapter 4   /   Rockaway Beach')
  }else notify('Rockaway Beach   /   Cross Bay Bridge')
 }else{
  P.x=CB;P.y=5992;P.face=2;
  dog={x:P.x-24,y:P.y+2,face:2,step:0};scatterEnemies(4);roam();
  chime([76,72,67,64],.1);notify('Broad Channel   /   Cross Bay Blvd')
 }
}
function rockShop(n){
 if(n===rockFood)openUI('rockfood');
 else if(n===rockPets)openPup(true,0,n);
 else openGear(n)
}
function rockEvent(n){
 if(n===rockBridge){rockWarp(false);return}
 if(n===rockConch){visitJetty();return}
 if(n===rockBridgeTrigger){
  if(rockOpen()){rockWarp(true);return}
  talk('Cross Bay Bridge',["The drawbridge to Rockaway Beach is raised! A flashing sign reads: CLEAR STOP & SHOP FIRST.",
   "Defeat The Clopen King at Lane 13 in Chapter 3 to open the bridge to Rockaway Beach."]);return
 }
}
function visitJetty(){
 const clear=won('kraken');
 halt();openUI('jetty');
 if(clear)chime([64,67,72,76,79,84,88],.14);
 else{tone(36,0,.74,.14,'triangle',-2);tone(43,.07,.68,.1,'triangle',-2)}
 announce(clear?'Rockaway Beach. Seventh note recovered. Chumley earned the Surf King Collar. Keep exploring.':
  'East Jetty. King Tide. Boss 4. Level 30 or above recommended. Blow the conch to fight or leave the jetty.')
}
function summonKraken(){
 if(won('kraken')||mode!=='jetty')return;
 chime([60,67,72,79],.14);tone(33,.42,.95,.2,'triangle',-4);
 talk('King Tide',[
  "You blow the giant conch. Out beyond the rock jetty, the Atlantic Ocean stands straight up.",
  "EIGHT ARMS! NO WAITING! EVERYBODY OUT OF THE SURF!",
  "A colossal neon kraken rises in a red lifeguard visor, juggling a surfboard and a glowing seventh note.",
  "Nicholas grins and taps his Frost Fork against the rocks. 'Good thing I brought ice.'"
 ],()=>startBattle('kraken'))
}
function releaseKraken(){
 chime([64,67,72,76,79,83,88],.19);
 talk('East Jetty',[
  "King Tide lets out one enormous splash and shrinks down to the size of a polite beach ball.",
  "A shimmering seventh note floats off its lifeguard visor and chimes in harmony with the ocean breeze.",
  "A gleaming gold-and-coral collar tumbles onto the jetty stones. SURF KING. Chumley strikes a pose for the seagulls.",
  "All seven notes from Howard Beach to the Atlantic Ocean are finally singing in tune!"
 ],()=>showChapterEnd(4))
}
function jettyView(){
 const clear=won('kraken'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Chapter 4   /   Clear!':'East Jetty   /   Boss 4',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  surfBackdrop(span,rise,!clear,clear);
  if(!clear){
   const z=min((span-104)/64,(rise-12)/52,2.7),bx=round(span*.67),by=round(rise*.89+sin(t*2.4)*2);
   enemySprite('kraken',bx,by,z,false,0,false)
  }else{
   // Calm golden ocean waves after defeating King Tide.
   for(let i=0;i<7;i++)box(round(span*.56)+i*14,round(rise*.74)+i%2*4,12,2,'#ffe9a8')
  }
  // Rock jetty on the left with the full party.
  const foot=rise-13,jw=108;
  box(0,foot,jw,16,INK);box(0,foot+1,jw-2,4,'#939eb8');box(0,foot+5,jw-2,8,'#56607d');
  for(let i=4;i<jw-6;i+=16){oval(i+6,foot+6,7,4,'#6d7899');box(i+2,foot+2,8,2,'#ced9ea')}
  if(P.nick)person(16,foot,'nick',1,0,false,false,P.nick.gear);
  if(P.rosa)person(38,foot,'rosa',1,0,false,false,P.rosa.gear);
  person(P.nick||P.rosa?60:30,foot,'hero',1,0,false,false,P.gear);
  puppy(P.nick||P.rosa?84:58,foot,1,sin(t*4)>.3?1:0);
  if(clear){
   const ny=foot-39+round(2*sin(t*4));
   staffNote(92,ny,2,INK);staffNote(91,ny-1,2,GOLD);shine(103,ny+3,MILK,2)
  }
 }));
 const first=clear?'Seventh note recovered!':'King Tide';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('Chumley earned the Surf King Collar.',W/2,y+h-60,MILK);
  mid('+6 ATK   +10 DEF   +2 Pep   Endure',W/2,y+h-48,ICE);
  simpleList([['Keep exploring',roam]],x+floor((w-152)/2),y+h-36,152,25)
 }else{
  mid('The Atlantic surf boss guards the East Jetty.',W/2,y+h-61,MILK);
  mid('Lv. 30+   /   Ice Lock stops Tidal Surge!',W/2,y+h-48,ICE);
  simpleList([['Blow the conch',summonKraken],['Leave jetty',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
const tideDue=b=>b?.kind==='kraken'&&b.foes[0].second&&bigMove(b,b.foes[0]);
function krakenTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return nickUp()&&P.nick.sp>=7?'Tidal Surge! Ice Lock freezes the wave!':'Tidal Surge! Big Bark or Guard!';
 return 'Riptide Slam on '+enemyAim(b,f)+'! Guard now.'
}
function krakenAttack(b,f){
 b.specialAt=time;b.lunge=true;
 b.trick='tide';
 if(b.jammed===b.turn){
  b.lunge=false;
  b.line='Ice Lock froze Tidal Surge solid!';
  b.note='King Tide shivers! No damage!';
  chime([84,88,91,96],.07);return
 }
 const barkSplit=b.barkTurn===b.turn;
 const base=foeDamage(b,f,true)*(barkSplit?.45:.86),hits=[],dogIndex=P.hp?1:0;
 for(const [id,r,s,guard,held,hurt] of [['hero',P,b.stats,b.guarding,'heldOn','hurt'],['rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt'],['nick',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt'],['anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt'],['dimitri',P.dimitri,b.dimitriStats,b.dimitriGuard,'dimitriHeld','dimitriHurt']]){
  if(!isOut(id)||!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d);
  if(!guard&&!barkSplit&&r.hp)r.sp=max(0,r.sp-2)
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.82);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line=barkSplit?'Big Bark split Tidal Surge in half!':'Tidal Surge crashes over the jetty!';
 b.note='Damage  '+hits.join(' / ')+(barkSplit?'':'  (-2 SP unguarded)');
 tone(34,0,.72,.2,'sawtooth',-8);tone(41,.05,.66,.16,'triangle',-6);
 for(let i=0;i<6;i++)tone(67+i*3,.2+.05*i,.22,.05,'sine',-14)
}
function krakenMusic(i,t,hot){
 const bar=floor(i/8),beat=i%8,root=[36,36,39,41,36,43,39,38][bar];
 if(beat%2===0)tone(root+(beat===4?7:0),t,.34,.15,'triangle');
 if(beat%4===2)tone(root+19,t,.14,.06,'square');
 const lead=[72,0,75,79,84,0,79,75, 72,0,75,79,82,0,79,77, 75,0,79,82,87,0,82,79, 77,0,79,82,84,0,79,74][i%32];
 if(lead){tone(lead,t,.24,.085,hot?'sawtooth':'square');if(hot)tone(lead-12,t,.14,.045,'triangle')}
 if(hot&&beat%2===1)tone(94,t,.04,.025,'square',-12)
}
function rockMusic(i,t){
 // Breezy surf-rock chiptune over an eighth-note bassline.
 const bar=floor(i/8),beat=i%8,root=[40,40,45,45,47,45,40,47][bar];
 if(beat%2===0)tone(root+(beat===2||beat===6?7:beat===4?12:0),t,.28,.13,'triangle');
 const lead=[76,0,76,79,83,0,79,76, 76,0,79,83,88,0,83,79, 81,0,81,84,88,0,84,81, 83,0,79,76,74,0,71,0][i%32];
 if(lead){tone(lead,t,.26,.078,'triangle');tone(lead+12,t+.08,.12,.03,'sine')}
 if(beat===2||beat===6)tone(95,t,.05,.03,'square',-14)
}
let rockMapOpen=false;
function visitRockStop(i){
 const [name,n]=rockStops[i];
 if(!n){rockMapOpen=false;channelMapOpen=true;selected=0;inputList=[];buttons=[];sfx('tap');announce('Broad Channel map.');return}
 if(inRockaway()){roam();toNPC(n);return}
 // From outside Rockaway, walk to the Rockaway Bridge in Broad Channel.
 roam();toNPC(rockBridgeTrigger)
}
function rockMap(){
 const stack=W<404&&H>=365,hh=stack?min(460,H-12):min(308,H-12);
 const {x,y,w,h}=modal('Rockaway Beach   /   Map',stack?316:428,hh);
 const row=stack?23:min(28,floor((h-56)/rockStops.length));
 const mw=stack?w-28:w-146,mh=min(round(mw*(RH/RW)),h-60-(stack?row*Math.ceil(rockStops.length/2)+7:0));
 const left=stack?round((W-mw)/2):x+11,top=y+34;
 const X=u=>left+round((u-RX)*mw/RW),Y=v=>top+round((v-RY)*mh/RH);
 const rect=(a,b,c,d,col)=>box(left+round(a*mw/RW),top+round(b*mh/RH),max(1,round(c*mw/RW)),max(1,round(d*mh/RH)),col);
 frame(left-1,top-1,mw+2,mh+2,INK,'#3297bd');
 crop(left,top,mw,mh,()=>{
  rect(40,118,RW-80,805,'#f4d996'); // Peninsula land & sand
  rect(40,118,RW-80,468,'#98cb78'); // Residential/commercial green
  rect(722,30,116,95,'#ef9952'); // Cross Bay Bridge
  rect(55,130,RW-110,55,'#fff4c4'); // Beach Channel Dr
  rect(55,355,RW-110,66,'#fff4c4'); // Rockaway Beach Blvd
  rect(55,580,RW-110,36,'#fff4c4'); // Shore Front Pkwy
  for(const sx of [220,500,740,1160])rect(sx,130,sx===740?80:42,495,'#fff4c4');
  rect(48,616,RW-96,102,'#62c6cf'); // Rockaway Boardwalk
  rect(350,900,56,112,'#8894ad');rect(1250,900,90,112,'#8894ad'); // Jetties
  for(const [a,b,cw,ch] of rockBlocks)rect(a,b,cw,ch,'#b46b5c');
  rect(1110,118,255,95,'#355387'); // Beach 90th Station
  mid('Atlantic Ocean',left+round(mw/2),top+mh-11,NAVY);
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  for(const e of wild)if(e.index>=rockStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  if(inRockaway())button(left,top,mw,mh,()=>{
   const a=RX+(hoverX-left)*RW/mw,b=RY+(hoverY-top)*RH/mh;
   const foe=wild.find(e=>e.index>=rockStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(foe)toNPC(foe);else go(a,b)
  },'Walk to this spot');
  rockStops.forEach(([name,n],i)=>{
   if(!n)return;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitRockStop(i),'Walk to '+name);
   const col=hot||i===selected?GOLD:n===rockConch?(won('kraken')?MINT:ROSE):n===rockAgent||n.storeName?MINT:MILK;
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,col,2);mid(i+1,u,v-3,NAVY,1,1)
  });
  if(inRockaway()){
   const u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
  }
 });
 const bx=stack?x+11:x+w-126,by=stack?top+mh+7:top;
 const entries=rockStops.map(([name],i)=>[(i<7?i+1+'  ':'')+name,()=>visitRockStop(i)]);
 simpleList(entries,bx,by,stack?w-22:115,row-2,2,stack?2:1);
 const hints=['Cross Bay Bridge back to Broad Channel','Beach 90th St   /   A train fast travel',"Boarder's Choice   /   Surf apparel",'Jetty Armory   /   Top-tier weapons','Surf Paws   /   Food and collars','Boardwalk Bites   /   Arepas & tacos',won('kraken')?'East Jetty   /   Boss 4 cleared':'East Jetty   /   Boss 4 (King Tide)','Show Broad Channel map'];
 mid(hints[selected]||rockGoal()[0],W/2,y+h-17,GOLD,1,1)
}
