'use strict';
// Chapter 6: Forest Hills, Queens (Austin Street, Station Square & Forest Hills Stadium).
const HX=200,HY=10300,HW=1680,HH=1160;
const inHills=()=>P.y>=HY&&P.y<ASY;
const hillsOpen=()=>won('carousel');
const hillsPoint=(id,name,x,y)=>({id,name,x:HX+x,y:HY+y});
const hillsKinds=['espresso','gargoyle','viper','vinyl','bistro'];
const hillsSpecies=[...hillsKinds,'headliner'];
const hillsSouth=hillsPoint('hillsexit','Forest Park Gate',840,1102);
const hillsFlushing=hillsPoint('flushinggate','Flushing Gate',1255,114);
const hillsAstoria=hillsPoint('astoriagate','Astoria Gate',52,584);
const hillsStadium=hillsPoint('stadium','Forest Hills Stadium',370,348);
const hillsClothes={...hillsPoint('chloe','Chloe',212,528),place:'Austin Street',storeName:'Austin Style',slots:['foot','body','head'],hills:true};
const hillsWeapons={...hillsPoint('julian','Julian',472,528),place:'Austin Street',storeName:'Tudor Strings',slots:['weapon'],hills:true};
const hillsPets={...hillsPoint('nadia','Nadia',722,528),place:'Austin Street',storeName:'Continental Paws',hills:true};
const hillsFood={...hillsPoint('salina','Salina',1008,528),place:'Austin Street',storeName:"Martha's Country Bakery",hills:true};
const hillsAgent={...hillsPoint('arthur','Arthur',1315,528),place:'71st Ave Subway',lines:[
 ["Forest Hills - 71st Ave! Express E, F, M, and R—all four of them currently debating who gets to leave the station first.",
  "Hop on anytime! We've got a direct transfer back to Howard Beach, Broad Channel, or Rockaway Beach."],
 "An Espresso Gremlin tried to jump the turnstile. He had enough caffeine to clear the entire ceiling."
]};
const hillsGideon={...hillsPoint('gideon','Gideon',260,878),place:'Station Square',lines:[
 ["Welcome to Station Square! Built in 1912—red brick, Tudor arches, cobblestones, and zero parking since 1913.",
  "One of the stone gargoyles hopped right off the Forest Hills Inn clock tower and asked for an oat-milk cortado."],
 "Tip for Tudor Gargoyles: their stone skin cuts physical hits by 40%, so hit 'em with Lab Spark or Anna's guitar!",
 "Head north up Continental Ave to Austin Street for the shops, restaurants, and the 71st Ave subway."
]};
const hillsMilo={...hillsPoint('milo','Milo',1540,528),place:'Austin Vinyl',lines:[
 ["My rarest 1966 Queens pressing floated straight out of the crate and started challenging shoppers to a dance-off.",
  "Watch out for Bistro Golems on Austin Street too—their frosting locks your sneakers in place unless you Guard or use Nicholas's Thaw!"],
 ()=>P.anna?"Anna! You've gotta sign my concert poster after you shut down Forest Hills Stadium!":"If you haven't recruited Anna back in Forest Park yet, her guitar riffs are magic against Vinyl Phantoms."
]};
const hillsTessa={...hillsPoint('tessa','Tessa',270,354),place:'Forest Hills Stadium',lines:[
 ["I've worked the gate at Forest Hills Stadium since the seventies! Saw the US Open here, saw rock legends here—never saw a thirty-foot amplifier storm the stage.",
  "We're calling it The Headliner. It plugged the ninth chime note straight into the main speaker stacks!"],
 ()=>P.anna?"Anna's Riff Break can harmonize right through its Phase 2 Stadium Feedback! Level 45 or above recommended.":"You'll want to be Level 45 or higher before opening the stadium gate. Guard those feedback waves!"
]};
const hillsKenny={...hillsPoint('kenny','Kenny',1168,148),place:'Queens Blvd Overpass',lines:[
 ["Whoa there! Road north to Flushing is closed while Queens DOT clears a mountain of stray tennis balls off the overpass.",
  flushingOpen()?"Road north to Flushing is wide open! Head straight up to Main Street and the Unisphere for the grand finale!":"Flushing is Chapter 8—dumplings, the Unisphere, and Citi Field! Meanwhile, Chapter 7 heads west down Austin Street to Astoria!"],
 "Until then, Austin Street's right behind you and Forest Hills Stadium is roaring to the west!"
]};
const hillsFolk=[hillsGideon,hillsClothes,hillsWeapons,hillsPets,hillsFood,hillsAgent,hillsMilo,hillsTessa,hillsKenny];
const hillsPatrols=[
 ['espresso',690,885],['gargoyle',490,915],['viper',975,920],['vinyl',1395,935],
 ['espresso',415,650],['bistro',960,650],['vinyl',1390,650],
 ['gargoyle',765,365,'y'],['viper',560,370],['bistro',1180,345]
].map(([k,x,y,d])=>[k,HX+x,HY+y,d]);
// Solid footprints in Forest Hills local coordinates (0..HW, 0..HH).
const hillsBlocks=[
 [140,130,460,195],[625,250,74,58], // Forest Hills Stadium & Marquee
 [920,210,175,92],[1395,185,195,96], // North parkette & Queens Blvd apartments
 [120,420,185,88],[375,420,195,88],[640,420,165,88],[915,420,185,88],[1185,412,260,96],[1485,426,120,82], // Austin Street shops & 71st Ave Subway
 [110,745,290,105],[440,745,225,92], // Station Square Inn & Tudor Arcade
 [965,765,165,86],[1205,765,165,86],[1435,765,145,86],[1145,925,110,62], // Forest Hills Gardens cottages & fountain
 [290,560,54,16],[565,560,54,16],[1110,560,54,16],[1485,560,54,16],[340,955,54,16],[625,955,54,16] // Parked cars
];
function hillsSolid(x,y){
 x-=HX;y-=HY;
 if(x<24||x>HW-48||y<56||y>HH-44)return true;
 // West edge: Austin Street overpass ramp to Astoria only.
 if(x<48&&(y<542||y>624))return true;
 // North edge: Flushing overpass alcove only.
 if(y<108&&(x<1185||x>1325))return true;
 // South edge: Forest Park entrance ramp only.
 if(y>1068&&(x<766||x>914))return true;
 return hillsBlocks.some(([a,b,w,h])=>x>=a-6&&x<a+w+6&&y>=b-5&&y<b+h+4)
}
const hillsStops=[
 ['Forest Park Exit',hillsSouth],['Station Square',hillsGideon],['Austin Style',hillsClothes],
 ['Tudor Strings',hillsWeapons],['Continental Paws',hillsPets],["Martha's Bakery",hillsFood],
 ['71st Ave Subway',hillsAgent],['FH Stadium',hillsStadium],['Astoria Gate',hillsAstoria],['Flushing Gate',hillsFlushing],
 ['Forest Park Map',null]
];
const hillsSites=[
 [120,420,305,508,hillsClothes],[375,420,570,508,hillsWeapons],
 [640,420,805,508,hillsPets],[915,420,1100,508,hillsFood],
 [1185,412,1445,508,hillsAgent],[140,130,600,325,hillsStadium],
 [110,745,400,850,hillsGideon]
];
function hillsTap(x,y){
 const lx=x-HX,ly=y-HY;
 if(lx>=766&&lx<=914&&ly>=1058&&ly<=1130)return hillsSouth;
 if(lx>=20&&lx<=86&&ly>=536&&ly<=632)return hillsAstoria;
 if(lx>=1185&&lx<=1325&&ly>=56&&ly<=130)return hillsFlushing;
 if(lx>=140&&lx<=600&&ly>=130&&ly<=365)return hillsStadium;
 return hillsSites.find(([a,b,r,d])=>lx>=a&&lx<=r&&ly>=b&&ly<=d)?.[4]
}
function hillsLocation(){
 const lx=P.x-HX,ly=P.y-HY;
 if(dist(P,hillsStadium)<125)return 'Forest Hills Stadium';
 if(dist(P,hillsAstoria)<76)return 'Astoria Gate';
 if(dist(P,hillsFlushing)<82)return 'Flushing Gate';
 if(dist(P,hillsSouth)<82)return 'Forest Park Gate';
 if(dist(P,hillsAgent)<105)return '71st Ave Subway';
 if(dist(P,hillsFood)<72)return "Martha's Bakery";
 for(const n of [hillsClothes,hillsWeapons,hillsPets])if(dist(P,n)<72)return n.storeName;
 if(ly>=720&&lx<760)return 'Station Square';
 if(ly>=720)return 'Forest Hills Gardens';
 if(ly>=410&&ly<=710)return 'Austin Street';
 return lx<760?'Burns Street':'Queens Blvd'
}
function hillsGoal(){
 if(!told('gideon'))return ['Visit Gideon at Station Square',1];
 if(!won('headliner'))return ['Challenge The Headliner at FH Stadium',7];
 if(!won('hellgate'))return ['Head west down Austin St to Astoria',8];
 if(!won('unisphere'))return ['Head north through Flushing Gate (Ch. 8)',9];
 return ['Queens is at peace!',-1]
}
const hillsWins=()=>wild.filter(e=>e.index>=hillsStart&&won(e.id)).length;
function hillsWarp(enter){
 halt();buttons=[];trail=[];walk=0;routeX=routeY=null;
 if(enter){
  P.x=HX+840;P.y=HY+1040;P.face=2;
  dog={x:P.x-24,y:P.y+2,face:2,step:0};scatterEnemies(4);roam();
  chime([64,68,71,76,80],.11);
  if(!P.enteredHills){
   P.enteredHills=true;save();
   notify('Chapter 6   /   Forest Hills')
  }else notify('Forest Hills   /   Station Square')
 }else{
  P.x=FX+800;P.y=FY+136;P.face=0;
  dog={x:P.x-24,y:P.y+2,face:0,step:0};scatterEnemies(4);roam();
  chime([76,71,68,64],.1);notify('Forest Park   /   North Woods')
 }
}
function hillsShop(n){
 if(n===hillsFood)openUI('hillsfood');
 else if(n===hillsPets)openPup(true,0,n);
 else openGear(n)
}
function hillsEvent(n){
 if(n===hillsSouth){hillsWarp(false);return}
 if(n===hillsStadium){visitStadium();return}
 if(n===hillsAstoria){
  if(astoriaOpen()){astoriaWarp(true);return}
  talk('Astoria Gate',[
   "Orange barricades block the west overpass down Austin Street toward Astoria.",
   "Defeat The Headliner at Forest Hills Stadium (Boss 6) to open the road west to Astoria (Chapter 7)!"
  ]);return
 }
 if(n===hillsFlushing){
  if(flushingOpen()){flushingWarp(true);return}
  talk('Flushing Gate',[
   "Orange-and-white Queens road barricades seal the overpass heading north toward Flushing.",
   "Defeat The Hell Gate Colossus in Astoria (Chapter 7) to open the road north to Flushing & The Unisphere (Chapter 8)!"
  ]);return
 }
}
function visitStadium(){
 const clear=won('headliner');
 halt();openUI('stadium');
 if(clear)chime([64,67,72,76,79,84,88,91],.13);
 else{tone(36,0,.74,.14,'sawtooth',-2);chime([64,71,76],.13)}
 announce(clear?'Forest Hills Stadium. Ninth note recovered. Chumley earned the Headliner Collar. Keep exploring.':
  'Forest Hills Stadium. The Headliner. Boss 6. Level 45 or above recommended. Take the stage to fight or step back.')
}
function summonHeadliner(){
 if(won('headliner')||mode!=='stadium')return;
 chime([64,68,71,76,83],.11);tone(33,.4,.95,.2,'sawtooth',-3);
 talk('The Headliner',[
  "You step through the Tudor brick arches onto the historic grass and concert floor of Forest Hills Stadium.",
  "CHECK ONE! TWO! QUEENS, ARE YOU READY TO MAKE SOME NOISE?!",
  "Twin towering Marshall speaker stacks rumble to life—a neon rock-and-tennis titan strides into the floodlights, the ninth chime note blazing on its chest!",
  P.anna?"Anna plugs in her guitar and turns the dial to eleven. 'Finally—a real arena gig!'":"The floodlights sweep across the horseshoe stands as the party steps into battle formation!"
 ],()=>startBattle('headliner'))
}
function releaseHeadliner(){
 chime([64,67,72,76,79,83,88,91,96],.17);
 talk('Forest Hills Stadium',[
  "With one deafening power chord, The Headliner's overload meters drop into the green and the floodlights settle into a warm golden glow.",
  "The ninth chime note rings cleanly across the horseshoe stands, echoing all the way from Austin Street to Station Square!",
  "A velvet-and-gold Headliner Collar drops right onto the center court line. Chumley trots out for a victory lap to thunderous applause.",
  "Chapter 6 complete! West down Austin Street, the crimson arch of Astoria's Hell Gate Bridge calls!"
 ],()=>showChapterEnd(6))
}
function stadiumView(){
 const clear=won('headliner'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Chapter 6   /   Clear!':'FH Stadium   /   Boss 6',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  stadiumBackdrop(span,rise,!clear,clear);
  if(!clear){
   const z=min((span-108)/66,(rise-12)/54,2.5),bx=round(span*.68),by=round(rise*.89+sin(t*3)*2);
   enemySprite('headliner',bx,by,z,false,0,false)
  }else{
   for(let i=0;i<7;i++)shine(round(span*.52)+i*18,round(rise*.35)+i%2*10,GOLD,2)
  }
  const foot=rise-13,pw=118;
  box(0,foot,pw,16,INK);box(0,foot+1,pw-2,4,'#d9c5a2');box(0,foot+5,pw-2,8,'#6a4a44');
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
 const first=clear?'Ninth note recovered!':'The Headliner';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('Chumley earned the Headliner Collar.',W/2,y+h-60,MILK);
  mid('+10 ATK   +14 DEF   +2 Pep   Endure',W/2,y+h-48,ICE);
  simpleList([['Keep exploring',roam]],x+floor((w-152)/2),y+h-36,152,25)
 }else{
  mid('An arena amp-titan has hijacked Forest Hills Stadium.',W/2,y+h-61,MILK);
  mid(P.anna?'Lv. 45+   /   Riff Break stops Stadium Feedback!':'Lv. 45+   /   Ice Lock or Guard stops Feedback!',W/2,y+h-48,ICE);
  simpleList([['Take the stage',summonHeadliner],['Step back',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
const headlinerDue=b=>b?.kind==='headliner'&&b.foes[0].second&&bigMove(b,b.foes[0]);
function headlinerTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return annaUp()&&P.anna.sp>=7?'Stadium Feedback! Riff Break cancels it!':'Stadium Feedback! Ice Lock, Big Bark or Guard!';
 return 'Soundcheck Slam on '+enemyAim(b,f)+'! Guard now.'
}
function headlinerAttack(b,f){
 b.specialAt=time;b.lunge=true;b.trick='feedback';
 if(b.riffTurn===b.turn){
  b.lunge=false;
  b.line='Riff Break harmonized Stadium Feedback!';
  b.note='The crowd erupts! Zero damage!';
  chime([76,80,83,88,92],.07);return
 }
 const softened=b.jammed===b.turn||b.barkTurn===b.turn||b.galeTurn===b.turn;
 const base=foeDamage(b,f,true)*(softened?.48:.90),hits=[],dogIndex=P.hp?1:0;
 for(const [id,who,r,s,guard,held,hurt,dazeKey] of [
  ['hero','Brendan',P,b.stats,b.guarding,'heldOn','hurt','nextDaze'],
  ['rosa','Rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt','rosaDaze'],
  ['nick','Nicholas',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt','nickDaze'],
  ['anna','Anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt','annaDaze'],
  ['dimitri','Dimitri',P.dimitri,b.dimitriStats,b.dimitriGuard,'dimitriHeld','dimitriHurt','dimitriDaze']
 ]){
  if(!isOut(id)||!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d);
  if(!guard&&!softened&&r.hp){
   r.sp=max(0,r.sp-3);
   if(!protection('daze',r.gear)&&!chance(s.luck))b[dazeKey]=true
  }
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.86);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line=softened?'Feedback dampened! Half damage!':'Stadium Feedback shakes the horseshoe!';
 b.note='Damage  '+hits.join(' / ')+(softened?'':'  (-3 SP & may Daze)');
 tone(34,0,.74,.2,'sawtooth',10);tone(48,.06,.68,.16,'square',-12);
 for(let i=0;i<6;i++)tone(76+i*2,.16+.05*i,.2,.06,'sawtooth',-8)
}
function hillsMusic(i,t){
 // Breezy indie-jazz / Austin Street city-pop groove in Eb major!
 const bar=floor(i/8),beat=i%8,root=[39,39,44,44,41,41,46,46][bar];
 if(beat%2===0)tone(root+(beat===4?7:beat===6?10:0),t,.3,.13,'triangle');
 const chord=[[55,58,62],[55,58,62],[56,60,63],[56,60,63],[56,60,65],[56,60,65],[58,62,65],[58,62,65]][bar];
 if(beat===2||beat===6)for(const n of chord)tone(n,t,.14,.032,'sine');
 const lead=[79,0,75,77,79,0,82,79, 80,0,79,75,72,0,75,0, 77,0,75,77,80,0,79,77, 79,0,82,84,82,0,77,0][i%32];
 if(lead){tone(lead,t,.26,.076,'triangle');tone(lead+12,t+.08,.12,.025,'sine')}
}
function headlinerMusic(i,t,hot){
 // Driving arena rock anthem in E minor for Boss 6!
 const bar=floor(i/8),beat=i%8,root=[40,40,43,45,40,43,47,47][bar];
 if(beat%2===0)tone(root+(beat===6?7:0),t,.28,.17,'sawtooth');
 if(beat===2||beat===6)tone(root+19,t,.14,.08,'square');
 const lead=[76,0,79,83,88,0,83,79, 81,0,79,76,74,0,71,0, 76,0,79,83,86,0,83,81, 83,0,86,88,91,0,88,83][i%32];
 if(lead){tone(lead,t,.23,.086,hot?'sawtooth':'square');if(hot)tone(lead-12,t,.14,.048,'triangle')}
 if(hot&&beat%2===1)tone(96,t,.04,.03,'square',-14)
}
let hillsMapOpen=false;
function visitHillsStop(i){
 const [name,n]=hillsStops[i];
 if(!n){hillsMapOpen=false;forestMapOpen=true;selected=0;inputList=[];buttons=[];sfx('tap');announce('Forest Park map.');return}
 if(inHills()){roam();toNPC(n);return}
 roam();toNPC(forestNorth)
}
function hillsMap(){
 const stack=W<404&&H>=365,hh=stack?min(460,H-12):min(316,H-12);
 const {x,y,w,h}=modal('Forest Hills   /   Map',stack?316:438,hh);
 const row=stack?21:min(24,floor((h-56)/hillsStops.length));
 const mw=stack?w-28:w-150,mh=min(round(mw*(HH/HW)),h-60-(stack?row*Math.ceil(hillsStops.length/2)+7:0));
 const left=stack?round((W-mw)/2):x+11,top=y+34;
 const X=u=>left+round((u-HX)*mw/HW),Y=v=>top+round((v-HY)*mh/HH);
 const rect=(a,b,c,d,col)=>box(left+round(a*mw/HW),top+round(b*mh/HH),max(1,round(c*mw/HW)),max(1,round(d*mh/HH)),col);
 frame(left-1,top-1,mw+2,mh+2,INK,'#3b465c');
 crop(left,top,mw,mh,()=>{
  rect(44,54,HW-88,HH-96,'#86bf6b'); // Forest Hills Gardens greenery
  rect(80,735,620,285,'#cbbba3'); // Station Square cobblestones
  rect(50,515,HW-100,155,'#e8e1d1'); // Austin Street commercial strip
  rect(50,335,HW-100,72,'#e8e1d1'); // Burns St / Queens Blvd
  rect(795,120,100,980,'#e8e1d1'); // 71st / Continental Ave
  rect(1185,56,140,340,'#d49055'); // Flushing Overpass road
  for(const [a,b,cw,ch] of hillsBlocks)rect(a,b,cw,ch,a===140&&b===130?'#c9574a':a===1185&&b===412?'#2c5fa8':'#96594c');
  mid('Austin St',X(HX+840),Y(HY+590),NAVY);
  mid('N',left+9,top+10,MILK);poly(MILK,left+9,top+2,left+5,top+8,left+13,top+8);
  for(const e of wild)if(e.index>=hillsStart&&e.active){
   const u=X(e.x),v=Y(e.y);
   oval(u,v,3,3,INK);oval(u,v,2,2,won(e.id)?'#cf8efa':'#fc5e66');
   if(e.partner)oval(u+4,v-2,2,2,ROSE);
   if(e.third)oval(u-4,v-2,2,2,ROSE)
  }
  if(inHills())button(left,top,mw,mh,()=>{
   const a=HX+(hoverX-left)*HW/mw,b=HY+(hoverY-top)*HH/mh;
   const foe=wild.find(e=>e.index>=hillsStart&&e.active&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
   roam();if(foe)toNPC(foe);else go(a,b)
  },'Walk to this spot');
  hillsStops.forEach(([name,n],i)=>{
   if(!n)return;
   const u=clamp(X(n.x),left+7,left+mw-8),v=clamp(Y(n.y),top+7,top+mh-8);
   const hot=button(u-7,v-7,15,15,()=>visitHillsStop(i),'Walk to '+name);
   const col=hot||i===selected?GOLD:n===hillsStadium?(won('headliner')?MINT:ROSE):n===hillsAstoria?(astoriaOpen()?MINT:ROSE):n===hillsFlushing?(flushingOpen()?MINT:ROSE):n===hillsAgent||n.storeName?MINT:MILK;
   cut(u-6,v-6,13,13,INK,2);cut(u-5,v-5,11,11,col,2);mid(i+1,u,v-3,NAVY,1,1)
  });
  if(inHills()){
   const u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,ICE);if(sin(time*5)>.2)dot(u,v,MILK)
  }
 });
 const bx=stack?x+11:x+w-130,by=stack?top+mh+7:top;
 const entries=hillsStops.map(([name],i)=>[(i<10?i+1+'  ':'')+name,()=>visitHillsStop(i)]);
 simpleList(entries,bx,by,stack?w-22:119,row-2,2,stack?2:1);
 const hints=['Walk south back to Forest Park','Station Square   /   Meet Gideon','Austin Style   /   Ch.6 apparel','Tudor Strings   /   Top-tier weapons','Continental Paws   /   Chumley collars',"Martha's Country Bakery   /   Cakes & pastries",'71st Ave Subway   /   Fast travel',won('headliner')?'FH Stadium   /   Boss 6 cleared':'FH Stadium   /   Boss 6 (The Headliner)',astoriaOpen()?'Astoria Gate   /   Head west to Ch.7!':'Beat The Headliner to open Astoria',flushingOpen()?'Flushing Gate   /   Final Chapter Open!':'Beat Hell Gate Colossus to open Flushing','Show Forest Park map'];
 mid(hints[selected]||hillsGoal()[0],W/2,y+h-17,GOLD,1,1)
}
