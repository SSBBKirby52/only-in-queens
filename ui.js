'use strict';
let buttonList=[],focusMouse=false;
const phantomFrame=surface(74,58);
function visitPhantom(){
 halt();openUI('phantom');
 tone(38,0,.68,.13,'triangle',-2);chime([74,78,81],.16);
 announce('Coleman Square. The Phantom A. Boss 1. Level 5 or above recommended. Play the chime to fight or leave the platform.')
}
function summonPhantom(){
 if(bridgeOpen()||mode!=='phantom')return;
 chime([74,78,81],.14);tone(34,.36,.85,.18,'triangle',-3);
 talk('The conductor',[
  "The Phantom A has been circling Jamaica Bay all day. We've called every stop on the line. It keeps asking for one more.",
  "You've got the three missing notes! If we can get close enough, we could play the chime and open those doors.",
  "Chumley has been staring at the first car for a long time. He's wagging his tail."
 ],()=>startBattle('train'))
}
function phantomView(){
 const t=titleMotion.matches?0:time;
 const {x,y,w,h}=modal('Coleman Square   /   Boss 1',384,286);
 const left=x+10,top=y+31,span=w-20,rise=h-120;
 frame(left,top,span,rise,INK,INK,2);
 crop(left+2,top+2,span-4,rise-4,()=>at(left,top,()=>{
  const horizon=round(rise*.69);
  const sky=['#111335','#211c56','#3d3382','#306d97','#5cc5bd'];
  for(let i=0;i<28;i++){
   const p=i/27*(sky.length-1),a=sky[floor(p)],b=sky[min(sky.length-1,1+floor(p))];
   const c=[1,3,5].map(n=>round(parseInt(a.slice(n,n+2),16)*(1-p%1)+parseInt(b.slice(n,n+2),16)*(p%1)));
   box(0,i*horizon/28,span,Math.ceil(horizon/28)+1,'rgb('+c.join(',')+')')
  }
  for(let i=0;i<58;i++){
   const sx=mod(i*87+i*i*23,span),sy=mod(i*793,horizon);
   if(sin(2*t+i*3)>.93)shine(sx,sy,MILK,1);else dot(sx,sy,i%3?'#827bd3':'#f4defa')
  }
  const r=max(9,min(round(rise*.12),round(span*.084))),mx=round(span*.26),my=round(rise*.30);
  for(const n of [7,4])oval(mx,my,r+n,r+n,'#b6fff619');
  oval(mx,my,r,r,'#b8fcf3');oval(mx-1,my-1,r-2,r-2,'#f4ffe6');
  for(let i=0;i<8;i++){
   const cx=mod(853*i+t*3+i*i*5,span+90)-45,cy=round(horizon*.26)+mod(i*43,round(.48*horizon));
   box(cx-24,cy,48,2,'#8d86cf66');box(cx-12,cy-2,24,2,'#8d86cf66')
  }
  titlePlane(mod(round(span*.36+t*6),span+36)-18,round(horizon*.24));
  // Howard Beach skyline and distant station buildings.
  for(let i=0;i<span;i+=10){
   const dy=4+floor(5*(1+sin(i*1.3)))+(i%3===0?5:0);
   box(i,horizon-dy,11,dy,'#2f376b')
  }
  for(let i=0;i<span+26;i+=26){
   const ht=6+mod(i*7,10),roof=horizon-ht;
   box(i,roof,22,ht,'#141936');
   for(let j=4;j<19;j+=6)if((i+j)%3)box(i+j,roof+2,3,3,'#ffd477')
  }
  // Elevated track bed, ties, steel rails and signal mast.
  box(0,horizon,span,rise-horizon,'#161b39');
  box(0,horizon,span,2,'#44537c');
  for(let j=horizon+5;j<rise;j+=6)box(0,j,span,2,'#21294f');
  for(let rx=88;rx<span;rx+=14){
   box(rx,horizon+6,6,rise-horizon-12,'#2a2d4e');
   box(rx+1,horizon+7,4,1,'#4d577c')
  }
  for(const ry of [rise-22,rise-10]){
   box(78,ry,span-78,4,INK);box(78,ry+1,span-78,2,'#6b7ea4');box(78,ry+1,span-78,1,'#cde6f0')
  }
  const sigX=span-16;
  box(sigX,horizon-18,3,rise-horizon+12,INK);box(sigX+1,horizon-17,1,rise-horizon+10,'#69799c');
  cut(sigX-3,horizon-28,9,17,INK,2);
  oval(sigX+1,horizon-23,2,2,'#ff4f5a');oval(sigX+1,horizon-16,2,2,'#346080');
  if(sin(t*3)>.4)shine(sigX+1,horizon-23,ROSE,2);
  // Hovering Phantom A on the right side of the tracks.
  const z=min((span-90)/68,(rise-14)/52,3.0);
  const bx=round(span*.66),by=round(rise*.86+sin(t*2.4)*3);
  for(const n of [44,32,21])oval(bx,by-20*z,round(n*z*.72),round(n*z*.52),'#4bf5ea14');
  for(let j=0;j<10;j++){
   const px=bx+round(sin(j*17+t*1.2)*26*z),py=by-mod(round(t*14+j*19),round(42*z));
   box(px,py,max(1,round(z*.6)),max(2,round(z)),j%2?'#74ffefaa':'#9b82ff99')
  }
  // Spectral reflection across the rails beneath the hovering car.
  oval(bx,rise-14,round(25*z),round(4*z),'#0a1029bb');
  for(let i=0;i<7;i++){
   const rw=round((24-i*2.5)*z),rx=bx-rw+round(sin(t*3+i)*3);
   box(rx,rise-18+i*2,rw*2,1,i%2?'#52e9f077':'#7c6cff55')
  }
  on(phantomFrame,()=>{
   g.clearRect(0,0,74,58);
   at(37,52,()=>foeArt.train(t,0,false))
  });
  stamp(phantomFrame,bx-37*z,by-52*z,z);
  for(const d of [-1,1]){
   const hx=bx+d*16*z,hy=by-10*z;
   poly('#8dfff326',hx-2*z,hy,hx+2*z,hy,hx+d*14*z-22,rise,hx+d*14*z+22,rise)
  }
  // Howard Beach platform on the left with safety yellow edge and A sign.
  const foot=rise-13,pw=82;
  box(0,foot,pw,16,INK);box(0,foot+1,pw-2,3,'#b6becf');box(0,foot+4,pw-2,3,GOLD);
  for(let i=3;i<pw-4;i+=10)box(i,foot+4,2,3,'#d78b31');
  box(0,foot+8,pw,5,'#353d5f');
  for(const px of [10,44,72])frame(px,foot+8,7,14,INK,'#272d4c');
  // Station sign post behind the party.
  box(9,18,3,foot-18,INK);box(10,18,1,foot-18,'#7c8ba6');
  frame(4,20,42,14,INK,'#161b34');box(5,21,40,1,MILK);
  oval(12,27,4,4,'#2f75e7');mid('A',12,24,MILK);label('JFK',20,24,MILK,1,1);
  // Party watching from the platform edge, with the 3 recovered notes hovering.
  person(28,foot,'hero',1,0,mod(t+1,4.8)<.14,false,P.gear);
  puppy(58,foot,1,sin(t*4)>.3?1:0);
  const noteColors=[GOLD,MINT,ROSE];
  for(let i=0;i<3;i++){
   const nx=46+i*13,ny=foot-40-i*5+round(sin(t*3.6+i*1.7)*2);
   staffNote(nx+1,ny+1,2,INK);staffNote(nx,ny,2,noteColors[i]);
   if(sin(t*3+i*2)>.55)shine(nx+6,ny,MILK,2)
  }
 }));
 mid('The Phantom A',W/2,y+h-81,GOLD,2,1);
 mid('A ghost train is circling Jamaica Bay.',W/2,y+h-61,MILK);
 mid('Lv. 5+   /   Guard & Stay for Express.',W/2,y+h-48,ICE);
 simpleList([['Play the chime',summonPhantom],['Leave platform',roam]],x+12,y+h-36,w-24,25,4,2)
}
function choice(name,x,y,w,h,i,action,force=false){
 let hot=button(x,y,w,h,action,name);
 let on=force||selected===i;
 if(on||hot){
 cut(x,y,w,h,on?GOLD:'#4b6087',2);box(x+2,y+h-2,w-4,2,on?'#df9144':'#314565')
 }else cut(x,y,w,h,'#2c395e',2);
 let bold=measure(name,1,1)<w-7?1:0;
 mid(name,x+floor(w/2),y+floor((h-7)/2)-1,on?NAVY:MILK,1,bold)
}
function simpleList(entries,x,y,w,h=22,gap=3,columns=1){
 inputList=entries.map(a=>a[1]);cols=columns;
 let cw=floor((w-gap*(columns-1))/columns);
 entries.forEach(([name,cmd],i)=>choice(name,x+i%columns*(cw+gap),y+floor(i/columns)*(h+gap),cw,h,i,cmd))
}
function closeUI(){
 if(mode==='officer'){meetOfficer();return}
 if(mode==='title')return;
 if(mode==='intro'){endIntro();return}
 if(mode==='ride'){finishRide();return}
 if(mode==='fare'){leaveStation();return}
 if(mode==='home'){leaveHome();return}
 sfx('tap');if(mode==='world'){openUI('menu');return}
 if(atTitle()){showTitle();return}
 if(mode==='talk'){advance();return}
 if(mode==='end'){continueEnd();return}
 if(mode==='battle'){if(battle.phase==='choose'&&(sub||battle.pickingPup||battle.pickingRosa||battle.pickingNick))backBattleMenu();return}
 if(mode==='stats'&&sub==='moves'){sub='';selected=0;inputList=[];buttons=[];announce('Character stats');return}
 if(mode==='pup'){pupBack();return}
 if(mode==='gear'){gearBack();return}
 if(mode==='bestiary'){closeBestiary();return}
 if(mode==='lose'||mode==='win'){finishBattle();return}

 if(mode==='bag'&&backMode==='nick'){openNick();backMode='world';return}
 if(mode==='bag'&&backMode==='rosa'){openRosa();backMode='world';return}
 if(mode==='neighbors'){mode='journal';selected=1;inputList=[];announce('Journal');return}
 if(mode!=='menu'&&backMode==='menu'){mode='menu';selected=0;backMode='world';return}
 roam()
}
function modal(title,w,h){
 w=min(W-12,w);h=min(H-10,h);let x=round((W-w)/2),y=round((H-h)/2);
 panel(x,y,w,h);label(title,x+13,y+12,GOLD,1,1);
 let hot=button(x+w-30,y+3,26,24,closeUI,'Close');if(hot)cut(x+w-26,y+6,18,17,EDGE);icon('close',x+w-17,y+14);
 box(x+10,y+26,w-20,1,EDGE);return {x,y,w,h}
}
function overlay(){
 if(mode==='officer'){button(0,0,W,H,meetOfficer,'Meet Officer Marino');return}
 if(mode==='checkout'){box(0,0,W,H,'#111a39a6');checkoutView();return}
 if(mode==='talk'){dialog();return}
 if(mode==='end'){endView();return}
 box(0,0,W,H,'#111a39a6');
 if(mode==='fare')fareView();
 else if(mode==='map')mapView();
 else if(mode==='bestiary')bestiaryView();
 else if(mode==='harbor')harborView();
 else if(mode==='phantom')phantomView();
 else if(mode==='beacon')beaconView();
 else if(mode==='nick')nickView();
 else if(mode==='rosa')rosaView();
 else if(mode==='gear')gearView();
 else if(mode==='stats')statsView();
 else if(mode==='pup')pupView();
 else if(mode==='menu'){
 let {x,y,w,h}=modal(GAME_NAME,310,253);
 const row=floor((h-134)/4);
 const soundX=x+w-46;
 if(button(soundX-13,y+3,26,24,soundToggle,'Sound (V)'))cut(soundX-10,y+6,20,17,EDGE);
 icon(P.mute?'muted':'sound',soundX,y+14);
 status(x+13,y+35);label('$'+P.money,x+176,y+43,GOLD,1,1);label(P.xp+' XP',x+176,y+58,MINT);label(won('king')?'6th note found':P.shopKey?'Store key':won('tug')?'5th note found':won('osprey')?'4th note found':notes()+'/3 notes',x+176,y+71,ICE);
 button(x+13,y+35,149,49,()=>openUI('stats'),'Stats (C)');
 mid(objective()[0],W/2,y+94,MILK,1,1);
 simpleList([
  ['Map',()=>openUI('map')],['Bag',()=>openUI('bag')],['Equipment',()=>openGear()],
  ['Journal',()=>openUI('journal')],['Stats',()=>openUI('stats')],['How to play',()=>openUI('help')],
  ['Resume',roam],[inMarket()||objective()[1]==='market'?'Go to goal':inChannel()?(channelGoal()[1]<0?'Island map':'Go to goal'):inRefuge()?'Go to goal':P.done?'Replay scene':'Go to goal',()=>{if(inMarket())return visitShopPoint(storeGoal()[1]);if(objective()[1]==='market')return visitStop(marketDoor);if(inChannel()){const i=channelGoal()[1];if(i<0)openUI('map');else visitChannel(i)}else if(inRefuge())visitTrail(refugeGoal()[1]);else if(P.done)finale();else goToMap(objective()[1])}],['Title screen',showTitle]
 ],x+12,y+111,w-24,row-3,3,3);
 const pupWidth=floor((w-30)/3),lastY=y+111+row*3;
 if(P.nick){
  const opts=[['Bestiary',openBestiary],['Chumley',()=>openPup()],...(P.rosa?[['Rosa',openRosa]]:[]),['Nicholas',openNick]];
  const sw=floor((w-21)/opts.length)-3;
  opts.forEach(([name,fn],i)=>{inputList.push(fn);choice(name,x+12+i*(sw+3),lastY,sw,row-3,9+i,fn)})
 }else{
 if(P.rosa){
  inputList.push(openBestiary);choice('Bestiary',x+12,lastY,pupWidth,row-3,9,openBestiary)
 }else bestiaryButton(x+12,lastY,w-27-pupWidth,row-3);
 const party=()=>openPup();
 inputList.push(party);
 choice(touch?'Chumley':'Chumley (P)',P.rosa?x+15+pupWidth:x+w-12-pupWidth,lastY,pupWidth,row-3,10,party);
 if(P.rosa){inputList.push(openRosa);choice(touch?'Rosa':'Rosa (R)',x+w-12-pupWidth,lastY,pupWidth,row-3,11,openRosa)}
 }
 mid(canSave?'Autosaved in this browser':'Saving unavailable in this browser',W/2,y+h-18,canSave?FADE:ROSE)
 }else if(mode==='help'){
 const tips=sub==='tactics';
 const {x,y,w,h}=modal(tips?'Battle tips':'How to play',350,223);
 const data=tips?[
  ['Patrol','Rematches pay 75% XP, full cash.'],['Sneak','Get behind one for a free turn.'],
  P.nick?['Basics',P.rosa?'Bite, Kick and Strike are free.':'Bite and Strike are free.']:P.rosa?['Basics','Bite and Kick are free attacks.']:['Pep','Bite is free. Pounce adds 1 Pep.'],['Feed','Dog Food or Treats revive Chumley.'],
  ['Aim','Tap a foe or pick its name.'],['Reels','Focus or split. May confuse foes.'],
  ['Spark','Can paralyze. Foes may skip moves.'],['Bay Mist','Poison deals 5 HP for 3 turns.'],
  ['Lullaby','Sleep 2 moves, 1 for bosses.'],['Wake','Hits wake foes. Poison never does.'],
  ['Lv. up','Humans get +50% HP/SP.'],
  ['Defeat','Wake at home with half your cash.']
 ]:[
  ['Walk','Arrows or WASD. Shift to run.'],['Talk','Space or Enter to talk or pick.'],
  ['Touch','Tap a spot, person or shop.'],['Map','M to pick a stop. Walk to cancel.'],
  ['Stats','C for stats and skills. B for bag.'],['Cures','Map 7. Bag > Medicine.'],
  ['Gear',P.nick?'N for Nicholas. G gear. R cycles.':P.rosa?'G for gear. R switches wearer.':'G to equip. Map 8 gear, 9 weapons.'],['Chumley','P for XP, food, collars and moves.'],
  ['Skills','Tap to preview, tap again to use.'],['Menu','Esc, J journal, F bestiary, V sound']
 ];
 const gap=tips?13:15;
 data.forEach(([t,s],i)=>{label(t,x+13,y+33+gap*i,GOLD,1,1);label(s,x+66,y+33+gap*i)});
 simpleList([[tips?'Controls':'Battle tips',()=>{
  sub=tips?'':'tactics';selected=0;inputList=[];sfx('tap');announce(tips?'How to play':'Battle tips')
 }],['Got it',closeUI]],x+13,y+h-33,w-26,22,3,2)
 }else if(mode==='confirm'){
 let {x,y,w}=modal('New Game',282,119);
 paragraph(restartWarning,x+13,y+39,w-26,MILK,13);
 simpleList([['Cancel',closeUI],['Start over',beginChapter]],x+13,y+84,w-26,23,4,2)
 }else if(mode==='neighbors')neighborView();
 else if(mode==='journal'){
 if(inMarket()){storeJournal();return}
 if(inChannel()){channelJournal();return}
 if(inRefuge()){trailJournal();return}
 const count=streetWins(),pct=chapterPercent();
 let {x,y,w,h}=modal('Journal     '+pct+'% complete',317,224);
 label('Chapter '+chapter.number+' / '+chapter.area,x+13,y+35,ICE,1,1);
 for(let [i,[place,id]] of [['New Park Pizza','gull'],['Vetro','crab'],['Charles Memorial Park','radio'],['Howard Beach - JFK Airport','train']].entries()){
 let a=y+i*14+50;frame(x+14,a,7,7,FADE,NAVY);if(won(id))box(x+16,a+2,3,3,MINT);
 label(place,x+27,a,won(id)?MINT:MILK);label(id===chapter.boss&&railOpen()?'Open':won(id)?'Clear':id===chapter.boss?'Boss '+chapter.number:'Note '+(i+1),x+w-13,a,won(id)?MINT:GOLD,1,0,'right')
 }
 box(x+13,y+107,w-26,1,EDGE);label('Around the neighborhood',x+13,y+115,ICE,1,1);
 label('Street wins',x+14,y+131);label(min(count,streetGoal)+'/'+streetGoal+'    Bonus '+max(0,count-streetGoal)+'/'+(townPatrols-streetGoal),x+w-14,y+131,GOLD,1,1,'right');
 label('Subway tokens',x+14,y+145);label(P.tokens.length+' / 8',x+w-14,y+145,GOLD,1,1,'right');
 label(P.read?'Learned Rewind':'Visit the library',x+14,y+159,P.read?MINT:MILK);
 label(told('reward')?'Golden Paw':'Return 8 tokens',x+w-14,y+159,told('reward')?MINT:MILK,1,0,'right');
 mid(pct===100?'100%   Howard Beach Hall of Fame!':told('bestdog')?'Best Dog   /   Wedding complete':told('tie')?"Deliver the tie to Russo's On The Bay":'Wedding   /   Meet Gia at St. Helen',W/2,y+176,GOLD,1,W<290?0:1);
 simpleList([['Map',()=>openUI('map')],['Neighbors',()=>openUI('neighbors')],['Bestiary',openBestiary],['Close',closeUI]],x+12,y+191,w-24,22,3,4)
 }else inventory()
}
// The two bag tabs, deli and pharmacy share their item layout in medicine.js.
function neighborLabel(n){return n.name+' at '+n.place+(told(n.id)?'. Met.':'. New.')}
function neighborView(){
 const neighbors=localNeighbors();
 const {x,y,w,h}=modal('Neighbors',363,261);
 const met=neighbors.filter(n=>told(n.id)).length;
 label(met+' / '+neighbors.length+' met',x+w-37,y+12,MINT,1,1,'right');
 cols=4;
 const cw=floor((w-20)/cols),ch=floor((h-57)/3),left=x+round((w-cw*cols)/2);
 inputList=neighbors.map((n,i)=>{
  const visit=()=>{roam();toNPC(n)};
  const bx=left+i%cols*cw,by=y+31+floor(i/cols)*ch,m=bx+floor(cw/2)-1;
  const active=i===selected,hot=button(bx,by,cw-2,ch-2,visit,neighborLabel(n));
  cut(bx,by,cw-2,ch-2,active?GOLD:hot?EDGE:'#303e61',3);
  if(active)box(bx+2,by+ch-4,cw-6,2,'#e68b45');
  const foot=by+min(ch-13,round((ch-12+residentHeight(n))/2));
  oval(m,foot,12,2,'#17133255');
  drawResident(n,m,foot,mod(time+i*.85,4.5)<.13);
  mid(n.name,m,by+ch-12,active?NAVY:MILK,1,1);
  if(told(n.id)){
   const a=bx+cw-13,b=by+5,c=active?'#157155':MINT;
   line(a,b+2,a+2,b+4,c,2);line(a+2,b+4,a+6,b,c,2)
  }
  return visit
 });
 const n=neighbors[selected];
 mid('Walk to '+n.name+'   /   '+n.place,W/2,y+h-18,ICE,1,w<300?0:1)
}
function dialog(){
 const a=conversation,txt=a.pages[a.index],w=min(W-18,419),x=round((W-w)/2);
 const dog=a.name==='Chumley',n=a.speaker;
 let scale=n||dog?(w>=356&&H>=268?2:1):0,space=scale?42*scale+6:0;
 let lines=wrap(txt,w-32-space,1);
 if(H<268&&lines.length>4){scale=space=0;lines=wrap(txt,w-32,1)}
 let h=max(44+lines.length*13,space+14),y=H-h-12;
 panel(x,y,w,h);
 if(scale){
  const size=space-6,l=x+10,t=y+floor((h-size)/2);
  cut(l,t,size,size,INK,4);cut(l+1,t+1,size-2,size-2,'#687fab',3);
  cut(l+2,t+2,size-4,size-4,'#304776',2);
  crop(l+2,t+2,size-4,size-4,()=>{
   for(let i=0;i<3;i++)box(l+2,t+round(size*(.32+i*.2)),size-4,round(size*.21),['#395687','#466c9c','#598bbb'][i]);
   shine(l+6*scale,t+9*scale,ICE,scale+1);shine(l+size-8*scale,t+15*scale,GOLD,scale);
   at(l+size/2,t+size-2,()=>{
    g.scale(scale,scale);
    if(dog){g.scale(2,2);puppy(0,1)}
    else drawResident(n,0,max(-2,residentHeight(n)-40)+(scale===1?1:0),mod(time,3.8)<.12)
   })
  })
 }
 label(a.name,x+15+space,y+12,GOLD,1,1);
 if(a.pages.length>1)label((a.index+1)+' / '+a.pages.length,x+w-15,y+12,FADE,1,0,'right');
 if(scale)box(x+15+space,y+24,w-space-30,1,EDGE);
 const bodyY=y+30+round((h-44-lines.length*13)*.4);
 lines.forEach((l,i)=>label(l,x+15+space,bodyY+i*13,MILK,1,1));
 let sy=y+h-13+round(sin(time*5));poly(GOLD,x+w-24,sy,x+w-14,sy,x+w-19,sy+5);
 button(0,0,W,H,advance,'Next');inputList=[advance];cols=1
}
const mapTitles=['New Park Pizza','Deli','Queens Library','Vetro','Charles Park','A train','Walgreens',gearClerk.storeName,weaponClerk.storeName,petcoClerk.storeName,'Wildlife Refuge','Home','Stop & Shop'];
const mapStops=[...folk.slice(0,6),pharmacist,gearClerk,weaponClerk,petcoClerk,bridgeOfficer,brendanHome,marketDoor];
function visitStop(n){
 if(n===bridgeOfficer)return goRefuge();
 roam();toNPC(n)
}
const crossingHint=()=>bridgeOpen()?'Cross Addabbo Bridge to the refuge.':'Beat the Phantom A to open Addabbo Bridge.';
function mapView(){
 if(inMarket()){storeMap();return}
 if(channelMapOpen){channelMap();return}
 if(trailMapOpen){trailMap();return}
 let tall=W<422,sw= tall?min(227,W-44,H-217):min(H-84,W-209,238),sm=sw<140;
 if(sm){tall=false;sw=min(H-89,W-156,176)}
 let {x,y,w,h}=modal('Howard Beach   /   Map',tall?303:sw+(sm?156:185),tall?sw+207:max(sw+79,229));
 let mx=tall?floor((W-sw)/2):x+12,my=y+34,scale=sw/2160;
 let X=u=>mx+round(u*scale),Y=u=>my+round(u*scale);
 // Keep the label off the bridge so the player and the token stay visible.
 const signX=X(CB)-18,signY=my+sw-9;
 let rect=(a,b,c,d,k)=>box(X(a),Y(b),max(1,round(c*scale)),max(1,round(d*scale)),k);
 frame(mx-1,my-1,sw+2,sw+2,INK,'#83b975');
 let sideQuest=folk[told('tie')?13:12];
 const errand=!told('bestdog')&&(tall||sw>=202);
 if(selected===mapStops.length&&!errand)selected=0;
 crop(mx,my,sw,sw,()=>{
 rect(0,0,2160,140,'#467063');rect(0,55,2160,53,'#d8d4bd');rect(60,137,1932,1620,'#becf93');
 for(let y of [150,315,565,723,883,1043,1203,1363,1523,1683])for(let x=84;x<2030;x+=130){rect(x,y,87,62,'#8e9a7c');rect(x,y-9,87,55,'#c59976')}
 rect(500,1830,696,400,'#4197bf');rect(0,1950,2160,300,'#4197bf');
 for(let u of [227,503,798,1355,1615,1932])rect(u-25,137,u===CB?80:50,u===CB?1960:1660,'#fff5c8');
 for(let y of [280,500,660,820,980,1140,1300,1460,1620,1780])rect(0,y-23,y<980?2090:1755,48,'#fff6c7');
 rect(416,1460,26,160,'#fff6c7');
 rect(746,132,104,1930,'#fff4c5');rect(778,132,40,1930,'#ef9952');
 rect(1076,548,147,1550,'#4197bf');rect(1760,880,121,1140,'#4197bf');rect(1733,1441,217,38,'#ffeec6');
 rect(2096,0,60,1925,'#42556d');for(let j=0;j<1925;j+=70)rect(2096,j,60,24,MILK);
 if(sw>=161){mid('Jamaica Bay',X(1510),Y(2039),NAVY);mid('N',X(172),Y(48),MILK)}
 for(const n of wild)if(n.index<townPatrols&&n.active){
  let px=X(n.x),py=Y(n.y);
  if(won(n.id)){oval(px,py,3,3,INK);oval(px,py,2,2,'#ca92ff');dot(px,py,INK)}
  else{cut(px-3,py-3,6,6,INK,1);box(px-2,py-2,4,4,'#fc5e66')}
  if(n.partner){oval(px+5,py-3,3,3,INK);oval(px+5,py-3,2,2,won(n.id)?'#ca92ff':'#fc5e66')}
 }
 if(P.read)spots.forEach(([u,v],i)=>{if(!P.tokens.includes(i)){oval(X(u),Y(v),3,3,INK);oval(X(u),Y(v),2,2,GOLD)}});
 if(!told('bestdog'))icon('star',X(sideQuest.x),Y(sideQuest.y));
 for(let i=0;i<mapStops.length;i++){
 let n=mapStops[i],px=X(n.x),py=Y(n.y);
 if(n===bridgeOfficer){px=signX;py=signY;box(px,py-1,18,3,INK);box(px,py,18,1,MILK)}
 const color=n===marketDoor?(P.shopKey?MINT:'#e695d7'):n===brendanHome||isStation(n)&&railOpen()?MINT:n===bridgeOfficer?(bridgeOpen()?MINT:ROSE):n===pharmacist?'#cc274e':n===gearClerk?MINT:n===weaponClerk?'#e5b3ff':n===petcoClerk?ICE:goal(n)?'#ffac68':MILK;
 const radius=i>=9?8:6;
 cut(px-radius,py-6,2*radius+1,13,INK,3);cut(px-radius+1,py-5,2*radius-1,11,i===selected?GOLD:color,2);
 mid(i+1,px,py-3,n===pharmacist&&i!==selected?MILK:NAVY,1,1)
 }
 let u=X(P.x),v=Y(P.y);oval(u,v,4,4,INK);oval(u,v,3,3,'#348bff');if(sin(time*5)>.1)oval(u,v,1,1,MILK)
 });
 button(mx,my,sw,sw,()=>{
 let u=(hoverX-mx)/scale,v=(hoverY-my)/scale;
 if(!told('bestdog')&&Math.hypot(sideQuest.x-u,sideQuest.y-v)<9/scale){goToMap(folk.indexOf(sideQuest));return}
 if(abs(hoverX-signX)<=8&&abs(hoverY-signY)<=6){goRefuge();return}
 let stops=mapStops.filter(n=>n!==bridgeOfficer).sort((a,b)=>Math.hypot(a.x-u,a.y-v)-Math.hypot(b.x-u,b.y-v)).find(n=>Math.hypot(n.x-u,n.y-v)<(n===petcoClerk?8:6)/scale);
 if(stops){visitStop(stops);return}
 let n=wild.find(e=>e.index<townPatrols&&e.active&&(Math.hypot(e.x-u,e.y-v)<6/scale||
  e.partner&&Math.hypot(e.x-u+5/scale,e.y-v-3/scale)<5/scale));
 let spot=spots.find(([x,y],i)=>P.read&&!P.tokens.includes(i)&&Math.hypot(x-u,y-v)<6/scale);
 roam();if(spot)go(...spot);else if(n)toNPC(n);else go(u,v)
 },'Walk to map point');
 let xx=tall?x+12:mx+sw+9,yy=tall?my+sw+8:my,ww=tall?w-24:w-sw-32;
 if(!tall&&sw>=161){mid('Walk to a stop',xx+ww/2,yy+2,ICE,1,1);yy+=16}
 const entries=mapTitles.map((s,i)=>[(i+1)+'  '+s,()=>visitStop(mapStops[i])]);
 if(errand)entries.push([told('tie')?"*  Russo's":"*  St. Helen",()=>goToMap(folk.indexOf(sideQuest))]);
 const pitch=tall?(entries.length>12?14:17):min(27,floor((y+h-40-yy)/entries.length));
 const gap=pitch<13?1:2;
 simpleList(entries,xx,yy,ww,pitch-gap,gap,tall?2:1);
 let ny=y+h-(tall?65:37);
 if(tall)mid('Choose a stop to walk there.',W/2,ny+2,ICE);
 let ty=ny+(tall?16:0);
 let left=x+w/2-115;
 for(let [i,[l,c]] of [['You','#519aff'],['Foe','#f8636c'],['Pair','#f8636c'],['Rematch','#ca92ff'],[P.read?'Token':'Goal',GOLD]].entries()){
 let n=round(left+[0,38,75,127,192][i]);oval(n,ty+4,3,3,c);
 if(i===2){oval(n+5,ty+1,3,3,c);n+=5}
 if(i===3)dot(n,ty+4,INK);
 label(l,n+7,ty,FADE)
 }
 const hint=mapStops[selected]===marketDoor?marketHint():isStation(mapStops[selected])?railHint(mapStops[selected]):mapStops[selected]===brendanHome?'Rest on 89th St to heal everyone.':mapStops[selected]===bridgeOfficer?crossingHint():inRefuge()?'Choose a Howard Beach stop.':objective()[0];
 mid(hint,W/2,ty+15,GOLD,1,measure(hint,1,1)<w-14?1:0)
}
function continueEnd(){if(time<lock)return;P.ending=false;roam();save()}
function endView(){
 for(let j=0;j<65;j++)box(0,H*j/65,W,Math.ceil(H/65)+1,'rgb('+round(47+j*3.7)+','+round(47+j*1.9)+','+round(115+j*1.2)+')');
 let x=round(W/2),h=round(H*.65),r=min(44,round(H*.127));
 oval(x,h-15,r,r,'#ffe49a');
 for(let i=0;i<32;i++){let a=(i*i*67+35)%W,y=i*47%floor(h*.72);if(sin(time+i)>.44)shine(a,y,'#fffec4',1)}
 for(let i=0;i<W;i+=6){let dy=round(6+sin(i*.12)*4+cos(i*.58)*6);box(i,h-dy,6,dy+3,'#754874')}
 box(0,h,W,H-h,'#514176');for(let i=0;i<275;i++){
 let y=h+mod(i*19,round(H*.24)),a=mod(i*i*53+time*5,W);box(a,y,4+i%14,1,abs(a-x)<(y-h+25)*.7?'#f3a783':'#766192')
 }
 box(0,h+43,W,H-h,'#24213e');for(let i=0;i<W;i+=19){box(i,h+43,18,1,'#986279');box(i+4,h+44,2,2,'#633f63')}
 person(x-7,h+42,'hero',2);puppy(x+13,h+42,2);
 mid(chapter.area,x,h-111,INK,2,1);mid(chapter.area,x,h-113,MILK,2,1);
 mid('Chapter '+chapter.number+' complete',x,h-90,GOLD,1,1);
 mid(chapterTeaser,x,h-65,INK);mid(chapterTeaser,x,h-66,MILK);
 if(bridgeOpen()){
  const notice='Wildlife Refuge open!   Map stop 11';
  const half=round(measure(notice,1,1)/2)+8;
  cut(x-half,h-54,half*2,17,'#211e42ed',4);mid(notice,x,h-50,GOLD,1,1)
 }
 choice('Keep exploring',x-74,H-32,148,22,0,continueEnd,true);inputList=[continueEnd]
}
function resetGame(){
 let was=P.mute;P=JSON.parse(JSON.stringify(fresh));P.mute=was;dog={x:P.x-24,y:P.y+2,face:0,step:0};walk=0;trail=[];prepareStreets();roam();chime([62,64,67,72])
}
const arrows=['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'];
function navMenu(k){
 let n=inputList.length;if(n<2)return;
 let off=({arrowup:-cols,w:-cols,arrowdown:cols,s:cols,a:-1,arrowleft:-1,d:1,arrowright:1})[k];
 if(mode==='home')selected=mod(selected+Math.sign(off),n);
 else if(mode==='battle'&&(movePicking(battle)||sub==='aim')&&abs(off)===cols)selected=selected>=cols?selected-cols:min(n-1,selected+cols);
 else if(mode==='battle'&&n===3&&abs(off)===2)selected=selected===2?0:2;
 else if(mode==='menu'&&!P.rosa&&!P.nick&&abs(off)===3){
  if(selected>=9)selected=(off<0?7:1)+(selected===10?1:0);
  else selected=selected+off<0||selected+off>=9?(selected%3===2?10:9):selected+off
 }
 else if(mode==='menu'&&P.nick&&abs(off)===3){
  if(selected>=9)selected=(off<0?6:0)+min(2,selected-9);
  else selected=mod(selected+off,12)
 }
 else if(mode==='bestiary'){
  // The second row of the field guide can have one fewer entry.
  const next=abs(off)===cols?(selected>=cols?selected-cols:min(n-1,selected+cols)):mod(selected+off,n);
  selectPage(next);return
 }
 else selected=mod(selected+off,n);
 sfx('tap')
 if(mode==='fare')announce(inputList[selected]===leaveStation?'Leave the station.':ticketDescription());
 if(mode==='harbor')announce(won('tug')?'Keep exploring':selected?'Leave the pier':'Ring the bell and fight');
 if(mode==='phantom')announce(selected?'Leave the platform':'Play the chime and fight');
 if(mode==='home')announce(homeOptions()[selected][0]);
 if(mode==='title')announce(titleOptions()[selected][0])
 if(mode==='confirm')announce(selected?'Start over. Replaces your saved game.':'Cancel. Keep your saved game.')
 if(mode==='neighbors')announce(neighborLabel(localNeighbors()[selected]))
 if(mode==='map'){
  if(inMarket()){announce(shopZones[selected]);return}
  const stop=channelMapOpen?channelStop(selected)[1]:trailMapOpen?null:mapStops[selected];
  if(isStation(stop))announce('A train. '+railHint(stop)+'. Select to walk to the station.');
  else announce(channelMapOpen?channelStop(selected)[0]:trailMapOpen?refugeStops[selected][0]:stop===bridgeOfficer?'Wildlife Refuge. '+crossingHint():mapTitles[selected]||'Wedding errand')
 }
 if(mode==='stats')announce(statsFocus(selected))
 if(mode==='nick'||mode==='rosa'){
  const moves=mode==='nick'?iceSkills(true):rosaSkills(true),m=moves[selected];
  announce(m?moveDescription(m,false):['Equipment','Food','Back'][selected-moves.length])
 }
 if(mode==='gear')announce(gearDescription())
 if(mode==='pup'){pupMenu.notice='';announce(pupLabel())}
 if(mode==='menu')announce(buttons.find(a=>a.run===inputList[selected])?.desc||'Game menu')
 if(mode==='battle'&&battle.phase==='choose'){
  battle.choiceError='';battle.preview=null;
  if(movePicking(battle))tellMove(battle,selected);
  else{const [name,tip]=battleChoices()[selected];announce(name+'. '+tip)}
 }
}
window.addEventListener('keydown',ev=>{
 let k=ev.key.toLowerCase();
 if(ev.metaKey||ev.ctrlKey||ev.altKey)return;
 if(!arrows.includes(k)&&![' ','enter','e','escape','m','b','v','shift','j','c','g','f','p','r','n','x','z'].includes(k))return;
 ev.preventDefault();if(ev.repeat)return;
 audioStart();focusMouse=false;hoverX=hoverY=-1;
 if(k==='v'){soundToggle();return}
 if(k==='escape'||k==='x'){closeUI();return}
 if(mode==='officer'){if([' ','enter','e','z'].includes(k))meetOfficer();return}
 if(mode==='ride'){if([' ','enter','e','z'].includes(k))finishRide();return}
 if(mode==='intro'){
  if(k==='p')pauseIntro();
  else if([' ','enter','e','z','arrowright','d'].includes(k))nextIntro();
  else if(k==='arrowleft'||k==='a')previousIntro();
  return
 }
 if(mode==='title'){
  if(arrows.includes(k))navMenu(k);
  else if([' ','enter','e','z'].includes(k))inputList[selected]?.();
  return
 }
 if(mode==='talk'){if([' ','enter','e','z'].includes(k))advance();return}
 if(mode==='win'||mode==='lose'){if([' ','enter','e','z'].includes(k))finishBattle();return}
 if(mode==='end'){if([' ','enter','e','z'].includes(k))continueEnd();return}
 if(k==='n'&&P.nick){
  if(mode==='nick')closeUI();
  else if(mode==='world'||mode==='menu')openNick();
  return
 }
 if(k==='r'&&(P.rosa||P.nick)){
  if(mode==='gear')changeWearer();
  else if(mode==='bag')rotateFood();
  else if(mode==='rosa')closeUI();
  else if(mode==='world'||mode==='menu')openRosa();
  return
 }
 if(k==='p'){
  if(mode==='pup')closeUI();
  else if(['world','menu','bag','medicine','stats'].includes(mode))openPup();
  return
 }
 if(mode==='pup'&&pupMenu.tab!==2&&!pupMenu.item&&['arrowright','d','arrowleft','a'].includes(k)){
  sfx('tap');pupTab(pupMenu.tab+(['arrowright','d'].includes(k)?1:-1));return
 }
 if(k==='f'){
  if(mode==='bestiary')closeUI();
  else if(['world','menu','journal'].includes(mode))openBestiary();
  return
 }
 if(k==='g'){
  if(mode==='gear')closeUI();
  else if(mode==='nick')openGear(null,'nick');
  else if(mode==='rosa')openGear(null,true);
  else if(['world','stats','menu','bag','medicine'].includes(mode))openGear();
  return
 }
 if(mode==='gear'&&['arrowright','d','arrowleft','a'].includes(k)&&gearHorizontal(k==='arrowright'||k==='d'?1:-1))return;
 if(['world','menu','map','journal','bag','medicine','stats'].includes(mode)&&['m','b','j','c'].includes(k)){
 let a={m:'map',b:'bag',j:'journal',c:'stats'}[k];if(mode===a||mode==='medicine'&&a==='bag')closeUI();else openUI(a);return
 }
 if(['bag','medicine'].includes(mode)&&['arrowright','d','arrowleft','a'].includes(k)){bagTab(mode==='bag');return}
 if(mode==='world'){
 if([' ','enter','e','z'].includes(k)){interact();return}
 if(arrows.includes(k)){route=[];arrive=null}
 keys[k]=1;return
 }
 if(!inputList.length&&mode!=='battle'){buttons=[];if(mode==='home')homeView();else overlay()}
 if(!inputList.length&&mode==='battle'&&battle.phase==='choose'){
  bindBattleInputs(battleChoices())
 }
 if(arrows.includes(k))navMenu(k);
 if([' ','enter','e','z'].includes(k))inputList[selected]?.()
});
window.addEventListener('keyup',ev=>{keys[ev.key.toLowerCase()]=0});
function cursor(ev){
 let r=canvas.getBoundingClientRect();hoverX=floor((ev.clientX-r.left)*W/r.width);hoverY=floor((ev.clientY-r.top)*H/r.height)
}
function under(){return buttons.findLast(b=>hoverX>=b.x&&hoverY>=b.y&&hoverX<b.x+b.w&&hoverY<b.y+b.h)}
canvas.addEventListener('pointermove',ev=>{
 if(ev.pointerType==='touch')return;cursor(ev);
 let target=under();if(target&&mode!=='world'){
 let i=inputList.indexOf(target.run);if(i>=0&&i!==selected){
  if(mode==='bestiary'){selectPage(i);return}
  selected=i;sfx('tap');
  if(mode==='battle'){battle.choiceError='';battle.preview=null;if(movePicking(battle))tellMove(battle,i)}
  if(mode==='pup'){pupMenu.notice='';if(pupMenu.tab===2)announce(pupLabel())}
  if(mode==='stats')announce(statsFocus(i))
 }
 }
});
canvas.addEventListener('pointerleave',()=>{hoverX=hoverY=-1});
canvas.addEventListener('pointerdown',ev=>{
 if(ev.button!==0||!ev.isPrimary)return;
 ev.preventDefault();canvas.focus({preventScroll:true});audioStart();cursor(ev);
 let target=under();
 if(target){
  const preview=ev.pointerType==='touch'&&mode==='battle'&&movePicking(battle)&&previewMove(target);
  if(!preview)target.run()
 }else if(mode==='world')tapMap(cx+hoverX,cy+hoverY);
 else if(mode==='win'||mode==='lose')finishBattle();
 if(ev.pointerType==='touch'){touch=true;hoverX=hoverY=-1}
});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
