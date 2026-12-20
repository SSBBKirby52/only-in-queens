'use strict';
// Chapter 5: Forest Park, Queens (north of Howard Beach via Woodhaven Blvd).
const FX=200,FY=8900,FW=1600,FH=1140;
const inForest=()=>P.y>=FY;
const forestOpen=()=>won('kraken');
const forestPoint=(id,name,x,y)=>({id,name,x:FX+x,y:FY+y});
const forestKinds=['stag','shroom','owl','stump','coyote'];
const forestSpecies=[...forestKinds,'carousel'];
const forestGateTrigger={id:'forestgate',name:'Forest Park',x:CB,y:160};
const forestSouth=forestPoint('forestexit','Howard Beach',800,1084);
const forestNorth=forestPoint('foresthills','Forest Hills Gate',800,98);
const forestCarousel=forestPoint('carousel','Forest Park Carousel',800,336);
const forestAnna={...forestPoint('anna','Anna',250,578),place:'Forest Park Bandshell'};
const forestClothes={...forestPoint('gwen','Gwen',240,918),place:'Oak Ridge Outpost',storeName:'Oak Ridge Gear',slots:['foot','body','head'],forest:true};
const forestPets={...forestPoint('sora','Sora',472,918),place:'Park Lane South',storeName:'Bark & Trail',forest:true};
const forestWeapons={...forestPoint('miles','Miles',1068,918),place:'Woodhaven Music',storeName:'Woodhaven Music',slots:['weapon'],forest:true};
const forestFood={...forestPoint('hector','Hector',1308,918),place:'Trailside Cafe',storeName:'Trailside Cafe',forest:true};
const forestHollis={...forestPoint('hollis','Ranger Hollis',725,995),place:'Park Entrance',lines:[
 ["Welcome to Forest Park! Straight up Woodhaven Boulevard from Howard Beach, and already ten degrees cooler under the oaks.",
  "Keep your eyes peeled—the park's full of riled-up critters, and the 1903 Carousel up north is spinning on its own!"],
 ()=>P.anna?"Glad Anna teamed up with you! Her guitar is the only thing louder than that calliope.":"If you hear guitar music from the west, that's Anna over at the Seuffert Bandshell. She could use a hand!"
]};
const forestPriya={...forestPoint('priya','Priya',720,625),place:'Blue Trail',lines:[
 ["I came out for a relaxing 5K on the Blue Trail. Then an oak stump stood up and critiqued my stride.",
  "Tip from a runner: Fire melts Grumpy Oaks and Antler Punks fast. Ice chills out those Toadstool Bouncers!"],
 "Chumley looks ready for a marathon. Or at least a brisk jog toward Trailside Cafe."
]};
const forestOtto={...forestPoint('otto','Otto',1085,535),place:'Strack Pond',lines:[
 ["Strack Pond's a real glacial kettle pond! Usually I spot painted turtles and red-tailed hawks.",
  "Tonight? A Night Watch Owl hooted at me in four-four time and asked for a cover charge."],
 "Anna's sound waves and Brendan's Lab Spark really throw those owls off beat."
]};
const forestSalma={...forestPoint('salma','Salma',635,315),place:'Carousel Plaza',lines:[
 ["That carousel was hand-carved by William Dentzel in 1903. Fifty-two wooden horses, two chariots, and one very loud band organ.",
  "When the eighth chime note landed on the canopy, the lead stallion jumped off its pole! We're calling it The Grand Galloper."],
 ()=>P.anna?"Anna's Riff Break can snap that calliope right out of its Final Lap spin!":"You might want to check in with Anna at the Bandshell before you pull the starter lever here."
]};
const forestFolk=[forestHollis,forestClothes,forestPets,forestWeapons,forestFood,forestPriya,forestOtto,forestSalma,forestAnna];
const forestPatrols=[
 ['stag',610,890],['shroom',910,740,'y'],['owl',460,660],['stump',850,560],
 ['coyote',1020,660],['stag',1435,620,'y'],['shroom',440,420],
 ['owl',1120,360],['stump',515,290],['coyote',1085,250]
].map(([k,x,y,d])=>[k,FX+x,FY+y,d]);
// Solid footprints in Forest Park local coordinates (0..FW, 0..FH).
const forestBlocks=[
 [150,810,180,88],[395,810,155,88],[980,810,175,88],[1220,810,175,88], // South park shops
 [140,445,220,105], // George Seuffert Sr. Bandshell
 [1130,455,240,150], // Strack Pond
 [670,170,260,145], // 1903 Forest Park Carousel pavilion
 [120,190,150,95],[1310,170,170,105], // Dense north-west & north-east oak groves
 [590,440,86,66],[870,415,86,66], // Woodland boulder & pine clusters
 [82,692,258,72],[96,336,216,74], // SW & mid-west woodland groves
 [475,146,136,78],[986,140,146,72], // NW & NE Carousel oak woods
 [515,708,168,68],[1175,668,185,78],[1218,334,195,72], // Central & Strack Pond picnic groves
 [575,260,44,36],[640,948,46,24], // Carousel Ticket Booth & Trailhead Map Kiosk
 [1425,795,76,82],[66,805,58,78] // Far-east & far-west border groves
];
function forestSolid(x,y){
 x-=FX;y-=FY;
 if(x<48||x>FW-48||y<56||y>FH-44)return true;
 // North edge: Forest Hills gate arch except center alcove.
 if(y<108&&(x<734||x>866))return true;
 // South edge: Park Lane South trees except Woodhaven Blvd entrance ramp.
 if(y>1050&&(x<726||x>874))return true;
 return forestBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
const forestStops=[
 ['Howard Beach Exit',forestSouth],['Oak Ridge Gear',forestClothes],['Bark & Trail',forestPets],
 ['Woodhaven Music',forestWeapons],['Trailside Cafe',forestFood],['Bandshell / Anna',forestAnna],
 ['Park Carousel',forestCarousel],['Forest Hills Gate',forestNorth],['Howard Beach Map',null]
];
const forestSites=[
 [150,810,330,898,forestClothes],[395,810,550,898,forestPets],
 [980,810,1155,898,forestWeapons],[1220,810,1395,898,forestFood],
 [140,445,360,550,forestAnna],[670,170,930,315,forestCarousel]
];
function forestTap(x,y){
 const lx=x-FX,ly=y-FY;
 if(lx>=726&&lx<=874&&ly>=1035&&ly<=1110)return forestSouth;
 if(lx>=734&&lx<=866&&ly>=56&&ly<=120)return forestNorth;
 if(lx>=670&&lx<=930&&ly>=170&&ly<=355)return forestCarousel;
 return forestSites.find(([a,b,r,d])=>lx>=a&&lx<=r&&ly>=b&&ly<=d)?.[4]
}
function forestLocation(){
 const lx=P.x-FX,ly=P.y-FY;
 if(dist(P,forestCarousel)<110)return 'Carousel Plaza';
 if(dist(P,forestNorth)<78)return 'Forest Hills Gate';
 if(dist(P,forestSouth)<80)return 'Woodhaven Gate';
 if(dist(P,forestAnna)<105)return 'Seuffert Bandshell';
 for(const n of [forestClothes,forestPets,forestWeapons,forestFood])if(dist(P,n)<72)return n.storeName;
 if(lx>990&&ly>390&&ly<670)return 'Strack Pond';
 if(ly>780)return 'Park Lane South';
 if(ly<390)return 'North Woods';
 return 'Blue Trail'
}
function forestGoal(){
 if(!P.anna)return ['Meet Anna at the Seuffert Bandshell',5];
 if(!won('carousel'))return ['Stop the Forest Park Carousel',6];
 return ['Explore Forest Park',-1]
}
const forestWins=()=>wild.filter(e=>e.index>=forestStart&&won(e.id)).length;
const atForestGate=(x,y)=>!forestOpen()&&y>=92&&y<=144&&x>=718&&x<=880;
function forestWarp(enter){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 if(enter){
  P.x=FX+800;P.y=FY+1016;P.face=2;
  dog={x:P.x-24,y:P.y+2,face:2,step:0};scatterEnemies(4);roam();
  chime([62,66,69,74,78],.11);
  if(!P.enteredForest){
   P.enteredForest=true;save();
   notify('Chapter 5   /   Forest Park')
  }else notify('Forest Park   /   Woodhaven Blvd')
 }else{
  P.x=CB;P.y=184;P.face=0;
  dog={x:P.x-24,y:P.y+2,face:0,step:0};scatterEnemies(4);roam();
  chime([74,69,66,62],.1);notify('Howard Beach   /   Cross Bay Blvd')
 }
}
function forestShop(n){
 if(n===forestFood)openUI('forestfood');
 else if(n===forestPets)openPup(true,0,n);
 else openGear(n)
}
function forestEvent(n){
 if(n===forestSouth){forestWarp(false);return}
 if(n===forestCarousel){visitCarousel();return}
 if(n===forestNorth){
  talk('Forest Hills Gate',won('carousel')?[
   "The stone arch opens toward Forest Hills—Austin Street, the Stadium, and whatever waits in Chapter 6!",
   "The Forest Hills path isn't built yet, so enjoy exploring Forest Park or tuning up your 5-member squad!"
  ]:[
   "A wrought-iron park gate blocks the trail north toward Forest Hills.",
   "The plaque reads: FOREST HILLS AHEAD. Clear the runaway Forest Park Carousel first!"
  ]);return
 }
 if(n===forestGateTrigger){
  if(forestOpen()){forestWarp(true);return}
  talk('Woodhaven Blvd',["Orange barriers block the overpass north over the Belt Parkway into Forest Park.",
   "Defeat King Tide at the East Jetty in Rockaway Beach (Chapter 4) to open the path north!"]);return
 }
}
function annaQuest(){
 if(P.anna){
  talk('Seuffert Bandshell',"Anna's amp is still humming warmly on the wooden stage. Someone taped a setlist reading 'CHUMLEY ENCORE' to the mic stand.");return
 }
 see('anna');
 talk('Anna',[
  "Hey! Watch your step—the front row is full of hecklers, and they're literally woodland creatures.",
  "I'm Anna. I was practicing acoustic sets at the Bandshell when the park went haywire. My guitar chords are the only thing keeping them off the stage!",
  "Help me clear this Bandstand Fox and his buddy off the steps and I'll pack my amp and roll with you!"
 ],()=>{openUI('bandshell');announce('Help Anna clear the Bandshell stage?')})
}
function bandshellView(){
 const {x,y,w,h}=modal('Seuffert Bandshell',318,196);
 cut(x+12,y+33,w-24,78,'#284654',3);
 for(let i=0;i<6;i++)box(x+13,y+76+6*i,w-26,2,'#5d4238');
 for(let i=0;i<9;i++)shine(x+24+(i*67)%(w-48),y+42+i*4,'#ffdf8a',1);
 at(W/2-52,y+107,()=>{g.scale(1.7,1.7);person(0,0,'anna',0,0,false,false,{weapon:'acoustic'})});
 enemySprite('coyote',W/2+42,y+106,1.9);
 mid('Help Anna clear the Bandshell?',W/2,y+122,MILK,1,1);
 mid('Win the fight to recruit Anna!',W/2,y+138,'#ff95b6');
 simpleList([['Take the stage',()=>{
  if(P.anna)return;
  startBattle('coyote','bandshell',{partner:'shroom',bandshell:true,intro:'A Bandstand Fox rushes the Bandshell stage!',winText:'The hecklers applaud and scatter into the oaks.'})
 }],['Later',roam]],x+12,y+h-38,w-24,26,4,2)
}
function welcomeAnna(){
 scatterEnemies(4);chime([64,68,71,76,80,83],.10);
 talk('Anna',[
  "Now THAT'S a soundcheck! Thanks for the backup—and your dog's got serious stage presence.",
  "Word is the eighth chime note landed right on the 1903 Carousel up north. Let's go unplug it before it launches into orbit.",
  "Anna joined at level "+annaLevel()+" with her Acoustic Guitar! Check Woodhaven Music for stronger guitars.",
  allCompanions().length>3?"Only 4 party members can be out at once! Use Menu > Party (or press T) anytime to swap. Standby members still earn 25% XP!":"Press U to view Anna's guitar moves, or T to check your party."
 ],()=>{
  if(allCompanions().length>3){openPartyMenu();notify('Anna joined! Pick your active 4')}
  else{roam();notify('Anna joined the party!   U  /  Anna')}
 })
}
function visitCarousel(){
 const clear=won('carousel');
 halt();openUI('carousel');
 if(clear)chime([64,67,72,76,79,84,88],.14);
 else{tone(38,0,.72,.14,'triangle',-2);chime([69,73,76],.14)}
 announce(clear?'Forest Park. Eighth note recovered. Chumley earned the Bandleader Collar. Keep exploring.':
  'Forest Park Carousel. The Grand Galloper. Boss 5. Level 35 or above recommended. Pull the lever to fight or step back.')
}
function summonCarousel(){
 if(won('carousel')||mode!=='carousel')return;
 chime([64,69,73,76,81],.12);tone(35,.4,.9,.19,'triangle',-3);
 talk('The Grand Galloper',[
  "You pull the brass starter lever. The 1903 band organ blasts a furious waltz.",
  "STEP RIGHT UP! TICKETS PLEASE! NO DISMOUNTING UNTIL MIDNIGHT!",
  "The gilded lead stallion rips free of its brass pole in a shower of carnival sparks, the eighth chime note gleaming on its bridle!",
  P.anna?"Anna straps on her guitar and cranks the volume. 'Let's change the tempo.'":"Chumley plants all four paws on the plaza stones and lets out a fearless bark."
 ],()=>startBattle('carousel'))
}
function releaseCarousel(){
 chime([64,67,72,76,79,83,88,91],.18);
 talk('Forest Park Carousel',[
  "With one final triumphant chord, the spinning canopy slows to a gentle waltz. The gilded stallion trots politely back onto its brass pole.",
  "A radiant eighth note chimes out from the calliope pipes, echoing across the oak treetops toward Forest Hills!",
  "A crimson-and-gold Bandleader Collar lands right in front of Chumley. He immediately takes a bow.",
  "Chapter 5 complete! Beyond the north gate lies Forest Hills..."
 ],()=>showChapterEnd(5))
}
function carouselView(){
 const clear=won('carousel'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Chapter 5   /   Clear!':'Park Carousel   /   Boss 5',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  forestBackdrop(span,rise,!clear,clear);
  if(!clear){
   const z=min((span-108)/64,(rise-12)/54,2.6),bx=round(span*.68),by=round(rise*.89+sin(t*3)*2);
   enemySprite('carousel',bx,by,z,false,0,false)
  }else{
   for(let i=0;i<6;i++)shine(round(span*.55)+i*18,round(rise*.38)+i%2*10,GOLD,2)
  }
  const foot=rise-13,pw=116;
  box(0,foot,pw,16,INK);box(0,foot+1,pw-2,4,'#d9c5a2');box(0,foot+5,pw-2,8,'#7c6a58');
  const team=activePartyIds();
  const gap=min(24,floor(94/max(1,team.length)));
  team.forEach((id,i)=>{
   const px=16+i*gap;
   if(id==='pup')puppy(px+2,foot,1,sin(t*4)>.3?1:0);
   else person(px,foot,id,1,0,false,false,id==='hero'?P.gear:id==='rosa'?P.rosa.gear:id==='nick'?P.nick.gear:P.anna.gear)
  });
  if(clear){
   const ny=foot-39+round(2*sin(t*4));
   staffNote(102,ny,2,INK);staffNote(101,ny-1,2,GOLD);shine(113,ny+3,MILK,2)
  }
 }));
 const first=clear?'Eighth note recovered!':'The Grand Galloper';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('Chumley earned the Bandleader Collar.',W/2,y+h-60,MILK);
  mid('+8 ATK   +12 DEF   +2 Pep   Endure',W/2,y+h-48,ICE);
  simpleList([['Keep exploring',roam]],x+floor((w-152)/2),y+h-36,152,25)
 }else{
  mid('The haunted 1903 carousel guards the eighth note.',W/2,y+h-61,MILK);
  mid(P.anna?'Lv. 35+   /   Riff Break stops Final Lap!':'Lv. 35+   /   Recruit Anna at the Bandshell first!',W/2,y+h-48,ICE);
  simpleList([['Pull the lever',summonCarousel],['Step back',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
const carouselDue=b=>b?.kind==='carousel'&&b.foes[0].second&&bigMove(b,b.foes[0]);
function carouselTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return annaUp()&&P.anna.sp>=7?'Merry-Go-Roundhouse! Riff Break cancels it!':'Merry-Go-Roundhouse! Ice Lock or Guard!';
 return 'Hoof Stampede on '+enemyAim(b,f)+'! Guard now.'
}
function carouselAttack(b,f){
 b.specialAt=time;b.lunge=true;b.trick='spin';
 if(b.riffTurn===b.turn){
  b.lunge=false;
  b.line='Riff Break shattered the carousel waltz!';
  b.note='The Grand Galloper stumbles! No damage!';
  chime([76,81,84,88],.07);return
 }
 const softened=b.jammed===b.turn||b.barkTurn===b.turn;
 const base=foeDamage(b,f,true)*(softened?.48:.88),hits=[],dogIndex=P.hp?1:0;
 for(const [who,r,s,guard,held,hurt,dazeKey] of [
  ['Brendan',P,b.stats,b.guarding,'heldOn','hurt','nextDaze'],
  ['Rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt','rosaDaze'],
  ['Nicholas',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt','nickDaze'],
  ['Anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt','annaDaze']
 ]){
  if(who!=='Brendan'&&!isOut(who==='Rosa'?'rosa':who==='Nicholas'?'nick':'anna'))continue;
  if(!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d);
  if(!guard&&!softened&&r.hp&&!protection('daze',r.gear)&&!chance(s.luck))b[dazeKey]=true
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.84);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line=softened?'The spin slowed down! Half damage!':'Merry-Go-Roundhouse! Everyone is spinning!';
 b.note='Damage  '+hits.join(' / ')+(softened?'':'  (May Daze)');
 tone(40,0,.68,.18,'sawtooth',12);tone(52,.08,.62,.14,'triangle',-10);
 for(let i=0;i<6;i++)tone(72+i*2,.16+.06*i,.18,.06,'square',-6)
}
function forestMusic(i,t){
 // Warm acoustic woodland folk theme in G major.
 const bar=floor(i/8),beat=i%8,root=[43,43,40,40,48,48,45,50][bar];
 if(beat%2===0)tone(root+(beat===4?7:0),t,.32,.13,'triangle');
 const lead=[79,0,76,74,71,0,74,76, 79,0,83,81,79,0,76,0, 72,0,76,79,84,0,79,76, 74,0,78,81,79,0,74,0][i%32];
 if(lead){tone(lead,t,.3,.076,'triangle');tone(lead+12,t+.09,.14,.025,'sine')}
 if(beat===2||beat===6)tone(root+19,t,.12,.038,'sine')
}
function carouselMusic(i,t,hot){
 // Haunted 3/4 waltz calliope for Boss 5!
 const bar=floor(i/6),beat=i%6,root=[45,45,48,50,45,41,40,40][bar];
 if(beat===0)tone(root,t,.36,.16,'triangle');
 if(beat===2||beat===4){tone(root+12,t,.14,.065,'square');tone(root+16,t,.14,.045,'triangle')}
 const lead=[[81,0,84,88,0,84],[83,0,81,79,0,76],[84,0,88,91,0,88],[86,0,83,81,0,0],
  [81,0,84,88,0,91],[89,0,86,84,0,81],[80,0,83,88,0,83],[80,0,76,74,76,80]][bar][beat];
 if(lead){tone(lead,t,.24,.082,hot?'sawtooth':'square');if(hot)tone(lead-12,t,.14,.042,'triangle')}
}
let forestMapOpen=false;
function visitForestStop(i){
 const [name,n]=forestStops[i];
 if(!n){forestMapOpen=false;selected=0;inputList=[];buttons=[];sfx('tap');announce('Howard Beach map.');return}
 if(inForest()){roam();toNPC(n);return}
 roam();toNPC(forestGateTrigger)
}
function forestMap(){
 const stack=W<404&&H>=365,hh=stack?min(460,H-12):min(312,H-12);
 const {x,y,w,h}=modal('Forest Park   /   Map',stack?316:432,hh);
 const row=stack?22:min(26,floor((h-56)/forestStops.length));
 const mw=stack?w-28:w-148,mh=min(round(mw*(FH/FW)),h-60-(stack?row*Math.ceil(forestStops.length/2)+7:0));
 const left=stack?round((W-mw)/2):x+11,top=y+34;
 const X=u=>left+round((u-FX)*mw/FW),Y=v=>top+round((v-FY)*mh/FH);
 const rect=(a,b,c,d,col)=>box(left+round(a*mw/FW),top+round(b*mh/FH),max(1,round(c*mw/FW)),max(1,round(d*mh/FH)),col);
 frame(left-1,top-1,mw+2,mh+2,INK,'#2c6b4f');
 crop(left,top,mw,mh,()=>{
  rect(44,54,FW-88,FH-96,'#539c57'); // Woodland forest green
  rect(55,900,FW-110,145,'#c7ba9c'); // Park Lane South
  rect(735,960,130,145,'#e3964d'); // Woodhaven South entrance
  rect(745,56,110,90,'#8d98b0'); // Forest Hills North gate
  // Winding Blue Trail & main paths
  rect(765,310,70,660,'#e8d099');
  rect(220,565,910,48,'#e8d099');
  rect(430,275,720,42,'#e8d099');
  rect(1130,455,240,150,'#399ec4'); // Strack Pond
  for(const [a,b,cw,ch] of forestBlocks)if(a!==1130)rect(a,b,cw,ch,a===670?'#d9535d':a===140?'#c4864b':'#3d6a49');
  mid('Strack Pond',X(FX+1250),Y(FY+530),NAVY);
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  for(const e of wild)if(e.index>=forestStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  if(inForest())button(left,top,mw,mh,()=>{
   const a=FX+(hoverX-left)*FW/mw,b=FY+(hoverY-top)*FH/mh;
   const foe=wild.find(e=>e.index>=forestStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(foe)toNPC(foe);else go(a,b)
  },'Walk to this spot');
  forestStops.forEach(([name,n],i)=>{
   if(!n)return;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitForestStop(i),'Walk to '+name);
   const col=hot||i===selected?GOLD:n===forestCarousel?(won('carousel')?MINT:ROSE):n===forestAnna&&!P.anna?'#ff95b6':n.storeName?MINT:MILK;
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,col,2);mid(i+1,u,v-3,NAVY,1,1)
  });
  if(inForest()){
   const u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
  }
 });
 const bx=stack?x+11:x+w-128,by=stack?top+mh+7:top;
 const entries=forestStops.map(([name],i)=>[(i<8?i+1+'  ':'')+name,()=>visitForestStop(i)]);
 simpleList(entries,bx,by,stack?w-22:117,row-2,2,stack?2:1);
 const hints=['Walk south back to Howard Beach','Oak Ridge Gear   /   Woodland apparel','Bark & Trail   /   Chumley collars','Woodhaven Music   /   Guitars & weapons','Trailside Cafe   /   Pretzels & cider',P.anna?'Seuffert Bandshell   /   Anna joined':'Seuffert Bandshell   /   Recruit Anna!',won('carousel')?'Forest Park Carousel   /   Boss 5 cleared':'Forest Park Carousel   /   Boss 5','North Gate   /   Road to Forest Hills','Show Howard Beach map'];
 mid(hints[selected]||forestGoal()[0],W/2,y+h-17,GOLD,1,1)
}
