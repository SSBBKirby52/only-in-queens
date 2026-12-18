'use strict';
// Field notes are in display order. Battle stats, loot, weaknesses and ailments
// use the very same data as the fight. A patrol's supporting foes have reduced HP.
const fieldNotes={
 bagel:['Cross Bay & 157th','Check the crossing near New Park.',
  'A bagel rolled past. I gave chase. It was a very short breakfast.'],
 cart:['92nd St & 164th','Listen for a squeak west of Cross Bay.',
  'I rode in one once. Brendan did all the walking. Perfect.'],
 meter:['Cross Bay & 159th','Check the block north of Walgreens.',
  'He gets a quarter for doing nothing. I have to sit first.'],
 hydrant:['West of Walgreens','Look across Cross Bay on 160th.',
  'We have a long history. My lawyer says to leave it at that.'],
 raccoon:['Lindenwood','Try the bins on 156th, west of 92nd.',
  'He offered me half a slice for my silence. What raccoon?'],
 case:['99th St & 157th','Head east past the deli on 157th.',
  'I heard a squeak inside. Turns out it was a wheel. Still good.'],
 pigeon:['96th St & 162nd','Look east of Shellbank Basin.',
  'I know his walk. He knows mine. We keep it professional.'],
 clam:['Shellbank Basin','Try the docks near 162nd.',
  'He opened up to me once. All he said was "click."'],
 fare:['Coleman Square','Search just west of the station.',
  'He can fit under the turnstile. I respect that.'],
 ball:['Charles Park','Visit the baseball diamond by the bay.',
  'Brendan kept yelling "Drop it!" The umpire said I was safe.'],
 gull:['New Park Pizza','Talk to Sal outside New Park Pizza.',
  'He got the cheese. I got the crust. Brendan got a napkin.'],
 crab:['Vetro','Ask Vinny about the noise on the dock.',
  'He knows exactly when dinner is. Finally, a professional.'],
 radio:['Charles Park','Find Ranger Dee by Jamaica Bay.',
  'I called in to request silence. They put me on hold.'],
 train:['Howard Beach station','Collect three notes. See the conductor.',
  'All those empty seats. I still like the spot on your shoe.'],
 squirrel:['North Garden','Follow the trail west of the ranger.',
  'He buried a sandwich. Finally, someone with a plan.'],
 wasp:['East Pond Trail','Check the reeds east of Cross Bay.',
  'It said I started it. All I did was sit on its house.'],
 terrapin:['West Pond','Look along the west shore of the pond.',
  'It carries a bed everywhere. I have so much to learn.'],
 mantis:['South Garden','Follow Cross Bay past the bird blind.',
  'One star for my bark. Five for the silence after it.'],
 osprey:['Osprey Platform','Try the platform south of West Pond.',
  'I asked for a window seat. He showed me the sky.'],
 buoy:['West 21st Road','Try the road by Big Egg Marsh.',
  'For something that says ding all day, he sure takes my barking personally.'],
 goose:['Ball field','Check the field in Broad Channel.',
  'The goose called me a good boy. I requested that it go on the record.'],
 eel:['Noel Road','Try the road to the island station.',
  'Walked past him once. My ears stood up for the rest of the day.'],
 bass:['West 8th Road','Try the water by West 8th Road.',
  'I joined the band on vocals. They asked me to go back to sleep.'],
 tug:['South Pier','Ring the bell east of Adrienne\'s.',
  'He was loud. I was louder. They gave me a job.'],
 waffle:['Breakfast aisle','West of the entrance.','He floats. Why does he need butter to slide around?'],
 snow:['Walk-in freezer','Check the cold room in the northwest.','I tried to make friends. His handshake was a little cold.'],
 frank:['Deli aisle','Follow the mustard.','He says he is also a dog. I would like a second opinion.'],
 broc:['Produce','Look near the fruit stand.','I buried him in the garden. He thanked me.'],
 cobra:['Center aisle','Check the aisle near lane 13.','I gave him a coupon for a free walk. He ate it.'],
 milk:['Dairy','Try the northeast corner.','I could smell this one from Howard Beach station.'],
 king:['Lane 13','Follow the red light by checkout.','It weighed me twice and charged me for a watermelon.']
};
const guideKinds=Object.keys(fieldNotes);
const guideTotal=guideKinds.length;
const guideNumber=i=>String(i+1).padStart(2,'0');
function logSightings(foes){
 const kinds=foes.map(f=>f.kind);
 // Most recent patrol first. Even an escape or a loss keeps the sighting.
 P.sightings=[...new Set([...kinds,...(P.sightings||[])])]
}
function guideProgress(){
 // Recover the original pairs from old saves. The two new trios used to
 // be solo patrols, so only a real win against the trio grants its extras.
 const beaten=new Set(guideKinds.filter(won));
 if(P.done)beaten.add('train');
 for(const e of wild)if(won(e.id)){
  beaten.add(e.kind);
  if(e.partner&&!e.third)beaten.add(e.partner)
 }
 const seen=new Set([...beaten,...(P.sightings||[]).filter(k=>guideKinds.includes(k))]);
 return {beaten,seen}
}
const newTactics={
 waffle:['Syrup sticks for 1 turn.','Guard or use Thaw.'],
 snow:['Freezer burn causes colds.','Fire hits 40% harder.'],
 frank:['Fast. Hits hard with relish.','Try a movie or ice attack.'],
 broc:['Daze on power greens.','Try fire for +40% damage.'],
 cobra:['Double savings drains SP.','Shock it with Lab Spark.'],
 milk:['Can poison the party.','Ice hits 30% harder.'],
 king:['Red Scan hits everyone.','Use Ice Lock on Red Scan.'],
 tug:['Armor. Ghost Wake at half HP.','Big Bark stops Ghost Wake.'],
 eel:['Resists volts. Drains SP.','Use fire. Guard to save SP.'],
 goose:['Calls one deputy. Sleep.','Use reels to confuse it.'],
 buoy:['No Wake Zone in groups. Daze.','Focus Lab Spark on the buoy.'],
 bass:['Amplifies allies. Daze.','Lab Spark ends the show fast.'],
 squirrel:['30% dodge. Steals food.','Win to get your food back.'],
 osprey:['Takes flight. Fast at half HP.','Guard dives. Bark hits in air.'],
 gull:['Heals 8 HP at half health.','Guard its Crust Dive.'],
 crab:['Shell at half HP. Paralysis.','Lab Spark bypasses the shell.'],
 radio:['Feedback drains SP. Sleep.','Guard. Lab Spark hits harder.'],
 train:['Express Rush at half HP. Cold.','Guard. Have Chumley Stay.']
};
function guideTactic(kind){
 if(newTactics[kind])return ['Tactic',newTactics[kind][1]];
 if(sparkWeak({kind}))return ['Weak to','Lab Spark  (+5 damage)'];
 if(featureWeak({kind}))return ['Weak to','Double Feature  (+5 damage)'];
 return ['Tactic',({
  wasp:'Guard or wear the Lab Coat.',
  terrapin:'Use Lab Spark or Big Bark.',
  mantis:'Guard big hits. Confuse it.',
  case:'Guard on turn one to block Daze.',
  pigeon:'Guard on turn one to block Daze.',
  raccoon:'At half HP it can heal 6 HP once.',
  clam:'Basic hits lose 4 damage. Try Pounce.'
 })[kind]]
}
function guideThreats(kind){
 const effects=[];
 if(afflictions[kind])effects.push(afflictions[kind][0]);
 if(dazeOnFirst.includes(kind)||dazeOnBig.includes(kind))effects.push('daze');
 return effects
}
function guideEntry(kind,i,progress){
 const [place,hint,note]=fieldNotes[kind],boss=!habits[kind];
 const seen=progress.seen.has(kind),beaten=progress.beaten.has(kind);
 const [name,hp,base,xp,cash]=bestiary[kind],speed=foeSpeed[kind],power=round(base*powerFactor(boss));
 const status=beaten?'Beaten':seen?'Seen':'Unseen',type=kind==='king'?'Boss 3':storeKinds.includes(kind)?'Store':kind==='tug'?'Boss 2':kind===chapter.boss?'Boss '+chapter.number:boss?'Mini-boss':channelSpecies.includes(kind)?'Island':refugeSpecies.includes(kind)?'Trail':'Street';
 const specialText={terrapin:'70% physical resistance',mantis:'40% critical hits',fare:'Steals up to 2 SP'};
 const effects=guideThreats(kind),special=newTactics[kind]?.[0]||specialText[kind]||null;
 const tactic=guideTactic(kind);
 const extra=kind==='tug'?'+ First Mate Collar':wild.some(e=>e.partner===kind||e.third===kind)?'Partner HP '+partnerHP(hp):
  bonusFood[kind]!==undefined?'+ '+food[bonusFood[kind]][0]:'';
 const title=seen?name:'Unknown foe';
 const brief='No. '+guideNumber(i)+'. '+type+'. '+title+'. '+status+'. '+place+'. ';
 const details=seen?'Base HP '+hp+'. Power '+power+'. Speed '+speed+'. '+xp+' XP. $'+cash+'. '+(extra?extra+'. ':'')+'Threats. '+
  [special,...effects.map(k=>ailments[k].name)].filter(Boolean).map(s=>s.replace(/\.$/,'')).join('. ')+'. '+tactic.join(' ').replace(/\.$/,'')+'. Chumley says '+note:
  hint+' Start a battle to reveal this entry.';
 return {kind,i,title,hp,power,xp,cash,speed,extra,place,hint,note,seen,beaten,boss,status,type,effects,special,tactic,brief,details}
}
let guide=null;
function openBestiary(){
 const from=mode,previous=backMode,progress=guideProgress();
 const pages=guideKinds.map((k,i)=>guideEntry(k,i,progress));
 const last=P.sightings?.[0];
 const focus=pages.find(p=>p.kind===last)||pages.find(p=>p.seen&&!p.beaten)||pages.find(p=>p.seen)||pages.find(p=>p.kind==='gull');
 guide={from,previous,pages,seen:progress.seen.size,beaten:progress.beaten.size};
 openUI('bestiary');buttons=[];selected=focus.i;
 announce('Bestiary. '+guide.seen+' of '+guideTotal+' seen. '+guide.beaten+' beaten. Use arrows to browse. '+focus.brief+focus.details)
}
function closeBestiary(){
 const {from,previous}=guide;guide=null;inputList=[];buttons=[];
 if(from==='world'){roam();return}
 mode=from;backMode=previous;selected=from==='journal'?2:9;
 announce((from==='journal'?'Journal':'Game menu')+'. Bestiary.')
}
function selectPage(i){
 if(selected!==i)sfx('tap');
 selected=i;
 const p=guide.pages[i];
 announce(p.brief+p.details)
}
