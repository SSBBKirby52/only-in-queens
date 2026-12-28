'use strict';
// Each entry is a combatant, so a KO can cancel a queued action without
// invalidating the other targets or changing their turn order.
const effectiveSpeed=f=>f.chill?floor(f.speed/2):f.speed;
function enemyOrder(b){
 return living(b).sort((a,c)=>effectiveSpeed(c)-effectiveSpeed(a))
}
function tickBattle(){
 const b=battle;
 if(!b||mode!=='battle'||b.phase==='choose'||time<b.next)return;
 switch(b.phase){
 case 'ambush':
  // Only the patrol leader gets a free hit.
  b.order=[b.foes[0]];break;
 case 'miss':
  queueParty(b);return;
 case 'drain':
  if(!partyOut())nextRound(b);else defeated();return;
 case 'poison':
  if(b.acting.hp){enemyMove(b,b.acting);return}
  break;
 case 'dimitri':
  if(b.gale&&!b.gale.landed){dimitriImpact(b);return}
  b.gale=null;b.dimitriCmd='';break;
 case 'anna':
  if(b.sound&&!b.sound.landed){annaImpact(b);return}
  b.sound=null;b.annaCmd='';break;
 case 'nick':
  if(b.ice&&!b.ice.landed){iceImpact(b);return}
  b.ice=null;b.iceCmd='';break;
 case 'rosa':
  if(b.fire&&!b.fire.landed){fireImpact(b);return}
  b.fire=null;b.fireCmd='';break;
 case 'hero':
  if(b.feature&&b.feature.played<b.feature.hits.length&&living(b).length){reelImpact(b);return}
  if(b.spark&&!b.spark.landed){sparkImpact(b);return}
  b.feature=null;b.spark=null;b.weaponHit=null;b.finaleAt=null;break
 }
 advanceOrder(b)
}
function advanceOrder(b){
 if(partyOut()){defeated();return}
 if(!living(b).length){victory();return}
 b.pet=false;b.acting=null;b.note='';b.trick='';
 if(bossChange(b))return;
 while(b.order.length){
  const actor=b.order.shift();
  if(actor==='dimitri'){
   const action=b.dimitriAction;b.dimitriAction=null;
   if(!dimitriUp())continue;
   dimitriMove(b,action);return
  }
  if(actor==='anna'){
   const action=b.annaAction;b.annaAction=null;
   if(!annaUp())continue;
   annaMove(b,action);return
  }
  if(actor==='nick'){
   const action=b.nickAction;b.nickAction=null;
   if(!nickUpActive())continue;
   iceMove(b,action);return
  }
  if(actor==='rosa'){
   const action=b.rosaAction;b.rosaAction=null;
   if(!rosaUp())continue;
   fireMove(b,action);return
  }
  if(actor==='pup'){
   const action=b.dogAction;b.dogAction=null;
   if(!pupUp())continue;
   dogMove(b,action);return
  }
  if(actor==='hero'){
   const action=b.pending;b.pending=null;
   if(!P.hp)continue;
   heroMove(b,action);return
  }
  if(!actor.hp)continue;
  if(consumeEffect(actor,'poison')){
   // Poison ticks before the foe acts and does not wake it.
   const lost=min(5,actor.hp);actor.hp-=lost;actor.damage='-'+lost;actor.hit=time;
   b.acting=actor;b.phase='poison';b.line=actor.name+' lost '+lost+' HP to poison!';
   b.note=!actor.hp?'Poison knocked it out!':actor.effects.poison?'':'The poison wore off.';
   announce(b.line+' '+b.note);b.next=time+.68;tone(48,0,.19,.12,'triangle',-10);return
  }
  enemyMove(b,actor);return
 }
 b.guarding=false;b.cured=null;b.dogGuard=false;b.dogStay=false;b.splitAim=living(b).length>1;
 if(b.opening){
  // The bonus move precedes round one. No extra poison or cold tick.
  const sneak=b.opening==='hero';
  b.opening='';b.phase='choose';b.line=sneak?'Sneak attack! Go again.':'Back on your feet! Choose an action.';
  b.rosaGuard=false;b.nickGuard=false;b.annaGuard=false;b.dimitriGuard=false;b.thaw=false;
  if(!P.hp&&pupUp())planForChumley(b,null);
  else if(!P.hp&&canPlanRosa(b))planRosa(b,null);
  else if(!P.hp&&canPlanNick(b))planNick(b,null);
  else if(!P.hp&&canPlanAnna(b))planAnna(b,null);
  else if(!P.hp&&canPlanDimitri(b))planDimitri(b,null);
  else announce(b.line);return
 }
 // Persistent player ailments tick once, however many opponents acted.
 const loss=P.hp&&healthLoss(false),fireLoss=rosaRound(b),iceLoss=iceRound(b),soundLoss=annaRound(b),windLoss=dimitriRound(b);
 const drain=loss||fireLoss||iceLoss||soundLoss||windLoss;
 if(drain){
  b.phase='drain';b.line=drain;b.next=time+.76;if(loss)b.hurt=time;
  b.note=loss?(fireLoss||(!P.hp?'Poison knocked Brendan out!':'Bag > Medicine for a cure.')):rosaUp()?'Rosa will recover after battle.':'Rosa needs food.';
  if(iceLoss)b.note=drain===iceLoss?'Nicholas   /   Poison':iceLoss;
  if(soundLoss)b.note=drain===soundLoss?'Anna   /   Ailment':soundLoss;
  if(windLoss)b.note=drain===windLoss?'Dimitri   /   Ailment':windLoss;
  announce(drain+' '+b.note);tone(47,0,.22,.15,'triangle',-10);return
 }
 nextRound(b)
}
function consumeEffect(f,k){
 if(!f.effects[k])return false;
 if(--f.effects[k]===0)delete f.effects[k];
 return true
}
const dazeOnFirst=['bass','case','radio','pigeon','ball','bucket','stag','viper','gyro'],dazeOnBig=['broc','buoy','train','radio','case','hydrant','cart','shark','bucket','stag','carousel','viper','gargoyle','headliner','gyro','riveter','hellgate','homerun','unisphere'];
const trainCharged=f=>f.kind==='train'&&f.second;
function foeDamage(b,f,big){
 let d=big?f.pow*2+3:f.pow+int(-1,1);
 if(trainCharged(f))d+=2;
 if((f.kind==='mantis'&&chance(40))||(f.kind==='viper'&&chance(25))){b.foeCrit=true;d=round(d*1.5)}
 if(f.kind==='osprey'&&big&&f.tailwind)d+=6;
 if(f.second&&big&&f.kind==='crab')d+=3;
 if(boosted(b,f))d*=1.3;
 if(b.growl)d*=.75;
 const count=living(b).length;
 return d*powerFactor(f.boss)*(count===3?.67:count===2?.75:1)
}
function enemyMove(b,f){
 const s=b.stats,big=bigMove(b,f),aim=enemyAim(b,f);
 const special=f.second&&big?phaseData[f.boss].move:'';
 b.acting=f;b.phase='enemy';b.note='';b.lunge=false;b.actionAt=time;b.foeCrit=false;b.trick='';
 let attacked=false;
 const paralyzed=consumeEffect(f,'paralysis');
 if(f.kind==='unisphere'&&special){
  unisphereAttack(b,f)
 }else if(f.kind==='hellgate'&&special){
  hellGateAttack(b,f)
 }else if(f.kind==='headliner'&&special){
  headlinerAttack(b,f)
 }else if(f.kind==='carousel'&&special){
  carouselAttack(b,f)
 }else if(f.kind==='kraken'&&special){
  krakenAttack(b,f)
 }else if(f.kind==='king'&&special){
  redScan(b,f)
 }else if(f.kind==='tug'&&big&&f.second&&b.barkTurn===b.turn){
  tugAttack(b,f)
 }else if(consumeEffect(f,'sleep')){
  b.line=f.name+' slept through its turn.';
  b.note=f.effects.sleep?'Still snoozing...':'Wide awake now!';chime([60,55],.12)
 }else if(paralyzed&&chance(50)){
  b.line=f.name+' is paralyzed!';b.note='Lost a turn.';chime([62,58,62],.07)
 }else if(consumeEffect(f,'confusion')){
  const target=living(b).find(t=>t!==f)||f,damage=f.pow+2;
  b.lunge=true;hitFoe(b,target,damage);
  b.line=f.name+' got confused!';
  b.note=(f===target?'It hit itself!':target.name+' took the hit!')+'  -'+damage+' HP';
  sfx('punch')
 }else if(calling(b,f)){
  callDeputy(b)
 }else if(willSolo(b,f)){
  playSolo(b)
 }else if(special&&f.kind==='tug'){
  tugAttack(b,f)
 }else if(special&&f.kind==='train'){
  expressRush(b,f)
 }else if(f.kind==='raccoon'&&!f.snacked&&f.hp<=f.max/2&&!big){
  f.snacked=true;f.hp+=6;b.line='Found a slice in the bin!  +6 HP';sfx('item')
 }else if(aim==='Dimitri'){
  attacked=b.lunge=true;hitDimitri(b,f,big)
 }else if(aim==='Anna'){
  attacked=b.lunge=true;hitAnna(b,f,big)
 }else if(aim==='Nicholas'){
  attacked=b.lunge=true;hitNick(b,f,big)
 }else if(aim==='Rosa'){
  attacked=b.lunge=true;hitRosa(b,f,big)
 }else if(aim==='Chumley'){
  attacked=b.lunge=true;hitChumley(b,foeDamage(b,f,big))
 }else if(!b.guarding&&chance(dodgeRate(s))){
  b.line='Quick feet! Brendan dodged the hit.';chime([67,74],.06)
 }else{
  attacked=b.lunge=true;
  let d=max(1,round(foeDamage(b,f,big)*(1-s.defense/100)*(b.guarding ? .2 : 1)));
  const hangOn=d>=P.hp&&!b.heldOn&&chance(hangOnRate(s));
  if(hangOn){b.heldOn=true;d=P.hp-1}
  P.hp=max(0,P.hp-d);b.hurt=time;
  const move=b.guarding?'Blocked most of it!':special?special+'!':bestiary[f.kind][big?7:6];
  b.line=hangOn?'Guts! Brendan hung on with 1 HP!':move+'  -'+d+' HP';
  if(P.hp&&!b.guarding&&!b.opening){
   if(f.kind==='fare'&&big){
    const fare=min(2,P.sp-(b.pending?.cost||0));
    if(fare&&chance(s.luck))b.note='Lucky! Kept your SP.';
    else if(fare){P.sp-=fare;b.note='Transfer fee!  -'+fare+' SP'}
   }else if(!b.nextCondition&&!b.nextDaze&&!tryCondition(b,big,f.kind)&&!b.dazed&&
    ((b.turn===1&&dazeOnFirst.includes(f.kind))||
     (big&&dazeOnBig.includes(f.kind)))&&!gearBlocks(b,'daze')){
    if(chance(s.luck))b.note='Lucky! Resisted Daze.';
    else{b.nextDaze=true;b.note='Dazed! Guard next turn to clear it.'}
   }
  }
  tone(big?58:48,0,.3,.19,'triangle',-24);if(big)tone(40,.08,.34,.17,'sawtooth',-25);
  if(hangOn)chime([55,67,74,79],.085)
 }
 if(attacked&&b.lunge){
  onEnemyHit(b,f,aim,big);
  if(special&&aim!=='Brendan'&&!b.note)b.note=special+'!'
 }
 if(b.foeCrit){
  if(!b.note)b.note='Critical hit! The review is in.';
  if(b.lunge){tone(89,0,.18,.14,'triangle',-24);tone(82,.08,.17,.12,'triangle',-24)}
 }
 if(f.kind==='tug'&&!f.second&&big&&attacked&&b.lunge){
  tugAttack(b,f);
  if(aim!=='Brendan'&&!b.note)b.note='Anchor Drop!'
 }
 if(f.kind==='osprey'&&big&&attacked&&b.lunge){
  b.diveAt=time;chime([91,84,79,72],.05);
  if(!b.note)b.note=f.tailwind?'Final approach! A tailwind adds 6.':'Captain Osprey swoops in!'
 }
 announce((b.line.startsWith(f.name)?'':f.name+'. ')+b.line+' '+b.note);
 b.next=time+(b.trick?1.37:b.note||b.heldOn&&P.hp===1 ? 1.12 : b.pending||b.order.length ? .85 : .61)
}
