'use strict';
// Name, HP, Power, XP, cash, then encounter, attack, big move and victory text.
const bestiary={
 dumpling:['Dumpling Dragon',4650,178,820,265,"Steaming straight out of a Roosevelt Ave bamboo basket.","Steam puff!","Xiaolongbao blitz!","It tucks back neatly inside its steamer."],
 boba:['Boba Slime',4900,182,860,280,"Extra sweet, 100% ice, and bouncing tapioca pearls.","Straw slap!","Sticky pearl splash!","It seals its cup lid and slides away."],
 homerun:['Home Run Apple',5350,192,920,295,"Popped straight out of Citi Field in a giant top hat!","Slugger swing!","Grand slam smash!","It tips its top hat and sinks back down."],
 neonsign:['Neon Sign Spirit',5100,188,900,290,"Crackling Main Street marquee buzzing at 10,000 volts.","Voltage flicker!","Neon overdrive!","Its neon tubes fade to a gentle pastel hum."],
 fairdroid:["World's Fair Droid",5800,196,980,310,"Retro-futuristic 1964 chrome automaton from the Pavilion.","Chrome punch!","Tomorrowland beam!","It salutes and powers down in standby mode."],
 unisphere:['The Unisphere',38000,235,5000,2500,"THE HEART OF QUEENS RESONATES! ALL ELEVEN NOTES CONVERGE!","Orbital slam!","Planetary Convergence!","The stainless-steel rings settle into a calm silver glow."],
 gyro:['Gyro Spinner',3100,148,560,195,"Sizzling off Ditmars Blvd at 3,000 RPM.","Pita bash!","Tzatziki cyclone!","It slows down and serves a fresh wrap."],
 reelghost:['Celluloid Specter',3350,154,600,210,"Escaped the 35mm archive at Moving Image.","Frame splice!","Director's cut!","It rewinds cleanly back into its film tin."],
 piano:['Steinway Phantom',3600,158,625,218,"Hand-built on Steinway Street with a haunted lid.","Ivory snap!","Fortissimo slam!","It closes its lid with a polite bow."],
 amphora:['Amphora Knight',3750,162,640,225,"Painted terracotta armor straight off 30th Ave.","Bronze thrust!","Hellenic charge!","It poses gracefully on a museum pedestal."],
 riveter:['Steel Riveter',4100,168,680,240,"Forged from crimson Hell Gate bridge iron.","Girder slam!","Hot rivet burst!","Its forge cools down with a cheerful hiss."],
 hellgate:['Hell Gate Colossus',24500,198,2800,1200,"ALL TRACKS CLEARED! MAXIMUM EAST RIVER VOLTAGE!","Crimson rivet slam!","Hell Gate Surge!","The crimson steel arch settles peacefully over Astoria Park."],
 espresso:['Espresso Gremlin',1820,114,340,125,"Quad-shot Austin Street caffeine with sneakers.","Steam splash!","Double-shot dash!","It finally decaffeinates and takes a nap."],
 gargoyle:['Tudor Gargoyle',2280,124,410,148,"Hopped off the 1912 Station Square clock tower.","Stone claw!","Clocktower dive!","It glides politely back onto its brick ledge."],
 viper:['Tennis Viper',1960,120,365,132,"Coiled on Center Court with a vintage racket.","Backhand whip!","Match point ace!","It calls out 'Game, set, match' and slithers off."],
 vinyl:['Vinyl Phantom',2080,118,380,138,"A haunted 1966 Queens pressing spinning at 45 RPM.","Needle scratch!","B-side lullaby!","It slides neatly back into its cardboard sleeve."],
 bistro:['Bistro Golem',2520,128,435,156,"Three tiers of Austin Street red velvet and attitude.","Frosting slap!","Layer cake slam!","It bows and hands you a bakery box."],
 headliner:['The Headliner',15600,152,1500,750,"CHECK ONE! TWO! FOREST HILLS, MAKE SOME NOISE!","Soundcheck slam!","Stadium Feedback!","The speakers fade to a warm acoustic hum."],
 stag:['Antler Punk',1380,96,240,94,"Mossy antlers and a studded leather vest.","Horn rush!","Antler slam!","He struts back into the oak grove."],
 shroom:['Toadstool Bouncer',1480,92,250,96,"No sneakers past the velvet moss.","Cap bash!","Spore slam!","It tips its spotted cap and steps aside."],
 owl:['Night Watch Owl',1260,90,225,88,"Hooting in four-four time with a brass lantern.","Wing swipe!","Midnight hoot!","It glides up to the highest oak branch."],
 stump:['Grumpy Oak',1640,98,265,102,"Standing on the Blue Trail since 1898.","Root trip!","Timber slam!","It settles back down into a quiet stump."],
 coyote:['Bandstand Fox',1180,86,210,82,"Stole a brass tambourine from the Bandshell!","Tail whip!","Encore pounce!","It drops the tambourine and dashes into the brush."],
 carousel:['The Grand Galloper',10800,122,950,520,"STEP RIGHT UP! NO DISMOUNTING!","Hoof stampede!","Merry-Go-Roundhouse!","The gilded stallion trots politely back onto its brass pole."],
 shark:['Land Shark',860,72,130,60,"A great white in board shorts and flip-flops.","Chomp rush!","Jaws on the boardwalk!","He pads back toward the surf."],
 urchin:['Sunburn Urchin',920,65,135,62,"SPF zero. Attitude one hundred.","A prickly poke!","Heat wave spines!","It rolls back under a beach umbrella."],
 bucket:['Sandcastle Knight',980,68,140,66,"Built at low tide. Refuses to leave.","Shovel slash!","Sandblast charge!","It collapses into a tidy mound."],
 pelican:['Boardwalk Pelican',780,62,120,54,"Swallowed a whole funnel cake. Still hungry.","A heavy wing slap!","Belly flop!","It burps up a coupon and flaps off."],
 kraken:['King Tide',6800,92,560,340,"EIGHT ARMS! NO WAITING!","Riptide slam!","Tidal Surge!","King Tide shrinks to a polite beach ball."],
 waffle:['Wafflegeist',314,27,43,23,"It floats over a syrup puddle.","Butter side down!","A syrup downpour!","It agrees to split the check."],
 snow:['Frostbite',365,30,51,27,"Three ice cubes in a trench scarf.","A chilly reception!","Freezer burn!","It melts into a very small puddle."],
 frank:['Frankenfurter',302,30,42,25,"A dachshund on a roll!","A running start!","Relish rush!","Chumley gives his bun back."],
 broc:['Broc Solid',417,32,54,30,"He flexes every floret.","A stalk jab!","Power greens!","He leaves to get steamed."],
 cobra:['Coupon Cobra',316,26,45,24,"It expired in 1997.","A paper cut!","Double savings!","Void where prohibited."],
 milk:['Sour Note',342,28,48,26,"The milk has turned. Against you.","A carton clips you!","Past its prime!","It goes to a better fridge."],
 king:['The Clopen King',2450,41,210,150,"PLEASE CLOCK IN.","Receipt whip!","Overtime!","The scanner beeps one last time."],
 tug:['S.S. Overdraft',1250,27,120,80,"The Overdraft slips its moorings!","A tug on the towline!","Anchor Drop!","The tug spits out a tiny brass bell."],
 buoy:['Buoy Oh Buoy',182,17,28,16,"A buoy breaks its moorings.","It bobs into you.","A deafening ding!","It finally gets its bearings."],
 goose:['Civic Goose',164,16,25,14,"You are on the meeting agenda.","It calls for order.","It reads the minutes!","Motion to adjourn. Unanimous."],
 eel:['Surge Eel',170,17,29,17,"It has a shocking utility bill.","A spark jumps.","A rolling blackout!","It switches to battery saver."],
 bass:['Bass Solo',191,18,31,18,"It starts a twenty-minute solo.","A sour note!","It drops the bass!","Someone finally pulls the plug."],
 squirrel:['Hangry Squirrel',98,12,18,10,"Lunch is late by seven seconds.","It raids your pockets.","An acorn avalanche!","It finds a backup lunch in its cheek."],
 wasp:['Wasp With a Grudge',108,13,20,11,"It remembers what you did last picnic.","It jabs your ankle.","It settles an old score!","It leaves a strongly worded buzz."],
 terrapin:['Turnpike Terrapin',132,13,23,13,"It wants exact change. In lettuce.","It adds a late fee.","A shell of a toll!","The tollbooth switches to E-Z Peas."],
 mantis:['Mantis the Critic',116,12,22,12,"It gives your entrance one star.","A cutting remark.","Two thumbs down!","It gives your exit a standing ovation."],
 osprey:['Captain Osprey',426,16,56,32,"Your flight has been overbooked.","A gust rocks the deck.","A dive down Runway One!","The captain turns off the seat belt sign."],
 gull:['The Slice King',60,6,12,5,'The Slice King claims your lunch!','The gull flicks hot cheese.','He dives for a second helping!','The gull drops your slice and heads for Brooklyn.'],
 crab:['The Clockwork Crab',108,8,22,9,'It is exactly crab o\'clock.','A claw goes click.','The minute hand spins wildly!','The crab clocks out.'],
 radio:['Radio Free Queens',130,9,24,11,'The radio is taking requests. Bad ones.','The bass rattles your laces.','It plays every station at once!','The radio switches to smooth jazz.'],
 train:['The Phantom A',276,11,32,20,'The Phantom A pulls in without a sound.','A cold wind rushes past.','The whole platform shudders!','The doors finally open.'],
 meter:['Expired Meter',43,6,9,5,'The meter demands exact change.','It charges a late fee.','It adds a convenience fee!','The meter gives you five free minutes.'],
 cart:['Runaway Cart',50,7,11,7,'One wheel squeaks ominously.','The cart rolls over your toes.','The bad wheel straightens out!','The cart rolls back to the store.'],
 case:['Emotional Baggage',52,6,12,7,'Its flight has been delayed since 1998.','A zipper snaps.','It brings up the past!','Someone finally claims the bag.'],
 pigeon:['Pigeon of Interest',47,7,10,6,'That pigeon definitely knows something.','The pigeon gives you the eye.','It calls in a favor!','The pigeon agrees to stay out of your business.'],
 bagel:['Bagel Bandit',38,4,8,4,'It wants everything. Including your wallet.','A sesame seed hits your nose.','Cream cheese avalanche!','It rolls back to Sugar Bun. Nobody saw a thing.'],
 hydrant:['Hissy Hydrant',48,6,10,6,'Chumley recognizes an old rival.','A cold spray soaks your socks.','It opens both valves!','Chumley takes a very long victory lap.'],
 raccoon:['Raccoon Tycoon',56,7,13,9,'He owns every bin on the block.','He slams the lid.','Trash day comes early!','The tycoon retires to a dumpster in Lindenwood.'],
 clam:['Clam With a Plan',59,8,14,8,'Its shell resists plain attacks.','It spits out a pearl.','The whole shell snaps shut!','The clam gets a table at Lenny\'s. Outside.'],
 ball:['Foul Ball',51,8,13,7,'It followed you out of Charles Park.','A curveball clips your ear.','It steals home!','The umpire rules that a dog counts as a shortstop.'],
 fare:['Fare Dodger',49,7,12,6,'Somehow the card owes YOU money.','It swipes your ankle.','It charges you a transfer!','The card finally reads on the very last swipe.']
};
const food=[['Pizza slice','Restore 24 HP',4,24,0],['Vanilla shake','Restore 10 SP',6,0,10],['Pasta tray','Full HP and SP',12,Infinity,Infinity],
 ['Crispy Yukons','Restore 48 HP',6,48,0],['Cacio e Pepe','Restore 24 SP',8,0,24],['Bucatini','Full HP and SP',10,Infinity,Infinity],
 ['Cheese Arepa','Restore 75 HP',8,75,0],['Fish Taco','Restore 36 SP',10,0,36],['Boardwalk Platter','Full HP and SP',16,Infinity,Infinity],
 ['Maple Pretzel','Restore 110 HP',10,110,0],['Hot Cider','Restore 50 SP',12,0,50],['Picnic Basket','Full HP and SP',20,Infinity,Infinity],
 ['Red Velvet Cake','Restore 160 HP',14,160,0],['Berry Napoleon','Restore 70 SP',16,0,70],['Bakery Box','Full HP and SP',26,Infinity,Infinity],
 ['Gyro Pita','Restore 220 HP',18,220,0],['Baklava Tray','Restore 100 SP',20,0,100],['Taverna Feast','Full HP and SP',34,Infinity,Infinity],
 ['Soup Dumplings','Restore 320 HP',22,320,0],['Brown Sugar Boba','Restore 150 SP',24,0,150],['Flushing Banquet','Full HP and SP',42,Infinity,Infinity]];
