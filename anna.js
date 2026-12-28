'use strict';
// Anna (5th party member — guitarist) and the 4-member active party roster.
// Standby members stay off the field and earn 25% of battle XP.
const annaLevel=()=>levelIndex(P.anna.xp,levelXP)+1;
const annaMax=(lv=annaLevel())=>36+(lv-1)*6;
const annaSP=(lv=annaLevel())=>18+(lv-1)*4;
function annaStats(gear=P.anna.gear,lv=annaLevel()){
 const s=statsFor(lv,gear);
 s.offense+=1;s.speed+=3;s.guts+=2;s.intelligence+=2;
 return s
}
function restAnna(a=P.anna){
 if(a){a.hp=annaMax();a.sp=annaSP()}
}
function allCompanions(){
 return ['pup',...(P.rosa?['rosa']:[]),...(P.nick?['nick']:[]),...(P.anna?['anna']:[]),...(P.dimitri?['dimitri']:[])]
}
function syncParty(){
 const all=allCompanions();
 if(!Array.isArray(P.party))P.party=all.slice(0,3);
 P.party=P.party.filter((id,i)=>all.includes(id)&&P.party.indexOf(id)===i).slice(0,3);
 for(const id of all){
  if(P.party.length>=3)break;
  if(!P.party.includes(id))P.party.push(id)
 }
 return P.party
}
const activePartyIds=()=>['hero',...syncParty()];
const benchIds=()=>allCompanions().filter(id=>!syncParty().includes(id));
const isOut=id=>id==='hero'||syncParty().includes(id);
const isBench=id=>id!=='hero'&&allCompanions().includes(id)&&!isOut(id);
const pupOut=()=>isOut('pup');
const rosaActive=()=>!!P.rosa&&isOut('rosa');
const nickActive=()=>!!P.nick&&isOut('nick');
const annaActive=()=>!!P.anna&&isOut('anna');
const dimitriActive=()=>!!P.dimitri&&isOut('dimitri');
const pupUp=()=>pupOut()&&pup().hp>0;
const nickUpActive=()=>nickActive()&&P.nick.hp>0;
const annaUp=()=>annaActive()&&P.anna.hp>0;
const dimitriUp=()=>dimitriActive()&&P.dimitri.hp>0;
const benchXP=xp=>max(1,round(xp*.25));
// Roster helpers for Equipment, Bag and Battle healing across all humans (including Anna).
const rosterHumans=()=>[false,...(P.rosa?[true]:[]),...(P.nick?['nick']:[]),...(P.anna?['anna']:[]),...(P.dimitri?['dimitri']:[])];
const battleHumans=()=>[false,...(rosaActive()?[true]:[]),...(nickActive()?['nick']:[]),...(annaActive()?['anna']:[]),...(dimitriActive()?['dimitri']:[])];
const rosterMember=id=>id==='dimitri'?P.dimitri:id==='anna'?P.anna:id==='nick'?P.nick:id===true?P.rosa:P;
const rosterName=id=>id==='dimitri'?'Dimitri':id==='anna'?'Anna':id==='nick'?'Nicholas':id===true?'Rosa':'Brendan';
const rosterHP=id=>id==='dimitri'?dimitriMax():id==='anna'?annaMax():id==='nick'?nickMax():id===true?rosaMax():hpMax();
const rosterSP=id=>id==='dimitri'?dimitriSP():id==='anna'?annaSP():id==='nick'?nickSP():id===true?rosaSP():spMax();
const nextRosterHuman=(id,d=1)=>{const s=rosterHumans();return s[mod(s.indexOf(id)+d,s.length)]};
const activeWearer=()=>fitting?.dimitri?'dimitri':fitting?.anna?'anna':fitting?.nick?'nick':!!fitting?.rosa;
function cycleFoodTarget(){
 if(mode!=='bag'||rosterHumans().length<2)return;
 bagRosa=nextRosterHuman(rosterMember(bagRosa)?bagRosa:false);
 selected=0;inputList=[];buttons=[];sfx('tap');
 announce(rosterName(bagRosa)+"'s bag. HP "+rosterMember(bagRosa).hp+' of '+rosterHP(bagRosa)+'.')
}
function joinAnna(){
 P.ownedGear??=[];
 if(!P.ownedGear.includes('acoustic'))P.ownedGear.push('acoustic');
 P.anna={xp:P.xp,gear:{weapon:'acoustic'}};
 restAnna();
 const active=syncParty();
 if(active.length<3)active.push('anna');
 else active[2]='anna';
 P.party=active.slice(0,3)
}
// Position active companions cleanly along the player's step trail.
function companionPos(id){
 const slot=syncParty().indexOf(id);
 if(slot<0)return P;
 const offset=30+slot*26;
 if(trail.length&&walk-trail[0].d>=offset-6)return trail.findLast(a=>a.d<=walk-offset)||trail[0];
 const dirs=[[24,2],[-24,2],[0,24],[0,-24],[24,22],[-24,22]];
 for(let i=slot;i<dirs.length;i++){
  const [dx,dy]=dirs[i],pt={x:P.x+dx,y:P.y+dy,face:P.face};
  if(!blocked(pt.x,pt.y)&&clearStreet(P,pt))return pt
 }
 return P
}
function annaPortrait(x,y,size){
 cut(x,y,size,size,'#6d2747',3);
 crop(x,y,size,size,()=>at(x+floor(size/2),y+round(size*1.37),()=>{
  g.scale(size/28,size/28);person(0,0,'anna',0,0,false,false,{...(P.anna?.gear||{}),weapon:null})
 }))
}
function openAnna(){
 if(P.anna){openUI('anna');announce('Anna. Level '+annaLevel()+'. Guitarist. Choose Equipment, Food or Back.')}
}
function annaSkills(book=false){
 const base=attackPower(annaStats(),worn('weapon',P.anna.gear));
 return [
  ['Strum',base+'-'+(base+3)+' physical damage. No SP.',0,1],
  ['Power Chord','Resonant chord hit. Recover 3 SP.',-3,1],
  ['Riff Break','Go first. Stops Carousel spin or confuses.',7,1],
  ['Amp Blast','Sound wave hits all foes.',11,1],
  ['Soundcheck','Block 80% of a hit. Recover 5 SP.',-5,1],
  ['Encore','Go first. Heal active party 38 HP.',8,1],
  ['Guitar Solo','Huge shred hit. Once a battle.',16,28]
 ].filter(m=>book||annaLevel()>=m[3])
}
function annaView(){
 const a=P.anna,s=annaStats(),xp=xpProgress(a.xp,levelXP);
 const {x,y,w,h}=modal('Anna   /   Guitarist',340,318);
 const small=h<282,z=small?42:52,l=x+12,tx=l+z+7,end=x+w-12;
 annaPortrait(l,y+32,z);
 label('Lv.'+annaLevel(),tx,y+33,GOLD,1,1);
 label(isOut('anna')?'ACTIVE':'STANDBY',tx+50,y+33,isOut('anna')?MINT:FADE,1,1);
 label(a.xp+' XP',end,y+33,FADE,1,0,'right');
 for(const [i,n,cur,cap,c] of [[0,'HP',a.hp,annaMax(),MINT],[1,'SP',a.sp,annaSP(),ICE]]){
  const cy=y+44+i*11;label(n,tx,cy,c,1,1);bar(tx+20,cy,end-tx-70,cur,cap,c,EDGE);label(cur+'/'+cap,end,cy,MILK,1,0,'right')
 }
 xpMeter(tx,y+66,end-tx,xp);
 const ty=y+(small?80:94),cw=floor((w-24)/3);
 statInfo.forEach(([key],i)=>{
  const ax=l+cw*(i%3),ay=ty+floor(i/3)*(small?11:15);
  label(['Offense','Defense','Speed','Guts','Luck','Intellect'][i],ax,ay,FADE);
  label(s[key],ax+cw-7,ay,MILK,1,1,'right')
 });
 const top=ty+(small?24:33),by=y+h-36,rows=annaSkills(true),rh=floor((by-top-14)/Math.ceil(rows.length/2));
 rows.forEach(([name,tip,cost,lv],i)=>{
  const ax=l+i%2*floor((w-21)/2),ay=top+floor(i/2)*rh,bw=i===rows.length-1?w-24:floor((w-27)/2),locked=annaLevel()<lv;
  const choose=()=>{selected=i;sfx('tap');announce(name+'. '+tip)};
  const hot=button(ax,ay,bw,rh-2,choose,name);
  cut(ax,ay,bw,rh-2,selected===i?'#7a2b52':hot?EDGE:'#303e61',2);
  const cy=ay+floor((rh-2)/2);
  at(ax+3,cy-8,()=>annaSymbol(name));label(name,ax+23,cy-3,locked?FADE:MILK,1,bw>127?1:0);
  label(locked?'L'+lv:cost<0?'+'+(-cost):cost,ax+bw-5,cy-3,locked?GOLD:cost<=0?MINT:ICE,1,0,'right')
 });
 mid(rows[selected]?.[1]||'Press T or Menu > Party to swap active members.',W/2,by-12,ICE);
 inputList=rows.map(([name,tip],i)=>()=>{selected=i;announce(name+'. '+tip)});
 cols=2;
 gearFooter(l,by,w-24,[['Equipment',()=>openGear(null,'anna')],['Food',()=>{openUI('bag');bagRosa='anna'}],['Back',closeUI]],false)
}
function annaHud(x,y){
 const a=P.anna;
 panel(x,y,149,33,a.hp?'#ff75a0':ROSE);annaPortrait(x+6,y+5,22);
 label('Anna',x+33,y+6,MILK,1,1);
 label(a.hp?'HP '+a.hp+'/'+annaMax():'Down',x+141,y+6,a.hp?MINT:ROSE,1,0,'right');
 bar(x+33,y+19,55,a.hp,annaMax(),MINT,'#229476');
 label('SP '+a.sp+'/'+annaSP(),x+141,y+18,ICE,1,0,'right');
 button(x,y,149,33,openAnna,'Anna (U)')
}
// Party Switch UI — pick up to 4 active members (Brendan + up to 3 companions).
let partyPick=null;
function openPartyMenu(){
 syncParty();partyPick=null;openUI('party');
 announce('Party lineup. '+activePartyIds().length+' of 4 active. Standby members earn 25 percent XP. Select a companion to swap.')
}
function memberMeta(id){
 if(id==='hero')return {name:'Brendan',role:'Leader',lv:level(),hp:P.hp,max:hpMax(),mp:'SP '+P.sp,tint:MILK};
 if(id==='pup')return {name:'Chumley',role:'Good Boy',lv:dogLevel(),hp:pup().hp,max:dogMax(),mp:'Pep',tint:GOLD};
 if(id==='rosa')return {name:'Rosa',role:'Fire / Glass',lv:rosaLevel(),hp:P.rosa.hp,max:rosaMax(),mp:'SP '+P.rosa.sp,tint:'#ff9e66'};
 if(id==='nick')return {name:'Nicholas',role:'Ice / Fork',lv:nickLevel(),hp:P.nick.hp,max:nickMax(),mp:'SP '+P.nick.sp,tint:ICE};
 if(id==='anna')return {name:'Anna',role:'Guitar / Sound',lv:annaLevel(),hp:P.anna.hp,max:annaMax(),mp:'SP '+P.anna.sp,tint:'#ff75a0'};
 return {name:'Dimitri',role:'Wind / Staff',lv:dimitriLevel(),hp:P.dimitri.hp,max:dimitriMax(),mp:'SP '+P.dimitri.sp,tint:'#52e0a8'}
}
function drawMemberIcon(id,x,y,size){
 if(id==='hero'){cut(x,y,size,size,'#5172a4',3);updatePortrait();stamp(portrait,x,y,1,size,size)}
 else if(id==='pup')pupPortrait(x,y,size,size);
 else if(id==='rosa')rosaPortrait(x,y,size);
 else if(id==='nick')nickPortrait(x,y,size);
 else if(id==='anna')annaPortrait(x,y,size);
 else dimitriPortrait(x,y,size)
}
function togglePartyMember(id){
 if(id==='hero'){sfx('bad');sub='Brendan always leads the party.';announce(sub);return}
 const active=syncParty();
 if(partyPick){
  if(partyPick===id){partyPick=null;sub='Swap canceled.';sfx('tap');announce(sub);return}
  const aIn=active.includes(partyPick),bIn=active.includes(id);
  if(aIn!==bIn){
   const outId=aIn?partyPick:id,inId=aIn?id:partyPick;
   active[active.indexOf(outId)]=inId;
   P.party=active;partyPick=null;trail=[];walk=0;
   sub=memberMeta(inId).name+' tagged in for '+memberMeta(outId).name+'!';
   chime([67,72,79],.06);save();announce(sub);return
  }
  partyPick=id;sfx('tap');sub='Pick an '+(bIn?'standby':'active')+' member to swap with '+memberMeta(id).name+'.';announce(sub);return
 }
 if(active.includes(id)){
  if(allCompanions().length<=3){
   sfx('bad');sub='Recruit a 5th member in Forest Park to swap!';announce(sub);return
  }
  partyPick=id;sfx('select');sub='Swap '+memberMeta(id).name+' with whom?';announce(sub);return
 }
 if(active.length<3){
  active.push(id);P.party=active;trail=[];walk=0;
  sub=memberMeta(id).name+' joined the active party!';chime([67,72,79],.06);save();announce(sub);return
 }
 partyPick=id;sfx('select');sub='Pick an active companion to swap out for '+memberMeta(id).name+'.';announce(sub)
}
function partyMenuView(){
 syncParty();
 const roster=['hero',...allCompanions()];
 const {x,y,w,h}=modal('Party   /   '+activePartyIds().length+' of 4 active',356,min(H-10,318));
 const l=x+12,span=w-24,top=y+31,by=y+h-36,bottom=by-16;
 const rh=floor((bottom-top)/max(4,roster.length));
 inputList=[];cols=1;
 roster.forEach((id,i)=>{
  const m=memberMeta(id),out=isOut(id),picked=partyPick===id,on=selected===i;
  const dy=top+i*rh,cy=dy+floor((rh-3)/2),run=()=>togglePartyMember(id);
  inputList.push(run);
  const hot=button(l,dy,span,rh-3,run,m.name+(out?' Active':' Standby'));
  cut(l,dy,span,rh-3,picked?'#8c3959':on?GOLD:hot?EDGE:out?'#2c4668':'#252c49',3);
  if(on&&!picked)box(l+2,dy+rh-5,span-4,2,'#d78c45');
  const z=min(rh-9,32);
  drawMemberIcon(id,l+5,cy-floor(z/2),z);
  const tx=l+z+11,fg=on&&!picked?NAVY:MILK,dim=on&&!picked?'#4d3145':FADE;
  label(m.name,tx,cy-9,fg,1,1);
  label('Lv.'+m.lv,tx+64,cy-9,on&&!picked?NAVY:GOLD,1,1);
  label('HP '+m.hp+'/'+m.max+'   '+m.role,tx,cy+2,dim);
  const badge=id==='hero'?'LEADER':picked?'SWAP...':out?'ACTIVE':'STANDBY';
  const bCol=id==='hero'?GOLD:picked?GOLD:out?MINT:FADE;
  const bw=measure(badge,1,1)+10;
  cut(l+span-bw-5,cy-7,bw,14,on&&!picked?NAVY:'#151d3a',2);
  mid(badge,l+span-5-floor(bw/2),cy-4,bCol,1,1)
 });
 const tip=sub||(partyPick?'Select another companion to complete the swap.':benchIds().length?'Standby members earn 25% XP. Pick any companion to swap.':'Max 4 active at once. Standby members earn 25% XP.');
 mid(tip,W/2,by-12,partyPick?GOLD:ICE,1,measure(tip,1,1)<span?1:0);
 gearFooter(l,by,span,[['Done',()=>{partyPick=null;closeUI()}]],false)
}

