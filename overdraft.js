'use strict';
// South Pier is an encounter, not a patrol. Only the victory flag and
// the awarded collar persist. Ringing the bell never consumes an item.
function visitTug(){
 const clear=won('tug');
 halt();openUI('harbor');
 if(clear)chime([64,67,72,79,83],.15);
 else{tone(40,0,.7,.12,'triangle',-2);tone(47,.06,.68,.09,'triangle',-2)}
 announce(clear?'Broad Channel. Fifth note recovered. Chumley earned the First Mate Collar. The A train is open at stop 2. Keep exploring.':
  'South Pier. S.S. Overdraft. Boss 2. Level 14 or above recommended. Ring the bell to fight or leave the pier.')
}
function summonTug(){
 if(won('tug')||mode!=='harbor')return;
 chime([81,88,93],.14);tone(35,.4,.92,.19,'triangle',-3);
 talk('S.S. Overdraft',[
  "The bell rings once. From inside the empty wheelhouse, something rings back. The ropes go slack.",
  "ALL ABOARD. Next stop, Broad Channel.",
  "Chumley looks down at the pier. We're already in Broad Channel.",
  "WE KNOW. We're taking it with us."
 ],()=>startBattle('tug'))
}
function releaseTug(){
 chime([64,67,72,79,83],.2);
 talk('South Pier',[
  "A tiny brass bell tumbles out of the smokestack. The glow fades from the wheelhouse. For the first time all night, the water sits still.",
  "The bell plays a fifth note. Chumley answers with one short bark. Every boat in the marina toots back.",
  "A little blue collar washes up at your feet. The tag reads FIRST MATE. Chumley immediately delegates all duties to you.",
  "Lou's voice booms across the bay. The A train to Howard Beach is back! Find me at stop 2 on your map. Three dollars a person. Chumley, put your wallet away."
 ],()=>showChapterEnd(2))
}
function harborView(){
 const clear=won('tug'),t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal(clear?'Chapter 2   /   Clear!':'South Pier   /   Boss 2',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  ghostBay(span,rise,t,clear?'dawn':'night',.25);
  const z=min((span-74)/92,(rise-10)/53,3.1),bx=round(span*.625),by=round(rise*.9+sin(t*2)*2);
  drawTug(bx,by,z,clear?'calm':'haunt',t);
  // The group watches from the end of the pier.
  const foot=rise-13;
  box(0,foot,82,15,INK);box(0,foot+1,81,3,'#ffb479');box(0,foot+5,81,2,'#8d4e4d');
  for(let i=3;i<81;i+=13)box(i,foot,1,4,'#854649');
  for(let i=6;i<80;i+=30)frame(i,foot-5,8,24,INK,'#754558');
  if(P.rosa)person(17,foot,'rosa',1,0,false,false,P.rosa.gear);
  person(P.rosa?41:29,foot,'hero',1,0,false,false,P.gear);
  puppy(P.rosa?63:53,foot,1,0);
  if(clear){
   const ny=foot-38+round(2*sin(t*4));
   staffNote(67,ny,2,INK);staffNote(66,ny-1,2,GOLD);shine(78,ny+3,MILK,2)
  }
 }));
 const first=clear?'Fifth note recovered!':'S.S. Overdraft';
 mid(first,W/2,y+h-81,clear?MINT:GOLD,2,1);
 if(clear){
  mid('Chumley earned the First Mate Collar.',W/2,y+h-60,MILK);
  mid('+3 ATK   +6 DEF   +1 starting Pep',W/2,y+h-48,ICE);
  simpleList([['Keep exploring',roam]],x+floor((w-152)/2),y+h-36,152,25)
 }else{
  mid('A ghost tug is towing the island away.',W/2,y+h-61,MILK);
  mid(P.rosa?'Lv. 14+   /   Save Pep for Big Bark.':'Lv. 14+   /   Rosa can help. See stop 6.',W/2,y+h-48,ICE);
  simpleList([['Ring the bell',summonTug],['Leave the pier',roam]],x+12,y+h-36,w-24,25,4,2)
 }
}
function tugMusic(i,t,hot){
 // A swaying six-beat horn part. The second phase picks up the tempo.
 const bar=floor(i/6),beat=i%6,root=[38,38,34,33,38,41,34,33][bar];
 if(beat===0||beat===3){
  tone(root+(beat?7:0),t,.42,.15,'triangle');
  tone(44,t,.11,.11,'sine',-16)
 }
 if(beat===2||beat===5){
  tone(root+19,t,.13,.05,'square');
  tone(root+24,t,.16,.06,'triangle')
 }
 const melody=[[74,0,72,69,0,65],[64,65,67,69,0,0],[70,0,69,65,0,62],[64,0,61,57,0,0],
  [74,0,77,81,0,79],[77,76,72,69,0,0],[70,0,74,72,0,70],[69,0,64,61,64,69]][bar][beat];
 if(melody){tone(melody,t,.29,.088,'triangle');if(hot)tone(melody-12,t,.16,.045,'sawtooth')}
}
function wakeDue(b){
 return b?.kind==='tug'&&b.foes[0].second&&bigMove(b,b.foes[0])
}
function wakeTip(b){
 if(pup().hp&&b.pep>=barkCost())return 'Ghost Wake! Big Bark stops the wave.';
 const defenses=[P.hp&&'Guard',pup().hp&&'Stay',rosaUp()&&'Fire Wall'].filter(Boolean);
 return 'Ghost Wake! '+defenses.join(' / ')+'.'
}
function tugTurnNotice(b){
 const f=b.foes[0];
 if(!threatens(b,f))return '';
 if(f.second)return wakeTip(b);
 const who=enemyAim(b,f);
 return 'Anchor Drop! '+(who==='Rosa'?'Fire Wall protects Rosa.':who==='Chumley'?'Try Guard Dog.':'Brendan, guard now.')
}
function tugBell(b){
 const text=tugTurnNotice(b);
 if(!text)return '';
 tone(42,0,.57,.18,'triangle',-2);tone(49,.04,.55,.09,'triangle',-2);
 return text+' '
}
function tugAttack(b,f){
 b.specialAt=time;b.lunge=true;
 const wake=f.second;
 if(wake&&b.barkTurn===b.turn){
  b.trick='echo';b.lunge=false;
  b.line='Chumley out-honked the foghorn!';
  b.note='Ghost Wake canceled. No damage!';
  chime([57,62,69,74],.09);return
 }
 if(!wake){
  b.trick='anchor';tone(43,0,.57,.16,'sawtooth',-18);
  tone(36,.26,.29,.22,'triangle',-14);return
 }
 // A wake sweeps every lane once. Guard Dog draws the entire wake to
 // Chumley in one reduced hit, and Stay clears his lane if anyone is up.
 b.trick='wake';
 const hits=[],hit=foeDamage(b,f,true);
 if(!b.dogGuard||!pupUp()){
  for(const [id,who,r,s,guard,held,flash] of [
   ['hero','Brendan',P,b.stats,b.guarding,'heldOn','hurt'],
   ['rosa','Rosa',P.rosa,b.rosaStats,b.rosaGuard,'rosaHeld','rosaHurt'],
   ['nick','Nicholas',P.nick,b.nickStats,b.nickGuard,'nickHeld','nickHurt'],
   ['anna','Anna',P.anna,b.annaStats,b.annaGuard,'annaHeld','annaHurt']
  ]){
   if(!isOut(id)||!r?.hp)continue;
   let d=min(r.hp,max(1,round(hit*(1-s.defense/100)*(guard?.2:1))));
   if(d>=r.hp&&!b[held]&&chance(hangOnRate(s))){b[held]=true;d--}
   r.hp-=d;b[flash]=time;hits.push(who+' -'+d)
  }
 }
 if(pupUp()&&(!b.dogStay||!hits.length)){
  const old=pup().hp;
  hitChumley(b,hit*.85);hits.push('Chumley -'+(old-pup().hp))
 }
 b.lunge=true;b.line='Ghost Wake sweeps the pier!';b.note=hits.join(' / ');
 tone(35,0,.7,.19,'sawtooth',-6);tone(42,.04,.64,.16,'triangle',-6);
 for(let i=0;i<7;i++)tone(70+i*2,.2+.046*i,.24,.05,'sine',-16)
}
