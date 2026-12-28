'use strict';
// Complete 5-chapter Field Guide (Howard Beach, Refuge & Broad Channel,
// Stop & Shop, Rockaway Beach, and Forest Park).
const guideChapters=[
 {name:'Ch.1',title:'Howard Beach',kinds:['bagel','meter','pigeon','hydrant','fare','cart','ball','case','raccoon','clam','gull','crab','radio','train']},
 {name:'Ch.2',title:'Bay & Channel',kinds:['squirrel','wasp','mantis','terrapin','osprey','goose','eel','buoy','bass','tug']},
 {name:'Ch.3',title:'Stop & Shop',kinds:['frank','waffle','cobra','milk','snow','broc','king']},
 {name:'Ch.4',title:'Rockaway',kinds:['pelican','shark','urchin','bucket','kraken']},
 {name:'Ch.5',title:'Forest Park',kinds:['coyote','owl','stag','shroom','stump','carousel']},
 {name:'Ch.6',title:'Forest Hills',kinds:['espresso','viper','vinyl','gargoyle','bistro','headliner']},
 {name:'Ch.7',title:'Astoria',kinds:['gyro','reelghost','piano','amphora','riveter','hellgate']},
 {name:'Ch.8',title:'Flushing',kinds:['dumpling','boba','homerun','neonsign','fairdroid','unisphere']}
];
const guideEntries=guideChapters.flatMap(c=>c.kinds);
const guideTotal=guideEntries.length;
const guideMeta={
 bagel:['Howard Beach','Weak to Reels','May inflict Sleep.'],
 meter:['Howard Beach','Weak to Lab Spark','May inflict Paralysis.'],
 pigeon:['Howard Beach','Balanced','First hit can Daze.'],
 hydrant:['Howard Beach','Weak to Lab Spark','May inflict Cold.'],
 fare:['Howard Beach','Weak to Lab Spark','Big move drains 2 SP.'],
 cart:['Howard Beach','Weak to Lab Spark','Speeds up while chasing.'],
 ball:['Howard Beach','Weak to Reels','First hit can Daze.'],
 case:['Howard Beach','Balanced','May inflict Sleep or Daze.'],
 raccoon:['Howard Beach','Balanced','Heals +6 HP at half HP; Poison.'],
 clam:['Howard Beach','Skills / Pounce','Shell blocks 4 basic damage.'],
 gull:['New Park Pizza','Boss / Note 1','Phase 2 heals +8 HP.'],
 crab:['Vetro Dock','Boss / Note 2','Phase 2 halves physical hits.'],
 radio:['Charles Park','Boss / Note 3','Phase 2 drains SP.'],
 train:['Coleman Square','Boss 1','Express Rush hits both. Guard!'],
 squirrel:['Wildlife Refuge','Skills / Bark','30% dodge vs physical; steals food.'],
 wasp:['Wildlife Refuge','Guard stings','Stings often inflict Poison.'],
 mantis:['Wildlife Refuge','Guard big hits','40% critical hit chance.'],
 terrapin:['Wildlife Refuge','Lab Spark / Fire','Shell cuts physical hits by 70%.'],
 osprey:['Refuge Platform','Mini-boss / Note 4','Flies airborne; use Spark or Bark.'],
 goose:['Broad Channel','Weak to Reels','Calls Deputy Goose; may Sleep.'],
 eel:['Broad Channel','Resists Volts','Drains SP & may Paralyze.'],
 buoy:['Broad Channel','Weak to Lab Spark','No Wake Zone cuts AoE by 70%.'],
 bass:['Broad Channel','Weak to Lab Spark','Buffs allies +30% for 3 rounds.'],
 tug:['South Pier','Boss 2 / Note 5','Hull -40% phys. Big Bark stops Wake!'],
 frank:['Stop & Shop','Weak to Ice/Reels','Very fast on the aisles.'],
 waffle:['Stop & Shop','Thaw / Guard','Syrup skips next turn!'],
 cobra:['Stop & Shop','Weak to Lab Spark','Big hit drains up to 7 SP.'],
 milk:['Stop & Shop','Weak to Ice','May inflict Poison.'],
 snow:['Stop & Shop','Weak to Fire +40%','Resists Ice; inflicts Cold.'],
 broc:['Stop & Shop','Weak to Fire +40%','Heavy hitter; big hit can Daze.'],
 king:['Lane 13','Boss 3 / Note 6','Ice Lock jams Phase 2 Red Scan!'],
 pelican:['Rockaway Beach','Weak to Ice/Reels','Snags food! Win to recover it.'],
 shark:['Rockaway Beach','Weak to Lab Spark','Fast & fierce; big hit can Daze.'],
 urchin:['Rockaway Beach','Weak to Ice +30%','Spines halve physical; Poison.'],
 bucket:['Rockaway Beach','Weak to Fire +40%','Tough knight; hits can Daze.'],
 kraken:['East Jetty','Boss 4 / Note 7','Ice Lock freezes Tidal Surge!'],
 coyote:['Forest Park','Weak to Ice/Reels','Fast fox; snags snacks!'],
 owl:['Forest Park','Weak to Sound/Volts','High speed; may Paralyze.'],
 stag:['Forest Park','Weak to Fire +40%','Horn rushes can Daze.'],
 shroom:['Forest Park','Weak to Ice/Sound','Spore clouds inflict Sleep.'],
 stump:['Forest Park','Weak to Fire +40%','Oak bark blocks 40% physical.'],
 carousel:['Park Carousel','Boss 5 / Note 8','Riff Break stops Final Lap spin!'],
 espresso:['Austin Street','Weak to Ice +30%','Ultra fast; may Paralyze or drain SP.'],
 viper:['FH Gardens','Weak to Fire +40%','High speed & crits; hits can Daze.'],
 vinyl:['Austin Street','Weak to Reels/Sound','Spinning LP; may Sleep or Confuse.'],
 gargoyle:['Station Square','Weak to Spark/Sound','Stone skin blocks 40% physical hits.'],
 bistro:['Austin Street','Weak to Fire/Ice','Sticky frosting skips a turn! Use Thaw.'],
 headliner:['FH Stadium','Boss 6 / Note 9','Riff Break stops Stadium Feedback!'],
 gyro:['Ditmars Blvd','Weak to Ice +30%','Ultra fast; snags snacks & may Daze.'],
 reelghost:['Moving Image','Weak to Wind/Sound','Haunted 35mm reel; Sleep or SP drain.'],
 piano:['Steinway St','Weak to Fire +40%','Thunderous chords may Paralyze.'],
 amphora:['30th Avenue','Weak to Spark/Wind','Ceramic armor cuts physical 40%.'],
 riveter:['Astoria Park','Weak to Spark/Ice','Heavy iron girder hits can Daze.'],
 hellgate:['Hell Gate Bridge','Boss 7 / Note 10','Gale Counter cancels Hell Gate Surge!'],
 dumpling:['Roosevelt Ave','Weak to Ice +30%','Steaming hot & super fast!'],
 boba:['New World Mall','Weak to Fire +40%','Sticky pearls skip a turn! Use Thaw.'],
 homerun:['Citi Field','Weak to Spark/Ice','Power hits can Daze. Guard big swings!'],
 neonsign:['Main Street','Weak to Wind/Sound','Resists Volts; drains SP & may Shock.'],
 fairdroid:['NY Pavilion','Weak to Spark/Fire','Chrome armor blocks 40% physical hits.'],
 unisphere:['Flushing Meadows','Final Boss / Note 11','Gale Counter or Riff Break cancels Convergence!']
};
function logSightings(foes){
 P.seen??=[];
 for(const f of foes)if(f?.kind&&!P.seen.includes(f.kind))P.seen.push(f.kind)
}
function guideProgress(){
 const beaten=new Set(),seen=new Set(P.seen||[]);
 for(const id of P.beaten||[]){
  if(bestiary[id]){beaten.add(id);seen.add(id)}
 }
 for(const e of wild){
  if(won(e.id)){
   for(const k of [e.kind,e.partner,e.third])if(k){beaten.add(k);seen.add(k)}
  }
 }
 return {beaten,seen}
}
let bestiaryTab=0,bestiaryOrigin='world';
function defaultBestiaryTab(){
 if(inFlushing())return 7;
 if(inAstoria())return 6;
 if(inHills())return 5;
 if(inForest())return 4;
 if(inRockaway())return 3;
 if(inMarket())return 2;
 if(inRefuge()||inChannel())return 1;
 return 0
}
function setBestiaryTab(n){
 bestiaryTab=clamp(n,0,guideChapters.length-1);
 selected=0;inputList=[];buttons=[];sfx('tap');
 const ch=guideChapters[bestiaryTab];
 announce('Bestiary. '+ch.title+'. '+ch.kinds.length+' entries.')
}
function openBestiary(){
 if(mode!=='bestiary')bestiaryOrigin=mode;
 bestiaryTab=defaultBestiaryTab();
 openUI('bestiary');
 const {beaten}=guideProgress();
 announce('Bestiary. '+beaten.size+' of '+guideTotal+' beaten. '+guideChapters[bestiaryTab].title+'. Use arrows to browse, 1 to 8 to switch chapters.')
}
function closeBestiary(){
 buttons=[];inputList=[];
 if(bestiaryOrigin==='journal'){mode='journal';selected=0;announce('Journal');return}
 if(bestiaryOrigin==='menu'){mode='menu';selected=0;announce('Game menu');return}
 roam()
}
function selectPage(i){
 const kinds=guideChapters[bestiaryTab].kinds;
 if(i<0||i>=kinds.length)return;
 selected=i;sfx('tap');
 const kind=kinds[i],{beaten,seen}=guideProgress();
 if(!seen.has(kind))announce('Unknown foe in '+guideChapters[bestiaryTab].title+'.');
 else{
  const [name,hp,pow,xp,cash]=bestiary[kind],[,weak,tip]=guideMeta[kind]||['','',''];
  announce(name+'. '+(beaten.has(kind)?'Beaten. ':'Seen. ')+'HP '+hp+', Power '+pow+', Speed '+foeSpeed[kind]+'. '+weak+'. '+tip)
 }
}