// Unified active-party battle HUD (supports 2, 3, or 4 active members in any mix).
function partyTeamHud(b,x,y,w,tiny,short){
 const ids=activePartyIds();
 const active=b.phase==='choose'?(b.pickingDimitri?'dimitri':b.pickingAnna?'anna':b.pickingNick?'nick':b.pickingRosa?'rosa':b.pickingPup?'pup':'hero'):b.phase;
 const cards=ids.map(id=>{
  if(id==='hero')return ['hero','Brendan',P.hp,hpMax(),'SP '+P.sp,b.hurt,MILK,''];
  if(id==='pup')return ['pup','Chumley',pup().hp,dogMax(),'Pep '+b.pep,b.dogHurt,ICE,''];
  if(id==='rosa'){
   const st=b.rosaSleep?'Sleep':b.rosaDaze?'Daze':b.rosaParalysis?'Shock':b.rosaTicks?ailments[b.rosaIll].name:'';
   return ['rosa','Rosa',P.rosa.hp,rosaMax(),'SP '+P.rosa.sp,b.rosaHurt,'#ffab69',st]
  }
  if(id==='nick'){
   const st=b.nickSleep?'Sleep':b.nickDaze?'Daze':b.nickParalysis?'Shock':b.nickTicks?'Poison':'';
   return ['nick','Nicholas',P.nick.hp,nickMax(),'SP '+P.nick.sp,b.nickHurt,ICE,st]
  }
  if(id==='anna'){
   const st=b.annaSleep?'Sleep':b.annaDaze?'Daze':b.annaParalysis?'Shock':b.annaTicks?ailments[b.annaIll].name:'';
   return ['anna','Anna',P.anna.hp,annaMax(),'SP '+P.anna.sp,b.annaHurt,'#ff75a0',st]
  }
  const st=b.dimitriSleep?'Sleep':b.dimitriDaze?'Daze':b.dimitriParalysis?'Shock':b.dimitriTicks?ailments[b.dimitriIll].name:'';
  return ['dimitri','Dimitri',P.dimitri.hp,dimitriMax(),'SP '+P.dimitri.sp,b.dimitriHurt,'#52e0a8',st]
 });
 const n=cards.length,width=tiny?floor((w-(n-1)*2)/n):149,h=tiny?(short?23:49):(n>=4?16:21),gap=n>=4?17:22;
 cards.forEach(([id,name,hp,cap,mp,hit,col,state],i)=>{
  const ax=x+(tiny?(width+2)*i:0),ay=y+(tiny?0:gap*i),on=active===id,hurt=time-hit<.3;
  const edge=!hp||hurt?ROSE:on?GOLD:col,val=hp?hp+'/'+cap:'Down';
  cut(ax,ay,width,h,edge,2);cut(ax+1,ay+1,width-2,h-2,hurt?'#6c2943':on?'#483b53':PANEL,2);
  const tag=glued(b,name)?'Sticky':hp&&state?state:(tiny&&n>=4&&name==='Nicholas'?'Nick':tiny&&n>=4&&name==='Chumley'?'Chum':name);
  if(h===49){
   mid(tag,ax+width/2,ay+6,edge,1,1);
   mid('HP '+(hp?hp:'KO'),ax+width/2,ay+17,hp?MINT:ROSE);
   bar(ax+5,ay+27,width-10,hp,cap,MINT,'#259361');mid(mp,ax+width/2,ay+37,id==='pup'?GOLD:ICE)
  }else if(tiny){
   label(tag,ax+4,ay+3,edge,1,1);label(hp||'KO',ax+width-4,ay+3,hp?MINT:ROSE,1,1,'right');
   bar(ax+4,ay+13,max(10,width-38),hp,cap,MINT,'#259361');label(mp.replace('SP ','').replace('Pep ',''),ax+width-4,ay+13,id==='pup'?GOLD:ICE,1,0,'right')
  }else if(h===16){
   label(tag,ax+5,ay+3,edge,1,1);label(val,ax+104,ay+3,hp?MINT:ROSE,1,0,'right');label(mp,ax+144,ay+3,id==='pup'?GOLD:ICE,1,0,'right');
   box(ax+5,ay+12,width-10,2,EDGE);if(hp)box(ax+5,ay+12,round((width-10)*hp/cap),2,MINT)
  }else{
   label(tag,ax+6,ay+5,edge,1,1);label(val,ax+99,ay+5,hp?MINT:ROSE,1,0,'right');label(mp,ax+143,ay+5,id==='pup'?GOLD:ICE,1,0,'right');
   box(ax+5,ay+15,width-10,2,EDGE);if(hp)box(ax+5,ay+15,round((width-10)*hp/cap),2,MINT)
  }
 })
}

