'use strict';
// Chapter 7: Astoria, Queens (Astoria Park, Hell Gate Bridge, Ditmars Blvd,
// 30th Ave, Steinway Street & Museum of the Moving Image).
const ASX=200,ASY=11700,ASW=1680,ASH=1160;
const inAstoria=()=>P.y>=ASY&&P.y<FLY;
const astoriaOpen=()=>won('headliner');
const astoriaPoint=(id,name,x,y)=>({id,name,x:ASX+x,y:ASY+y});
const astoriaKinds=['gyro','reelghost','piano','amphora','riveter'];
const astoriaSpecies=[...astoriaKinds,'hellgate'];
const astoriaEast=astoriaPoint('astoriaexit','Forest Hills Road',1620,616);
const astoriaBoss=astoriaPoint('hellgate','Hell Gate Bridge',290,312);
const astoriaDimitri={...astoriaPoint('dimitri','Dimitri',652,916),place:'Moving Image'};
const astoriaClothes={...astoriaPoint('nikoleta','Nikoleta',618,562),place:'Steinway Street',storeName:'Steinway Style',slots:['foot','body','head'],astoria:true};
const astoriaWeapons={...astoriaPoint('darius','Darius',1012,562),place:'Steinway Street',storeName:'Steinway Armory',slots:['weapon'],astoria:true};
const astoriaPets={...astoriaPoint('yasmine','Yasmine',1348,562),place:'30th Avenue',storeName:'Astoria Paws',astoria:true};
const astoriaFood={...astoriaPoint('eleni','Eleni',998,250),place:'Ditmars Blvd',storeName:'Taverna Kyclades',astoria:true};
const astoriaAgent={...astoriaPoint('kostas','Kostas',1338,250),place:'Ditmars Blvd N/W',lines:[
 ["Astoria - Ditmars Blvd! End of the N and W line, high above 31st Street with a view of the whole neighborhood.",
  "Want a lift back to Forest Hills, Howard Beach, Broad Channel, or Rockaway Beach? Hop on right here!"],
 "A Steinway Phantom floated up the stairs playing Chopin. Best subway busker we've had all year."
]};
const astoriaSpiro={...astoriaPoint('spiro','Spiro',650,252),place:'Bohemian Hall',lines:[
 ["Welcome to Astoria! Grab a seat under the trees at Bohemian Hall—oldest beer garden in New York, established 1910.",
  "Just watch out for the Gyro Spinners on Ditmars. They move faster than the line at Taverna Kyclades on a Friday night!"],
 "Hit Gyro Spinners with Ice, and roast those runaway Steinway Phantoms with Rosa's Fire!"
]};
const astoriaVasilis={...astoriaPoint('vasilis','Vasilis',1530,562),place:'30th Ave Frappe',lines:[
 ["Welcome to 30th Avenue! Best cafes, bakeries, and people-watching in Queens.",
  "An Amphora Knight marched past my patio table and demanded five-star ratings on a 2,500-year-old vase."],
 "Their ceramic armor cuts physical hits by 40%, so hit 'em with Lab Spark or Dimitri's Wind moves!"
]};
const astoriaDaphne={...astoriaPoint('daphne','Daphne',415,645),place:'Astoria Park Pool',lines:[
 ["Astoria Park Pool—built in 1936, biggest pool in New York City! Usually it's Olympic laps and summer cannonballs.",
  "Right now a Steel Riveter from the bridge keeps trying to weld the diving boards together."],
 ()=>P.dimitri?"Hey, Dimitri joined your squad! Nobody knows the wind off the East River like he does.":"If you head south to the Museum of the Moving Image on 35th Ave, my buddy Dimitri is holding off rogue film reels!"
]};
const astoriaNikos={...astoriaPoint('nikos','Nikos',410,315),place:'Hell Gate Overlook',lines:[
 ["Look up at that crimson steel arch—the 1916 Hell Gate Bridge! They built it to last a thousand years.",
  "Too bad a giant clockwork bridge-titan just climbed down onto the waterfront and plugged the TENTH chime note into its dynamo chest!"],
 ()=>P.dimitri?"Dimitri's Gale Counter can blow that Hell Gate Surge right back out over the East River! Level 60+ recommended.":"You'll definitely want Dimitri from the Museum of the Moving Image—and Level 60+—before facing The Hell Gate Colossus!"
]};
const astoriaElena={...astoriaPoint('elena','Elena',1165,900),place:'35th Avenue',lines:[
 ["Half of classic Hollywood movies were filmed right here in Astoria! Now the reels are walking out of the museum on their own.",
  "Chumley has leading-man energy. Give him a red carpet and a gyro pita immediately."],
 "Celluloid Specters hate Sound and Wind—Anna and Dimitri make a killer double bill!"
]};
const astoriaFolk=[astoriaSpiro,astoriaFood,astoriaAgent,astoriaClothes,astoriaWeapons,astoriaPets,astoriaVasilis,astoriaDaphne,astoriaNikos,astoriaElena,astoriaDimitri];
const astoriaPatrols=[
 ['gyro',1265,650],['amphora',775,652],['reelghost',560,965],['piano',1140,945],
 ['gyro',920,355],['riveter',455,455,'y'],['piano',842,410,'y'],
 ['reelghost',455,760,'y'],['amphora',1420,345],['riveter',460,225]
].map(([k,x,y,d])=>[k,ASX+x,ASY+y,d]);
// Solid footprints in Astoria local coordinates (0..ASW, 0..ASH).
const astoriaBlocks=[
 [160,88,255,195], // Hell Gate Bridge waterfront towers & stage
 [205,580,175,118], // Astoria Park Pool Art Deco pavilion
 [215,385,130,82],[215,815,145,96], // Astoria Park oak groves
 [520,130,265,96],[885,134,225,92],[1200,125,275,102], // Bohemian Hall, Taverna Kyclades, Ditmars N/W Subway
 [520,452,195,90],[915,452,195,90],[1255,452,185,90],[1465,458,130,84], // 30th Ave & Steinway shops
 [515,775,275,115],[925,785,185,90],[1235,785,175,90],[1435,785,155,90], // Moving Image & 35th Ave rowhouses
 [710,278,54,16],[1075,278,54,16],[680,594,54,16],[1050,594,54,16],[1420,594,54,16],[960,968,54,16],[1340,968,54,16] // Parked cars
];
function astoriaSolid(x,y){
 x-=ASX;y-=ASY;
 if(x<162||x>ASW-24||y<56||y>ASH-44)return true;
 // East edge: open ramp back to Forest Hills on 30th Ave only.
 if(x>ASW-48&&(y<574||y>658))return true;
 return astoriaBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
const astoriaStops=[
 ['Forest Hills Exit',astoriaEast],['Ditmars N/W',astoriaAgent],['Taverna Kyclades',astoriaFood],
 ['Steinway Style',astoriaClothes],['Steinway Armory',astoriaWeapons],['Astoria Paws',astoriaPets],
 ['Moving Image',astoriaDimitri],['Hell Gate Bridge',astoriaBoss],['Forest Hills Map',null]
];
const astoriaSites=[
 [1200,125,1475,227,astoriaAgent],[885,134,1110,226,astoriaFood],[520,130,785,226,astoriaSpiro],
 [520,452,715,542,astoriaClothes],[915,452,1110,542,astoriaWeapons],[1255,452,1440,542,astoriaPets],
 [515,775,790,890,astoriaDimitri],[160,88,415,283,astoriaBoss]
];
function astoriaTap(x,y){
 const lx=x-ASX,ly=y-ASY;
 if(lx>=1580&&lx<=1660&&ly>=565&&ly<=665)return astoriaEast;
 if(lx>=160&&lx<=415&&ly>=88&&ly<=335)return astoriaBoss;
 return astoriaSites.find(([a,b,r,d])=>lx>=a&&lx<=r&&ly>=b&&ly<=d)?.[4]
}
function astoriaLocation(){
 const lx=P.x-ASX,ly=P.y-ASY;
 if(dist(P,astoriaBoss)<125)return 'Hell Gate Bridge';
 if(dist(P,astoriaEast)<82)return 'Queens Blvd Gate';
 if(dist(P,astoriaAgent)<110)return 'Ditmars Blvd N/W';
 if(dist(P,astoriaDimitri)<115)return 'Moving Image';
 if(dist(P,astoriaFood)<80)return 'Taverna Kyclades';
 for(const n of [astoriaClothes,astoriaWeapons,astoriaPets])if(dist(P,n)<72)return n.storeName;
 if(lx<470)return 'Astoria Park';
 if(ly<390)return 'Ditmars Blvd';
 if(ly<730)return '30th Ave / Steinway';
 return '35th Avenue'
}
function astoriaGoal(){
 if(!P.dimitri)return ['Meet Dimitri at Moving Image',6];
 if(!won('hellgate'))return ['Stop The Hell Gate Colossus',7];
 if(!won('unisphere'))return ['Ride N/W Train to Flushing (Ch. 8)!',1];
 return ['Queens is at peace!',-1]
}
const astoriaWins=()=>wild.filter(e=>e.index>=astoriaStart&&won(e.id)).length;
function astoriaWarp(enter){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 if(enter){
  P.x=ASX+1575;P.y=ASY+616;P.face=3;
  dog={x:P.x+24,y:P.y+2,face:3,step:0};scatterEnemies(4);roam();
  chime([64,67,71,76,79],.11);
  if(!P.enteredAstoria){
   P.enteredAstoria=true;save();
   notify('Chapter 7   /   Astoria')
  }else notify('Astoria   /   30th Ave & Steinway')
 }else{
  P.x=HX+96;P.y=HY+584;P.face=1;
  dog={x:P.x-24,y:P.y+2,face:1,step:0};scatterEnemies(4);roam();
  chime([76,71,67,64],.1);notify('Forest Hills   /   Austin Street')
 }
}
function astoriaShop(n){
 if(n===astoriaFood)openUI('astoriafood');
 else if(n===astoriaPets)openPup(true,0,n);
 else openGear(n)
}
function astoriaEvent(n){
 if(n===astoriaEast){astoriaWarp(false);return}
 if(n===astoriaBoss){visitHellGate();return}
}
function dimitriQuest(){
 if(P.dimitri){
  talk('Museum of the Moving Image',"The marquee is shining brightly again! Tonight's double feature: 'A Walk Through Queens' starring Chumley.");return
 }
 see('dimitri');
 talk('Dimitri',[
  "Heads up! Classic 35mm reels are flying straight out of the archive, and a Gyro Spinner followed me down 35th Ave!",
  "I'm Dimitri—stunt coordinator and boom-op here at the Museum of the Moving Image. My wind staff keeps 'em off the lobby doors, barely.",
  "Give me a hand clearing these two off the museum steps and I'll join your crew for good!"
 ],()=>{openUI('momi');announce('Help Dimitri defend Museum of the Moving Image?')})
}
function momiView(){
 const {x,y,w,h}=modal('Moving Image',318,196);
 cut(x+12,y+33,w-24,78,'#203a4f',3);
 for(let i=0;i<6;i++)box(x+13,y+76+6*i,w-26,2,'#344761');
 for(let i=0;i<9;i++)shine(x+24+(i*67)%(w-48),y+42+i*4,'#a8ffd8',1);
 at(W/2-52,y+107,()=>{g.scale(1.7,1.7);person(0,0,'dimitri',0,0,false,false,{weapon:'boomstaff'})});
 enemySprite('reelghost',W/2+42,y+106,1.85);
 mid('Help Dimitri clear the museum steps?',W/2,y+122,MILK,1,1);
 mid('Win to recruit your 6th & final ally!',W/2,y+138,MINT);
 simpleList([['Roll cameras',()=>{
  if(P.dimitri)return;
  startBattle('reelghost','momi',{partner:'gyro',momi:true,intro:'A Celluloid Specter swoops off the Moving Image marquee!',winText:'Cut! Print! The lobby doors are safe again.'})
 }],['Later',roam]],x+12,y+h-38,w-24,26,4,2)
}
function welcomeDimitri(){
 scatterEnemies(4);chime([64,67,71,76,79,84],.10);
 talk('Dimitri',[
  "That's a wrap! Seriously impressive teamwork—and Chumley hit every single mark on camera.",
  "Word down by Astoria Park is a giant crimson bridge-titan grabbed the tenth chime note under Hell Gate Bridge. Let's go shut it down!",
  "Dimitri joined at level "+dimitriLevel()+" with his Boom-Mic Staff! Check Steinway Armory for stronger staves.",
  "You now have all 6 party members! Press T (or Menu > Switch Party) anytime to swap your active 4. Standby allies still earn 25% XP! Press K for Dimitri."
 ],()=>{
  openPartyMenu();notify('Dimitri joined! All 6 allies ready')
 })
}
function visitHellGate(){
 const clear=won('hellgate');
 halt();openUI('hellgate');
 if(clear)chime([64,67,72,76,79,84,88,91,96],.13);
 else{tone(34,0,.78,.16,'sawtooth',-3);chime([62,67,74],.13)}
 announce(clear?'Hell Gate Bridge. Tenth note recovered. Chumley earned the Hell Gate Collar. Keep exploring.':
  'Hell Gate Bridge. The Hell Gate Colossus. Boss 7. Level 60 or above recommended. Challenge the colossus or step back.')
}
function summonHellGate(){
 if(won('hellgate')||mode!=='hellgate')return;
 chime([62,67,71,74,79],.11);tone(32,.4,.98,.21,'sawtooth',-4);
 talk('The Hell Gate Colossus',[
  "The crimson steel arch above Astoria Park groans like an iron cathedral as electric arcs rain down along the East River.",
  "ALL TRACKS CLEARED! EAST RIVER DYNAMO AT MAXIMUM VOLTAGE!",
  "A towering crimson bridge-golem marches onto the waterfront promenade, the tenth chime note blazing like a lighthouse inside its chest!",
  P.dimitri?"Dimitri spins his staff into an emerald gale. 'Save my Gale Counter for when its arch charges up—we've got this!'":"The East River wind whips across the promenade as the party locks in!"
 ],()=>startBattle('hellgate'))
}
function releaseHellGate(){
 chime([64,67,72,76,79,83,88,91,96],.17);
 talk('Hell Gate Bridge',[
  "With one final emerald-and-gold shockwave, the crimson steel plates fold smoothly back into the historic 1916 arch overhead.",
  "The tenth chime note floats gently down over Astoria Park, ringing in harmony with ferries on the East River and trains rolling into Ditmars!",
  "A gleaming crimson-and-gold Hell Gate Collar lands at Chumley's paws. Every gull in Astoria Park breaks into applause.",
  "Chapter 7 complete! All six heroes stand together—next stop, Flushing in Chapter 8!"
 ],()=>showChapterEnd(7))
}
function hellGateView(){
 const clear=won('hellgate'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Chapter 7   /   Clear!':'Hell Gate   /   Boss 7',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  hellGateBackdrop(span,rise,!clear,clear);
  if(!clear){
   const z=min((span-108)/68,(rise-12)/56,2.45),bx=round(span*.68),by=round(rise*.89+sin(t*2.6)*2);
   enemySprite('hellgate',bx,by,z,false,0,false)
  }else{
   for(let i=0;i<7;i++)shine(round(span*.50)+i*18,round(rise*.35)+i%2*10,GOLD,2)
  }
  const foot=rise-13,pw=118;
  box(0,foot,pw,16,INK);box(0,foot+1,pw-2,4,'#d4c4b0');box(0,foot+5,pw-2,8,'#5b627a');
  const team=activePartyIds();
  const gap=min(24,floor(94/max(1,team.length)));
  team.forEach((id,i)=>{
   const px=16+i*gap;
   if(id==='pup')puppy(px+2,foot,1,sin(t*4)>.3?1:0);
   else person(px,foot,id,1,0,false,false,id==='hero'?P.gear:P[id].gear)
  });
  if(clear){
   const ny=foot-39+round(2*sin(t*4));
   staffNote(104,ny,2,INK);staffNote(103,ny-1,2,GOLD);shine(115,ny+3,MILK,2)
  }
 }));
 const first=clear?'Tenth note recovered!':'Hell Gate Colossus';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('Chumley earned the Hell Gate Collar.',W/2,y+h-60,MILK);
  mid('+12 ATK   +16 DEF   +2 Pep   Endure',W/2,y+h-48,ICE);
  simpleList([['Keep exploring',roam]],x+floor((w-152)/2),y+h-36,152,25)
 }else{
  mid('A crimson steel bridge-titan guards the waterfront.',W/2,y+h-61,MILK);
  mid(P.dimitri?'Lv. 60+   /   Gale Counter stops Hell Gate Surge!':'Lv. 60+   /   Recruit Dimitri at Moving Image first!',W/2,y+h-48,ICE);
  simpleList([['Challenge titan',summonHellGate],['Step back',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
const hellGateDue=b=>b?.kind==='hellgate'&&b.foes[0].second&&bigMove(b,b.foes[0]);
function hellGateTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return dimitriUp()&&P.dimitri.sp>=8?'Hell Gate Surge! Gale Counter cancels it!':'Hell Gate Surge! Riff Break, Ice Lock or Guard!';
 return 'Crimson Rivet Slam on '+enemyAim(b,f)+'! Guard now.'
}
function hellGateAttack(b,f){
 b.specialAt=time;b.lunge=true;b.trick='surge';
 if(b.galeTurn===b.turn){
  b.lunge=false;
  b.line='Gale Counter blew Hell Gate Surge out to sea!';
  b.note='The crimson arch sparks harmlessly! Zero damage!';
  chime([76,81,86,91,95],.07);return
 }
 const softened=b.riffTurn===b.turn||b.jammed===b.turn||b.barkTurn===b.turn;
 const base=foeDamage(b,f,true)*(softened?.48:.92),hits=[],dogIndex=P.hp?1:0;
 for(const [id,r,s,guard,held,hurt,paraKey] of [
  ['hero',P,b.stats,b.guarding,'heldOn','hurt',null],
  ['rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt','rosaParalysis'],
  ['nick',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt','nickParalysis'],
  ['anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt','annaParalysis'],
  ['dimitri',P.dimitri,b.dimitriStats,b.dimitriGuard,'dimitriHeld','dimitriHurt','dimitriParalysis']
 ]){
  if(!isOut(id)||!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d);
  if(!guard&&!softened&&r.hp){
   r.sp=max(0,r.sp-4);
   if(paraKey&&!protection('paralysis',r.gear)&&!chance(s.luck)&&chance(35))b[paraKey]=3
  }
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.86);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line=softened?'Surge deflected! Half damage!':'Hell Gate Surge shakes Astoria Park!';
 b.note='Damage  '+hits.join(' / ')+(softened?'':'  (-4 SP & may Shock)');
 tone(32,0,.78,.21,'sawtooth',8);tone(44,.06,.7,.16,'square',-14);
 for(let i=0;i<6;i++)tone(74+i*3,.15+.05*i,.2,.06,'sawtooth',-10)
}
function astoriaMusic(i,t){
 // Lively Mediterranean bouzouki-inspired chiptune groove in D minor / A harmonic!
 const bar=floor(i/8),beat=i%8,root=[38,38,41,45,38,43,45,45][bar];
 if(beat%2===0)tone(root+(beat===4?7:0),t,.28,.13,'triangle');
 const lead=[74,76,77,81,77,76,74,0, 77,79,81,84,81,79,77,0, 81,79,77,76,74,73,74,76, 77,76,74,73,69,0,74,0][i%32];
 if(lead){tone(lead,t,.2,.072,'square');tone(lead+12,t+.06,.1,.025,'sine')}
 if(beat===2||beat===6)tone(root+19,t,.12,.038,'triangle')
}
function hellGateMusic(i,t,hot){
 // Monumental crimson-steel boss anthem in D minor!
 const bar=floor(i/8),beat=i%8,root=[38,38,41,43,38,46,45,45][bar];
 if(beat%2===0)tone(root+(beat===6?7:0),t,.28,.18,'sawtooth');
 if(beat===2||beat===6)tone(root+19,t,.14,.085,'square');
 const lead=[74,0,77,81,86,0,81,77, 81,0,84,86,89,0,86,84, 82,0,81,77,76,0,73,0, 74,0,77,81,85,0,88,86][i%32];
 if(lead){tone(lead,t,.22,.088,hot?'sawtooth':'square');if(hot)tone(lead-12,t,.14,.05,'triangle')}
 if(hot&&beat%2===1)tone(98,t,.04,.032,'square',-16)
}
let astoriaMapOpen=false;
function visitAstoriaStop(i){
 const [name,n]=astoriaStops[i];
 if(!n){astoriaMapOpen=false;hillsMapOpen=true;selected=0;inputList=[];buttons=[];sfx('tap');announce('Forest Hills map.');return}
 if(inAstoria()){roam();toNPC(n);return}
 roam();toNPC(hillsAstoria)
}
function astoriaMap(){
 const stack=W<404&&H>=365,hh=stack?min(460,H-12):min(316,H-12);
 const {x,y,w,h}=modal('Astoria   /   Map',stack?316:438,hh);
 const row=stack?21:min(25,floor((h-56)/astoriaStops.length));
 const mw=stack?w-28:w-150,mh=min(round(mw*(ASH/ASW)),h-60-(stack?row*Math.ceil(astoriaStops.length/2)+7:0));
 const left=stack?round((W-mw)/2):x+11,top=y+34;
 const X=u=>left+round((u-ASX)*mw/ASW),Y=v=>top+round((v-ASY)*mh/ASH);
 const rect=(a,b,c,d,col)=>box(left+round(a*mw/ASW),top+round(b*mh/ASH),max(1,round(c*mw/ASW)),max(1,round(d*mh/ASH)),col);
 frame(left-1,top-1,mw+2,mh+2,INK,'#2b7ea8');
 crop(left,top,mw,mh,()=>{
  rect(0,0,165,ASH,'#2b7ea8'); // East River
  rect(165,54,315,ASH-96,'#5aa864'); // Astoria Park waterfront
  rect(470,54,ASW-514,ASH-96,'#92c478'); // Astoria blocks
  // Major Avenues: Ditmars, 30th Ave, 35th Ave, Steinway St, 31st St
  rect(455,250,1150,86,'#e8e1d1');
  rect(455,565,1190,94,'#e8e1d1');
  rect(455,915,1150,76,'#e8e1d1');
  rect(800,120,86,930,'#e8e1d1');
  rect(1140,120,76,930,'#e8e1d1');
  // Hell Gate crimson arch & Astoria Park Pool
  rect(10,120,395,120,'#c93842');
  rect(205,580,175,118,'#42c4e8');
  for(const [a,b,cw,ch] of astoriaBlocks){
   if(a===160||a===205)continue;
   rect(a,b,cw,ch,a===1200&&b===125?'#f2c236':a===515&&b===775?'#345c8a':'#b56652')
  }
  mid('Astoria Park',X(ASX+300),Y(ASY+500),NAVY);
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  for(const e of wild)if(e.index>=astoriaStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  if(inAstoria())button(left,top,mw,mh,()=>{
   const a=ASX+(hoverX-left)*ASW/mw,b=ASY+(hoverY-top)*ASH/mh;
   const foe=wild.find(e=>e.index>=astoriaStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(foe)toNPC(foe);else go(a,b)
  },'Walk to this spot');
  astoriaStops.forEach(([name,n],i)=>{
   if(!n)return;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitAstoriaStop(i),'Walk to '+name);
   const col=hot||i===selected?GOLD:n===astoriaBoss?(won('hellgate')?MINT:ROSE):n===astoriaDimitri&&!P.dimitri?'#52e0a8':n===astoriaAgent||n.storeName?MINT:MILK;
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,col,2);mid(i+1,u,v-3,NAVY,1,1)
  });
  if(inAstoria()){
   const u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
  }
 });
 const bx=stack?x+11:x+w-130,by=stack?top+mh+7:top;
 const entries=astoriaStops.map(([name],i)=>[(i<8?i+1+'  ':'')+name,()=>visitAstoriaStop(i)]);
 simpleList(entries,bx,by,stack?w-22:119,row-2,2,stack?2:1);
 const hints=['Walk east back to Forest Hills','Ditmars Blvd N/W   /   Subway fast travel','Taverna Kyclades   /   Gyros & baklava','Steinway Style   /   Ch.7 apparel','Steinway Armory   /   Lv.60-80 weapons','Astoria Paws   /   Chumley collars',P.dimitri?'Moving Image   /   Dimitri joined':'Moving Image   /   Recruit Dimitri!',won('hellgate')?'Hell Gate Bridge   /   Boss 7 cleared':'Hell Gate Bridge   /   Boss 7 (Colossus)','Show Forest Hills map'];
 mid(hints[selected]||astoriaGoal()[0],W/2,y+h-17,GOLD,1,1)
}
