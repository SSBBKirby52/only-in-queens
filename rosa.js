'use strict';
// The dock light is its own encounter. It never consumes a roaming patrol.
const glassArtist={id:'rosa',who:'rosa',name:'Rosa',place:'Shad Creek',x:305,y:4624};
const rosaLevel=()=>levelIndex(P.rosa.xp,levelXP)+1;
const rosaMax=(lv=rosaLevel())=>32+(lv-1)*6;
const rosaSP=(lv=rosaLevel())=>17+(lv-1)*4;
const rosaUp=()=>rosaActive()&&P.rosa.hp>0;
const partyOut=()=>!P.hp&&!pupUp()&&!rosaUp()&&!nickUpActive()&&!annaUp()&&!dimitriUp();
function rosaStats(gear=P.rosa.gear,lv=rosaLevel()){
 const s=statsFor(lv,gear);
 s.offense-=2;s.defense=max(0,s.defense-3);s.speed+=2;s.intelligence+=3;
 return s
}
function restRosa(r=P.rosa){
 if(r){r.hp=rosaMax();r.sp=rosaSP()}
}
function joinRosa(){
 // Match the party on recruitment. XP belongs to her from here on out.
 P.rosa={xp:P.xp,gear:{}};restRosa()
}
function rosaQuest(){
 if(P.rosa)return;
 see('rosa');
 talk('Rosa',[
  "I'm Rosa. I blow glass. Usually I make little dolphins for people who swear they saw one here.",
  "I made that beacon too. Then a buoy hopped up on the pier and swallowed the flame. Glass and all.",
  "I can make fire with my hands. Getting it OUT of a buoy is a whole separate union."
 ],()=>{openUI('beacon');announce('Help Rosa get the beacon light back?')})
}
function beaconView(){
 const {x,y,w,h}=modal('The missing light',309,189);
 cut(x+12,y+33,w-24,75,'#245775',3);
 for(let i=0;i<7;i++)box(x+13,y+72+5*i,w-26,2,'#367d95');
 for(let i=0;i<10;i++)shine(x+26+(i*71)%(w-52),y+42+i*4,'#b1e8ef',1);
 at(W/2-46,y+105,()=>{g.scale(1.7,1.7);person(0,0,'rosa',0,0,false,false,{})});
 enemySprite('buoy',W/2+43,y+103,2);
 mid('Help Rosa relight the pier?',W/2,y+118,MILK,1,1);
 mid('Win the fight to recruit her.',W/2,y+134,'#ffbc77');
 simpleList([['Fight the buoy',()=>{
  if(P.rosa)return;
  startBattle('buoy','buoy',{beacon:true,intro:'A little flame winks from inside.',winText:'A warm glass star drops onto the pier.'})
 }],['Later',roam]],x+12,y+h-38,w-24,26,4,2)
}
function welcomeRosa(){
 scatterEnemies(4);chime([60,67,72,76,79,84],.105);
 talk('Rosa',[
  "There you are, little star. Back in the lamp you go.",
  "Wait. The light's blinking in time with the subway chime. Those odd things all over Queens... you're following them too?",
  "Count me in. Your dog already gave me the tour of his treat bag.",
  "Rosa joined at level "+rosaLevel()+"! She acts after you pick Chumley's move. Kick is free. Cinder restores SP.",
  "Pick Rosa in Equipment to share outfits. Look for her lanterns at Drift Weapons and Starline."
 ],()=>{roam();notify('Rosa joined the party!   R  /  Rosa')})
}
function pierBeacon(x,y,t){
 frame(x-4,y-26,9,26,INK,'#98474b');frame(x-7,y-5,15,6,INK,'#efbb71');
 frame(x-7,y-39,15,17,INK,P.rosa?'#ff852b':'#446178',2);
 poly(INK,x-11,y-38,x,y-49,x+11,y-38);poly('#eb5b43',x-8,y-39,x,y-47,x+8,y-39);
 box(x-9,y-39,19,2,GOLD);box(x-4,y-36,1,10,'#d0e7e0');
 if(P.rosa){
  oval(x,y-31,16+round(2*sin(t*3)),16,'#ffaa3429');
  shine(x,y-31,'#fffeb0',5);
  for(let i=0;i<4;i++)dot(x+round(sin(t*3+i)*8),y-33-mod(t*10+6*i,24),GOLD)
 }
}
// Follow the recorded steps, including sharp corners, instead of cutting across water.
function rosaPosition(){
 if(trail.length&&walk-trail[0].d>=50)return trail.findLast(a=>a.d<=walk-56)||trail[0];
 for(const [dx,dy] of [[24,1],[-24,1],[0,24],[0,-24]]){
  const r={x:P.x+dx,y:P.y+dy,face:0};
  if(!blocked(r.x,r.y)&&dist(dog,r)>14&&clearStreet(P,r))return r
 }
 return P
}
function rosaPortrait(x,y,size){
 cut(x,y,size,size,'#874753',3);
 crop(x,y,size,size,()=>at(x+floor(size/2),y+round(size*1.37),()=>{
  g.scale(size/28,size/28);person(0,0,'rosa',0,0,false,false,P.rosa?.gear||{})
 }))
}
function openRosa(){
 if(P.rosa){openUI('rosa');announce('Rosa. Level '+rosaLevel()+'. Choose Equipment, Food or Back.')}
}
function rosaView(){
 const r=P.rosa,s=rosaStats(),xp=xpProgress(r.xp,levelXP);
 const {x,y,w,h}=modal('Rosa   /   Glass artist',340,318);
 const small=h<282,z=small?42:52,l=x+12,tx=l+z+7,end=x+w-12;
 rosaPortrait(l,y+32,z);
 label('Lv.'+rosaLevel(),tx,y+33,GOLD,1,1);label(r.xp+' XP',end,y+33,FADE,1,0,'right');
 for(const [i,n,a,b,c] of [[0,'HP',r.hp,rosaMax(),MINT],[1,'SP',r.sp,rosaSP(),ICE]]){
  const cy=y+44+i*11;label(n,tx,cy,c,1,1);bar(tx+20,cy,end-tx-70,a,b,c,EDGE);label(a+'/'+b,end,cy,MILK,1,0,'right')
 }
 xpMeter(tx,y+66,end-tx,xp);
 const ty=y+(small?80:94),cw=floor((w-24)/3);
 statInfo.forEach(([key,name],i)=>{
  const a=l+cw*(i%3),b=ty+floor(i/3)*(small?11:15);
  label(['Offense','Defense','Speed','Guts','Luck','Intellect'][i],a,b,FADE);
  label(s[key],a+cw-7,b,MILK,1,1,'right')
 });
 const top=ty+(small?24:33),by=y+h-36,rows=rosaSkills(true),rh=floor((by-top-14)/Math.ceil(rows.length/2));
 rows.forEach(([name,tip,cost,lv],i)=>{
  const a=l+i%2*floor((w-21)/2),b=top+floor(i/2)*rh,cw=i===rows.length-1?w-24:floor((w-27)/2),locked=rosaLevel()<lv;
  const choose=()=>{selected=i;sfx('tap');announce(name+'. '+tip)};
  const hot=button(a,b,cw,rh-2,choose,name);
  cut(a,b,cw,rh-2,selected===i?'#784053':hot?EDGE:'#303e61',2);
  const cy=b+floor((rh-2)/2);
  moveIcon(name,a+3,cy-8);label(name,a+23,cy-3,locked?FADE:MILK,1,cw>127?1:0);
  label(locked?'L'+lv:cost<0?'+'+(-cost):cost,a+cw-5,cy-3,locked?GOLD:cost<=0?MINT:ICE,1,0,'right')
 });
 mid(rows[selected]?.[1]||'R switches who wears gear or eats.',W/2,by-12,ICE);
 inputList=rows.map(([name,tip],i)=>()=>{selected=i;announce(name+'. '+tip)});
 cols=2;
 gearFooter(l,by,w-24,[['Equipment',()=>openGear(null,true)],['Food',()=>{openUI('bag');bagRosa=true}],['Back',closeUI]],false)
}

