'use strict';
const scanDue=b=>b.kind==='king'&&b.foes[0].second&&bigMove(b,b.foes[0]);
const glued=(b,who)=>!!b.stuck?.includes(who);
const canPlanNick=b=>nickUpActive()&&!b.nickSleep&&!glued(b,'Nicholas');
const iceFirst=cmd=>['Ice Lock','Snow Fort','Thaw'].includes(cmd);
function iceSkills(book=false){
 const base=attackPower(nickStats(),worn('weapon',P.nick.gear));
 return [
  ['Strike',base+'-'+(base+3)+' physical damage. No SP.',0,1],
  ['Flurry','One ice hit. Recover 3 SP.',-3,1],
  ['Ice Lock','Go first. Jam Red Scan or slow a foe.',7,1],
  ['Blizzard','Ice damage to all foes.',12,1],
  ['Snow Fort','Block 80% of a hit. Recover 5 SP.',-5,1],
  ['Thaw','Block syrup for all. Heal self 36 HP.',5,1],
  ['Avalanche','Huge ice hit. Once a battle.',15,22]
 ].filter(m=>book||nickLevel()>=m[3])
}
function planNick(b,hero,dog=null,rosa=null){
 b.pickingPup=b.pickingRosa=false;b.pickingNick=true;
 b.heroPlan=hero;b.plannedDog=dog;b.plannedRosa=rosa;
 b.choiceError='';b.preview=null;selected=0;sub='';inputList=[];buttons=[];
 announce('Nicholas. '+P.nick.hp+' HP. '+P.nick.sp+' SP. '+(scanDue(b)?'Ice Lock stops Red Scan.':'Choose a move. Strike costs no SP.'))
}
function nickChoices(b){
 const moves=iceSkills();
 if(unisphereDue(b))moves[2][1]='Goes first. Halves Planetary Convergence!';
 if(hellGateDue(b))moves[2][1]='Goes first. Halves Hell Gate Surge!';
 if(headlinerDue(b))moves[2][1]='Goes first. Halves Stadium Feedback!';
 if(carouselDue(b))moves[2][1]='Goes first. Halves Merry-Go-Roundhouse!';
 if(tideDue(b))moves[2][1]='Freezes Tidal Surge solid!';
 if(scanDue(b))moves[2][1]='Stops the scanner before it fires!';
 return [...moves,b.plannedDog||b.heroPlan||b.plannedRosa?['Back','Change the previous move.']:['Run','Leave this battle.']]
}
function undoNick(b){
 const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa;
 if(!h&&!d&&!r)return;
 b.pickingNick=false;b.plannedRosa=null;b.preview=null;
 if(r){planRosa(b,h,d);selected=max(0,rosaChoices(b).findIndex(([name])=>name===r.cmd))}
 else if(d){b.plannedDog=null;planForChumley(b,h);selected=max(0,pupChoices(b).findIndex(([name])=>name===d.cmd))}
 else cancelPupChoice(b)
}
function lockIce(b,cmd,cost,target){
 const h=b.heroPlan;
 if(canPlanAnna(b)){planAnna(b,h,b.plannedDog,b.plannedRosa,{cmd,cost,target});return}
 if(canPlanDimitri(b)){planDimitri(b,h,b.plannedDog,b.plannedRosa,{cmd,cost,target},null);return}
 b.dogAction=b.plannedDog;b.rosaAction=b.plannedRosa;b.nickAction={cmd,cost,target};
 b.heroPlan=b.plannedDog=b.plannedRosa=null;
 b.pickingNick=false;b.preview=null;b.choiceError='';selected=0;sub='';buttons=[];inputList=[];
 if(h)lockHeroMove(b,h);
 else{b.pending=null;b.guarding=false;queueParty(b)}
}
function chooseIce(b,cmd,cost,i){
 if(['Strike','Flurry','Ice Lock','Avalanche'].includes(cmd)&&living(b).length>1){chooseTarget(b,cmd,cost,i);return}
 lockIce(b,cmd,cost,living(b)[0])
}
function iceMove(b,{cmd,cost,target}){
 const r=P.nick,s=b.nickStats;
 b.phase='nick';b.focus=null;b.note='';b.critical=false;b.ice=null;
 b.iceCmd=cmd;b.iceAt=time;b.next=time+.86;
 if(b.nickParalysis&&!iceFirst(cmd)&&chance(25)){
  b.line='Nicholas is paralyzed!';b.note='He lost his grip.';b.iceCmd='';announce(b.line);return
 }
 r.sp=clamp(r.sp-cost,0,nickSP());
 if(cmd==='Snow Fort'){
  b.nickGuard=true;b.nickDaze=false;b.line='Nicholas built a snow fort!';
  b.note='Guarded!  +5 SP';chime([76,79,83,86])
 }else if(cmd==='Thaw'){
  const gain=min(36,nickMax()-r.hp);r.hp+=gain;
  b.thaw=true;b.syrup=[];b.line='Nicholas warmed his hands. +'+gain+' HP';
  b.note='The party resists syrup this turn.';sfx('item')
 }else{
  const all=cmd==='Blizzard',big=cmd==='Avalanche',lock=cmd==='Ice Lock',strike=cmd==='Strike';
  const targets=all?living(b):[target.hp?target:living(b)[0]];
  b.focus=b.target=targets[0];b.critical=strike&&chance(s.guts);
  if(big)b.avalancheUsed=true;
  const dmg=strike?attackPower(s,b.fork):round(s.intelligence*(big?1.91:all?.68:lock?.85:.63))+(b.fork?.power||0)+(big?18:5);
  const damage=targets.map(f=>{
   const mod=strike?1:['frank','milk','urchin','pelican','shroom','coyote','espresso','bistro','gyro','riveter','dumpling','homerun'].includes(f.kind)?1.3:f.kind==='snow'?.45:1;
   return scaledHit((dmg+int(0,3)-(strike?shellPenalty(f,'Strike'):0))*(b.critical?1.5:1)*(b.nickDaze?.75:1)*mod,all?areaScale(b):1)
  });
  b.nickDaze=false;b.ice={strike,all,big,lock,targets,damage,landed:false};
  b.line=strike?'Nicholas winds up!':'Nicholas cast '+cmd+'!';
  b.next=time+.34;chime(strike?[57,62]:big?[71,78,83,90]:[76,83,88],.075)
 }
 announce(b.line+' '+b.note)
}
function iceImpact(b){
 const a=b.ice;a.landed=true;
 if(a.strike){
  const d=physicalHit(b,b.target,a.damage[0]);
  b.line=d?(b.critical?'Critical! ':'')+'Nicholas hit for '+d+'!':'The foe dodged!';
  if(b.fork)chime(b.fork.notes,.04);else sfx('punch')
 }else{
  a.targets.forEach((f,i)=>hitFoe(b,f,a.damage[i]));
  b.line=b.iceCmd+' hit for '+a.damage.join(', ')+'.';
  if(a.lock&&(scanDue(b)||tideDue(b)||carouselDue(b)||headlinerDue(b)||hellGateDue(b)||unisphereDue(b))){b.jammed=b.turn;b.note=unisphereDue(b)?'Frosted the orbiting steel rings!':hellGateDue(b)?'Frosted the Hell Gate steel coils!':headlinerDue(b)?'Cooled the overheating amps!':carouselDue(b)?'Frosted the carousel gears!':tideDue(b)?'The wave crest is frozen solid!':'The scanner is frozen solid!'}
  else if(a.lock){
   // The current order is already locked. Slow the next three queues.
   b.target.chill=3;b.target.chilledOn=b.turn;b.note='Foe speed halved for 3 rounds.'
  }else if(a.all&&noWake(b))b.note=noWakeHint;
  else if(b.iceCmd==='Flurry')b.note='Flurry restored 3 SP.';
  else if(a.targets.some(f=>f.kind==='snow'))b.note='Frostbite resists ice!';
  tone(89,0,.23,.1,'sine',-23);tone(72,.02,.27,.086,'triangle',-15)
 }
 b.next=time+.63;announce(b.line+' '+b.note)
}
function hitNick(b,f,big){
 const r=P.nick,s=b.nickStats;
 if(!b.nickGuard&&chance(dodgeRate(s))){b.lunge=false;b.line='Nicholas slid out of the way!';chime([76,83]);return}
 let d=max(1,round(foeDamage(b,f,big)*(1-s.defense/100)*(b.nickGuard?.2:1)));
 if(d>=r.hp&&!b.nickHeld&&chance(hangOnRate(s))){b.nickHeld=true;d=r.hp-1;b.note='Guts! Nicholas hung on!'}
 r.hp=max(0,r.hp-d);b.nickHurt=time;
 b.line=(b.nickGuard?'Nicholas blocked!':'Nicholas took a hit!')+'  -'+d+' HP';
 tone(56,0,.23,.16,'triangle',-21);
 if(!r.hp){b.note='Nicholas is down. Use Bag for food.';return}
 if(b.nickGuard||b.opening)return;
 const ail=afflictions[f.kind],daze=b.turn===1&&dazeOnFirst.includes(f.kind)||big&&dazeOnBig.includes(f.kind);
 const kind=ail&&(big||chance(ail[1]))?ail[0]:daze?'daze':null;
 if(!kind)return;
 if(kind==='cold'){b.note='Nicholas is immune to colds.';return}
 if(protection(kind,r.gear)||chance(s.luck))return;
 if(kind==='sleep'&&!b.nickSlept){b.nickSleep=3;b.nickSlept=true}
 else if(kind==='paralysis')b.nickParalysis=4;
 else if(kind==='daze')b.nickDaze=true;
 else if(kind==='poison')b.nickTicks=3;
 else return;
 b.note='Nicholas  /  '+ailments[kind].name+'!'
}
function iceRound(b){
 b.nickGuard=false;b.thaw=false;
 if(b.nickSleep)b.nickSleep--;
 if(b.nickParalysis)b.nickParalysis--;
 if(nickUpActive()&&b.nickTicks){
  const lost=min(2,P.nick.hp);P.nick.hp-=lost;b.nickTicks--;
  b.nickHurt=time;return 'Nicholas   Poison  -'+lost+' HP'
 }
 return ''
}
function syrupHit(b,f,aim,big){
 if(b.thaw){b.note='Thaw kept the syrup off!';return}
 if(!big&&!chance(39))return;
 // A splash always removes exactly the next action, regardless of speed.
 b.syrup??=[];
 if(!b.syrup.includes(aim))b.syrup.push(aim);
 b.note='Syrup! '+aim+' skips next turn.';b.trick='syrup';b.specialAt=time;
 chime([64,60,56],.08)
}
function redScan(b,f){
 b.trick='scan';b.specialAt=time;
 if(b.jammed===b.turn){
  b.line='Ice Lock! The scanner jams.';
  b.note='PLEASE DEFROST YOUR PURCHASE.';chime([86,83,76,71]);return
 }
 const base=foeDamage(b,f,true)*.82,hits=[],dogIndex=P.hp?1:0;
 for(const [id,r,s,guard,held,hurt] of [['hero',P,b.stats,b.guarding,'heldOn','hurt'],['rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt'],['nick',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt'],['anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt'],['dimitri',P.dimitri,b.dimitriStats,b.dimitriGuard,'dimitriHeld','dimitriHurt']]){
  if(!isOut(id)||!r?.hp)continue;
  let d=min(r.hp,max(1,round(base*(1-s.defense/100)*(guard?.2:1))));
  if(d===r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
  r.hp-=d;b[hurt]=time;hits.push(d)
 }
 if(pupUp()){const hp=pup().hp;hitChumley(b,base*.81);hits.splice(dogIndex,0,hp-pup().hp)}
 b.line='Red Scan hits the whole party!';
 b.note='Damage   '+hits.join(' / ');b.lunge=true;tone(85,0,.26,.11,'sawtooth',-35);tone(47,.06,.26,.14,'triangle',-14)
}
function iceSymbol(name){
 if(name==='Thaw'){oval(8,8,7,7,'#38334b');oval(8,8,6,6,'#ff7951');box(6,3,4,10,MILK);box(3,6,10,4,MILK);return}
 if(name==='Ice Lock'){
  frame(4,1,8,10,INK,ICE);box(6,3,4,6,NAVY);frame(2,6,12,9,INK,'#58cfed');box(7,9,2,4,INK);return
 }
 if(name==='Snow Fort'){for(let i=0;i<3;i++)for(let j=0;j<3;j++)frame(i*5,4+j*4,6,5,INK,j%2?ICE:MILK);return}
 if(name==='Strike'){gearIcon(gearById.frostfork,'weapon',1,1);return}
 if(name==='Flurry'){
  for(let j=0;j<6;j++){const a=j*Math.PI/3;line(7,7,7+6*cos(a),7+6*sin(a),ICE,2)}
  shine(8,8,MILK,3);return
 }
 for(let j=0;j<3;j++)iceShard(3+5*j,14,3,j===1?12:name==='Avalanche'?10:6,j!==1)
}
function iceArt(b,center,bot,y,z){
 const age=time-b.iceAt,a=b.ice,s=min(2,z),px=W*.2;
 g.save();g.globalAlpha=clamp((.98-age)*5,0,1);
 at(px,bot-2,()=>{g.scale(s,s);person(0,0,'nick',1,0,false,false,P.nick.gear)});
 if(!a){
  if(b.iceCmd==='Snow Fort')for(let j=0;j<4;j++)iceShard(px+10+j*4*s,bot-1,4*s,round((12+4*j)*s*min(1,age*5)),j%2);
  else for(let j=0;j<9;j++)shine(px+sin(j*3+time)*13*s,bot-mod(age*61+16*j,s*40),j%2?MINT:GOLD,3)
 }else for(const foe of a.targets){
  const end=center(foe),u=clamp(age/.34,0,1),v=clamp((age-.34)/.63,0,1);
  if(a.strike){weaponBurst(b.fork||gearById.frostfork,end,y,s,age-.31);continue}
  if(!a.landed){
   for(let j=0;j<7;j++){
    const q=max(0,u-j*.042);
    shine(px+(end-px)*q,bot-20*s+(y-bot+20*s)*q-18*sin(q*3.14),j%2?ICE:MILK,round(6-j*.7))
   }
  }else{
   const r=round((a.big?24:15)*s);
   for(let j=-2;j<=2;j++){
    const h=(r*1.85-abs(j)*5*s)*min(1,v*6)*(1-v**4);
    iceShard(end+j*r*.43,min(bot-1,y+.8*r),s*4,max(1,h),j%2);
    shine(end+j*r*.65,y-r*v*1.2+sin(j)*5,MILK,3)
   }
   if(a.lock)at(end-8,y-7,()=>iceSymbol('Ice Lock'))
  }
 }
 g.restore()
}
function groceryEffect(b,x,y,bot){
 const u=clamp((time-b.specialAt)/1.36,0,1);
 if(b.trick==='scan'){
  if(b.jammed===b.turn){
   for(let j=-4;j<=4;j++)iceShard(x+j*12,bot-4,7,round((38-abs(j)*5)*sin(Math.PI*u)),j%2)
  }else{
   const a=y+round((bot-y)*u);
   poly('#ff176145',x-9,y,x+9,y,W,a,0,a);box(0,a-3,W,7,'#ed1e5799');box(0,a-1,W,2,'#ffdbd5')
  }
 }else if(b.trick==='syrup'){
  for(let j=0;j<11;j++){
   const a=x+sin(j*5)*64,v=y+round(mod(j*.32+u,1)*(bot-y));
   oval(a,v,4,7,'#84351f');oval(a,v,3,6,'#ff952e');dot(a-1,v-3,MILK)
  }
 }
}
