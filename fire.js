'use strict';
// No items, Pep or SP are spent until the last conscious member commits.
const kickPower=(s,lantern)=>round(attackPower(s,lantern)*1.15);
function rosaSkills(book=false){
 const base=kickPower(rosaStats(),worn('weapon',P.rosa.gear));
 return [
  ['Kick',base+'-'+(base+3)+' physical damage. No SP used.',0,1],
  ['Cinder','One fire hit. Recover 2 SP.',-2,1],
  ['Fireball','A strong flame against one foe.',5,1],
  ['Heat Wave','Send a wave of fire at all foes.',11,1],
  ['Fire Wall','Guard Rosa first. Recover 4 SP.',-4,1],
  ['Kindle','Restore 24 HP to Rosa and Brendan.',6,12],
  ['Sunburst','Huge fire hit. Once per battle.',13,16]
 ].filter(m=>book||rosaLevel()>=m[3])
}
function canPlanRosa(b){return rosaUp()&&!b.rosaSleep&&!glued(b,'Rosa')}
function planRosa(b,hero,dog=null){
 b.pickingPup=false;b.pickingRosa=true;b.heroPlan=hero;b.plannedDog=dog;
 b.choiceError='';b.preview=null;selected=0;sub='';inputList=[];buttons=[];
 announce('Rosa. '+P.rosa.hp+' HP. '+P.rosa.sp+' SP. Choose a move. Kick costs no SP.')
}
function rosaChoices(b){
 const moves=rosaSkills(),foes=living(b);
 const hint=foes.length===1&&physicalHint(foes[0],'Kick');
 if(hint)moves.find(m=>m[0]==='Kick')[1]=hint+' Try Cinder.';
 return [...moves,b.heroPlan||b.plannedDog?['Back','Change the previous move.']:['Run','Leave this battle.']]
}
function undoRosa(b){
 const dog=b.plannedDog,a=b.heroPlan;
 if(!dog&&!a)return;
 b.pickingRosa=false;b.plannedDog=null;b.preview=null;
 if(dog){
  planForChumley(b,a);
  selected=max(0,pupChoices(b).findIndex(([name])=>name===dog.cmd))
 }else cancelPupChoice(b)
}
function chooseFire(b,cmd,cost,i){
 if(['Kick','Cinder','Fireball','Sunburst'].includes(cmd)&&living(b).length>1){chooseTarget(b,cmd,cost,i);return}
 lockFire(b,cmd,cost,living(b)[0])
}
function lockFire(b,cmd,cost,target){
 const hero=b.heroPlan;
 if(canPlanNick(b)){planNick(b,hero,b.plannedDog,{cmd,cost,target});return}
 if(canPlanAnna(b)){planAnna(b,hero,b.plannedDog,{cmd,cost,target},null);return}
 if(canPlanDimitri(b)){planDimitri(b,hero,b.plannedDog,{cmd,cost,target},null,null);return}
 b.rosaAction={cmd,cost,target};b.dogAction=b.plannedDog;
 b.heroPlan=b.plannedDog=null;b.pickingRosa=false;b.preview=null;
 b.choiceError='';selected=0;sub='';inputList=[];buttons=[];
 if(hero)lockHeroMove(b,hero);
 else{b.pending=null;b.guarding=false;queueParty(b)}
}
const quickFire=cmd=>cmd==='Fire Wall'||cmd==='Kindle';
function fireMove(b,{cmd,cost,target}){
 const r=P.rosa,s=b.rosaStats;
 b.phase='rosa';b.focus=null;b.note='';b.critical=false;b.fire=null;
 b.fireCmd=cmd;b.fireAt=time;b.next=time+.87;
 if(b.rosaParalysis&&cmd!=='Fire Wall'&&chance(25)){
  b.line='Rosa is paralyzed!';b.note=cmd==='Kick'?'Rosa missed her step.':'The flame fizzles.';b.fireCmd='';announce(b.line);return
 }
 r.sp=clamp(r.sp-cost,0,rosaSP());
 if(cmd==='Fire Wall'){
  b.rosaGuard=true;b.rosaDaze=false;b.line='Rosa raised a wall of fire!';
  b.note='Damage reduced by 80%.  +4 SP';chime([55,60,67,76],.065)
 }else if(cmd==='Kindle'){
  const a=min(24,rosaMax()-r.hp),d=min(24,hpMax()-P.hp);
  r.hp+=a;P.hp+=d;b.line='Kindle! Rosa +'+a+' HP, Brendan +'+d+' HP.';
  sfx('item')
 }else{
  const sun=cmd==='Sunburst',wave=cmd==='Heat Wave',small=cmd==='Cinder',kick=cmd==='Kick';
  const targets=wave?living(b):[target.hp?target:living(b)[0]];
  if(sun)b.sunUsed=true;
  b.target=b.focus=targets[0];
  const power=b.lantern?.power||0;
  const base=kick?kickPower(s,b.lantern)-shellPenalty(targets[0],cmd):
   small?attackPower(s,b.lantern):
   round(s.intelligence*(sun?1.66:wave?.6:.9))+power+(sun?20:wave?4:7);
  const crit=(small||kick)&&chance(s.guts);b.critical=crit;
  const scale=wave?areaScale(b):1;
  if(scale<1)b.note=noWakeHint;
  const damage=targets.map(foe=>scaledHit((base+int(0,3))*(crit?1.5:1)*(b.rosaDaze?.75:1),scale*(!kick&&['broc','snow','bucket','stag','stump','viper','bistro','piano','boba','fairdroid'].includes(foe.kind)?1.4:1)));
  b.rosaDaze=false;
  b.fire={targets,damage,sun,wave,small,kick,landed:false};
  b.line=kick?'Rosa winds up for a kick!':'Rosa cast '+cmd+'!';b.next=time+.32;
  if(kick)tone(51,.04,.22,.075,'triangle',19);
  else{tone(53,0,.31,.085,'triangle',26);tone(62,.09,.18,.06,'sine',15)}
 }
 announce(b.line+' '+b.note)
}
function fireImpact(b){
 const f=b.fire;f.landed=true;
 if(f.kick){
  const dealt=physicalHit(b,f.targets[0],f.damage[0]);
  b.line=dealt?(b.critical?'Critical! ':'')+'Rosa kicked for '+dealt+' damage!':f.targets[0].kind==='osprey'?'The captain soared past Rosa!':'The squirrel dodged the kick!';
  if(!b.note)b.note=f.targets[0].name+'   /   No SP used';
  b.next=time+.54;sfx('punch');announce(b.line+' '+b.note);return
 }
 f.targets.forEach((foe,i)=>hitFoe(b,foe,f.damage[i]));
 b.line=(b.critical?'Critical! ':'')+b.fireCmd+' hit for '+f.damage.join(f.targets.length>2?', ':' and ')+'.';
 if(!b.note)b.note=f.small?'Cinder restored 2 SP.':f.sun?'The bay glows orange.':'Rosa  /  '+P.rosa.sp+' SP';
 tone(78,0,.28,.14,'triangle',-31);tone(55,.04,.21,.067,'sawtooth',-25);
 b.next=time+.69;announce(b.line+' '+b.note)
}
// Chumley's Guard Dog still intercepts every attack. Otherwise cycle through
// living targets. Skip fallen foes when assigning the next teammate.
function enemyAim(b,f){
 if(!rosaUp()&&!nickUpActive()&&!annaUp()&&!dimitriUp())return aimsAtPup(b,f)?'Chumley':'Brendan';
 if(pupUp()&&b.dogGuard)return 'Chumley';
 if(b.opening==='foe'&&P.hp)return 'Brendan';
 // A marked Anchor Drop on Rosa stays on her if Chumley sits out.
 if(f.kind==='tug'&&b.dogStay&&P.hp&&pupUp()&&rosaUp()&&b.turn%3===0)return 'Rosa';
 const targets=[];
 if(P.hp)targets.push('Brendan');
 if(pupUp()&&!b.dogStay)targets.push('Chumley');
 if(rosaUp())targets.push('Rosa');
 if(nickUpActive())targets.push('Nicholas');
 if(annaUp())targets.push('Anna');
 if(dimitriUp())targets.push('Dimitri');
 return targets[(b.turn-1+(b.splitAim?living(b).indexOf(f):0))%targets.length]
}
function hitRosa(b,f,big){
 const r=P.rosa,s=b.rosaStats;
 if(!b.rosaGuard&&chance(dodgeRate(s))){b.lunge=false;b.line='Rosa ducked the hit!';chime([70,76]);return}
 let damage=max(1,round(foeDamage(b,f,big)*(1-s.defense/100)*(b.rosaGuard?.2:1)));
 if(damage>=r.hp&&!b.rosaHeld&&chance(hangOnRate(s))){
  b.rosaHeld=true;damage=r.hp-1;b.note='Guts! Rosa held on with 1 HP.'
 }
 r.hp=max(0,r.hp-damage);b.rosaHurt=time;
 b.line=(b.rosaGuard?'Rosa blocked!':'Rosa took a hit!')+'  -'+damage+' HP';
 tone(56,0,.23,.16,'triangle',-21);
 if(!r.hp){b.note='Rosa is down. Use Bag to revive her.';return}
 if(b.rosaGuard||b.opening||b.rosaHeld&&r.hp===1)return;
 const ail=afflictions[f.kind];
 const daze=b.turn===1&&dazeOnFirst.includes(f.kind)||big&&dazeOnBig.includes(f.kind);
 const kind=ail&&(big||chance(ail[1]))?ail[0]:daze?'daze':null;
 if(!kind)return;
 const immune=protection(kind,r.gear);
 if(immune){b.note=immune.name+' blocked '+kind+'!';return}
 if(chance(s.luck))return;
 if(kind==='sleep'&&!b.rosaSlept){b.rosaSleep=3;b.rosaSlept=true}
 else if(kind==='paralysis')b.rosaParalysis=4;
 else if(kind==='daze')b.rosaDaze=true;
 else if(kind==='cold'||kind==='poison'){b.rosaIll=kind;b.rosaTicks=3}
 else return;
 b.note='Rosa  /  '+ailments[kind].name+'!'
}
function rosaRound(b){
 b.rosaGuard=false;
 if(b.rosaSleep)b.rosaSleep--;
 if(b.rosaParalysis)b.rosaParalysis--;
 if(rosaUp()&&b.rosaTicks){
  const lost=b.rosaIll==='poison'?min(2,P.rosa.hp):min(1,P.rosa.hp-1);
  P.rosa.hp-=lost;b.rosaTicks--;
  if(lost){b.rosaHurt=time;return 'Rosa   '+ailments[b.rosaIll].name+'  -'+lost+' HP'}
 }
 return ''
}