// In the field and at the end of a battle everyone keeps their own meter.
function rosaHud(x,y){
 const r=P.rosa;
 panel(x,y,149,33,r.hp?'#ffae6f':ROSE);rosaPortrait(x+6,y+5,22);
 label('Rosa',x+33,y+6,MILK,1,1);
 label(r.hp?'HP '+r.hp+'/'+rosaMax():'Down',x+141,y+6,r.hp?MINT:ROSE,1,0,'right');
 bar(x+33,y+19,55,r.hp,rosaMax(),MINT,'#229476');
 label('SP '+r.sp+'/'+rosaSP(),x+141,y+18,ICE,1,0,'right');
 button(x,y,149,33,openRosa,'Rosa (R)')
}
function trioHud(b,x,y,w,tiny,short){
 const active=b.phase==='choose'?(b.pickingRosa?2:b.pickingPup?1:0):['hero','pup','rosa'].indexOf(b.phase);
 const state=b.rosaSleep?'Sleep':b.rosaDaze?'Daze':b.rosaParalysis?'Shock':b.rosaTicks?ailments[b.rosaIll].name:'';
 const cards=[
  ['Brendan',P.hp,hpMax(),'SP '+P.sp,b.hurt,MILK],
  ['Chumley',pup().hp,dogMax(),'Pep '+b.pep,b.dogHurt,ICE],
  ['Rosa',P.rosa.hp,rosaMax(),'SP '+P.rosa.sp,b.rosaHurt,'#ffab69']
 ];
 const width=tiny?floor((w-4)/3):149,h=tiny?short?23:49:21;
 cards.forEach(([name,hp,cap,mp,hit,col],i)=>{
  const a=x+(tiny?(width+2)*i:0),v=y+(tiny?0:22*i),on=active===i,hurt=time-hit<.3;
  const edge=!hp||hurt?ROSE:on?GOLD:col,val=hp?hp+'/'+cap:'Down';
  cut(a,v,width,h,edge,3);cut(a+1,v+1,width-2,h-2,hurt?'#6c2943':on?'#483b53':PANEL,2);
  const tag=glued(b,name)?'Sticky':i===2&&hp&&state?state:name;
  if(h===49){
   mid(tag,a+width/2,v+6,edge,1,1);
   mid('HP '+val,a+width/2,v+17,hp?MINT:ROSE);
   bar(a+6,v+27,width-12,hp,cap,MINT,'#259361');mid(mp,a+width/2,v+37,i===1?GOLD:ICE)
  }else if(tiny){
   label(tag,a+5,v+3,edge,1,1);label(hp||'KO',a+width-5,v+3,hp?MINT:ROSE,1,1,'right');
   bar(a+5,v+13,width-44,hp,cap,MINT,'#259361');label(mp,a+width-5,v+13,ICE,1,0,'right')
  }else{
   label(tag,a+6,v+5,edge,1,1);label(val,a+99,v+5,hp?MINT:ROSE,1,0,'right');label(mp,a+143,v+5,i===1?GOLD:ICE,1,0,'right');
   box(a+5,v+15,width-10,2,EDGE);if(hp)box(a+5,v+15,round((width-10)*hp/cap),2,MINT)
  }
 })
}
function trioWin(b){
 const w=min(W-18,346),x=round((W-w)/2),l=x+11,span=w-22;
 const learned=b.learned||[],title=wrap(b.winText,span),small=H<293;
 const lineH=small?13:18,header=37+title.length*11,footer=small?35:42;
 const room=H-10-header-footer-learned.length*lineH;
 const members=[false,true,...(P.rosa?['rosa']:[]),...(P.nick?['nick']:[]),...(P.anna?['anna']:[]),...(P.dimitri?['dimitri']:[])];
 const row=min(members.length>=6?31:members.length>=5?36:44,floor((room-17)/members.length)),h=header+row*members.length+17+learned.length*lineH+footer,y=round((H-h)/2);
 panel(x,y,w,h,b.instant?MINT:GOLD);label(b.instant?'Instant win!':'You won!',l,y+11,b.instant?MINT:GOLD,2,1);label('+$'+b.cash,x+w-12,y+11,MINT,2,1,'right');
 title.forEach((s,i)=>mid(s,W/2,y+30+i*11));
 let top=y+header;
 for(const who of members){rewardRow(b,l,top,span,row,who);top+=row}
 for(const m of learned){
  mid(m.owner+' learned '+m.name+'!',W/2,top+2,m.owner==='Dimitri'?'#52e0a8':m.owner==='Anna'?'#ff88b0':m.owner==='Rosa'?'#ffac73':m.dog?ICE:GOLD,1,1);
  top+=lineH
 }
 const summary=b.kind==='unisphere'?'Final Boss cleared!   Queens is saved!':flushingKinds.includes(b.kind)?'Flushing patrols   '+flushingWins()+' / '+flushingPatrols.length:b.kind==='hellgate'?'Boss 7 cleared!   Hell Gate Collar':b.momi?'Archive clear! Dimitri joins the party.':astoriaKinds.includes(b.kind)?'Astoria patrols   '+astoriaWins()+' / '+astoriaPatrols.length:b.kind==='headliner'?'Boss 6 cleared!   Headliner Collar':hillsKinds.includes(b.kind)?'Forest Hills patrols   '+hillsWins()+' / '+hillsPatrols.length:b.kind==='carousel'?'Boss 5 cleared!   Bandleader Collar':b.bandshell?'Stage clear! Anna joins the party.':forestKinds.includes(b.kind)?'Forest Park patrols   '+forestWins()+' / '+forestPatrols.length:b.kind==='kraken'?'Boss 4 cleared!   Surf King Collar':b.kind==='king'?'Boss 3 cleared!   Sixth note found':b.kind==='tug'?'Boss 2 cleared!   First Mate Collar':b.beacon?'Beacon lit! Rosa joins the party.':b.rematch?'Rematch   /   75% XP, full cash':b.guideLine||(
  rockKinds.includes(b.kind)?'Rockaway patrols   '+rockWins()+' / '+rockPatrols.length:
  storeKinds.includes(b.kind)?'Store patrols   '+marketClears()+' / '+shopPatrols.length:
  channelSpecies.includes(b.kind)?'Island patrols   '+channelWins()+' / '+channelPatrols.length:
  b.kind==='osprey'?'Fourth note recovered!':'First win!');
 mid(summary,W/2,top+4,b.beacon||b.bandshell||b.momi?GOLD:MINT,1,measure(summary,1,1)<span?1:0);
 choice('Continue',x+floor((w-140)/2),y+h-footer+2,140,25,0,finishBattle,true)
}
