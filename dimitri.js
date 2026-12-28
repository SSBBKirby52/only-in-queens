'use strict';
// Dimitri (6th & final party member — Astoria wind/gale acrobat & film boom-op).
const dimitriLevel=()=>levelIndex(P.dimitri.xp,levelXP)+1;
const dimitriMax=(lv=dimitriLevel())=>42+(lv-1)*7;
const dimitriSP=(lv=dimitriLevel())=>17+(lv-1)*4;
function dimitriStats(gear=P.dimitri.gear,lv=dimitriLevel()){
 const s=statsFor(lv,gear);
 s.offense+=3;s.defense=min(78,s.defense+1);s.speed+=4;s.guts+=3;s.intelligence+=1;
 return s
}
function restDimitri(d=P.dimitri){
 if(d){d.hp=dimitriMax();d.sp=dimitriSP()}
}
function joinDimitri(){
 P.ownedGear??=[];
 if(!P.ownedGear.includes('boomstaff'))P.ownedGear.push('boomstaff');
 P.dimitri={xp:P.xp,gear:{weapon:'boomstaff'}};
 restDimitri();
 const active=syncParty();
 if(active.length<3)active.push('dimitri');
 else active[2]='dimitri';
 P.party=active.slice(0,3)
}
function dimitriPortrait(x,y,size){
 cut(x,y,size,size,'#1b5c4d',3);
 crop(x,y,size,size,()=>at(x+floor(size/2),y+round(size*1.37),()=>{
  g.scale(size/28,size/28);person(0,0,'dimitri',0,0,false,false,{...(P.dimitri?.gear||{}),weapon:null})
 }))
}
function openDimitri(){
 if(P.dimitri){openUI('dimitri');announce('Dimitri. Level '+dimitriLevel()+'. Wind Acrobat. Choose Equipment, Food or Back.')}
}
function dimitriSkills(book=false){
 const base=attackPower(dimitriStats(),worn('weapon',P.dimitri.gear));
 return [
  ['Staff Strike',base+'-'+(base+3)+' physical damage. No SP.',0,1],
  ['Zephyr Slash','Wind blade hit. Recover 3 SP.',-3,1],
  ['Gale Counter','Go first. Stops Hell Gate Surge or slows.',8,1],
  ['Cyclone Spin','Whirlwind slices all foes.',13,1],
  ['Wind Stance','Block 80% of a hit. Recover 5 SP.',-5,1],
  ['Tailwind','Go first. Heal party 52 HP & boost self.',9,1],
  ['East River Tempest','Huge hurricane hit. Once a battle.',18,50]
 ].filter(m=>book||dimitriLevel()>=m[3])
}
function dimitriView(){
 const d=P.dimitri,s=dimitriStats(),xp=xpProgress(d.xp,levelXP);
 const {x,y,w,h}=modal('Dimitri   /   Wind Acrobat',340,318);
 const small=h<282,z=small?42:52,l=x+12,tx=l+z+7,end=x+w-12;
 dimitriPortrait(l,y+32,z);
 label('Lv.'+dimitriLevel(),tx,y+33,GOLD,1,1);
 label(isOut('dimitri')?'ACTIVE':'STANDBY',tx+50,y+33,isOut('dimitri')?MINT:FADE,1,1);
 label(d.xp+' XP',end,y+33,FADE,1,0,'right');
 for(const [i,n,cur,cap,c] of [[0,'HP',d.hp,dimitriMax(),MINT],[1,'SP',d.sp,dimitriSP(),ICE]]){
  const cy=y+44+i*11;label(n,tx,cy,c,1,1);bar(tx+20,cy,end-tx-70,cur,cap,c,EDGE);label(cur+'/'+cap,end,cy,MILK,1,0,'right')
 }
 xpMeter(tx,y+66,end-tx,xp);
 const ty=y+(small?80:94),cw=floor((w-24)/3);
 statInfo.forEach(([key],i)=>{
  const ax=l+cw*(i%3),ay=ty+floor(i/3)*(small?11:15);
  label(['Offense','Defense','Speed','Guts','Luck','Intellect'][i],ax,ay,FADE);
  label(s[key],ax+cw-7,ay,MILK,1,1,'right')
 });
 const top=ty+(small?24:33),by=y+h-36,rows=dimitriSkills(true),rh=floor((by-top-14)/Math.ceil(rows.length/2));
 rows.forEach(([name,tip,cost,lv],i)=>{
  const ax=l+i%2*floor((w-21)/2),ay=top+floor(i/2)*rh,bw=i===rows.length-1?w-24:floor((w-27)/2),locked=dimitriLevel()<lv;
  const choose=()=>{selected=i;sfx('tap');announce(name+'. '+tip)};
  const hot=button(ax,ay,bw,rh-2,choose,name);
  cut(ax,ay,bw,rh-2,selected===i?'#1f6b5a':hot?EDGE:'#303e61',2);
  const cy=ay+floor((rh-2)/2);
  at(ax+3,cy-8,()=>dimitriSymbol(name));
  const disp=measure(name)<bw-38?name:name.replace('East River ','');
  label(disp,ax+23,cy-3,locked?FADE:MILK,1,bw>127?1:0);
  label(locked?'L'+lv:cost<0?'+'+(-cost):cost,ax+bw-5,cy-3,locked?GOLD:cost<=0?MINT:ICE,1,0,'right')
 });
 mid(rows[selected]?.[1]||'Press T or Menu > Party to swap active members.',W/2,by-12,ICE);
 inputList=rows.map(([name,tip],i)=>()=>{selected=i;announce(name+'. '+tip)});
 cols=2;
 gearFooter(l,by,w-24,[['Equipment',()=>openGear(null,'dimitri')],['Food',()=>{openUI('bag');bagRosa='dimitri'}],['Back',closeUI]],false)
}
function dimitriHud(x,y){
 const d=P.dimitri;
 panel(x,y,149,33,d.hp?'#52e0a8':ROSE);dimitriPortrait(x+6,y+5,22);
 label('Dimitri',x+33,y+6,MILK,1,1);
 label(d.hp?'HP '+d.hp+'/'+dimitriMax():'Down',x+141,y+6,d.hp?MINT:ROSE,1,0,'right');
 bar(x+33,y+19,55,d.hp,dimitriMax(),MINT,'#229476');
 label('SP '+d.sp+'/'+dimitriSP(),x+141,y+18,ICE,1,0,'right');
 button(x,y,149,33,openDimitri,'Dimitri (K)')
}