// Flame tongues and sparks use elapsed time only, never combat RNG.
function flame(x,y,r,t,blue=false){
 const sway=sin(t*13+x*.07)*r*.38;
 for(const [size,c] of [[1,'#682746'],[.88,blue?'#406cff':'#ed3439'],[.66,blue?'#49d6ff':'#ff8e24'],[.4,'#ffec79'],[.2,MILK]]){
  const a=max(1,round(r*size)),h=a*(2.1+.25*cos(14*t+x));
  oval(x,y-a*.65,a,a*.76,c);
  poly(c,x-a,y-a*.7,x-a*.85,y-h*.92,x-a*.42,y-h*.72,x+sway*size,y-h*1.35,x+a*.7,y-h*.64,x+a,y-h*.89,x+a,y-a*.62)
 }
}
function fireSymbol(name){
 if(name==='Cinder'){flame(8,14,5,0);return}
 if(name==='Fireball'){
  for(let i=0;i<3;i++)line(0,5+i*4,10,6+i*3,i===1?GOLD:ROSE,2);
  oval(10,8,6,6,'#dc3639');oval(10,8,4,4,'#ff9f26');oval(10,8,2,2,MILK);return
 }
 if(name==='Heat Wave'){for(const x of [3,8,13])flame(x,14,x===8?5:3,0);return}
 if(name==='Fire Wall'){poly(INK,1,2,15,2,14,11,8,16,2,11);poly(GOLD,2,3,14,3,13,10,8,15,3,10);flame(8,11,4,0);return}
 if(name==='Kindle'){flame(8,14,5,0);box(6,5,4,9,MINT);box(3,8,10,3,MINT);return}
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;line(8+cos(a)*4,8+sin(a)*4,8+cos(a)*7,8+sin(a)*7,GOLD,2)
 }
 oval(8,8,5,5,'#ff602c');oval(8,8,3,3,'#fff29a')
}
function kickArt(b,center,bot,y,z,age){
 const target=center(b.target),dir=target<W/2?-1:1;
 const reach=clamp(1-abs(age-.32)*4.5,0,1),lift=sin(reach*Math.PI/2);
 const x=target-dir*(17+19*(1-lift))*z;
 const foot=min(bot-3,y+16*z),gear={...P.rosa.gear,weapon:null};
 g.save();g.globalAlpha=clamp(min(age*14,(.86-age)*5),0,1);
 oval(x,foot,z*10,2*z,'#17173788');
 if(reach>.1)for(let i=0;i<3;i++){
  const a=x-dir*(7+4*i)*z,py=foot-(6+5*i)*z;
  line(a,py,a-dir*z*7*lift,py+i,GOLD,z)
 }
 at(x,foot-round(2*z*lift),()=>{
  g.scale(z,z);person(0,0,'rosa',dir>0?1:3,1,false,false,gear,lift)
 });
 if(b.fire.landed&&b.target.hit>=b.fireAt)contactFlash(target,foot-15*z,z,age-.32);
 g.restore()
}
function fireArt(b,center,bot,y,z){
 const age=time-b.fireAt,f=b.fire,blue=b.lantern?.id==='aurora',s=min(z,2);
 if(f?.kick){kickArt(b,center,bot,y,s,age);return}
 const fromX=b.foes.length===3?(center(b.foes[1])+center(b.foes[b.target.slot===2?0:2]))/2:b.foes.length>1?W/2:W*.2;
 g.save();g.globalAlpha=clamp((.99-age)*5,0,1);
 at(fromX,bot-3,()=>{g.scale(s,s);person(0,0,'rosa',f&&center(b.target)<fromX?3:1,0,false,false,P.rosa.gear)});
 if(!f){
  if(b.fireCmd==='Kindle'){
   for(let i=0;i<7;i++)icon('heart',fromX+sin(3*i+age*4)*21*s,bot-6-mod(i*17+age*56,58)*s)
  }else for(let i=-3;i<=3;i++)flame(fromX+i*7*s,bot-2,s*(5+sin(time*15+i)*1.8),time+i);
 }else for(const foe of f.targets){
  const end=center(foe),u=clamp(age/.32,0,1),burst=clamp((age-.32)/.62,0,1);
  const radius=s*(f.small?6:f.sun?13:9);
  if(!f.landed){
   for(let i=6;i>=0;i--){
    const a=max(0,u-i*.045);
    const x=fromX+(end-fromX)*a,py=bot-14*s+(y-(bot-14*s))*a-12*s*sin(a*Math.PI);
    oval(x,py,radius*(1-i*.13),radius*(1-i*.13),i>3?'#e63d47':i?'#ffae31':'#fff2a1')
   }
  }else{
   const r=radius*(1.55+burst*1.6);
   g.save();g.globalAlpha=(1-burst)*.65;oval(end,y,r*1.3,r,'#ff7439');g.restore();
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6,d=burst*r*1.7;
    shine(end+cos(a)*d,y+sin(a)*d-burst*9,i%2?GOLD:MILK,max(1,round((1-burst)*3*s)))
   }
   for(let i=-2;i<=2;i++)flame(end+i*radius*.8,y+radius-burst*9,radius*(1-burst)*(1.5-abs(i)*.35),age+i,blue)
  }
 }
 g.restore()
}