// Anna's battle planning, moves, and custom sound-wave animations.
const canPlanAnna=b=>annaUp()&&!b.annaSleep&&!glued(b,'Anna');
const annaFirst=cmd=>['Riff Break','Soundcheck','Encore'].includes(cmd);
function planAnna(b,hero,dog=null,rosa=null,nick=null){
 b.pickingPup=b.pickingRosa=b.pickingNick=false;b.pickingAnna=true;
 b.heroPlan=hero;b.plannedDog=dog;b.plannedRosa=rosa;b.plannedNick=nick;
 b.choiceError='';b.preview=null;selected=0;sub='';inputList=[];buttons=[];
 announce('Anna. '+P.anna.hp+' HP. '+P.anna.sp+' SP. '+(headlinerDue(b)?'Riff Break stops Stadium Feedback!':carouselDue(b)?'Riff Break stops Merry-Go-Roundhouse!':'Choose a move. Strum costs no SP.'))
}
function annaChoices(b){
 const moves=annaSkills();
 if(unisphereDue(b))moves[2][1]='Goes first. Cancels Planetary Convergence!';
 if(hellGateDue(b))moves[2][1]='Goes first. Halves Hell Gate Surge!';
 if(headlinerDue(b))moves[2][1]='Goes first. Harmonizes Stadium Feedback!';
 if(carouselDue(b))moves[2][1]='Goes first. Shatters Merry-Go-Roundhouse!';
 return [...moves,b.plannedNick||b.plannedRosa||b.plannedDog||b.heroPlan?['Back','Change the previous move.']:['Run','Leave this battle.']]
}
function undoAnna(b){
 const h=b.heroPlan,d=b.plannedDog,r=b.plannedRosa,nk=b.plannedNick;
 if(!h&&!d&&!r&&!nk)return;
 b.pickingAnna=false;b.plannedNick=null;b.preview=null;
 if(nk){planNick(b,h,d,r);selected=max(0,nickChoices(b).findIndex(([name])=>name===nk.cmd))}
 else if(r){planRosa(b,h,d);selected=max(0,rosaChoices(b).findIndex(([name])=>name===r.cmd))}
 else if(d){b.plannedDog=null;planForChumley(b,h);selected=max(0,pupChoices(b).findIndex(([name])=>name===d.cmd))}
 else cancelPupChoice(b)
}
function lockAnna(b,cmd,cost,target){
 const h=b.heroPlan;
 if(canPlanDimitri(b)){planDimitri(b,h,b.plannedDog,b.plannedRosa,b.plannedNick,{cmd,cost,target});return}
 b.dogAction=b.plannedDog;b.rosaAction=b.plannedRosa;b.nickAction=b.plannedNick;b.annaAction={cmd,cost,target};
 b.heroPlan=b.plannedDog=b.plannedRosa=b.plannedNick=null;
 b.pickingAnna=false;b.preview=null;b.choiceError='';selected=0;sub='';buttons=[];inputList=[];
 if(h)lockHeroMove(b,h);
 else{b.pending=null;b.guarding=false;queueParty(b)}
}
function chooseAnna(b,cmd,cost,i){
 if(['Strum','Power Chord','Riff Break','Guitar Solo'].includes(cmd)&&living(b).length>1){chooseTarget(b,cmd,cost,i);return}
 lockAnna(b,cmd,cost,living(b)[0])
}
function annaMove(b,{cmd,cost,target}){
 const a=P.anna,s=b.annaStats;
 b.phase='anna';b.focus=null;b.note='';b.critical=false;b.sound=null;
 b.annaCmd=cmd;b.annaAt=time;b.next=time+.86;
 if(b.annaParalysis&&!annaFirst(cmd)&&chance(25)){
  b.line='Anna is paralyzed!';b.note='She missed the fret.';b.annaCmd='';announce(b.line);return
 }
 a.sp=clamp(a.sp-cost,0,annaSP());
 if(cmd==='Soundcheck'){
  b.annaGuard=true;b.annaDaze=false;b.line='Anna checked her levels!';
  b.note='Guarded!  +5 SP';chime([64,69,73,76],.07)
 }else if(cmd==='Encore'){
  const healed=[];
  if(P.hp){const g=min(38,hpMax()-P.hp);P.hp+=g;if(g)healed.push('Brendan +'+g)}
  if(pupUp()){const g=min(38,dogMax()-pup().hp);pup().hp+=g;if(g)healed.push('Chumley +'+g)}
  if(rosaUp()){const g=min(38,rosaMax()-P.rosa.hp);P.rosa.hp+=g;if(g)healed.push('Rosa +'+g)}
  if(nickUpActive()){const g=min(38,nickMax()-P.nick.hp);P.nick.hp+=g;if(g)healed.push('Nicholas +'+g)}
  if(annaUp()){const g=min(38,annaMax()-a.hp);a.hp+=g;if(g)healed.push('Anna +'+g)}
  if(dimitriUp()){const g=min(38,dimitriMax()-P.dimitri.hp);P.dimitri.hp+=g;if(g)healed.push('Dimitri +'+g)}
  b.line='Encore! Warm chords heal the whole party!';
  b.note=healed.length?healed.slice(0,3).join('  /  '):'Everyone is already topped off!';
  chime([64,68,71,76,80],.07)
 }else{
  const all=cmd==='Amp Blast',big=cmd==='Guitar Solo',riff=cmd==='Riff Break',strum=cmd==='Strum';
  const targets=all?living(b):[target.hp?target:living(b)[0]];
  b.focus=b.target=targets[0];b.critical=(strum||big)&&chance(s.guts);
  if(big)b.soloUsed=true;
  const boost=b.annaBoost?1.45:1;b.annaBoost=false;
  const dmg=strum?attackPower(s,b.guitar):round(s.intelligence*(big?1.95:all?.72:riff?.88:.66))+(b.guitar?.power||0)+(big?24:6);
  const damage=targets.map(f=>{
   const mod=strum?1:['shroom','owl','carousel','gargoyle','vinyl','headliner','reelghost','piano','neonsign','unisphere'].includes(f.kind)?1.3:1;
   return scaledHit((dmg+int(0,3)-(strum?shellPenalty(f,'Strike'):0))*(b.critical?1.5:1)*(b.annaDaze?.75:1)*boost*mod,all?areaScale(b):1)
  });
  b.annaDaze=false;
  if(big)b.annaBoost=true;
  b.sound={strum,all,big,riff,targets,damage,landed:false};
  b.line=strum?'Anna swings her guitar!':'Anna played '+cmd+'!';
  b.next=time+.34;chime(big?[64,68,71,76,83,88]:strum?[52,59]:[64,71,76],.07)
 }
 announce(b.line+' '+b.note)
}
function annaImpact(b){
 const a=b.sound;a.landed=true;
 if(a.strum){
  const d=physicalHit(b,b.target,a.damage[0]);
  b.line=d?(b.critical?'Critical! ':'')+'Anna struck for '+d+'!':'The foe dodged!';
  if(b.guitar?.notes)chime(b.guitar.notes,.045);else sfx('punch')
 }else{
  a.targets.forEach((f,i)=>hitFoe(b,f,a.damage[i]));
  b.line=b.annaCmd+' hit for '+a.damage.join(', ')+'!';
  if(a.riff&&(carouselDue(b)||headlinerDue(b)||hellGateDue(b)||unisphereDue(b))){b.riffTurn=b.turn;b.note=unisphereDue(b)?'Harmonized the Unisphere rings!':hellGateDue(b)?'Dampened the Hell Gate arch resonance!':headlinerDue(b)?'Harmonized the arena feedback!':'The carousel calliope snaps out of tune!'}
  else if(a.riff){
   if(b.target.hp&&chance(65)){inflict(b,b.target,'confusion',1);b.note=b.target.name+' is confused by the riff!'}
   else b.note='Sharp feedback rattled the park!'
  }else if(a.all&&noWake(b))b.note=noWakeHint;
  else if(b.annaCmd==='Power Chord')b.note='Power Chord restored 3 SP.';
  else if(a.big)b.note='Crowd goes wild! Next hit boosted.';
  tone(76,0,.18,.12,'sawtooth',-12);tone(64,.05,.24,.1,'triangle',-8)
 }
 b.next=time+.63;announce(b.line+' '+b.note)
}
function hitAnna(b,f,big){
 const a=P.anna,s=b.annaStats;
 if(!b.annaGuard&&chance(dodgeRate(s))){b.lunge=false;b.line='Anna sidestepped the hit!';chime([74,81]);return}
 let d=max(1,round(foeDamage(b,f,big)*(1-s.defense/100)*(b.annaGuard?.2:1)));
 if(d>=a.hp&&!b.annaHeld&&chance(hangOnRate(s))){b.annaHeld=true;d=a.hp-1;b.note='Guts! Anna hung on!'}
 a.hp=max(0,a.hp-d);b.annaHurt=time;
 b.line=(b.annaGuard?'Anna blocked!':'Anna took a hit!')+'  -'+d+' HP';
 tone(56,0,.23,.16,'triangle',-21);
 if(!a.hp){b.note='Anna is down. Use Bag for food.';return}
 if(b.annaGuard||b.opening)return;
 const ail=afflictions[f.kind],daze=b.turn===1&&dazeOnFirst.includes(f.kind)||big&&dazeOnBig.includes(f.kind);
 const kind=ail&&(big||chance(ail[1]))?ail[0]:daze?'daze':null;
 if(!kind)return;
 if(protection(kind,a.gear)||chance(s.luck))return;
 if(kind==='sleep'&&!b.annaSlept){b.annaSleep=3;b.annaSlept=true}
 else if(kind==='paralysis')b.annaParalysis=4;
 else if(kind==='daze')b.annaDaze=true;
 else if(kind==='cold'||kind==='poison'){b.annaIll=kind;b.annaTicks=3}
 else return;
 b.note='Anna  /  '+ailments[kind].name+'!'
}
function annaRound(b){
 b.annaGuard=false;
 if(b.annaSleep)b.annaSleep--;
 if(b.annaParalysis)b.annaParalysis--;
 if(annaUp()&&b.annaTicks){
  const lost=b.annaIll==='poison'?min(2,P.anna.hp):min(1,P.anna.hp-1);
  P.anna.hp-=lost;b.annaTicks--;
  if(lost){b.annaHurt=time;return 'Anna   '+ailments[b.annaIll].name+'  -'+lost+' HP'}
 }
 return ''
}
function annaSymbol(name){
 if(name==='Strum'){gearIcon(gearById.acoustic,'weapon',0,0);return}
 if(name==='Power Chord'){staffNote(5,3,2,GOLD);shine(11,5,MILK,2);return}
 if(name==='Riff Break'){
  poly(INK,2,10,8,2,14,6,8,14);poly('#ff6387',3,10,8,3,13,6,8,13);
  line(4,12,12,4,GOLD,2);return
 }
 if(name==='Amp Blast'){
  frame(2,3,12,11,INK,'#323959');oval(8,9,4,4,INK);oval(8,9,3,3,'#ff75a0');dot(8,9,GOLD);return
 }
 if(name==='Soundcheck'){
  poly(INK,2,3,14,3,13,10,8,15,3,10);poly('#ff75a0',3,4,13,4,12,9,8,14,4,9);staffNote(7,5,1,MILK);return
 }
 if(name==='Encore'){
  oval(8,8,7,7,'#382648');oval(8,8,6,6,'#36c98e');box(6,3,4,10,MILK);box(3,6,10,4,MILK);return
 }
 // Guitar Solo
 for(let i=0;i<8;i++){const a=i*Math.PI/4;line(8+cos(a)*4,8+sin(a)*4,8+cos(a)*7,8+sin(a)*7,i%2?GOLD:'#ff75a0',2)}
 staffNote(7,4,1,MILK)
}
function annaReadout(b,fn,x,bot,w){
 const move=fn[selected]||['','',0],[cmd,tip,cost]=move;
 const back=cmd==='Back'||cmd==='Run';
 const err=b.choiceError||(back?'':moveUnavailable(b,cmd,cost));
 const tag=back?'':cost<0?'+'+(-cost)+' SP':cost>0?cost+' SP':'Free';
 const right=x+w-9,midX=x+round(w/2);
 label('Anna   /   '+cmd,x+9,bot+7,GOLD,1,1);
 if(tag)label(tag,right,bot+7,cost>P.anna.sp?ROSE:cost<=0?MINT:ICE,1,1,'right');
 const note=err||tacticMoveHint(b,cmd,tip);
 mid(note,midX,bot+20,err?ROSE:ICE,1,measure(note,1,1)<w-14?1:0)
}
function annaGrid(b,fn,ix,iy,iw,ih){
 const cn=battleCols(fn.length),rows=Math.ceil(fn.length/cn),rh=floor((ih-10)/rows);
 fn.forEach(([cmd,,cost=0],i)=>{
  const r=floor(i/cn),cw=floor((iw-12)/min(cn,fn.length-r*cn));
  const bx=ix+6+(i%cn)*cw,dy=iy+5+r*rh,on=selected===i,back=cmd==='Back'||cmd==='Run';
  const off=!back&&!!moveUnavailable(b,cmd,cost);
  const hot=button(bx,dy,cw-2,rh-2,inputList[i],cmd);
  cut(bx,dy,cw-2,rh-2,on?GOLD:hot?EDGE:off?'#242947':'#303e61',2);
  if(on)box(bx+2,dy+rh-4,cw-6,2,'#df9144');
  const cy=dy+floor((rh-2)/2);
  if(!back&&cw>=76)at(bx+3,cy-8,()=>annaSymbol(cmd));
  const tx=bx+(!back&&cw>=76?21:5);
  const short=measure(cmd)<cw-(!back&&cw>=76?38:10)?cmd:cmd.replace('Power Chord','P.Chord').replace('Soundcheck','S.Check').replace('Guitar Solo','G.Solo');
  label(short,tx,cy-4,on?NAVY:off?FADE:MILK,1,measure(short,1,1)<cw-38?1:0);
  if(!back){
   const cText=cost<0?'+'+(-cost):cost?String(cost):'0';
   label(cText,bx+cw-5,cy-4,on?NAVY:off?ROSE:cost<=0?MINT:ICE,1,0,'right')
  }
 })
}
function annaArt(b,center,bot,y,z){
 const age=time-b.annaAt,a=b.sound,s=min(2,z),px=W*.22;
 g.save();g.globalAlpha=clamp((.98-age)*5,0,1);
 at(px,bot-2,()=>{g.scale(s,s);person(0,0,'anna',1,0,false,false,P.anna.gear)});
 if(!a){
  if(b.annaCmd==='Soundcheck')for(let j=0;j<3;j++){
   const r=(10+j*7)*s;oval(px,bot-16*s,r,r,'#ff75a033')
  }else for(let j=0;j<8;j++){
   const nx=px+sin(j*3+time*4)*16*s,ny=bot-mod(age*58+14*j,s*42);
   staffNote(nx,ny,1,j%2?MINT:GOLD)
  }
 }else for(const foe of a.targets){
  const end=center(foe),u=clamp(age/.34,0,1),v=clamp((age-.34)/.63,0,1);
  if(a.strum){weaponBurst(b.guitar||gearById.acoustic,end,y,s,age-.31);continue}
  if(!a.landed){
   for(let j=0;j<6;j++){
    const q=max(0,u-j*.05);
    const sx=px+(end-px)*q,sy=bot-18*s+(y-bot+18*s)*q+sin(q*14+j)*8;
    staffNote(sx,sy,max(1,round(s)),j%2?GOLD:'#ff75a0')
   }
  }else{
   const r=round((a.big?28:18)*s*v);
   for(let j=0;j<3;j++){
    const rad=max(2,r-j*6*s);
    for(let k=0;k<18;k++){
     const ang=k*Math.PI/9+age*5;
     dot(end+cos(ang)*rad,y+sin(ang)*rad*.75,j%2?GOLD:'#ff75a0')
    }
   }
   for(let j=0;j<5;j++){
    const ang=j*Math.PI*2/5+age*4,rad=r*1.1;
    staffNote(end+cos(ang)*rad,y+sin(ang)*rad*.7,1,j%2?MILK:GOLD)
   }
  }
 }
 g.restore()
}
