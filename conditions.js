'use strict';
// Medicines and persistent conditions are optional on older saves.
// Sleep and Daze only exist in the current encounter.
const ailments={
 poison:{name:'Poison',color:'#d49aff',effect:'Lose 2 HP per turn. Can knock you out.',help:'Use an antidote. Walking costs HP too.'},
 cold:{name:'Cold',color:ICE,effect:'Lose 1 HP per turn. Stops at 1 HP.',help:'Use cold medicine. Walking costs HP too.'},
 sleep:{name:'Sleep',color:'#f5c1ff',effect:'Sleep through 2 or 3 turns.',help:'You wake up on your own.'},
 paralysis:{name:'Paralysis',color:GOLD,effect:'25% chance to miss an action.',help:'Use a nerve tonic. Medicine always works.'},
 daze:{name:'Daze',color:ROSE,effect:'Your next hit loses 25% power.',help:'Use Guard to clear Daze and boost.'}
};
const remedies=[
 {name:'Antidote',kind:'poison',price:3,notice:'Poisoned! Use an antidote.',relief:'The antidote cleared the poison!'},
 {name:'Cold medicine',kind:'cold',price:2,notice:'Caught a cold! Use cold medicine.',relief:'Your cold cleared up!'},
 {name:'Nerve tonic',kind:'paralysis',price:4,notice:'Paralyzed! Use a nerve tonic.',relief:'Nerve tonic! You can move again.'}
];
const medCount=i=>P.meds?.[i]||0;
const sick=k=>!!P.conditions?.[k];
const activeConditions=(b=null)=>Object.keys(ailments).filter(k=>k==='sleep'?b?.sleep>0:k==='daze'?b?.dazed:sick(k));
function cureError(i){
 const {kind}=remedies[i];
 if(!sick(kind))return 'No '+ailments[kind].name.toLowerCase()+' to cure.';
 if(!medCount(i))return 'None left. Visit Walgreens on the map.';
 return ''
}
function cure(i){
 const error=cureError(i);if(error)return error;
 P.meds[i]--;removeCondition(remedies[i].kind);
 sfx('item');return ''
}
function removeCondition(kind){
 delete P.conditions[kind];
 if(!sick('poison')&&!sick('cold'))delete P.sickDistance
}
function gearBlocks(b,kind){
 const guard=protection(kind);
 if(!guard)return false;
 b.note=guard.name+' blocked '+ailments[kind].name+'!';
 return true
}
function clearConditions(){delete P.conditions;delete P.sickDistance}
function healthLoss(walking){
 const poison=sick('poison')?(walking?1:2):0;
 const cold=sick('cold')&&P.hp>1?1:0;
 const lost=min(P.hp,cold+poison);
 if(!lost)return '';
 P.hp-=lost;
 return (cold&&poison?'Poison and cold':poison?'Poison':'Cold')+'  -'+lost+' HP'
}
function checkSteps(distance){
 if(!sick('poison')&&!sick('cold'))return;
 P.sickDistance=(P.sickDistance||0)+distance;
 if(P.sickDistance<128)return;
 P.sickDistance-=128;
 const line=healthLoss(true);
 if(!P.hp){halt();defeated();return}
 if(line){notify(line);tone(49,0,.14,.12,'triangle',-7)}
}
// Street attacks sometimes inflict an ailment. Big moves guarantee an
// attempt. Guard, a dodge, or a successful Luck roll still prevents it.
const afflictions={
 neonsign:['paralysis',42,'High-voltage neon buzz!'],unisphere:['paralysis',30,'Orbital static pulse!'],
 reelghost:['sleep',40,'Hypnotic 35mm loop!'],piano:['paralysis',40,'Thunderous Steinway chord!'],hellgate:['paralysis',32,'High-voltage bridge arc!'],
 espresso:['paralysis',38,'Caffeine jitters!'],vinyl:['sleep',38,'Hypnotic B-side!'],headliner:['paralysis',28,'Static feedback!'],
 shroom:['sleep',40,'Spore cloud!'],owl:['paralysis',35,'Piercing hoot!'],carousel:['cold',25,'Night wind off the canopy!'],
 urchin:['poison',50,'Toxic sea spines!'],kraken:['cold',30,'Freezing Atlantic spray!'],
 snow:['cold',65,'Freezer burn!'],milk:['poison',40,'Expired dairy!'],
 goose:['sleep',25,'The minutes go on for hours.'],eel:['paralysis',33,'A static shock!'],
 wasp:['poison',55,'A parting sting!'],
 raccoon:['poison',40,'Dumpster fumes!'],clam:['poison',35,'A suspicious pearl!'],
 hydrant:['cold',45,'Soaked socks!'],train:['cold',15,'An icy draft!'],
 bagel:['sleep',30,'Carb coma!'],case:['sleep',25,'Jet lag!'],radio:['sleep',20,'A lullaby!'],
 meter:['paralysis',35,'Static shock!'],cart:['paralysis',25,'A wheel locks up!'],crab:['paralysis',20,'Pinched a nerve!']
};
function tryCondition(b,big,enemyKind=b.kind){
 const source=afflictions[enemyKind];if(!source)return false;
 const [kind,odds,line]=source;
 if(sick(kind)||kind===b.cured||kind==='sleep'&&b.slept||!big&&!chance(odds))return false;
 if(gearBlocks(b,kind))return true;
 const name=ailments[kind].name;
 if(chance(b.stats.luck))b.note='Lucky! Resisted '+name+'.';
 else{b.nextCondition=kind;b.note=line+'  '+name+'!'}
 return true
}
function applyCondition(b){
 const kind=b.nextCondition;if(!kind)return;
 b.nextCondition=null;
 if(kind==='sleep'){
  b.slept=true;b.sleep=int(2,3)
 }else{
  P.conditions??={};P.conditions[kind]=true
 }
}
function missTurn(b,asleep){
 b.phase='miss';b.pending=null;b.guarding=false;b.pet=false;b.enemyLeads=true;
 b.cured=null;sub='';selected=0;inputList=[];b.next=time+.89;
 const sleep=P.hp?b.sleep:b.rosaSleep;
 b.line=asleep?(P.hp?'Fast asleep... Lost a turn.':'Rosa slept through her turn.'):'Paralyzed! Could not move.';
 b.note=asleep?(sleep===1?'Waking up after this turn.':sleep+' turns of sleep left.'):'A nerve tonic cures paralysis.';
 announce(b.line+' '+b.note);chime(asleep?[60,55,48]:[61,61,49],.11)
}
function nextRound(b){
 if(b.grumpy)b.grumpy--;
 if(b.growl)b.growl--;
 b.turn++;b.phase='choose';b.cured=null;
 if(b.nextDaze){b.dazed=true;b.nextDaze=false}
 const woke=b.sleep>0&&--b.sleep===0;
 if(woke){b.line='Brendan woke up!';chime([60,65,72])}
 const added=b.nextCondition;
 applyCondition(b);
 for(const f of b.foes)if(f.chill&&f.chilledOn!==b.turn-1)f.chill--;
 b.stuck=b.syrup||[];b.syrup=[];
 if(b.stuck.length)b.line=b.stuck.join(' and ')+' stuck in syrup!';
 if(b.sleep||!P.hp||glued(b,'Brendan')){
  if(pupUp()&&!glued(b,'Chumley')){planForChumley(b,null);return}
  if(canPlanRosa(b)){planRosa(b,null);return}
  if(canPlanNick(b)){planNick(b,null);return}
  if(canPlanAnna(b)){planAnna(b,null);return}
  if(canPlanDimitri(b)){planDimitri(b,null);return}
  if(b.stuck.length){b.phase='miss';b.next=time+.85;b.note='Syrup wears off next turn.';announce(b.line);return}
  missTurn(b,true);return
 }
 if(added)b.line=remedies.find(r=>r.kind===added).notice;
 const signal=b.kind==='tug'?tugBell(b):'';
 const warn=(signal||(danger()?'Big move next. ':''))+(b.dazed?'Dazed. Next hit loses 25% power. ':'');
 announce((added||woke?b.line+' ':'')+(warn?warn+(signal?'':'Use Guard.'):'Choose an action.'))
}
let defeatSummary;
function defeated(){
 if(mode==='lose'||P.hp>0)return;
 mode='lose';sfx('lose');lock=time+.36;selected=0;inputList=[];buttons=[];
 // Walking with poison can knock Brendan out while Chumley is still up.
 const partyDown=partyOut();
 const lost=partyDown?floor(P.money/2):0;
 P.money-=lost;
 const reason=!battle||battle.phase==='drain'?'Poison knocked Brendan out!':'The whole party went down!';
 if(battle){P.bag=battle.before.bag;P.meds=battle.before.meds}
 clearConditions();
 // Save the same recovery that the button applies. A reload here must
 // land at the destination with the cash penalty already paid.
 const recovery={};
 heal(recovery);
 if(partyDown){
  recovery.chumley={...pup(),hp:dogMax()};
  if(P.nick){recovery.nick={...P.nick};restNick(recovery.nick)}
  if(P.rosa){recovery.rosa={...P.rosa};restRosa(recovery.rosa)}
  if(P.anna){recovery.anna={...P.anna};restAnna(recovery.anna)}
  if(P.dimitri){recovery.dimitri={...P.dimitri};restDimitri(recovery.dimitri)}
  Object.assign(recovery,{x:brendanHome.x,y:brendanHome.y+18,face:0,wokeAtHome:true})
 }
 defeatSummary={partyDown,lost,reason,recovery};
 save({...P,...recovery});
 const cash=lost?'You lost $'+lost+'. ':'No cash lost. ';
 announce(reason+' '+cash+'You have $'+P.money+' left. '+(partyDown?'Wake up at home with everyone fully rested.':'Recover to continue.'))
}
