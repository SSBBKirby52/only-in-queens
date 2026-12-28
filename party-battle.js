'use strict';
// Plan both turns before spending any items, SP or Pep. An empty hero plan
// means Brendan is asleep or out and Chumley is choosing on his own.
function planForChumley(b,heroPlan){
 b.pickingPup=true;b.heroPlan=heroPlan;b.choiceError='';
 sub='';selected=0;inputList=[];buttons=[];
 announce(pupPrompt(b)+'. '+pup().hp+' HP, '+b.pep+' Pep. Choose a move. Bite costs no Pep.')
}
function pupPrompt(b){
 if(glued(b,'Brendan'))return 'Brendan is stuck! Chumley is up.';
 if(!P.hp)return 'Brendan is down! Chumley can help.';
 if(b.sleep)return 'Brendan is asleep. Chumley is up!';
 return 'Chumley   /   Brendan chose '+b.heroPlan.cmd
}
function cancelPupChoice(b){
 const a=b.heroPlan;
 if(!a)return;
 b.pickingPup=false;b.heroPlan=null;b.choiceError='';
 sub=a.menu;selected=a.index;inputList=[];buttons=[];sfx('tap');
 announce("Brendan's turn. "+a.cmd)
}
function pupChoices(b){
 const opts=pupMoves(dogPower(b));
 const foes=living(b);
 if(foes.length===1)for(const move of opts){
  const hint=physicalSkill(move[0])&&physicalHint(foes[0],move[0]);
  if(hint)move[1]=hint+(foes[0].kind==='clam'?' Try Pounce.':' Try Big Bark.')
 }
 if(!P.hp)opts.find(m=>m[0]==='Stay')[1]='Brace for 25% damage.';
 opts.push(b.heroPlan?['Back',"Change Brendan's action."]:['Run','Leave this fight. Dog items stay used.']);
 return opts
}
function lockPupMove(b,cmd,cost,target){
 const a=b.heroPlan;
 if(canPlanRosa(b)){planRosa(b,a,{cmd,cost,target});return}
 if(canPlanNick(b)){planNick(b,a,{cmd,cost,target});return}
 if(canPlanAnna(b)){planAnna(b,a,{cmd,cost,target});return}
 if(canPlanDimitri(b)){planDimitri(b,a,{cmd,cost,target});return}
 b.dogAction={cmd,cost,target};
 b.heroPlan=null;b.pickingPup=false;b.choiceError='';
 selected=0;sub='';inputList=[];buttons=[];
 if(a)lockHeroMove(b,a);
 else{b.pending=null;b.guarding=false;queueParty(b)}
}
function choosePupAction(b,cmd,cost,i){
 if(physicalSkill(cmd)&&living(b).length>1){
  chooseTarget(b,cmd,cost,i);return
 }
 lockPupMove(b,cmd,cost,living(b)[0])
}
function queueParty(b){
 const order=b.opening==='hero'?[]:enemyOrder(b).map(foe=>({actor:foe,speed:effectiveSpeed(foe)}));
 // In a tie party members act first. Protection and recovery take priority.
 if(b.dimitriAction)order.unshift({actor:'dimitri',speed:dimitriFirst(b.dimitriAction.cmd)?99:b.dimitriStats.speed});
 if(b.annaAction)order.unshift({actor:'anna',speed:annaFirst(b.annaAction.cmd)?99:b.annaStats.speed});
 if(b.nickAction)order.unshift({actor:'nick',speed:iceFirst(b.nickAction.cmd)?99:b.nickStats.speed});
 if(b.rosaAction)order.unshift({actor:'rosa',speed:quickFire(b.rosaAction.cmd)?99:b.rosaStats.speed});
 if(b.dogAction)order.unshift({actor:'pup',speed:quickPup(b.dogAction.cmd)?99:b.dogStats.speed});
 if(b.pending)order.unshift({actor:'hero',speed:b.guarding||b.pending.item||b.pending.cmd==='Rewind'?99:b.stats.speed});
 b.order=order.sort((a,c)=>c.speed-a.speed).map(entry=>entry.actor);
 b.enemyLeads=typeof b.order[0]==='object';
 advanceOrder(b)
}
function dogMove(b,action){
 const {cmd,cost,target}=action,p=pup(),s=dogPower(b);
 b.pep=clamp(b.pep-cost,0,pepMax);b.phase='pup';b.pet=cmd;b.dogAt=time;
 b.focus=null;b.note='';b.critical=false;
 switch(cmd){
  case 'Bite':
  case 'Zoomies':
  case 'Pounce':{
   const dash=cmd==='Zoomies',bite=cmd==='Bite',foe=target.hp?target:living(b)[0];
   const base=bite?bitePower(s):dash?s.attack*2+3:pouncePower(s);
   b.target=b.focus=foe;
   const dealt=physicalHit(b,foe,base+int(0,2)-shellPenalty(foe,cmd));
   const verb=bite?'Chumley bit for ':dash?'Zoomies! Chumley hit for ':'Chumley pounced for ';
   b.line=dealt?verb+dealt+' damage!':foe.kind==='osprey'?'Chumley snapped at thin air!':'The squirrel dodged Chumley!';
   if(bite){
    tone(65,0,.08,.11,'triangle',-18);tone(47,.08,.1,.14,'square',-12);break
   }
   if(dash)tone(55,0,.21,.13,'triangle',35);
   tone(50,0,.11,.18,'triangle',19);tone(72,.09,.14,.18,'triangle',-25);break
  }
  case 'Big Bark':{
   const scale=areaScale(b),damage=scaledHit(barkPower(s),scale),foes=living(b);let confused=0;
   const answer=wakeDue(b)||tideDue(b)||carouselDue(b)||headlinerDue(b)||hellGateDue(b)||unisphereDue(b);
   if(answer){b.barkTurn=b.turn;b.note=unisphereDue(b)?'Chumley barked through Planetary Convergence!':hellGateDue(b)?'Chumley barked into the Hell Gate Surge!':headlinerDue(b)?'Chumley out-barked the amps!':carouselDue(b)?'Chumley barks off the beat!':tideDue(b)?'Chumley barks into the swell!':'Chumley drowns out the foghorn!'}
   if(scale<1)b.note=noWakeHint;
   for(const foe of foes){
    hitFoe(b,foe,damage);
    if(!answer&&foe.hp&&chance(25)){foe.effects.confusion=1;confused++}
   }
   b.line='Big Bark! '+damage+' damage'+(foes.length>1?' each!':'!');
   if(confused)b.note=confused>1?confused+' foes got confused!':'A foe got confused!';
   for(const t of [0,.16])tone(64,t,.16,.2,'triangle',-12);
   break
  }
  case 'Growl':
   b.growl=2;b.line='Chumley issued a noise complaint.';
   b.note='Foe damage -25% for two rounds.';tone(47,0,.44,.17,'triangle',-9);break;
  case 'Intimidating Bark':{
   const foes=living(b);
   for(const foe of foes)foe.effects.confusion=1;
   b.line='Chumley used his outdoor voice!';
   b.note=foes.length>1?'All foes are confused!':'The foe is confused!';
   for(const t of [0,.14,.31])tone(68,t,.17,.21,'triangle',-25);
   break
  }
  case 'Grumpy Old Man':
   b.grumpy=3;b.line='Somebody interrupted his nap.';
   b.note='ATK +50%. Half damage for 3 rounds.';
   chime([48,55,60,64],.09);break;
  case 'Good Boy':{
   const gain=min(hpMax()-P.hp,12);
   P.hp+=gain;b.line='Good Boy! Brendan got '+gain+' HP.';
   b.note='Chumley sat on your foot.';sfx('pet');break
  }
  case 'Guard Dog':
   b.dogGuard=true;b.line='Chumley stands guard!';
   b.note='He takes all hits at 40% damage.';chime([60,67,72]);break;
  case 'Stay':
   b.dogStay=true;b.line='Chumley takes a breather.';
   b.note=rosaUp()||nickUpActive()||annaUp()||dimitriUp()?'Chumley stays out of reach.':P.hp?'Brendan draws the attacks.':'Braced for the next hit.';chime([67,64]);break
 }
 if(!b.note)b.note='Pep '+b.pep+'/'+pepMax;
 b.next=time+.81;announce(b.line+' '+b.note)
}
// Single foes focus on Brendan two rounds out of three. Patrols alternate.
// Check again at impact so no attack ever hits a resting party member.
function aimsAtPup(b,f){
 if(!pupUp())return false;
 if(!P.hp||b.dogGuard)return true;
 if(b.dogStay||b.opening==='foe')return false;
 return (b.turn%3===2)!==(b.splitAim&&living(b).indexOf(f)===1)
}
function hitChumley(b,damage){
 const p=pup(),collar=wornCollar();
 if(!b.dogGuard&&!b.dogStay&&collar?.dodge&&chance(collar.dodge)){
  b.lunge=false;b.line='Chumley dodged the hit!';b.note=collar.name+'!';chime([71,78]);return
 }
 const scale=(b.dogGuard ? .4 : b.dogStay ? .25 : 1)*(b.grumpy ? .5 : 1);
 let d=max(1,round(damage*(1-b.dogStats.defense/100)*scale));
 if(d>=p.hp&&collar?.endure&&!b.dogEndured){
  b.dogEndured=true;d=p.hp-1;b.note=collar.name+'! Held on with 1 HP.'
 }
 d=min(d,p.hp);p.hp-=d;b.dogHurt=time;
 b.line=(b.dogGuard?'Chumley blocked!':'Chumley took a hit!')+'  -'+d+' HP';
 if(!p.hp){b.line='Chumley needs a rest!';b.note='Feed a Dog Treat or Dog Food to return.'}
 tone(53,0,.22,.14,'triangle',-16)
}
function battleFail(b,line){
 if(!b.pickingPup&&!movePicking(b))b.line=line;
 b.choiceError=line;announce(line);sfx('bad')
}
function chooseTarget(b,cmd,cost,i){
 b.aim={cmd,cost,menu:sub,index:i};sub='aim';selected=0;inputList=[];buttons=[];sfx('select');
 announce(battleLog(b)+'. '+aimChoices().map(a=>a[0]).join(', '))
}
