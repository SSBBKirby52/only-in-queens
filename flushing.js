'use strict';
// Chapter 8 (Grand Finale): Flushing & Flushing Meadows–Corona Park, Queens
// (Main Street, Roosevelt Ave, Citi Field, NY State Pavilion & The Unisphere).
const FLX=200,FLY=13100,FLW=1720,FLH=1200;
const inFlushing=()=>P.y>=FLY;
const flushingOpen=()=>won('hellgate');
const flushingPoint=(id,name,x,y)=>({id,name,x:FLX+x,y:FLY+y});
const flushingKinds=['dumpling','boba','homerun','neonsign','fairdroid'];
const flushingSpecies=[...flushingKinds,'unisphere'];
const flushingSouth=flushingPoint('flushingexit','Forest Hills Gate',860,1138);
const flushingBoss=flushingPoint('unisphere','The Unisphere',770,348);
const flushingClothes={...flushingPoint('grace','Grace',572,928),place:'Main Street',storeName:'Main St Style',slots:['foot','body','head'],flushing:true};
const flushingWeapons={...flushingPoint('victor','Victor',1082,928),place:'Main Street',storeName:'Main St Armory',slots:['weapon'],flushing:true};
const flushingPets={...flushingPoint('hana','Hana',1362,928),place:'Main Street',storeName:'Flushing Paws',flushing:true};
const flushingFood={...flushingPoint('lin','Chef Lin',942,594),place:'Roosevelt Ave',storeName:'Nan Xiang Dumplings',flushing:true};
const flushingAgent={...flushingPoint('mei','Mei',608,594),place:'Main St 7 Train',lines:[
 ["Flushing - Main Street! Express 7 train—straight out of the terminal and right into the heart of Queens.",
  "Hop aboard anytime for a fast ride to Astoria, Forest Hills, Rockaway Beach, Broad Channel, or Howard Beach!"],
 ()=>won('unisphere')?"Every single train in Queens is running right on schedule again! You really did it, Brendan!":"A Neon Sign Spirit tried to ride on the roof of the 7 Express. Even the express couldn't outrun it."
]};
const flushingKevin={...flushingPoint('kevin','Kevin',1268,594),place:'New World Mall',lines:[
 ()=>won('unisphere')?"The food court is back to normal—no more runaway Boba Slimes stealing straws! Thanks for saving Queens!":
  ["Welcome to Main Street & New World Mall! Best dumplings, boba, and bakery buns in the five boroughs.",
   "Careful out here though—Boba Slimes sling sticky tapioca pearls that skip your turn unless you Guard or use Nicholas's Thaw!"],
 "Hit Boba Slimes with Rosa's Fire, and chill those steaming Dumpling Dragons with Ice!"
]};
const flushingJin={...flushingPoint('jin','Auntie Jin',1525,594),place:'Kissena Tea House',lines:[
 ()=>won('unisphere')?"What a peaceful evening! Pour yourself a cup of jasmine tea—Queens owes your whole crew a toast.":
  ["Everything across Queens—from Howard Beach to Astoria—has been echoing straight back to Flushing Meadows.",
   "Neon Sign Spirits soak up electric bolts, so hit 'em with Dimitri's Wind or Anna's Guitar!"],
 "Chumley has the calm spirit of a true champion. Give him the best collar from Flushing Paws before heading north!"
]};
const flushingDanny={...flushingPoint('danny','Danny',1375,330),place:'Citi Field Plaza',lines:[
 ()=>won('unisphere')?"Let's Go Mets! The Home Run Apple is safely back in center field and the lights at Citi Field are glowing gold!":
  ["Citi Field! Usually the Home Run Apple only pops up when the Mets go deep—today it hopped right out of the stadium!",
   "Watch out for its power swings! Hit Home Run Apples with Lab Spark or Ice before they clear the bases."],
 "If your squad is geared up from Main St Armory, head west across the plaza to the Unisphere!"
]};
const flushingClara={...flushingPoint('clara','Clara',252,316),place:'NY State Pavilion',lines:[
 ()=>won('unisphere')?"Look at the 1964 Towers gleaming in the sunset! The World's Fair spirit is shining peacefully over Queens again.":
  ["These Observation Towers and the Tent of Tomorrow were built for the 1964 World's Fair!",
   "World's Fair Droids have chrome plating that cuts physical hits by 40%—melt 'em with Lab Spark or Rosa's Fire!"],
 "The Unisphere just east of here is where all eleven chime notes have been converging since the Phantom A first rolled into Howard Beach."
]};
const flushingRaymond={...flushingPoint('raymond','Raymond',385,725),place:'Willow Lake',lines:[
 ()=>won('unisphere')?"Even the ducks on Willow Lake are celebrating! Everything in Queens finally feels right again.":
  ["I came to Flushing Meadows to sketch the cherry blossoms by Willow Lake and saw the Unisphere start spinning like a top!",
   "All six of you made it this far together—stop by Nan Xiang Dumplings on Roosevelt Ave to stock up before the final showdown!"],
 "Press T anytime to tune your final 4-hero lineup before stepping up to the reflecting pool."
]};
const flushingEvelyn={...flushingPoint('evelyn','Curator Evelyn',540,345),place:'Unisphere Plaza',lines:[
 ()=>won('unisphere')?"The chime is whole and Queens is finally at peace. Thank you, Brendan—and thank you to Chumley and your entire crew!":
  ["This is it—the 1964 Unisphere, the heart of Flushing Meadows and the center of the entire Queens anomaly!",
   "The eleventh and final chime note is resonating inside its steel core. Defeat The Unisphere and everything across Queens will finally return to normal!"],
 "Level 72+ recommended! In Phase 2, Dimitri's Gale Counter or Anna's Riff Break can completely cancel Planetary Convergence—Ice Lock or Big Bark halves it!"
]};
const flushingFolk=[flushingAgent,flushingFood,flushingKevin,flushingJin,flushingClothes,flushingWeapons,flushingPets,flushingDanny,flushingClara,flushingRaymond,flushingEvelyn];
const flushingPatrols=[
 ['dumpling',1075,680],['boba',730,680],['neonsign',1420,680],['homerun',1310,390],
 ['fairdroid',425,390,'y'],['dumpling',860,745,'y'],['boba',1080,1015],
 ['homerun',1045,365],['neonsign',465,995],['fairdroid',770,415]
].map(([k,x,y,d])=>[k,FLX+x,FLY+y,d]);
// Solid footprints in Flushing local coordinates (0..FLW, 0..FLH).
const flushingBlocks=[
 [590,96,360,224], // The Unisphere & reflecting pool (North-Center)
 [125,135,255,155], // 1964 New York State Pavilion Towers & Tent
 [1175,120,405,185], // Citi Field red-brick rotunda & Home Run Apple plaza
 [115,505,235,175],[120,805,215,145], // Willow Lake & Cherry Blossom Grove
 [470,470,275,102],[825,475,235,96],[1140,468,255,104],[1445,480,165,92], // Main St 7 Train, Nan Xiang, New World Mall, Kissena Tea
 [470,815,205,92],[975,815,215,92],[1265,815,195,92],[1495,822,125,85], // Main St Style, Armory, Flushing Paws, Bakery
 [615,622,54,16],[1005,622,54,16],[1375,622,54,16],[605,960,54,16],[1165,960,54,16] // Parked cars
];
function flushingSolid(x,y){
 x-=FLX;y-=FLY;
 if(x<48||x>FLW-48||y<56||y>FLH-44)return true;
 // South edge: Forest Hills entrance ramp only.
 if(y>1106&&(x<786||x>934))return true;
 return flushingBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
const flushingStops=[
 ['Forest Hills Exit',flushingSouth],['Main St 7 Train',flushingAgent],['Nan Xiang',flushingFood],
 ['Main St Style',flushingClothes],['Main St Armory',flushingWeapons],['Flushing Paws',flushingPets],
 ['Citi Field',flushingDanny],['NY Pavilion',flushingClara],['The Unisphere',flushingBoss],
 ['Forest Hills Map',null]
];
const flushingSites=[
 [470,470,745,572,flushingAgent],[825,475,1060,571,flushingFood],[1140,468,1395,572,flushingKevin],
 [470,815,675,907,flushingClothes],[975,815,1190,907,flushingWeapons],[1265,815,1460,907,flushingPets],
 [1175,120,1580,305,flushingDanny],[125,135,380,290,flushingClara],[590,96,950,320,flushingBoss]
];
function flushingTap(x,y){
 const lx=x-FLX,ly=y-FLY;
 if(lx>=786&&lx<=934&&ly>=1096&&ly<=1170)return flushingSouth;
 if(lx>=590&&lx<=950&&ly>=96&&ly<=365)return flushingBoss;
 return flushingSites.find(([a,b,r,d])=>lx>=a&&lx<=r&&ly>=b&&ly<=d)?.[4]
}
function flushingLocation(){
 const lx=P.x-FLX,ly=P.y-FLY;
 if(dist(P,flushingBoss)<135)return 'Unisphere Plaza';
 if(dist(P,flushingSouth)<82)return 'Queens Blvd Gate';
 if(dist(P,flushingAgent)<110)return 'Main St 7 Train';
 if(dist(P,flushingFood)<80)return 'Nan Xiang Dumplings';
 if(dist(P,flushingDanny)<115)return 'Citi Field';
 if(dist(P,flushingClara)<110)return 'NY State Pavilion';
 for(const n of [flushingClothes,flushingWeapons,flushingPets])if(dist(P,n)<72)return n.storeName;
 if(lx<430&&ly>=450)return 'Willow Lake';
 if(ly<450)return 'Flushing Meadows';
 if(ly<750)return 'Roosevelt Ave';
 return 'Main Street'
}
function flushingGoal(){
 if(!won('unisphere'))return ['Face The Unisphere in Flushing Meadows',8];
 return ['Queens is saved! Replay credits at Unisphere',8]
}
const flushingWins=()=>wild.filter(e=>e.index>=flushingStart&&won(e.id)).length;
function flushingWarp(enter){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 if(enter){
  P.x=FLX+860;P.y=FLY+1070;P.face=2;
  dog={x:P.x-24,y:P.y+2,face:2,step:0};scatterEnemies(4);roam();
  chime([64,67,72,76,79,84],.11);
  if(!P.enteredFlushing){
   P.enteredFlushing=true;save();
   notify('Final Chapter   /   Flushing')
  }else notify('Flushing   /   Main Street')
 }else{
  P.x=HX+1255;P.y=HY+156;P.face=0;
  dog={x:P.x-24,y:P.y+2,face:0,step:0};scatterEnemies(4);roam();
  chime([79,76,72,67,64],.1);notify('Forest Hills   /   Queens Blvd')
 }
}
function flushingShop(n){
 if(n===flushingFood)openUI('flushingfood');
 else if(n===flushingPets)openPup(true,0,n);
 else openGear(n)
}
function flushingEvent(n){
 if(n===flushingSouth){flushingWarp(false);return}
 if(n===flushingBoss){visitUnisphere();return}
}
function visitUnisphere(){
 const clear=won('unisphere');
 halt();openUI('unisphere');
 if(clear)chime([60,64,67,72,76,79,84,88,91,96],.13);
 else{tone(32,0,.84,.18,'sawtooth',-2);chime([60,67,72,79],.14)}
 announce(clear?'The Unisphere. Queens is at peace. Watch the ending and credits again or keep exploring.':
  'The Unisphere. Final Boss. Level 72 or above recommended. Confront the Unisphere to restore Queens or step back.')
}
function summonUnisphere(){
 if(won('unisphere')||mode!=='unisphere')return;
 chime([60,64,67,72,76,79,84],.10);tone(30,.45,1.05,.22,'sawtooth',-4);
 talk('The Unisphere',[
  "You step to the rim of the grand reflecting pool in Flushing Meadows as the towering 140-foot stainless-steel globe begins to turn.",
  "Twin fountains rise into glowing arches of mist. Inside the steel continents, the eleventh and final chime note blazes like a miniature sun!",
  "Every echo across Queens—from Howard Beach's Phantom A to Hell Gate Bridge—converges into one resonant chord shaking the park!",
  "Brendan, Chumley, Rosa, Nicholas, Anna, and Dimitri stand united beneath the steel rings. One final fight to bring Queens home!"
 ],()=>startBattle('unisphere'))
}
function releaseUnisphere(){
 P.gameComplete=true;P.ending=false;
 for(const e of wild)e.active=false;
 save();
 chime([60,64,67,72,76,79,83,84,88,91,96],.16);
 talk('Flushing Meadows',[
  "With one radiant chord, the blinding light inside The Unisphere softens into a warm silver sunset glow.",
  "All eleven notes rise from the reflecting pool and ring out in perfect harmony—sweeping back across Flushing, Astoria, Forest Hills, Forest Park, Rockaway Beach, Stop & Shop, Broad Channel, Jamaica Bay, and Howard Beach!",
  "Across the entire borough, everything settles peacefully back to normal. The 7 train glides smoothly into Main Street, the gulls drop everyone's pizza, the carousel slows to a gentle waltz, and the Home Run Apple rests quietly in center field.",
  "Chumley trots to the edge of the fountain, gives one proud bark, and sits right beside Brendan's sneakers as the whole crew watches the lights of Queens come on.",
  "Queens is home again."
 ],()=>startCredits())
}
function unisphereView(){
 const clear=won('unisphere'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Queens Saved!   /   Finale':'The Unisphere   /   Final Boss',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  unisphereBackdrop(span,rise,!clear,clear);
  if(!clear){
   const z=min((span-108)/68,(rise-12)/58,2.45),bx=round(span*.68),by=round(rise*.89+sin(t*2.4)*2);
   enemySprite('unisphere',bx,by,z,false,0,false)
  }else{
   // Peaceful gleaming Unisphere monument at sunset!
   const ux=round(span*.68),uy=round(rise*.52);
   oval(ux,uy,28,28,'#9cb2cc');oval(ux-3,uy-3,22,22,'#dce8f5');
   for(let i=-2;i<=2;i++)oval(ux,uy,28,max(4,abs(i)*9),'#ffffff00');
   for(let i=0;i<7;i++)shine(round(span*.48)+i*18,round(rise*.30)+i%2*10,GOLD,2)
  }
  const foot=rise-13,pw=126;
  box(0,foot,pw,16,INK);box(0,foot+1,pw-2,4,'#e6d8be');box(0,foot+5,pw-2,8,'#6a7691');
  const team=activePartyIds();
  const gap=min(24,floor(98/max(1,team.length)));
  team.forEach((id,i)=>{
   const px=16+i*gap;
   if(id==='pup')puppy(px+2,foot,1,sin(t*4)>.3?1:0);
   else person(px,foot,id,1,0,false,false,id==='hero'?P.gear:P[id].gear)
  });
  if(clear){
   const ny=foot-39+round(2*sin(t*4));
   staffNote(108,ny,2,INK);staffNote(107,ny-1,2,GOLD);shine(119,ny+3,MILK,2)
  }
 }));
 const first=clear?'Everything is back to normal!':'The Unisphere';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('All of Queens is peaceful once again.',W/2,y+h-60,MILK);
  mid('Thank you for playing Only in Queens!',W/2,y+h-48,ICE);
  simpleList([['Watch credits',startCredits],['Keep exploring',roam]],x+12,y+h-36,w-24,25,4,2)
 }else{
  mid("The 1964 World's Fair globe guards the final note.",W/2,y+h-61,MILK);
  mid('Lv. 72+   /   Gale Counter or Riff Break cancels Surge!',W/2,y+h-48,ICE);
  simpleList([['Confront Unisphere',summonUnisphere],['Step back',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
const unisphereDue=b=>b?.kind==='unisphere'&&b.foes[0].second&&bigMove(b,b.foes[0]);
function unisphereTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return (dimitriUp()&&P.dimitri.sp>=8)||(annaUp()&&P.anna.sp>=7)?'Planetary Convergence! Gale Counter or Riff Break cancels!':'Planetary Convergence! Ice Lock, Big Bark or Guard!';
 return 'Orbital Slam on '+enemyAim(b,f)+'! Guard now.'
}
function unisphereAttack(b,f){
 b.specialAt=time;b.lunge=true;b.trick='orbit';
 if(b.galeTurn===b.turn||b.riffTurn===b.turn){
  b.lunge=false;
  b.line=b.galeTurn===b.turn?'Gale Counter scattered Planetary Convergence!':'Riff Break harmonized Planetary Convergence!';
  b.note='The orbiting rings chime peacefully! Zero damage!';
  chime([72,76,79,84,88,91],.07);return
 }
 const softened=b.jammed===b.turn||b.barkTurn===b.turn;
 const base=foeDamage(b,f,true)*(softened?.46:.94),hits=[],dogIndex=P.hp?1:0;
 for(const [id,r,s,guard,held,hurt,dazeKey] of [
  ['hero',P,b.stats,b.guarding,'heldOn','hurt','nextDaze'],
  ['rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt','rosaDaze'],
  ['nick',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt','nickDaze'],
  ['anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt','annaDaze'],
  ['dimitri',P.dimitri,b.dimitriStats,b.dimitriGuard,'dimitriHeld','dimitriHurt','dimitriDaze']
 ]){
  if(!isOut(id)||!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d);
  if(!guard&&!softened&&r.hp){
   r.sp=max(0,r.sp-5);
   if(!protection('daze',r.gear)&&!chance(s.luck)&&chance(40))b[dazeKey]=true
  }
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.86);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line=softened?'Convergence softened! Half damage!':'Planetary Convergence engulfs the plaza!';
 b.note='Damage  '+hits.join(' / ')+(softened?'':'  (-5 SP & may Daze)');
 tone(30,0,.84,.22,'sawtooth',10);tone(42,.06,.74,.16,'square',-12);
 for(let i=0;i<7;i++)tone(72+i*3,.14+.05*i,.22,.06,'triangle',-8)
}

// ==========================================================
// GRAND FINALE ENDING & CREDITS (featuring ONLY Brendan!)
// ==========================================================
let creditsStart=0;
function startCredits(){
 halt();mode='credits';creditsStart=time;lock=time+1.2;buttons=[];inputList=[];selected=0;
 chime([60,64,67,72,76,79,84,88,91,96],.16);
 announce('Only in Queens. Everything is back to normal. Credits. Created by Brendan. The End. Press Enter to return to the title screen.')
}
function finishCredits(){
 if(time<lock)return;
 P.ending=false;save();
 showTitle()
}
function creditsMusic(i,t){
 // Warm, triumphant sunset reprise of the Queens chime theme in C major!
 const bar=floor(i/8),beat=i%8,root=[36,41,43,40,45,38,43,36][bar];
 if(beat===0||beat===4)tone(root+(beat===4?12:0),t,.78,.14,'triangle');
 const chord=[[60,64,67],[60,65,69],[59,62,67],[59,64,67],[60,64,69],[57,62,65],[59,62,67],[60,64,67]][bar];
 if(beat===2||beat===6)for(const n of chord)tone(n,t,.42,.042,'sine');
 const lead=[76,0,79,0,84,0,83,81, 79,0,76,0,74,0,72,0, 77,0,81,0,84,0,86,84, 83,0,79,0,84,0,0,0][i%32];
 if(lead){tone(lead,t,.52,.082,'triangle');tone(lead+12,t+.06,.28,.032,'sine')}
}
function creditsView(){
 const t=titleMotion.matches?12:time-creditsStart;
 const anim=titleMotion.matches?0:time;
 const x=round(W/2),groundY=round(H*.76);
 unisphereBackdrop(W,H,false,true);
 // Gleaming peaceful Unisphere centerpiece in the sunset sky!
 const ux=x,uy=round(H*.36),ur=min(36,round(H*.14));
 oval(ux,uy,ur+8,ur+8,'#ffe9a828');
 oval(ux,uy,ur,ur,INK);oval(ux,uy,ur-2,ur-2,'#a8bfd6');oval(ux-4,uy-4,ur-8,ur-8,'#e8f3ff');
 for(let i=-2;i<=2;i++){
  const ry=max(3,round(abs(i)*ur*.28));
  oval(ux,uy,ur-2,ry,'#ffffff00');
  box(ux-ur+3,uy+round(i*ur*.28),ur*2-6,1,'#536785')
 }
 // Orbiting stainless-steel satellite rings gleaming in sunset gold!
 for(const ang of [-.35,.38]){
  for(let k=0;k<22;k++){
   const a=k*Math.PI/11+anim*.7,rx=cos(a)*(ur+11),ry=sin(a)*(ur*.32);
   const px=ux+round(rx*cos(ang)-ry*sin(ang)),py=uy+round(rx*sin(ang)+ry*cos(ang));
   dot(px,py,k%2?GOLD:MILK)
  }
 }
 // Reflecting pool promenade with ALL 6 party members together!
 box(0,groundY,W,H-groundY,'#1d2642');
 box(0,groundY,W,3,'#e6d6ba');box(0,groundY+3,W,8,'#4f5e7d');
 const allSix=['hero','pup',...(P.rosa?['rosa']:[]),...(P.nick?['nick']:[]),...(P.anna?['anna']:[]),...(P.dimitri?['dimitri']:[])];
 const gap=min(24,floor((W-40)/max(1,allSix.length)));
 const start=x-round((allSix.length-1)*gap/2);
 allSix.forEach((id,i)=>{
  const px=start+i*gap;
  if(id==='pup')puppy(px,groundY,2,sin(anim*3)>.5?1:0);
  else person(px,groundY,id,2,0,false,false,id==='hero'?P.gear:P[id].gear)
 });
 // Rolling / fading Credits Card featuring ONLY Brendan's name!
 const fade=clamp(t/1.2,0,1);
 g.save();g.globalAlpha=fade;
 const cw=min(W-24,264),ch=116,cx0=x-floor(cw/2),cy0=max(10,round(H*.12));
 panel(cx0,cy0,cw,ch,GOLD,'#151c38dc');
 mid('ONLY IN QUEENS',x,cy0+14,GOLD,2,1);
 mid('Everything is back to normal.',x,cy0+36,ICE,1,1);
 box(cx0+28,cy0+50,cw-56,1,EDGE);
 mid('CREDITS',x,cy0+59,FADE,1,1);
 mid('Brendan',x,cy0+75,MILK,2,1);
 mid('THE END',x,cy0+99,MINT,1,1);
 g.restore();
 const btnY=H-32;
 choice('Return to Title',x-78,btnY,156,23,0,finishCredits,true);
 inputList=[finishCredits];cols=1
}

function flushingMusic(i,t){
 // Lively pentatonic Main Street + World's Fair optimistic theme in G major!
 const bar=floor(i/8),beat=i%8,root=[43,43,48,48,45,45,50,43][bar];
 if(beat%2===0)tone(root+(beat===4?7:0),t,.28,.13,'triangle');
 const lead=[79,81,83,86,83,81,79,0, 84,83,81,79,76,0,79,0, 81,83,86,88,86,83,81,79, 86,0,83,81,79,0,74,0][i%32];
 if(lead){tone(lead,t,.22,.075,'triangle');tone(lead+12,t+.06,.1,.026,'sine')}
 if(beat===2||beat===6)tone(root+19,t,.12,.036,'sine')
}
function unisphereMusic(i,t,hot){
 // Epic orchestral-chiptune Final Boss anthem in C minor / Eb!
 const bar=floor(i/8),beat=i%8,root=[36,36,39,41,36,44,43,43][bar];
 if(beat%2===0)tone(root+(beat===6?7:0),t,.28,.19,'sawtooth');
 if(beat===2||beat===6)tone(root+19,t,.14,.09,'square');
 const lead=[72,0,75,79,84,0,83,79, 80,0,79,75,74,0,72,0, 75,0,79,82,87,0,86,84, 83,0,86,88,91,0,88,84][i%32];
 if(lead){tone(lead,t,.22,.092,hot?'sawtooth':'square');if(hot)tone(lead-12,t,.15,.052,'triangle')}
 if(hot&&beat%2===1)tone(96,t,.04,.034,'square',-16)
}
let flushingMapOpen=false;
function visitFlushingStop(i){
 const [name,n]=flushingStops[i];
 if(!n){flushingMapOpen=false;hillsMapOpen=true;selected=0;inputList=[];buttons=[];sfx('tap');announce('Forest Hills map.');return}
 if(inFlushing()){roam();toNPC(n);return}
 roam();toNPC(hillsFlushing)
}
function flushingMap(){
 const stack=W<404&&H>=365,hh=stack?min(460,H-12):min(320,H-12);
 const {x,y,w,h}=modal('Flushing   /   Map',stack?316:442,hh);
 const row=stack?20:min(23,floor((h-56)/flushingStops.length));
 const mw=stack?w-28:w-150,mh=min(round(mw*(FLH/FLW)),h-60-(stack?row*Math.ceil(flushingStops.length/2)+7:0));
 const left=stack?round((W-mw)/2):x+11,top=y+34;
 const X=u=>left+round((u-FLX)*mw/FLW),Y=v=>top+round((v-FLY)*mh/FLH);
 const rect=(a,b,c,d,col)=>box(left+round(a*mw/FLW),top+round(b*mh/FLH),max(1,round(c*mw/FLW)),max(1,round(d*mh/FLH)),col);
 frame(left-1,top-1,mw+2,mh+2,INK,'#3b4b66');
 crop(left,top,mw,mh,()=>{
  rect(44,54,FLW-88,FLH-96,'#67b56a'); // Flushing Meadows–Corona Park green
  rect(440,450,FLW-484,FLH-494,'#98c97b'); // Downtown Flushing blocks
  rect(115,505,235,175,'#3ca6cc'); // Willow Lake
  // Roads: Main Street (N-S), Roosevelt Ave (E-W), Kissena / South strip, Park Promenade
  rect(450,580,1190,82,'#e8e1d1');
  rect(450,925,1190,82,'#e8e1d1');
  rect(795,330,130,820,'#e8e1d1');
  rect(390,320,1220,66,'#e8d7b2');
  // Unisphere pool, Citi Field, NY Pavilion, 7 Train
  rect(590,96,360,224,'#48c2e3');
  rect(1175,120,405,185,'#c95244');
  rect(125,135,255,155,'#d4dceb');
  rect(470,470,275,102,'#9638a8');
  for(const [a,b,cw,ch] of flushingBlocks){
   if([590,1175,125,470,115].includes(a)&&b<510)continue;
   rect(a,b,cw,ch,'#b56652')
  }
  mid('Unisphere',X(FLX+770),Y(FLY+200),NAVY);
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  for(const e of wild)if(e.index>=flushingStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  if(inFlushing())button(left,top,mw,mh,()=>{
   const a=FLX+(hoverX-left)*FLW/mw,b=FLY+(hoverY-top)*FLH/mh;
   const foe=wild.find(e=>e.index>=flushingStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(foe)toNPC(foe);else go(a,b)
  },'Walk to this spot');
  flushingStops.forEach(([name,n],i)=>{
   if(!n)return;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitFlushingStop(i),'Walk to '+name);
   const col=hot||i===selected?GOLD:n===flushingBoss?(won('unisphere')?MINT:ROSE):n===flushingAgent||n.storeName?MINT:MILK;
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,col,2);mid(i+1,u,v-3,NAVY,1,1)
  });
  if(inFlushing()){
   const u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
  }
 });
 const bx=stack?x+11:x+w-130,by=stack?top+mh+7:top;
 const entries=flushingStops.map(([name],i)=>[(i<9?i+1+'  ':'')+name,()=>visitFlushingStop(i)]);
 simpleList(entries,bx,by,stack?w-22:119,row-2,2,stack?2:1);
 const hints=['Walk south back to Forest Hills','Main St 7 Train   /   Subway fast travel','Nan Xiang   /   Soup dumplings & boba','Main St Style   /   Final apparel','Main St Armory   /   Ultimate weapons','Flushing Paws   /   Ultimate collars','Citi Field   /   Home Run Apple plaza','1964 NY State Pavilion   /   Meet Clara',won('unisphere')?'The Unisphere   /   Watch credits':'The Unisphere   /   Final Boss!','Show Forest Hills map'];
 mid(hints[selected]||flushingGoal()[0],W/2,y+h-17,GOLD,1,1)
}
