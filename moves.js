'use strict';
// Read the level directly from each XP curve. No unlock bits to migrate or lose.
const moveLevels=[
 {lv:8,hero:['Lab Spark II','Stronger bolt. 65% paralysis chance.',8],dog:['Growl','All foes deal 25% less for 2 rounds.',2]},
 {lv:10,hero:['Triple Feature','Three reels. Focus or split. KO +1 SP.',6],dog:['Zoomies','Dash first for a heavy physical hit.',2]},
 {lv:12,hero:['Static Storm','Zap all foes. Each may be paralyzed.',13],dog:['Intimidating Bark','Confuse every foe for one move.',4]},
 {lv:15,hero:['Grand Finale','Big hit. Extra at half HP. Once a fight.',14],dog:['Grumpy Old Man','ATK +50%, damage halved. 3 rounds.',3]}
];
const moveRole=dog=>dog?'dog':'hero';
const learnedMoves=(dog,lv=dog?dogLevel():level(),since=0)=>moveLevels
 .filter(m=>m.lv>since&&m.lv<=lv).map(m=>m[moveRole(dog)]);
const movieSkill=cmd=>cmd==='Double Feature'||cmd==='Triple Feature';
const boltSkill=cmd=>cmd==='Lab Spark'||cmd==='Lab Spark II'||cmd==='Static Storm';
const physicalSkill=cmd=>['Attack','Bite','Pounce','Zoomies','Kick','Strike','Strum','Staff Strike'].includes(cmd);
const quickPup=cmd=>cmd==='Big Bark'&&(wakeDue(battle)||tideDue(battle)||carouselDue(battle)||headlinerDue(battle)||hellGateDue(battle)||unisphereDue(battle))||['Stay','Guard Dog','Good Boy','Run','Growl','Zoomies','Grumpy Old Man'].includes(cmd);
const dogPower=b=>b.grumpy?{...b.dogStats,attack:round(b.dogStats.attack*1.5)}:b.dogStats;
function heroSkills(b=null){
 const weak=b&&living(b).some(sparkWeak);
 const sleep=b?(b.id.startsWith('wild')?'Sleep for 2 turns. Hits wake.':'Sleep for 1 turn. Hits wake.'):'Sleep for 2 turns, or 1 against bosses.';
 return [
  ['Double Feature','Two reels. May confuse. KO +1 SP.',3],
  ['Lab Spark',weak?'Extra damage! May paralyze.':'May paralyze for 3 turns.',5],
  P.read?['Rewind','Restore 24 HP. Goes first.',4]:['???','Find a recording at the library.',999],
  ['Bay Mist','Poison. -5 HP per move for 3 moves.',3],
  ['Lullaby',sleep,3],...learnedMoves(false)
 ]
}
function moveCost(cost,dog){
 return cost===undefined||cost===999?'':(cost<0?'+'+(-cost):cost)+(dog?' Pep':' SP')
}
function moveDescription(move,dog){
 const [name,tip,cost]=move;
 return [name,moveCost(cost,dog),tip].filter(Boolean).join('. ')
}
function learnedInBattle(b){
 return [false,true].flatMap(dog=>learnedMoves(dog,dog?dogLevel():level(),dog?b.oldDogLv:b.oldLv)
  .map(([name])=>({dog,name,owner:dog?'Chumley':'Brendan'})))
}
const lowEnergy=b=>b.pickingDimitri?'Low SP. Try Zephyr Slash or Wind Stance.':b.pickingAnna?'Low SP. Try Power Chord or Soundcheck.':b.pickingNick?'Low SP. Try Flurry or Snow Fort.':b.pickingRosa?'Low SP. Use Cinder or Fire Wall.':b.pickingPup?'Low Pep. Try Pounce, Guard Dog or Stay.':'Low SP. Attack or guard to recover.';
function moveUnavailable(b,cmd,cost){
 if(b.pickingDimitri){
  if(cmd==='East River Tempest'&&b.tempestUsed)return 'Already used East River Tempest this fight.';
  return cost>P.dimitri.sp?lowEnergy(b):''
 }
 if(b.pickingAnna){
  if(cmd==='Guitar Solo'&&b.soloUsed)return 'Already played Guitar Solo this fight.';
  return cost>P.anna.sp?lowEnergy(b):''
 }
 if(b.pickingNick){
  if(cmd==='Avalanche'&&b.avalancheUsed)return 'Already used Avalanche this fight.';
  return cost>P.nick.sp?lowEnergy(b):''
 }
 if(b.pickingRosa){
  if(cmd==='Sunburst'&&b.sunUsed)return 'Already cast Sunburst this fight.';
  if(cmd==='Kindle'&&P.hp===hpMax()&&P.rosa.hp===rosaMax())return 'Both already have full HP.';
  return cost>P.rosa.sp?lowEnergy(b):''
 }
 if(cmd==='???')return 'Find a recording at the library.';
 if(cmd==='Grand Finale'&&b.finaleUsed)return 'Already used Grand Finale this fight.';
 if(cmd==='Grumpy Old Man'&&b.grumpy)return 'Chumley is already grumpy!';
 if(cmd==='Growl'&&b.growl)return 'The foes are still intimidated.';
 if(cost>(b.pickingPup?b.pep:P.sp))return lowEnergy(b);
 if(cmd==='Rewind'&&P.hp===hpMax())return 'HP is already full.';
 if(cmd==='Good Boy'){
  const a=b.heroPlan,heal=a?.menu==='items'&&!a.forRosa?food[a.index][3]:a?.cmd==='Rewind'?24:0;
  if(P.hp===hpMax())return 'Brendan already has full HP.';
  if(P.hp+heal>=hpMax())return 'Brendan has enough healing queued.'
 }
 return ''
}
const movePicking=b=>b.phase==='choose'&&(sub==='skill'||(b.pickingPup||b.pickingRosa||b.pickingNick||b.pickingAnna||b.pickingDimitri)&&sub!=='aim');
const battleCols=n=>sub==='aim'?living(battle).length:sub==='items'&&n===9?3:n>=5?Math.ceil(n/2):2;
function bindBattleInputs(opts){
 inputList=opts.map((_,i)=>()=>battleAction(i));cols=battleCols(opts.length)
}
function tellMove(b,i){
 const move=battleChoices()[i];if(!move)return;
 const reason=moveUnavailable(b,move[0],move[2]);
 const [cmd,tip,cost]=move;
 announce(moveDescription([cmd,tacticMoveHint(b,cmd,tip),cost],b.pickingPup)+(reason?' '+reason:''))
}