const hasTakeout=()=>P.bag.length>3,hasRockFood=()=>P.bag.length>6,hasForestFood=()=>P.bag.length>9,hasHillsFood=()=>P.bag.length>12,hasAstoriaFood=()=>P.bag.length>15,hasFlushingFood=()=>P.bag.length>18;
function foodError(i,forRosa=false){
 const r=rosterMember(forRosa);
 if(!P.bag[i])return i>17?"None left. Try Nan Xiang Dumplings.":i>14?"None left. Try Taverna Kyclades.":i>11?"None left. Try Martha's Bakery.":i>8?"None left. Try Trailside Cafe.":i>5?"None left. Try Boardwalk Bites.":i>2?"None left. Try Adrienne's.":'None left. Try the deli.';
 const [,,,hp,sp]=food[i];
 return hp&&r.hp<rosterHP(forRosa)||sp&&r.sp<rosterSP(forRosa)?'':'Save that for later.'
}
function eat(i,forRosa=false){
 const r=rosterMember(forRosa);
 const error=foodError(i,forRosa);if(error)return error;
 let [,,,h,s]=food[i];
 r.hp=min(rosterHP(forRosa),r.hp+h);r.sp=min(rosterSP(forRosa),r.sp+s);P.bag[i]--;sfx('item');return ''
}
const partnerHP=hp=>round(hp*.75);
const bonusFood={gull:0,crab:2};
// A clam resists each basic attack. Pounce and Zoomies bypass its shell.
const shellPenalty=(f,cmd)=>f.kind==='clam'&&['Attack','Bite','Kick','Strike'].includes(cmd)?4:0;
const physicalHint=(f,cmd)=>f.kind==='fairdroid'?'Chrome blocks 40%. Try Spark or Fire!':f.kind==='amphora'?'Ceramic blocks 40%. Try Wind or Spark!':f.kind==='gargoyle'?'Stone blocks 40%. Try Spark or Sound!':f.kind==='stump'?'Thick bark blocks 40%. Try Fire!':f.kind==='urchin'?'Spines block 50%. Try Ice!':f.kind==='tug'?'Hull blocks 40%.':f.kind==='crab'&&f.second?'Shell blocks half.':f.kind==='terrapin'?'Shell cuts hits by 70%.':f.kind==='squirrel'?'30% dodge.':shellPenalty(f,cmd)?'Shell blocks 4 damage.':'';
function physicalHit(b,f,damage){
 if(f.kind==='fairdroid'){damage=scaledHit(damage,.6);b.note='Chrome plating blocks 40%! Try Spark or Fire.'}
 if(f.kind==='amphora'){damage=scaledHit(damage,.6);b.note='Ceramic armor blocks 40%! Try Wind or Spark.'}
 if(f.kind==='gargoyle'){damage=scaledHit(damage,.6);b.note='Stone skin blocks 40%! Try Spark or Sound.'}
 if(f.kind==='stump'){damage=scaledHit(damage,.6);b.note='Thick oak bark blocks 40%! Try Fire.'}
 if(f.kind==='urchin'){damage=scaledHit(damage,.5);b.note='Spiky spines block half! Try Ice.'}
 if(f.kind==='tug'){damage=scaledHit(damage,.6);b.note='Armored hull! Try fire or Lab Spark.'}
 if(airborne(b,f)){
  f.dodgeAt=time;b.critical=false;b.note='Airborne! Use Lab Spark or Big Bark.';chime([67,79],.09);return 0
 }
 if(f.kind==='crab'&&f.second){
  damage=scaledHit(damage,.5);b.note='Shell blocks half! Try Lab Spark.'
 }
 if(f.kind==='squirrel'&&!f.effects.sleep&&!f.effects.paralysis&&chance(30)){
  f.dodgeAt=time;b.note='Try Skills or Big Bark.';b.critical=false;chime([79,86],.05);return 0
 }
 if(f.kind==='terrapin'){
  damage=max(1,round(damage*.3));b.note='Shell blocks 70%! Try Lab Spark.';tone(41,0,.18,.14,'triangle')
 }
 hitFoe(b,f,damage);return damage
}
const instantWinLevel=kinds=>round(max(...kinds.map(k=>bestiary[k][2]))*.8)+8+(kinds.length-1)*2;
const canInstantWin=(kinds,id='wild')=>id.startsWith('wild')&&kinds.every(k=>!phaseData[k])&&level()>=instantWinLevel(kinds);
function startBattle(kind,id=kind,{partner,third,intro,winText,beacon=false,bandshell=false,momi=false}={},opening=''){
 halt();syncParty();mode='battle';selected=0;inputList=[];sub='';lock=time+.28;
 const foes=[kind,partner,third].filter(Boolean).map((k,slot)=>makeFoe(k,slot,beacon&&!slot));
 const rematch=won(id)&&wild.some(e=>e.id===id);
 const fullXP=foes.reduce((sum,f)=>sum+f.xp,0);
 logSightings(foes);save();
 // Give the party a setup turn. Then stagger big moves across the group.
 if(foes.length===3)foes.forEach((foe,i)=>foe.bigOn=[0,2,1][i]);
 else if(partner&&foes[0].bigOn===foes[1].bigOn)foes[1].bigOn=foes[0].bigOn?0:2;
 const before={hp:P.hp,sp:P.sp,bag:[...P.bag],meds:[...(P.meds||[0,0,0])],conditions:{...P.conditions},sickDistance:P.sickDistance};
 if(P.nick)before.nick={...P.nick};
 if(P.rosa)before.rosa={...P.rosa};
 if(P.anna)before.anna={...P.anna};
 if(P.dimitri)before.dimitri={...P.dimitri};
 const line=opening==='hero'?'Sneak attack! Take a free turn.':opening==='foe'?'Ambushed from behind!':intro||bestiary[kind][5];
 battle={kind,id,foes,beacon,bandshell,momi,rematch,splitAim:foes.length>1,stats:statsFor(),weapon:worn('weapon'),target:foes[0],before,opening,line,winText:winText||bestiary[kind][8],turn:1,phase:'choose',boost:false,
  dogStats:dogStats(),pep:3+(wornCollar()?.pep||0),dogHurt:-10,hurt:-10,started:time,order:[],xp:rematch?round(fullXP*.75):fullXP,cash:foes.reduce((a,f)=>a+f.cash,0)};
 if(P.nick)Object.assign(battle,{nickStats:nickStats(),fork:worn('weapon',P.nick.gear),nickHurt:-10});
 if(P.rosa)Object.assign(battle,{rosaStats:rosaStats(),lantern:worn('weapon',P.rosa.gear),rosaHurt:-10});
 if(P.anna)Object.assign(battle,{annaStats:annaStats(),guitar:worn('weapon',P.anna.gear),annaHurt:-10});
 if(P.dimitri)Object.assign(battle,{dimitriStats:dimitriStats(),staff:worn('weapon',P.dimitri.gear),dimitriHurt:-10});
 if(!beacon&&!bandshell&&!momi&&canInstantWin(foes.map(f=>f.kind),id)){
  for(const f of foes)f.hp=0;
  battle.instant=true;victory();return
 }
 if(opening==='foe'){battle.phase='ambush';battle.next=time+1.05;battle.enemyLeads=true}
 announce(line+' '+foes.map(f=>f.name).join(', ')+'. '+(enemyLeads(battle,'Attack')?'Foe moves first.':'You move first.'));
 chime(opening==='hero'?[60,67,72,79]:opening==='foe'?[63,57,51,44]:[46,54,57,68],.065)
}
const living=b=>b.foes.filter(f=>f.hp>0);
const bigMove=(b,f)=>!b.opening&&b.turn>1&&(f.specialAt?b.turn>=f.specialAt&&(b.turn-f.specialAt)%f.period===0:b.turn%3===f.bigOn);
const threatens=(b,f)=>bigMove(b,f)&&!calling(b,f)&&(scanDue(b)||!f.effects.sleep&&!f.effects.confusion);
const danger=()=>living(battle).some(f=>threatens(battle,f));
const featureWeak=f=>['bagel','ball','goose','frank','pelican','coyote','vinyl','reelghost'].includes(f.kind);
const reelFlight=.36;
const sparkWeak=f=>['meter','cart','radio','hydrant','fare','buoy','bass','king','cobra','shark','kraken','owl','carousel','gargoyle','headliner','amphora','riveter','hellgate','homerun','fairdroid','unisphere'].includes(f.kind);
const sparkCharge=.26;
function enemyLeads(b,cmd){
 if(b.opening)return b.opening==='foe';
 if(b.pickingDimitri){
  const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa,nk=b.plannedNick,an=b.plannedAnna;
  if(dimitriFirst(cmd)||annaFirst(an?.cmd)||iceFirst(nk?.cmd)||quickFire(r?.cmd)||quickPup(d?.cmd)||h&&['Guard','Rewind','items','cures','feed'].includes(h.menu||h.cmd))return false;
  return living(b).some(f=>effectiveSpeed(f)>max(b.dimitriStats.speed,h?b.stats.speed:0,d?b.dogStats.speed:0,r?b.rosaStats.speed:0,nk?b.nickStats.speed:0,an?b.annaStats.speed:0))
 }
 if(b.pickingAnna){
  const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa,nk=b.plannedNick;
  if(annaFirst(cmd)||iceFirst(nk?.cmd)||quickFire(r?.cmd)||quickPup(d?.cmd)||h&&['Guard','Rewind','items','cures','feed'].includes(h.menu||h.cmd))return false;
  return living(b).some(f=>effectiveSpeed(f)>max(b.annaStats.speed,h?b.stats.speed:0,d?b.dogStats.speed:0,r?b.rosaStats.speed:0,nk?b.nickStats.speed:0))
 }
 if(b.pickingNick){
  const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa;
  if(iceFirst(cmd)||quickFire(r?.cmd)||quickPup(d?.cmd)||h&&['Guard','Rewind','items','cures','feed'].includes(h.menu||h.cmd))return false;
  return living(b).some(f=>effectiveSpeed(f)>max(b.nickStats.speed,h?b.stats.speed:0,d?b.dogStats.speed:0,r?b.rosaStats.speed:0))
 }
 if(b.pickingRosa){
  if(quickFire(cmd)||quickPup(b.plannedDog?.cmd)||b.heroPlan&&['Guard','Rewind','items','cures','feed'].includes(b.heroPlan.menu||b.heroPlan.cmd))return false;
  return living(b).some(f=>effectiveSpeed(f)>max(b.rosaStats.speed,b.heroPlan?b.stats.speed:0,b.plannedDog?b.dogStats.speed:0))
 }
 if(b.pickingPup){
  if(b.heroPlan&&['Guard','Rewind','items','cures','feed'].some(x=>x===b.heroPlan.cmd||x===b.heroPlan.menu))return false;
  if(quickPup(cmd))return false;
  return living(b).some(f=>effectiveSpeed(f)>max(b.dogStats.speed,b.heroPlan?b.stats.speed:0))
 }
 if(['items','cures','effects','feed'].includes(sub)||['Bag','Run','Guard','Rewind'].includes(cmd))return false;
 return living(b).some(f=>effectiveSpeed(f)>b.stats.speed)
}
function targetHint(f,cmd){
 if(f.kind==='buoy'&&noWake(battle))return f.hp+' HP   Breaks No Wake Zone.';
 if(f.kind==='eel'&&boltSkill(cmd))return f.hp+' HP   Resists electricity!';
 if(f.kind==='bass'&&battle.turn<=battle.soloThrough)return f.hp+' HP   Ends attack boost.';
 const hint=physicalSkill(cmd)&&physicalHint(f,cmd);
 if(hint)return f.hp+' HP   '+hint;
 if(['Zephyr Slash','Gale Counter','Cyclone Spin','East River Tempest'].includes(cmd)&&['reelghost','amphora','hellgate','owl','vinyl','neonsign','unisphere'].includes(f.kind))return f.hp+' HP   Weak to wind! +30% damage.';
 if(['Power Chord','Riff Break','Amp Blast','Guitar Solo'].includes(cmd)&&['shroom','owl','carousel','gargoyle','vinyl','headliner','reelghost','piano','neonsign','unisphere'].includes(f.kind))return f.hp+' HP   Weak to sound! +30% damage.';
 if(['Flurry','Ice Lock','Avalanche'].includes(cmd)){
  if(f.kind==='snow')return f.hp+' HP   Resists ice!';
  if(['milk','frank','urchin','pelican','shroom','coyote','espresso','bistro','gyro','riveter','dumpling','homerun'].includes(f.kind))return f.hp+' HP   Weak to ice! +30% damage.'
 }
 if(['Cinder','Fireball','Sunburst'].includes(cmd)&&['broc','snow','bucket','stag','stump','viper','bistro','piano','boba','fairdroid'].includes(f.kind))return f.hp+' HP   Weak to fire! +40% damage.';
 const weak=boltSkill(cmd)?sparkWeak(f):movieSkill(cmd)?featureWeak(f):false;
 return f.hp+'/'+f.max+' HP    '+(weak?'Weak to this move!':
  f.effects.sleep?'Asleep. A hit will wake it.':threatens(battle,f)?'Big move coming!':'Speed '+effectiveSpeed(f))
}
function aimChoices(){
 const b=battle,cmd=b.aim.cmd,foes=living(b);
 const opts=foes.map(f=>[f.name,targetHint(f,cmd)]);
 if(movieSkill(cmd)){
  const triple=cmd==='Triple Feature';
  const tip=foes.length===3?(triple?'One reel for each foe.':'Hit the left and middle foes.'):
   (triple?'Two reels on the left, one on the right.':'Send one reel at each foe.');
  opts.push(['Split hits',noWake(b)?'No Wake Zone cuts split hits by 70%.':tip])
 }
 return [...opts,['Back','Choose another move.']]
}
function backFromAim(){
 const a=battle.aim;selected=a.index;sub=a.menu;battle.aim=null;inputList=[];sfx('tap')
}
function backBattleMenu(){
 battle.choiceError='';battle.preview=null;
 if(!sub&&battle.pickingDimitri){undoDimitri(battle);return}
 if(!sub&&battle.pickingAnna){undoAnna(battle);return}
 if(!sub&&battle.pickingNick){undoNick(battle);return}
 if(!sub&&battle.pickingRosa){undoRosa(battle);return}
 if(sub==='meal'){selected=battle.meal;sub='items';inputList=[];buttons=[];return}
 if(!sub&&battle.pickingPup){cancelPupChoice(battle);return}
 if(sub==='aim'){backFromAim();return}
 selected=0;sub=sub==='cures'||sub==='effects'?'items':'';inputList=[];sfx('tap')
}
function battleLog(b){
 if(b.phase==='choose'&&b.choiceError)return b.choiceError;
 if(sub==='aim')return b.aim.cmd+'   /   Choose a target';
 if(sub==='meal')return food[b.meal][0]+'   /   Give to whom?';
 if(b.pickingPup)return pupPrompt(b);
 if(b.phase==='choose'&&!sub&&pupOut()&&!pup().hp&&b.turn===1)return 'Chumley is resting. Choose Feed.';
 return sub==='effects'?Object.values(ailments)[selected]?.effect||'Pick an effect to see what it does.':b.line
}
function battleChoices(){
 if(sub==='aim')return aimChoices();
 if(battle.pickingDimitri)return dimitriChoices(battle);
 if(battle.pickingAnna)return annaChoices(battle);
 if(battle.pickingNick)return nickChoices(battle);
 if(battle.pickingRosa)return rosaChoices(battle);
 if(battle.pickingPup)return pupChoices(battle);
 if(sub==='meal')return [...battleHumans().map(id=>[rosterName(id),'HP '+rosterMember(id).hp+'/'+rosterHP(id)+'    SP '+rosterMember(id).sp+'/'+rosterSP(id)]),['Back','Choose another item.']];
 if(sub==='feed')return [
  ...snacks.map((it,i)=>[it.name+' x'+pup().food[i],it.detail+' for Chumley. Goes first.']),
  ['Back','Return to actions.']];
 if(sub==='skill')return [...heroSkills(battle),['Back','Return to actions.']];
 const battleFoodIndices=()=>hasFlushingFood()?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].filter(i=>i>=18||(P.bag[i]||0)>0).slice(-6):hasAstoriaFood()?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].filter(i=>i>=15||(P.bag[i]||0)>0).slice(-6):hasHillsFood()?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].filter(i=>i>=12||(P.bag[i]||0)>0).slice(-6):hasForestFood()?[0,1,2,3,4,5,6,7,8,9,10,11].filter(i=>i>=9||(P.bag[i]||0)>0).slice(-6):hasRockFood()?[0,1,2,3,4,5,6,7,8].filter(i=>i>=6||(P.bag[i]||0)>0).slice(-6):hasTakeout()?[0,1,2,3,4,5]:[0,1,2];
 if(sub==='items')return [
  ...battleFoodIndices().map(i=>[['Pizza','Shake','Pasta','Yukons','Cacio','Bucatini','Arepa','Taco','Platter','Pretzel','Cider','Picnic','Velvet','Napoleon','Box','Gyro','Baklava','Feast','Dumpl.','Boba','Banq.'][i]+' x'+(P.bag[i]||0),food[i][0]+'   '+food[i][1],i]),
  ['Medicine','Use a cure from Walgreens.'],['Effects','Check what each condition does.'],['Back','Return to actions.']];
 if(sub==='cures')return [...remedies.map(({name,kind},i)=>[name+' x'+medCount(i),
  'Cures '+kind+'. '+(sick(kind)?'You have it now.':'')]),['Back','Return to your bag.']];
 if(sub==='effects'){
  const active=activeConditions(battle);
  return [...Object.entries(ailments).map(([k,a])=>{
   const item=protection(k);
   return [(active.includes(k)?'* ':'')+a.name,item?item.name+' grants immunity.':a.help]
  }),['Back','Return to your bag.']]
 }
 const weapon=battle.weapon;
 const attackHint=gearName(weapon,'weapon')+'   '+attackRange(battle.stats,weapon)+' damage   +1 SP';
 return [
 ['Attack',living(battle).some(f=>f.kind==='terrapin')?'Shell blocks 70%. Use Skills or Big Bark.':living(battle).some(f=>f.kind==='squirrel')?'30% dodge! Skills and Big Bark hit.':living(battle).some(f=>f.kind==='clam')?'Shell resists. Try Skills or Pounce.':attackHint],
 ['Skills','Choose a special move.'],
 ['Feed','Dog Treat or Dog Food for Chumley.'],
 ['Bag','Food and medicine go first.'],
 ['Guard','Go first. Block, clear Daze and boost.'],
 ['Run','Leave this fight. Dog items stay used.']
 ]
}
function battleAction(i){
 const b=battle;if(!b||b.phase!=='choose'||time<lock)return;
 let opts=battleChoices();if(!opts[i])return;
 let [cmd,hint,cost=0]=opts[i];b.choiceError='';b.preview=null;buttons=[];
 if(cmd==='Back'){backBattleMenu();return}
 if(sub==='aim'){
  const a=b.aim;b.aim=null;sub=a.menu;selected=a.index;inputList=[];
  const foes=living(b),split=cmd==='Split hits',target=split?foes[0]:foes[i];
  if(b.pickingDimitri)lockDimitri(b,a.cmd,a.cost,target);
  else if(b.pickingAnna)lockAnna(b,a.cmd,a.cost,target);
  else if(b.pickingNick)lockIce(b,a.cmd,a.cost,target);
  else if(b.pickingRosa)lockFire(b,a.cmd,a.cost,target);
  else if(b.pickingPup)lockPupMove(b,a.cmd,a.cost,target);
  else commitAction(b,a.cmd,a.cost,a.index,target,split);
  return
 }
 const tab={Skills:'skill',Bag:'items',Medicine:'cures',Effects:'effects',Feed:'feed'}[cmd];
 if(tab){
  sub=tab;selected=tab==='cures'?firstRemedy():0;inputList=[];sfx('select');if(tab==='skill')tellMove(b,0);return
 }
 if(sub==='effects'){selected=i;announce(battleLog(b)+' '+hint);sfx('tap');return}
 const fail=s=>battleFail(b,s);
 if(cmd==='Run'){
 Object.assign(P,b.before);scatterEnemies(4.5);roam();notify(P.rosa||P.nick?'The whole party got away!':'You and Chumley got away!');sfx('pet');return
 }
 if(movePicking(b)){
  selected=i;
  const reason=moveUnavailable(b,cmd,cost);if(reason){fail(reason);return}
 }
 if(b.pickingDimitri){chooseDimitri(b,cmd,cost,i);return}
 if(b.pickingAnna){chooseAnna(b,cmd,cost,i);return}
 if(b.pickingNick){chooseIce(b,cmd,cost,i);return}
 if(b.pickingRosa){chooseFire(b,cmd,cost,i);return}
 if(sub==='meal'){
  const who=battleHumans()[i],error=foodError(b.meal,who);if(error){fail(error);return}
  sub='items';commitAction(b,food[b.meal][0],0,b.meal,living(b)[0],false,who);return
 }
 if(sub==='items'){const fi=cost;if(battleHumans().length>1&&P.bag[fi]){b.meal=fi;sub='meal';selected=0;inputList=[];announce('Give to '+battleHumans().map(rosterName).join(' or ')+'?');return}const error=foodError(fi);if(error){fail(error);return}commitAction(b,cmd,0,fi,living(b)[0],false);return}
 if(b.pickingPup){choosePupAction(b,cmd,cost,i);return}
 if(sub==='feed'){if(!pupOut()){fail('Chumley is on standby.');return}const error=dogFoodError(i);if(error){fail(error);return}}
 if(sub==='cures'){const error=cureError(i);if(error){fail(error);return}}
 if(sub==='items'){const error=foodError(i);if(error){fail(error);return}}
 const offensive=!['Guard','Rewind','Static Storm'].includes(cmd)&&!['items','cures','feed'].includes(sub);
 if(offensive&&living(b).length>1){
  chooseTarget(b,cmd,cost,i);return
 }
 commitAction(b,cmd,cost,i,living(b)[0],false)
}
function commitAction(b,cmd,cost,i,target,split,forRosa=false){
 if(cmd==='Lullaby'&&target.effects.sleep){battleFail(b,'Already fast asleep!');return}
 const action={cmd,cost,index:i,target,split,menu:sub,forRosa};
 if(pupUp()&&!glued(b,'Chumley')){planForChumley(b,action);return}
 if(canPlanRosa(b)){planRosa(b,action);return}
 if(canPlanNick(b)){planNick(b,action);return}
 if(canPlanAnna(b)){planAnna(b,action);return}
 if(canPlanDimitri(b)){planDimitri(b,action);return}
 lockHeroMove(b,action)
}
function lockHeroMove(b,{cmd,cost,index:i,target,split,menu,forRosa}){
 sub='';selected=0;inputList=[];buttons=[];
 if(menu!=='cures'&&sick('paralysis')&&chance(25)){missTurn(b,false);return}
 let item='';
 if(menu==='cures'){
  cure(i);b.cured=remedies[i].kind;item=remedies[i].relief
 }else if(menu==='items'){
  eat(i,forRosa);item=(forRosa?rosterName(forRosa)+' had ':'You had ')+food[i][0].toLowerCase()+'.'
 }else if(menu==='feed'){
  const hp=pup().hp;feedPup(i);
  item=hp?'Chumley recovered '+(pup().hp-hp)+' HP!':'Chumley is back!  +'+pup().hp+' HP'
 }
 b.guarding=cmd==='Guard';b.critical=false;b.pet=false;b.focus=null;
 b.pending={cmd,cost,item,target,split};b.target=target;
 queueParty(b)
}
function heroMove(b,{cmd,cost,item,target,split}){
 const s=b.stats,f=target.hp?target:living(b)[0];
 b.target=f;b.note='';b.focus=item||b.guarding||cmd==='Rewind'?null:f;
 let dmg=0,did='';
 if(item){
 did=item
 }else if(b.guarding){
 b.boost=true;P.sp=min(P.sp+3,spMax());
 did=b.dazed?'Daze cleared! Next hit boosted.':'Braced! Next hit gets a boost.';
 b.dazed=false;chime([60,65])
 }else if(cmd==='Rewind'){
 let a=min(24,hpMax()-P.hp);P.hp+=a;did='Rewind! Recovered '+a+' HP.';sfx('item')
 }else if(cmd==='Lullaby'){
  inflict(b,f,'sleep',b.id.startsWith('wild')?2:1);
  did=f.name+' fell asleep!';chime([72,69,65,60],.14)
 }else{
 switch(cmd){
 case 'Attack':
 dmg=attackPower(s,b.weapon)+int(0,3)-shellPenalty(f,cmd);P.sp=min(spMax(),P.sp+1);
 b.weaponHit=b.weapon;did=b.weapon?.name||'Brendan attacks';
 if(!b.weapon)sfx('punch');
 if(chance(s.guts)){dmg=round(dmg*1.5);b.critical=true;did=b.weapon?'Critical '+did:'Critical hit';chime([72,79,84],.055)}
 else if(b.weapon)chime(b.weapon.notes,.055);
 break;
 case 'Double Feature':dmg=s.intelligence+7+int(1,4);did=cmd;break;
 case 'Triple Feature':dmg=s.intelligence+22+int(1,4);did=cmd;break;
 case 'Lab Spark II':case 'Lab Spark':case 'Static Storm':
  dmg=s.intelligence+({ 'Lab Spark':11,'Lab Spark II':28,'Static Storm':7 })[cmd]+int(2,5);did=cmd;break;
 case 'Grand Finale':
  dmg=2*s.intelligence+18+(f.hp<=f.max/2?25:0);did=cmd;break;
 case 'Bay Mist':dmg=6+floor(s.intelligence/2);did=cmd;chime([55,58,62,65]);break;
 }
 const dazed=b.dazed,boost=b.boost;
 function power(raw){
  if(dazed)raw=round(raw*.75);
  return boost?round(raw*1.6):raw
 }
 b.dazed=false;b.boost=false;
 if(boost){b.critical=true;did='Boost! '+did}
 if(movieSkill(cmd)){
  const pool=split?living(b):[f];
  const targets=Array.from({length:cmd==='Triple Feature'?3:2},(_,i)=>pool[i%pool.length]);
  const reel=b.feature={cmd,targets,played:0,base:power(dmg),weak:power(dmg+5),split};
  reel.hits=targets.map((foe,i)=>reelDamage(reel,foe,i));
  chime([60,67,72],.07)
 }else if(boltSkill(cmd)){
  const targets=cmd==='Static Storm'?living(b):[f];
  const scale=cmd==='Static Storm'?areaScale(b):1;
  const hits=targets.map(t=>scaledHit(power(dmg+(sparkWeak(t)?5:0)),scale*electricScale(t)));
  if(scale<1)b.note=noWakeHint;
  else if(targets.some(t=>t.kind==='eel'))b.note='Surge Eel resists electricity!';
  b.spark={cmd,targets,hits,damage:hits[0],landed:false};
  tone(60,0,sparkCharge,.12,'triangle',28)
 }else{
  dmg=power(dmg);
  if(cmd==='Grand Finale'){
   b.finaleUsed=true;b.finaleAt=time;
   chime([60,64,67,72,79,84],.06);tone(60,0,.36,.19,'triangle',-26)
  }
  if(cmd==='Attack')dmg=physicalHit(b,f,dmg);
  else{hitFoe(b,f,dmg);if(cmd==='Bay Mist'&&f.hp)inflict(b,f,'poison',3)}
  did=dmg?did+' for '+dmg+' damage!':f.kind==='osprey'?'Your swing missed the captain!':'The squirrel dodged your swing!'
 }
 }
 P.sp-=cost;b.line=did;announce(did+' '+b.note);b.phase='hero';b.next=time+(b.feature?reelFlight:b.spark?sparkCharge:b.note?1:.67)
}
function hitFoe(b,f,damage){
 f.hp=max(0,f.hp-damage);f.damage='-'+damage;f.hit=time;
 if(f.effects.sleep){
  delete f.effects.sleep;
  if(f.hp)b.note=f.name+' woke up!'
 }
}
function inflict(b,f,k,turns){
 f.effects[k]=turns;
 b.note={poison:'Poison!  -5 HP per move for 3 moves.',sleep:'Skips '+turns+' move'+(turns===1?'':'s')+'. Hits wake it up.',
  paralysis:'Paralyzed!  50% miss chance for 3 moves.',confusion:'Confused! Its next hit goes astray.'}[k]
}
function sparkImpact(b){
 const spark=b.spark;spark.landed=true;
 const odds=spark.cmd==='Static Storm'?35:spark.cmd==='Lab Spark II'?65:50;
 let count=0;
 spark.targets.forEach((f,i)=>{
  hitFoe(b,f,spark.hits[i]);
  if(f.hp&&chance(odds)){inflict(b,f,'paralysis',3);count++}
 });
 if(count>1)b.note=count+' foes paralyzed for 3 moves!';
 b.line+=' for '+spark.hits.join(spark.hits.length===3?', ':' and ')+' damage!';announce(b.line+' '+b.note);
 tone(82,0,.34,.08,'sawtooth',-35);tone(86,.11,.31,.08,'square',-45);
 b.next=time+(b.note?1.02:.67)
}
function reelDamage(reel,foe,i){
 const total=featureWeak(foe)?reel.weak:reel.base;
 const cuts=reel.targets.length===3?[0,.3,.62,1]:[0,.44,1];
 return floor(total*cuts[i+1])-floor(total*cuts[i])
}
function reelImpact(b){
 const reel=b.feature,i=reel.played++;
 let f=reel.targets[i];
 // Reassign later reels if an earlier hit knocks out the target.
 if(!f.hp){
  f=living(b)[0];reel.targets[i]=f;
  reel.hits[i]=reelDamage(reel,f,i)
 }
 const scale=reel.split?areaScale(b):1;
 const damage=reel.hits[i]=scaledHit(reel.hits[i],scale);b.target=f;b.focus=f;
 hitFoe(b,f,damage);
 if(f.hp&&!reel.targets.slice(0,i).includes(f)&&chance(40))inflict(b,f,'confusion',1);
 if(!f.hp&&!reel.refund){
  reel.refund=true;P.sp=min(spMax(),P.sp+1);b.note='Box office bonus!  +1 SP'
 }
 const more=reel.played<reel.hits.length&&living(b).length;
 b.line=reel.cmd==='Triple Feature'?
  'Triple Feature! Reel '+(i+1)+' hit for '+damage+'.':
  i?'Double Feature! '+reel.hits.join(' + ')+' = '+(reel.hits[0]+reel.hits[1])+' damage!':
  'Double Feature! First hit for '+damage+'.';
 tone(67+i*5,0,.15,.26,'triangle',-21);
 chime(i?[76,79,84]:[72,76],.045);
 announce(b.line+' '+b.note);
 b.next=time+(more ? .51 : b.note ? .94 : .62)
}
function levelRecovery(member,hp,sp){
 member.hp=min(hp,member.hp+round(hp/2));
 member.sp=min(sp,member.sp+round(sp/2))
}
function victory(){
 if(mode!=='battle')return;
 const b=battle,oldLv=level();
 mode='win';b.wonAt=time;lock=time+(b.instant?.28:.45);
 // Active companions earn 100% XP if conscious; standby companions earn 25% XP.
 const share=id=>isBench(id)?benchXP(b.xp):0;
 b.oldDogLv=dogLevel();b.dogXP=pupOut()?(pup().hp?b.xp:0):share('pup');
 pup().xp+=b.dogXP;b.dogLevelUp=dogLevel()>b.oldDogLv;
 P.xp+=b.xp;P.money+=b.cash;
 if(P.nick){
  b.oldNickLv=nickLevel();b.nickXP=nickActive()?(P.nick.hp?b.xp:0):share('nick');P.nick.xp+=b.nickXP;
  b.nickLevelUp=nickLevel()>b.oldNickLv;
  if(b.nickLevelUp)levelRecovery(P.nick,nickMax(),nickSP())
 }
 if(P.rosa){
  b.oldRosaLv=rosaLevel();b.rosaXP=rosaActive()?(P.rosa.hp?b.xp:0):share('rosa');P.rosa.xp+=b.rosaXP;
  b.rosaLevelUp=rosaLevel()>b.oldRosaLv;
  if(b.rosaLevelUp)levelRecovery(P.rosa,rosaMax(),rosaSP())
 }
 if(P.anna){
  b.oldAnnaLv=annaLevel();b.annaXP=annaActive()?(P.anna.hp?b.xp:0):share('anna');P.anna.xp+=b.annaXP;
  b.annaLevelUp=annaLevel()>b.oldAnnaLv;
  if(b.annaLevelUp)levelRecovery(P.anna,annaMax(),annaSP())
 }
 if(P.dimitri){
  b.oldDimitriLv=dimitriLevel();b.dimitriXP=dimitriActive()?(P.dimitri.hp?b.xp:0):share('dimitri');P.dimitri.xp+=b.dimitriXP;
  b.dimitriLevelUp=dimitriLevel()>b.oldDimitriLv;
  if(b.dimitriLevelUp)levelRecovery(P.dimitri,dimitriMax(),dimitriSP())
 }
 if(b.nextCondition&&b.nextCondition!=='sleep')applyCondition(b);
 if(b.stolen!=null){
  P.bag[b.stolen]++;b.winText='Recovered '+food[b.stolen][0]+'!'
 }
 if(!b.rematch||b.foes.length===3){
  const count=guideProgress().beaten.size;
  if(!won(b.id))P.beaten.push(b.id);
  // Before trios existed these stops only recorded the leader.
  if(b.foes.length===3)for(const f of b.foes.slice(1))if(!won(f.kind))P.beaten.push(f.kind);
  const total=guideProgress().beaten.size;
  if(total>count)b.guideLine=total===guideTotal?'Bestiary complete! All '+total+' beaten':'Bestiary (F)   '+total+'/'+guideTotal+' beaten'
 }
 defeatStreetEnemy(b.id);b.oldLv=oldLv;b.levelUp=level()>oldLv;
 b.learned=learnedInBattle(b);
 if(b.rosaLevelUp)for(const [name,,,lv] of rosaSkills())if(lv>b.oldRosaLv)b.learned.push({owner:'Rosa',name});
 if(b.nickLevelUp)for(const [name,,,lv] of iceSkills())if(lv>b.oldNickLv)b.learned.push({owner:'Nicholas',name});
 if(b.annaLevelUp)for(const [name,,,lv] of annaSkills())if(lv>b.oldAnnaLv)b.learned.push({owner:'Anna',name});
 if(b.dimitriLevelUp)for(const [name,,,lv] of dimitriSkills())if(lv>b.oldDimitriLv)b.learned.push({owner:'Dimitri',name});
 if(b.beacon)joinRosa();
 if(b.bandshell)joinAnna();
 if(b.momi)joinDimitri();
 if(b.levelUp)levelRecovery(P,hpMax(),spMax());
 else if(!P.hp)P.hp=1; // A companion finished the battle.
 if(b.kind==='tug'&&!pup().owned.includes('mate'))pup().owned.push('mate');
 if(b.kind===chapter.boss){P.done=true;P.ending=1}
 if(b.kind==='tug')P.ending=2;
 if(b.kind==='king')P.ending=3;
 if(b.kind==='kraken'){P.ending=4;if(!pup().owned.includes('surfking'))pup().owned.push('surfking')}
 if(b.kind==='carousel'){P.ending=5;if(!pup().owned.includes('bandleader'))pup().owned.push('bandleader')}
 if(b.kind==='headliner'){P.ending=6;if(!pup().owned.includes('headlinercollar'))pup().owned.push('headlinercollar')}
 if(b.kind==='hellgate'){P.ending=7;if(!pup().owned.includes('hellgatecollar'))pup().owned.push('hellgatecollar')}
 if(b.kind==='unisphere'){P.ending=8;P.gameComplete=true;if(!pup().owned.includes('unispherecollar'))pup().owned.push('unispherecollar')}
 if(bonusFood[b.kind]!==undefined)P.bag[bonusFood[b.kind]]++;
 save();if(b.instant){chime([67,72,76,84],.055);tone(91,.22,.16,.14,'triangle')}else sfx('win');
 const hero='Brendan gained '+b.xp+' XP.'+(b.levelUp?' Level '+level()+'! '+statGains(oldLv).join('. ')+'.':'');
 const chum=b.dogXP?'Chumley gained '+b.dogXP+' XP.'+(b.dogLevelUp?' Level '+dogLevel()+'! '+dogGains(b.oldDogLv)+'.':''):'Chumley was resting and earned no XP.';
 const discoveries=b.learned.map(m=>m.owner+' learned '+m.name+'!').join(' ');
 if(discoveries)chime([72,76,79,84,88],.10);
 announce((b.instant?'Instant win! ':'Victory! ')+b.winText+' $'+b.cash+'. '+(b.rematch?'Rematch. 75% XP. ':'')+hero+' '+chum+' '+(P.nick?'Nicholas earned '+b.nickXP+' XP. ':'')+(b.beacon?'Rosa joined! ':P.rosa?'Rosa earned '+b.rosaXP+' XP. ':'')+discoveries+(b.guideLine?' '+b.guideLine+'.':''))
}
function finishBattle(){
 if(time<lock)return;
 if(mode==='lose'){
  Object.assign(P,defeatSummary.recovery);defeatSummary=null;
  if(P.wokeAtHome){openHome();return}
  scatterEnemies(5);roam();notify('Brendan recovered HP and SP.');return
 }
 if(mode!=='win')return;
 let b=battle,k=b.kind;scatterEnemies(2);roam();
 if(b.beacon){welcomeRosa();return}
 if(b.bandshell){welcomeAnna();return}
 if(b.momi){welcomeDimitri();return}
 if(k===chapter.boss){finale();return}
 if(k==='unisphere'){releaseUnisphere();return}
 if(k==='hellgate'){releaseHellGate();return}
 if(k==='headliner'){releaseHeadliner();return}
 if(k==='carousel'){releaseCarousel();return}
 if(k==='kraken'){releaseKraken();return}
 if(k==='king'){closeMarket();return}
 if(k==='tug'){releaseTug();return}
 if(k==='osprey'){clearedForLanding();return}
 if(k==='gull'||k==='radio'||k==='crab'){
 let where=objective()[0];
 talk(k==='gull'?'Sal at New Park':k==='crab'?'Vinny at Vetro':'Ranger Dee',[
 k==='gull'?"That's one note safe! I made you a fresh slice. You can always come back here for a free meal.":k==='crab'?"A note and a pasta tray for the road. Drop in whenever you're hungry.":'Look at Chumley! His ears perked up as soon as that note rang out.',
 notes()===3?"That's the whole chime. Go to the A train at Coleman Square. Chumley already knows the way.":where+'. Pick a stop on your map to walk there.']);sfx('bell')
 }else{
 notify(b.rosaLevelUp?'Rosa reached level '+rosaLevel()+'!':P.rosa?'+$'+b.cash+'   Victory!':b.dogLevelUp?'Chumley reached level '+dogLevel()+'!':'+$'+b.cash+'   '+(b.dogXP?'Both earned ':'Brendan earned ')+b.xp+' XP!');
 if(b.trip)go(b.trip.x,b.trip.y,b.trip.who)
 }
}
let endChapter=1;
function showChapterEnd(num){
 const ch=chapters[num-1]||chapters[0];
 endChapter=ch.number;mode='end';
 chime(num===7?[62,67,71,74,79,83,86,91,95,98]:num===6?[64,68,71,76,80,83,88,92,95]:num===5?[62,66,69,74,78,81,86,90]:num===4?[64,67,72,76,79,83,88,91]:num===3?[64,67,72,76,79,84,88]:num===2?[62,66,69,74,78,81]:[64,67,72,79,74,76,72],.2);
 tone(num===3?88:84,1.95,1,.1,'sine');
 announce(ch.title+'. Chapter '+ch.number+' complete. '+ch.teaser+' '+ch.unlock);
 lock=time+.35;save()
}
function finale(){
 talk('The conductor',[
 "A whole train of empty seats. Just one little ticket on the floor, punched all the way around the edge.",
 "It doesn't say Howard Beach. It doesn't say Far Rockaway. All it says is HOME.",
 "Chumley trots up to the doors. For a second, it looks like he's about to get on.",
 "Then he turns around, sits down on your sneaker and looks up at you.",
 "\"Oh,\" says the conductor. \"He's already there.\""
 ],()=>showChapterEnd(1))
}
const waves=surface(192,132),waveCtx=waves.getContext('2d'),buf=waveCtx.createImageData(192,132);
let waveFrame=-1;
function battleBackdrop(){
 let frame=floor(time*21),z=({buoy:3,goose:4,eel:1,bass:5,squirrel:3,wasp:2,terrapin:4,mantis:0,osprey:battle.foes[0].tailwind?2:5,train:1,fare:1,crab:2,bagel:2,ball:2,clam:3,hydrant:3})[battle.kind]||0;
 if(frame!==waveFrame){
 waveFrame=frame;let t=time*.85,pal=[
 [[28,25,72],[51,34,104],[84,52,142],[120,67,151],[164,80,154],[118,60,144],[61,46,126],[38,53,105],[39,89,135],[57,113,155],[42,73,135],[45,44,109]],
 [[15,16,42],[23,22,58],[51,30,92],[98,54,153],[64,42,138],[38,39,102],[29,59,107],[37,112,152],[64,153,167],[43,101,126],[25,51,85],[15,36,71]],
 [[46,24,65],[91,30,77],[146,43,89],[189,70,104],[208,96,98],[161,56,97],[124,44,108],[83,30,102],[97,45,123],[115,46,119],[86,39,92],[74,33,88]],
 [[20,32,74],[21,55,101],[28,94,132],[38,135,151],[56,169,161],[102,193,168],[39,146,150],[28,99,131],[30,70,121],[35,57,117],[40,44,110],[32,37,92]],
 [[21,43,69],[16,68,84],[29,102,110],[56,126,109],[82,144,100],[115,165,94],[67,133,104],[34,95,102],[24,86,117],[29,92,136],[39,68,123],[34,46,100]],
 [[33,28,83],[54,40,101],[85,51,119],[125,68,128],[170,84,123],[198,108,114],[240,161,108],[182,104,131],[119,77,142],[74,62,142],[49,50,118],[35,36,96]]
 ][z];
 let i=0;
 for(let y=0;y<132;y++){
 let dy=y-60,offset=sin(y*.12+t*1.8)*7+cos(y*.065-t)*9;
 for(let x=0;x<192;x++){
 let dx=x-96+offset,dist=Math.sqrt(dx*dx+dy*dy),v=(dist*.42+t*3.7+sin(y*.075+x*.054-t)*3+sin(dx*.116+t)*1.7);
 let c=pal[mod(floor(v),12)];buf.data[i++]=c[0];buf.data[i++]=c[1];buf.data[i++]=c[2];buf.data[i++]=255
 }}
 waveCtx.putImageData(buf,0,0)
 }
 stamp(waves,0,0,1,W,H);
 for(let i=0;i<35;i++){let x=mod(29*i*i+time*(i%3+1),W),y=mod(i*47-time*2,H);if(sin(time*2+i)>.73)shine(x,y,'#ffe7bf75',i%3+1)}
}
function battleTip(b,fn){
 if(b.phase==='choose'){
  if(b.pickingPup&&!sub)return fn[selected]?.[1]||'Choose a move.';
  if(sub)return fn[selected]?.[1]||'';
  if(b.opening==='hero')return fn[selected]?.[1]||'Pick your opening move.';
  if(unisphereDue(b))return unisphereTurnNotice(b);
  if(hellGateDue(b))return hellGateTurnNotice(b);
  if(headlinerDue(b))return headlinerTurnNotice(b);
  if(carouselDue(b))return carouselTurnNotice(b);
  if(tideDue(b))return krakenTurnNotice(b);
  if(scanDue(b))return 'Red Scan! Ice Lock stops it. Or guard.';
  if(b.kind==='tug'&&danger())return tugTurnNotice(b);
  if(b.dazed)return danger()?'Dazed! Guard to block the big move.':'Dazed! Next hit -25%. Guard to clear.';
  if(danger()){
   if(living(b).some(f=>trainCharged(f)&&threatens(b,f)))return 'Express Rush! Guard and Stay.';
   const foe=living(b).find(f=>threatens(b,f));
   if(enemyAim(b,foe)==='Dimitri')return 'Big hit on Dimitri! Wind Stance.';
   if(enemyAim(b,foe)==='Anna')return 'Big hit on Anna! Soundcheck.';
   if(enemyAim(b,foe)==='Nicholas')return 'Big hit on Nicholas! Snow Fort.';
   if(enemyAim(b,foe)==='Rosa')return 'Big hit on Rosa! Try Fire Wall.';
   if(enemyAim(b,foe)==='Chumley')return 'Big hit on Chumley! Try Stay or Guard Dog.';
   if(foe.kind==='osprey')return foe.tailwind?'Power Dive! Guard. Bark can hit.':'Dive incoming! Guard now.';
   return foe.kind==='fare'?'Guard now to stop an SP drain!':foe.name+' winds up! Guard now.'
  }
  const hint=!selected&&tacticHint(b);if(hint)return hint;
  if(!selected&&b.kind==='osprey'&&b.foes[0].tailwind)return 'Tailwind! Speed 28. Watch for dives.';
  if(!selected&&b.kind==='mantis')return '40% critical chance. Guard big hits!';
  if(!selected&&b.kind==='wasp')return 'Stings can poison. Guard blocks them.';
  return b.boost?'Your next hit is boosted!':fn[selected]?.[1]||'Choose an action.'
 }
 if(b.phase==='ambush')return 'The patrol leader gets a free attack.';
 if(b.note)return b.note;
 if(b.feature)return b.feature.played===b.feature.hits.length?b.feature.hits.length+' hits!':b.critical?'Reels boosted!':b.feature.played?'Here comes the sequel!':'Now showing';
 if((b.phase==='hero'||b.phase==='pup')&&b.focus&&b.foes.length>1)return b.focus.name;
 if(b.phase==='enemy'&&b.opening)return 'Surprise attack!';
 return ''
}
function battleView(){
 if(!battle&&mode==='lose'){world();box(0,0,W,H,'#2215339e');resultView();return}
 const b=battle,tiny=W<434,short=tiny&&H<280,extra=tiny&&H>=300?26:0;
 const h=short?112:tiny?136+extra:105,bot=H-h-9,midX=round(W/2);
 if(b.kind==='tug')ghostBay(W,H,titleMotion.matches?0:time,b.foes[0].second?'storm':'night',.17,bot);
 else if(flushingSpecies.includes(b.kind))unisphereBackdrop(W,H,b.kind==='unisphere');
 else if(astoriaSpecies.includes(b.kind))hellGateBackdrop(W,H,b.kind==='hellgate');
 else if(hillsSpecies.includes(b.kind))stadiumBackdrop(W,H,b.kind==='headliner');
 else if(forestSpecies.includes(b.kind))forestBackdrop(W,H,b.kind==='carousel');
 else if(rockSpecies.includes(b.kind))surfBackdrop(W,H,b.kind==='kraken');
 else if(storeKinds.includes(b.kind))shopBackdrop(W,H,b.kind==='king');
 else battleBackdrop();
 if(mode==='win'||mode==='lose'){if(b.instant&&time-b.wonAt<.26){g.save();g.globalAlpha=.55*(1-(time-b.wonAt)/.26);box(0,0,W,H,MINT);g.restore()}resultView();return}
 const fn=battleChoices(),cn=battleCols(fn.length);
 if(b.phase==='choose')bindBattleInputs(fn);else inputList=[];
 const first=b.phase==='choose'?enemyLeads(b,fn[selected]?.[0]):b.enemyLeads;
 battleStage(b,bot,midX,first);
 if(time-b.hurt<.2)box(0,0,W,H,'#fa68733a');
 const w=min(W-16,486),x=round((W-w)/2);
 panel(x,bot,w,34,b.opening==='hero'?MINT:b.opening==='foe'?ROSE:MILK);
 if(movePicking(b)){if(b.pickingDimitri)dimitriReadout(b,fn,x,bot,w);else if(b.pickingAnna)annaReadout(b,fn,x,bot,w);else moveReadout(b,fn,x,bot,w)}
 else{
 let log=battleLog(b);
 if(measure(log)>w-16)log=log.replace(' damage!',' dmg!');
 mid(log,midX,bot+7,MILK,1,measure(log,1,1)<w-16?1:0);
 const tip=battleTip(b,fn);
 mid(tip,midX,bot+20,(danger()||b.dazed)&&b.phase==='choose'?GOLD:ICE);
 }
 partyBattleHud(b,x,bot+(short?37:38),w,tiny,short);
 const ix=tiny?x:x+154,iy=bot+(short?63:tiny?90:38),iw=tiny?w:w-154,ih=tiny?49+extra:66;
 panel(ix,iy,iw,ih,b.pickingDimitri?'#52e0a8':b.pickingAnna?'#ff88b0':b.pickingNick?ICE:b.pickingRosa?'#ff9b55':b.pickingPup?ICE:MILK);
 if(movePicking(b)){if(b.pickingDimitri)dimitriGrid(b,fn,ix,iy,iw,ih);else if(b.pickingAnna)annaGrid(b,fn,ix,iy,iw,ih);else moveGrid(b,fn,ix,iy,iw,ih)}
 else if(b.phase==='choose'){
  const rh=floor((ih-11)/(fn.length===9?3:2));
  fn.forEach(([s],i)=>{
   const row=floor(i/cn),cw=floor((iw-14)/min(cn,fn.length-row*cn));
   const bx=ix+7+i%cn*cw,dy=iy+6+row*rh;
   choice(s,bx,dy,cw-1,rh-1,i,inputList[i])
  })
 }else{
  let action=b.phase==='hero'?'Brendan':b.acting?.name||'Enemy turn';
  if(b.phase==='dimitri')action='Dimitri  /  '+(b.dimitriCmd||'Paralyzed');
  if(b.phase==='anna')action='Anna  /  '+(b.annaCmd||'Paralyzed');
  if(b.phase==='nick')action='Nicholas  /  '+(b.iceCmd||'Paralyzed');
  if(b.phase==='rosa')action='Rosa  /  '+(b.fireCmd||'Paralyzed');
  if(b.phase==='pup')action='Chumley  /  '+b.pet;
  if(b.phase==='shift')action=phaseData[b.acting.boss].title;
  if(b.phase==='ambush')action='Ambush!';
  if(b.phase==='miss')action=b.stuck?.length?'Sticky!':b.sleep?'Zzz...':'Paralyzed!';
  if(b.phase==='drain')action=sick('poison')?'Poison':'Cold';
  if(b.phase==='poison')action='Poison';
  if(b.feature)action=!living(b).length?'The End':'Reel '+min(b.feature.played+1,b.feature.hits.length)+' of '+b.feature.hits.length;
  if(b.spark)action=b.spark.landed?'Zap!':'Charging...';
  if(b.weaponHit)action=b.weaponHit.name;
  mid(action,ix+iw/2,iy+(ih-7)/2,GOLD,1,1)
 }
}
function statGains(oldLv){
 const prev=statsFor(oldLv),next=statsFor();
 return statInfo.map(([key,name])=>next[key]===prev[key]?name+' MAX':name+' +'+(next[key]-prev[key]))
}
function resultView(){
 if(mode==='win'){victoryView(battle);return}
 const {partyDown,lost,reason}=defeatSummary;
 const w=min(W-18,312),x=round((W-w)/2),h=190,y=round((H-h)/2);
 panel(x,y,w,h,MILK);
 mid(partyDown?'Lights out':'Take a breather',W/2,y+16,ROSE,2,1);
 mid(reason,W/2,y+42,MILK);
 cut(x+13,y+58,w-26,24,'#303e64',3);
 label(lost?'Lost $'+lost:'No cash lost',x+23,y+66,lost?ROSE:MILK,1,1);
 label('$'+P.money+' left',x+w-23,y+66,MINT,1,1,'right');
 mid(partyDown?'A familiar snore breaks the silence.':'Brendan will recover HP and SP.',W/2,y+94,MILK);
 mid(partyDown?'Chumley got to the couch first.':pupUp()?'Chumley is still on his feet!':rosaUp()?'Rosa is still on her feet!':nickUpActive()?'Nicholas is still on his feet!':annaUp()?'Anna is still on her feet!':'Dimitri is still on his feet!',W/2,y+109,MILK);
 mid(partyDown?'Everyone recovers fully at home.':'Walgreens is stop 7 on the map.',W/2,y+124,GOLD);
 choice(partyDown?'Wake up at home':'Recover',x+floor((w-140)/2),y+h-41,140,25,0,finishBattle,true)
}
