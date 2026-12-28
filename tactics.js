'use strict';
// Each boss changes its pattern once, between actions. The first new
// move always waits for a fresh command menu so the party can react.
const phaseData={
 unisphere:{title:"World's Fair Overdrive",line:'The Unisphere rings spin at blinding speed!',tip:'Gale Counter or Riff Break cancels Convergence! Ice Lock halves it.',speed:138,move:'Planetary Convergence'},
 hellgate:{title:'Red Arch Overdrive',line:'The Hell Gate arch surges with lightning!',tip:'Dimitri Gale Counter cancels Hell Gate Surge! Riff Break halves it.',speed:124,move:'Hell Gate Surge'},
 headliner:{title:'Encore Overload',line:'Forest Hills Stadium goes to eleven!',tip:'Riff Break cancels Stadium Feedback! Ice Lock halves it.',speed:102,move:'Stadium Feedback'},
 carousel:{title:'Final Lap',line:'The 1903 band organ hits overdrive!',tip:'Riff Break stops Merry-Go-Roundhouse! Ice Lock softens it.',speed:88,move:'Merry-Go-Roundhouse'},
 kraken:{title:'High Tide',line:'King Tide raises the Atlantic surf!',tip:'Ice Lock freezes Tidal Surge! Big Bark halves it.',speed:82,move:'Tidal Surge'},
 king:{title:'Double Shift',line:'Lane 13 clocks in for another shift!',tip:'Ice Lock jams the scanner. Guard too!',speed:58,move:'Red Scan'},
 tug:{title:'Full Steam',line:'The wheelhouse splits wide open!',tip:'Big Bark stops the Ghost Wake!',speed:39,move:'Ghost Wake'},
 gull:{title:'Extra Cheese',line:'The Slice King ordered a second pie!',tip:'He gets 8 HP and dives faster.',speed:12,move:'Crust Dive'},
 crab:{title:'Lockdown',line:'The kitchen timer goes off!',tip:'Shell up! Use Lab Spark or Big Bark.',speed:12,move:'Double Pinch'},
 radio:{title:'Dead Air',line:'Radio Free Queens goes off the air.',tip:'Guard the signal or lose up to 4 SP.',speed:18,move:'Feedback'},
 train:{title:'Express Service',line:'This train is now running express.',tip:'Express Rush hits both. Guard and Stay!',speed:32,move:'Express Rush'},
 osprey:{title:'Tailwind',line:'The captain has turned off gravity.',tip:'Airborne! Use Lab Spark or Big Bark.',speed:28,move:'Power Dive'},
 beacon:{title:'High Beam',line:'The stolen light is fighting back!',tip:'Guard the flash to avoid Daze.',speed:24,move:'Beacon Flash'}
};
function makeFoe(kind,slot,beacon=false){
 const [name,hp,pow,xp,cash]=bestiary[kind],key=beacon?'beacon':kind;
 const maxHP=beacon?246:slot?partnerHP(hp):hp;
 return {kind,name,hp:maxHP,max:maxHP,pow,xp,cash,slot,speed:foeSpeed[kind],hit:-10,
  boss:phaseData[key]?key:null,bigOn:['ball','fare'].includes(kind)?2:0,effects:{}}
}
const powerFactor=boss=>boss?1.25:1.2;
const airborne=(b,f)=>f.kind==='osprey'&&!b.opening&&(f.second?bigMove(b,f):b.turn===2);
const willSolo=(b,f)=>f.kind==='bass'&&!b.opening&&!b.soloThrough&&living(b).length>1&&!bigMove(b,f);
const boosted=(b,f)=>f.kind!=='bass'&&b.turn<=b.soloThrough&&living(b).some(e=>e.kind==='bass');
const noWake=b=>living(b).length>1&&living(b).some(f=>f.kind==='buoy');
const noWakeHint='No Wake Zone! Focus on the buoy.';
const electricScale=f=>f.kind==='eel'||f.kind==='neonsign'?.4:1;
const areaScale=b=>noWake(b)?.3:1;
const scaledHit=(d,scale)=>max(1,round(d*scale));
const calling=(b,f)=>f.kind==='goose'&&!b.called&&!b.opening&&living(b).length<3;
function bossChange(b){
 const f=living(b).find(e=>e.boss&&!e.second&&e.hp*2<=e.max);
 if(!f)return false;
 const data=phaseData[f.boss];
 f.second=true;f.speed=data.speed;f.specialAt=b.turn+1;
 f.period=['train','tug','king','kraken','carousel','headliner','hellgate','unisphere'].includes(f.boss)?2:3;
 if(f.kind==='gull')f.hp=min(f.max,f.hp+8);
 if(f.kind==='osprey')f.tailwind=true;
 b.phase='shift';b.shiftAt=time;b.acting=f;b.line=data.line;b.note=data.tip;
 b.next=time+1.95;announce(data.title+'. '+b.line+' '+b.note);
 chime(f.kind==='train'?[53,60,65,72]:[64,60,53,57],.11);
 return true
}
function callDeputy(b){
 // Reuse a vacated lane, but never mutate a KO that a queued action
 // still points to. The deputy acts next round and cannot summon again.
 let slot=b.foes.findIndex(e=>!e.hp);
 if(slot<0)slot=b.foes.length;
 if(slot>=3)return;
 const guest=makeFoe('goose',slot);
 guest.name='Deputy Goose';guest.hp=guest.max=round(bestiary.goose[1]*.5);
 guest.xp=guest.cash=0;guest.arrival=time;
 guest.bigOn=[0,2,1].find(n=>!living(b).some(e=>e.bigOn===n));
 b.foes[slot]=guest;b.called=true;b.splitAim=true;b.specialAt=time;b.trick='call';
 b.line='Civic Goose calls a special meeting!';
 b.note='Deputy Goose seconded the motion.';
 chime([55,60,55,67],.08)
}
function playSolo(b){
 b.soloThrough=b.turn+2;b.specialAt=time;b.trick='solo';
 b.line='Bass Solo cranks the amp to eleven!';
 b.note='Allies hit 30% harder for 3 rounds.';
 chime([43,50,55,58,62,67],.07)
}
// Never spend a point promised to a slower party member's pending move.
function siphon(b,who,limit){
 const dimitri=who==='Dimitri',anna=who==='Anna',nick=who==='Nicholas',rosa=who==='Rosa',r=dimitri?P.dimitri:anna?P.anna:nick?P.nick:rosa?P.rosa:P,s=dimitri?b.dimitriStats:anna?b.annaStats:nick?b.nickStats:rosa?b.rosaStats:b.stats;
 const cost=max(0,(dimitri?b.dimitriAction:anna?b.annaAction:nick?b.nickAction:rosa?b.rosaAction:b.pending)?.cost||0);
 const lost=min(limit,max(0,r.sp-cost));
 if(!lost)return;
 if(chance(s.luck)){if(!b.note)b.note='Lucky! Kept your SP.';return}
 r.sp-=lost;
 b.note=who+' lost '+lost+' SP!';b.specialAt=time;b.trick='drain'
}
function takeSnack(b){
 if(b.stolen!=null)return;
 const picks=food.map((_,i)=>i).filter(i=>P.bag[i]>0);
 if(!picks.length)return;
 const i=b.stolen=picks[int(0,picks.length-1)];
 P.bag[i]--;b.note='Stole '+food[i][0]+'! Win it back.';
 b.specialAt=time;b.trick='theft';chime([74,69,62],.055)
}
function onEnemyHit(b,f,aim,big){
 if(b.opening||!b.lunge)return;
 const dog=aim==='Chumley',rosa=aim==='Rosa',nick=aim==='Nicholas',anna=aim==='Anna',dimitri=aim==='Dimitri';
 if(dog?b.dogGuard||b.dogStay:dimitri?b.dimitriGuard:anna?b.annaGuard:nick?b.nickGuard:rosa?b.rosaGuard:b.guarding)return;
 if((f.kind==='waffle'||f.kind==='bistro'||f.kind==='boba')&&(dog?pupUp():dimitri?dimitriUp():anna?annaUp():nick?nickUpActive():rosa?rosaUp():P.hp)){syrupHit(b,f,aim,big);return}
 if(f.kind==='squirrel'||f.kind==='pelican'||f.kind==='coyote'||f.kind==='gyro'){takeSnack(b);return}
 if(dog||!(dimitri?dimitriUp():anna?annaUp():nick?nickUpActive():rosa?rosaUp():P.hp))return;
 if(f.kind==='neonsign'&&big)siphon(b,aim,9);
 if(f.kind==='reelghost'&&big)siphon(b,aim,8);
 if(f.kind==='espresso'&&big)siphon(b,aim,6);
 if(f.kind==='cobra'&&big)siphon(b,aim,7);
 if(f.kind==='eel')siphon(b,aim,big?5:3);
 if(f.kind==='radio'&&f.second&&big)siphon(b,aim,4)
}
function expressRush(b,f){
 // The train runs through both lanes. Guard Dog can intercept the
 // entire rush. Staying out of its path works while Brendan is up.
 b.lunge=true;b.specialAt=time;b.trick='express';
 const hits=[],base=foeDamage(b,f,true);
 if(P.hp&&(!pup().hp||!b.dogGuard)){
  let d=max(1,round(base*(1-b.stats.defense/100)*(b.guarding?.2:1)));
  if(d>=P.hp&&!b.heldOn&&chance(hangOnRate(b.stats))){b.heldOn=true;d=P.hp-1}
  d=min(d,P.hp);P.hp-=d;b.hurt=time;
  hits.push('Brendan -'+d)
 }
 if(pup().hp&&(!b.dogStay||!hits.length)){
  const old=pup().hp;hitChumley(b,base*.75);
  hits.push('Chumley -'+(old-pup().hp))
 }
 b.lunge=true;b.line='Express Rush! Stand clear!';b.note=hits.join('   /   ');
 tone(41,0,.43,.14,'sawtooth',-16);tone(66,.12,.34,.09,'triangle',-14)
}
function tacticHint(b){
 if(b.kind==='unisphere')return b.foes[0].second?'Gale Counter or Riff Break cancels Convergence!':'Final Boss! Weak to Spark, Wind & Sound. Guard Orbital Slam.';
 if(living(b).some(f=>f.kind==='fairdroid'))return 'Chrome armor cuts physical 40%. Try Spark or Fire!';
 if(living(b).some(f=>f.kind==='boba'))return 'Sticky boba skips a turn! Guard or use Thaw.';
 if(b.kind==='hellgate')return b.foes[0].second?'Gale Counter cancels Hell Gate Surge! Weak to Wind/Spark.':'Weak to Wind and Lab Spark! Guard Crimson Rivet Slam.';
 if(living(b).some(f=>f.kind==='amphora'))return 'Ceramic armor cuts physical 40%. Try Wind or Spark!';
 if(living(b).some(f=>f.kind==='piano'))return 'Fire torches Steinway Phantom (+40%)!';
 if(b.kind==='headliner')return b.foes[0].second?'Riff Break stops Stadium Feedback! Weak to Sound/Volts.':'Weak to Sound and Lab Spark! Guard Soundcheck Slam.';
 if(living(b).some(f=>f.kind==='gargoyle'))return 'Stone skin blocks 40% physical hits. Try Spark or Sound!';
 if(living(b).some(f=>f.kind==='bistro'))return 'Sticky frosting skips a turn! Guard or use Thaw.';
 if(b.kind==='carousel')return b.foes[0].second?'Riff Break stops Merry-Go-Roundhouse! Weak to Sound/Volts.':'Weak to Sound and Lab Spark! Guard Stampede.';
 if(living(b).some(f=>f.kind==='stump'))return 'Thick oak bark blocks 40% physical hits. Try Fire!';
 if(b.kind==='kraken')return b.foes[0].second?'Ice Lock freezes Tidal Surge! Weak to Lab Spark.':'Weak to Lab Spark! Guard Riptide Slam.';
 if(living(b).some(f=>f.kind==='urchin'))return 'Spines block half physical hits. Try Ice!';
 if(living(b).some(f=>f.kind==='bucket'))return 'Fire melts Sandcastle Knight (+40%).';
 if(b.kind==='king')return 'Ice Lock jams Red Scan in phase two.';
 if(living(b).some(f=>f.kind==='waffle'))return 'Syrup costs one turn. Guard to block!';
 if(living(b).some(f=>f.kind==='snow'))return 'Freezer burn! Try fire damage.';
 if(b.kind==='tug')return b.foes[0].second?'Save Pep to bark over the foghorn!':'Hull blocks 40%. Fire and volts work.';
 const foes=living(b);
 if(foes.some(f=>airborne(b,f)))return 'Airborne! Lab Spark and Big Bark hit.';
 if(foes.some(f=>f.kind==='crab'&&f.second))return 'Shell up! Lab Spark and Big Bark hit.';
 if(noWake(b))return noWakeHint;
 if(foes.some(f=>calling(b,f)))return 'A goose can call for backup!';
 if(foes.some(f=>boosted(b,f)))return 'KO Bass Solo to silence the amp.';
 if(foes.some(f=>willSolo(b,f)))return 'Bass Solo can power up its allies.';
 if(foes.some(f=>f.kind==='eel'))return 'Resists volts. Guard against SP loss.';
 if(b.stolen!=null)return 'Win to recover '+food[b.stolen][0]+'.';
 return ''
}
function tacticMoveHint(b,name,tip){
 if(['Gale Counter','Riff Break'].includes(name)&&unisphereDue(b))return 'Goes first. Cancels Planetary Convergence!';
 if(['Ice Lock','Big Bark'].includes(name)&&unisphereDue(b))return 'Goes first. Cuts Planetary Convergence in half!';
 if(name==='Gale Counter'&&hellGateDue(b))return 'Goes first. Cancels Hell Gate Surge!';
 if(['Riff Break','Ice Lock','Big Bark'].includes(name)&&hellGateDue(b))return 'Goes first. Cuts Hell Gate Surge in half!';
 if(name==='Riff Break'&&headlinerDue(b))return 'Goes first. Cancels Stadium Feedback!';
 if(['Ice Lock','Big Bark'].includes(name)&&headlinerDue(b))return 'Goes first. Cuts Stadium Feedback in half!';
 if(name==='Riff Break'&&carouselDue(b))return 'Goes first. Cancels Merry-Go-Roundhouse!';
 if(['Ice Lock','Big Bark'].includes(name)&&carouselDue(b))return 'Goes first. Cuts Merry-Go-Roundhouse in half!';
 if(name==='Ice Lock'&&tideDue(b))return 'Goes first. Freezes Tidal Surge solid!';
 if(name==='Big Bark'&&tideDue(b))return 'Goes first. Splits Tidal Surge in half!';
 if(name==='Ice Lock'&&scanDue(b))return 'Goes first. Stops Red Scan for all!';
 if(['Cinder','Heat Wave','Fireball','Sunburst'].includes(name)&&living(b).some(f=>['snow','broc','bucket','stag','stump','viper','bistro','piano','boba','fairdroid'].includes(f.kind)))return 'Fire deals 40% more to this foe!';
 if(b.kind==='tug'){
  if(name==='Big Bark'&&wakeDue(b))return 'Goes first. Cancels Ghost Wake!';
  if(physicalSkill(name))return 'Armored hull takes 40% less damage.'
 }
 if(noWake(b)&&['Static Storm','Heat Wave','Big Bark','Blizzard','Amp Blast','Cyclone Spin'].includes(name))return 'No Wake Zone cuts area damage by 70%.';
 if(boltSkill(name)&&living(b).some(f=>f.kind==='eel'||f.kind==='neonsign'))return 'Surge Eel takes 60% less electric damage.';
 if(physicalSkill(name)&&living(b).some(f=>airborne(b,f)))return 'Out of reach! Use Lab Spark or Bark.';
 return tip
}