// Dimitri's battle planning, moves & emerald gale animations.
const canPlanDimitri=b=>dimitriUp()&&!b.dimitriSleep&&!glued(b,'Dimitri');
const dimitriFirst=cmd=>['Gale Counter','Wind Stance','Tailwind'].includes(cmd);
function planDimitri(b,hero,dog=null,rosa=null,nick=null,anna=null){
 b.pickingPup=b.pickingRosa=b.pickingNick=b.pickingAnna=false;b.pickingDimitri=true;
 b.heroPlan=hero;b.plannedDog=dog;b.plannedRosa=rosa;b.plannedNick=nick;b.plannedAnna=anna;
 b.choiceError='';b.preview=null;selected=0;sub='';inputList=[];buttons=[];
 announce('Dimitri. '+P.dimitri.hp+' HP. '+P.dimitri.sp+' SP. '+(hellGateDue(b)?'Gale Counter cancels Hell Gate Surge!':'Choose a move. Staff Strike costs no SP.'))
}
function dimitriChoices(b){
 const moves=dimitriSkills();
 if(unisphereDue(b))moves[2][1]='Goes first. Cancels Planetary Convergence!';
 else if(hellGateDue(b))moves[2][1]='Goes first. Cancels Hell Gate Surge!';
 else if(headlinerDue(b)||carouselDue(b))moves[2][1]='Goes first. Halves the big arena move!';
 return [...moves,b.plannedAnna||b.plannedNick||b.plannedRosa||b.plannedDog||b.heroPlan?['Back','Change the previous move.']:['Run','Leave this battle.']]
}
function undoDimitri(b){
 const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa,nk=b.plannedNick,an=b.plannedAnna;
 if(!h&&!d&&!r&&!nk&&!an)return;
 b.pickingDimitri=false;b.plannedAnna=null;b.preview=null;
 if(an){planAnna(b,h,d,r,nk);selected=max(0,annaChoices(b).findIndex(([name])=>name===an.cmd))}
 else if(nk){planNick(b,h,d,r);selected=max(0,nickChoices(b).findIndex(([name])=>name===nk.cmd))}
 else if(r){planRosa(b,h,d);selected=max(0,rosaChoices(b).findIndex(([name])=>name===r.cmd))}
 else if(d){b.plannedDog=null;planForChumley(b,h);selected=max(0,pupChoices(b).findIndex(([name])=>name===d.cmd))}
 else cancelPupChoice(b)
}
function lockDimitri(b,cmd,cost,target){
 const h=b.heroPlan;
 b.dogAction=b.plannedDog;b.rosaAction=b.plannedRosa;b.nickAction=b.plannedNick;b.annaAction=b.plannedAnna;
 b.dimitriAction={cmd,cost,target};
 b.heroPlan=b.plannedDog=b.plannedRosa=b.plannedNick=b.plannedAnna=null;
 b.pickingDimitri=false;b.preview=null;b.choiceError='';selected=0;sub='';buttons=[];inputList=[];
 if(h)lockHeroMove(b,h);
 else{b.pending=null;b.guarding=false;queueParty(b)}
}
function chooseDimitri(b,cmd,cost,i){
 if(['Staff Strike','Zephyr Slash','Gale Counter','East River Tempest'].includes(cmd)&&living(b).length>1){chooseTarget(b,cmd,cost,i);return}
 lockDimitri(b,cmd,cost,living(b)[0])
}
function dimitriMove(b,{cmd,cost,target}){
 const d=P.dimitri,s=b.dimitriStats;
 b.phase='dimitri';b.focus=null;b.note='';b.critical=false;b.gale=null;
 b.dimitriCmd=cmd;b.dimitriAt=time;b.next=time+.86;
 if(b.dimitriParalysis&&!dimitriFirst(cmd)&&chance(25)){
  b.line='Dimitri is paralyzed!';b.note='The wind dropped.';b.dimitriCmd='';announce(b.line);return
 }
 d.sp=clamp(d.sp-cost,0,dimitriSP());
 if(cmd==='Wind Stance'){
  b.dimitriGuard=true;b.dimitriDaze=false;b.line='Dimitri rides the East River breeze!';
  b.note='Guarded!  +5 SP';chime([67,71,74,79],.07)
 }else if(cmd==='Tailwind'){
  const healed=[];
  if(P.hp){const g=min(52,hpMax()-P.hp);P.hp+=g;if(g)healed.push('Brendan +'+g)}
  if(pupUp()){const g=min(52,dogMax()-pup().hp);pup().hp+=g;if(g)healed.push('Chumley +'+g)}
  if(rosaUp()){const g=min(52,rosaMax()-P.rosa.hp);P.rosa.hp+=g;if(g)healed.push('Rosa +'+g)}
  if(nickUpActive()){const g=min(52,nickMax()-P.nick.hp);P.nick.hp+=g;if(g)healed.push('Nick +'+g)}
  if(annaUp()){const g=min(52,annaMax()-P.anna.hp);P.anna.hp+=g;if(g)healed.push('Anna +'+g)}
  if(dimitriUp()){const g=min(52,dimitriMax()-d.hp);d.hp+=g;if(g)healed.push('Dimitri +'+g)}
  b.dimitriBoost=true;
  b.line='Tailwind sweeps across the squad!';
  b.note=healed.length?healed.slice(0,3).join(' / ')+' (Next hit boosted!)':'Everyone healed! Next hit boosted!';
  chime([67,72,76,79,84],.07)
 }else{
  const all=cmd==='Cyclone Spin',big=cmd==='East River Tempest',counter=cmd==='Gale Counter',strike=cmd==='Staff Strike';
  const targets=all?living(b):[target.hp?target:living(b)[0]];
  b.focus=b.target=targets[0];b.critical=(strike||big)&&chance(s.guts);
  if(big)b.tempestUsed=true;
  const boost=b.dimitriBoost?1.45:1;b.dimitriBoost=false;
  const dmg=strike?attackPower(s,b.staff):round(s.intelligence*(big?2.05:all?.74:counter?.90:.68))+(b.staff?.power||0)+(big?28:8);
  const damage=targets.map(f=>{
   const mod=strike?1:['reelghost','amphora','hellgate','owl','vinyl','neonsign','unisphere'].includes(f.kind)?1.3:1;
   return scaledHit((dmg+int(0,3)-(strike?shellPenalty(f,'Strike'):0))*(b.critical?1.5:1)*(b.dimitriDaze?.75:1)*boost*mod,all?areaScale(b):1)
  });
  b.dimitriDaze=false;
  b.gale={strike,all,big,counter,targets,damage,landed:false};
  b.line=strike?'Dimitri vaults forward with his staff!':'Dimitri unleashed '+cmd+'!';
  b.next=time+.34;chime(big?[67,71,74,79,86,91]:strike?[55,62]:[67,74,79],.07)
 }
 announce(b.line+' '+b.note)
}
function dimitriImpact(b){
 const a=b.gale;a.landed=true;
 if(a.strike){
  const d=physicalHit(b,b.target,a.damage[0]);
  b.line=d?(b.critical?'Critical! ':'')+'Dimitri struck for '+d+'!':'The foe dodged!';
  if(b.staff?.notes)chime(b.staff.notes,.045);else sfx('punch')
 }else{
  a.targets.forEach((f,i)=>hitFoe(b,f,a.damage[i]));
  b.line=b.dimitriCmd+' hit for '+a.damage.join(', ')+'!';
  if(a.counter&&(unisphereDue(b)||hellGateDue(b)||headlinerDue(b)||carouselDue(b))){
   b.galeTurn=b.turn;
   b.note=unisphereDue(b)?'Updraft dispersed Planetary Convergence!':hellGateDue(b)?'Updraft dispersed the Hell Gate Surge!':'Updraft deflected half the arena blast!'
  }else if(a.counter){
   b.target.chill=3;b.target.chilledOn=b.turn;b.note='Gale updraft halved foe speed for 3 rounds!'
  }else if(a.all&&noWake(b))b.note=noWakeHint;
  else if(b.dimitriCmd==='Zephyr Slash')b.note='Zephyr Slash restored 3 SP.';
  else if(a.big)b.note='A roaring East River squall!';
  tone(80,0,.2,.11,'triangle',-18);tone(62,.05,.24,.1,'sine',14)
 }
 b.next=time+.63;announce(b.line+' '+b.note)
}
function hitDimitri(b,f,big){
 const d=P.dimitri,s=b.dimitriStats;
 if(!b.dimitriGuard&&chance(dodgeRate(s))){b.lunge=false;b.line='Dimitri backflipped over the hit!';chime([76,83]);return}
 let dmg=max(1,round(foeDamage(b,f,big)*(1-s.defense/100)*(b.dimitriGuard?.2:1)));
 if(dmg>=d.hp&&!b.dimitriHeld&&chance(hangOnRate(s))){b.dimitriHeld=true;dmg=d.hp-1;b.note='Guts! Dimitri hung on!'}
 d.hp=max(0,d.hp-dmg);b.dimitriHurt=time;
 b.line=(b.dimitriGuard?'Dimitri deflected it!':'Dimitri took a hit!')+'  -'+dmg+' HP';
 tone(56,0,.23,.16,'triangle',-21);
 if(!d.hp){b.note='Dimitri is down. Use Bag for food.';return}
 if(b.dimitriGuard||b.opening)return;
 const ail=afflictions[f.kind],daze=b.turn===1&&dazeOnFirst.includes(f.kind)||big&&dazeOnBig.includes(f.kind);
 const kind=ail&&(big||chance(ail[1]))?ail[0]:daze?'daze':null;
 if(!kind)return;
 if(protection(kind,d.gear)||chance(s.luck))return;
 if(kind==='sleep'&&!b.dimitriSlept){b.dimitriSleep=3;b.dimitriSlept=true}
 else if(kind==='paralysis')b.dimitriParalysis=4;
 else if(kind==='daze')b.dimitriDaze=true;
 else if(kind==='cold'||kind==='poison'){b.dimitriIll=kind;b.dimitriTicks=3}
 else return;
 b.note='Dimitri  /  '+ailments[kind].name+'!'
}
function dimitriRound(b){
 b.dimitriGuard=false;
 if(b.dimitriSleep)b.dimitriSleep--;
 if(b.dimitriParalysis)b.dimitriParalysis--;
 if(dimitriUp()&&b.dimitriTicks){
  const lost=b.dimitriIll==='poison'?min(2,P.dimitri.hp):min(1,P.dimitri.hp-1);
  P.dimitri.hp-=lost;b.dimitriTicks--;
  if(lost){b.dimitriHurt=time;return 'Dimitri   '+ailments[b.dimitriIll].name+'  -'+lost+' HP'}
 }
 return ''
}
function dimitriSymbol(name){
 if(name==='Staff Strike'){gearIcon(gearById.boomstaff,'weapon',0,0);return}
 if(name==='Zephyr Slash'){line(2,12,13,3,MINT,3);line(4,13,14,5,GOLD,1);return}
 if(name==='Gale Counter'){
  oval(8,8,7,7,INK);oval(8,8,6,6,'#239c7d');
  for(let i=0;i<3;i++)box(3+i,5+i*3,9-i,2,MILK);return
 }
 if(name==='Cyclone Spin'){
  for(let i=0;i<4;i++)oval(8,4+i*3,7-i,2,i%2?MINT:ICE);return
 }
 if(name==='Wind Stance'){
  poly(INK,2,3,14,3,13,10,8,15,3,10);poly('#36c99b',3,4,13,4,12,9,8,14,4,9);box(5,7,6,2,MILK);return
 }
 if(name==='Tailwind'){
  oval(8,8,7,7,'#1b4f4a');oval(8,8,6,6,MINT);box(6,3,4,10,MILK);box(3,6,10,4,MILK);return
 }
 // East River Tempest
 for(let i=0;i<8;i++){const a=i*Math.PI/4;line(8+cos(a)*3,8+sin(a)*3,8+cos(a)*7,8+sin(a)*7,i%2?MINT:GOLD,2)}
 oval(8,8,3,3,MILK)
}
function dimitriReadout(b,fn,x,bot,w){
 const move=fn[selected]||['','',0],[cmd,tip,cost]=move;
 const back=cmd==='Back'||cmd==='Run';
 const err=b.choiceError||(back?'':moveUnavailable(b,cmd,cost));
 const tag=back?'':cost<0?'+'+(-cost)+' SP':cost>0?cost+' SP':'Free';
 const right=x+w-9,midX=x+round(w/2);
 label('Dimitri   /   '+cmd,x+9,bot+7,GOLD,1,1);
 if(tag)label(tag,right,bot+7,cost>P.dimitri.sp?ROSE:cost<=0?MINT:ICE,1,1,'right');
 const note=err||tacticMoveHint(b,cmd,tip);
 mid(note,midX,bot+20,err?ROSE:ICE,1,measure(note,1,1)<w-14?1:0)
}
function dimitriGrid(b,fn,ix,iy,iw,ih){
 const cn=battleCols(fn.length),rows=Math.ceil(fn.length/cn),rh=floor((ih-10)/rows);
 fn.forEach(([cmd,,cost=0],i)=>{
  const r=floor(i/cn),cw=floor((iw-12)/min(cn,fn.length-r*cn));
  const bx=ix+6+(i%cn)*cw,dy=iy+5+r*rh,on=selected===i,back=cmd==='Back'||cmd==='Run';
  const off=!back&&!!moveUnavailable(b,cmd,cost);
  const hot=button(bx,dy,cw-2,rh-2,inputList[i],cmd);
  cut(bx,dy,cw-2,rh-2,on?GOLD:hot?EDGE:off?'#242947':'#303e61',2);
  if(on)box(bx+2,dy+rh-4,cw-6,2,'#df9144');
  const cy=dy+floor((rh-2)/2);
  if(!back&&cw>=76)at(bx+3,cy-8,()=>dimitriSymbol(cmd));
  const tx=bx+(!back&&cw>=76?21:5);
  const short=measure(cmd)<cw-(!back&&cw>=76?38:10)?cmd:cmd.replace('Staff Strike','Strike').replace('Zephyr Slash','Zephyr').replace('Gale Counter','Gale Ctr').replace('Cyclone Spin','Cyclone').replace('Wind Stance','W.Stance').replace('East River Tempest','Tempest');
  label(short,tx,cy-4,on?NAVY:off?FADE:MILK,1,measure(short,1,1)<cw-38?1:0);
  if(!back){
   const cText=cost<0?'+'+(-cost):cost?String(cost):'0';
   label(cText,bx+cw-5,cy-4,on?NAVY:off?ROSE:cost<=0?MINT:ICE,1,0,'right')
  }
 })
}
function dimitriArt(b,center,bot,y,z){
 const age=time-b.dimitriAt,a=b.gale,s=min(2,z),px=W*.22;
 g.save();g.globalAlpha=clamp((.98-age)*5,0,1);
 at(px,bot-2,()=>{g.scale(s,s);person(0,0,'dimitri',1,0,false,false,P.dimitri.gear)});
 if(!a){
  if(b.dimitriCmd==='Wind Stance')for(let j=0;j<3;j++){
   const r=(10+j*7)*s;oval(px,bot-16*s,r,r,'#52e0a838')
  }else for(let j=0;j<9;j++){
   const wx=px+sin(j*3+time*5)*18*s,wy=bot-mod(age*64+14*j,s*44);
   box(wx,wy,6,2,j%2?MINT:GOLD)
  }
 }else for(const foe of a.targets){
  const end=center(foe),u=clamp(age/.34,0,1),v=clamp((age-.34)/.63,0,1);
  if(a.strike){weaponBurst(b.staff||gearById.boomstaff,end,y,s,age-.31);continue}
  if(!a.landed){
   for(let j=0;j<6;j++){
    const q=max(0,u-j*.05);
    const sx=px+(end-px)*q,sy=bot-18*s+(y-bot+18*s)*q+sin(q*15+j)*9;
    oval(sx,sy,4*s,2*s,j%2?MINT:MILK)
   }
  }else{
   const r=round((a.big?30:18)*s*v);
   for(let j=0;j<4;j++){
    const ry=y+(j-1.5)*7*s,rw=max(4,round(r*(1.1-abs(j-1.5)*.2)));
    line(end-rw,ry,end+rw,ry+round(sin(age*14+j)*4),j%2?MINT:ICE,max(2,round(s*1.5)))
   }
   for(let j=0;j<6;j++){
    const ang=j*Math.PI/3+age*7,rad=r*1.1;
    shine(end+cos(ang)*rad,y+sin(ang)*rad*.7,j%2?GOLD:MINT,max(1,round(s)))
   }
  }
 }
 g.restore()
}
