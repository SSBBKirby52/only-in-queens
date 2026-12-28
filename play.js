'use strict';
let audio=null,master=null,beat=0,nextBeat=0,air='',sak=0,invuln=0,trail=[],footX=0,footY=0,inputList=[],cols=1;
function audioStart(){
 try{if(!audio){
 audio=new AudioContext();master=audio.createGain();master.gain.value=P.mute?0:.32;master.connect(audio.destination)
 }if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
function soundToggle(){
 P.mute=!P.mute;
 if(master)master.gain.setTargetAtTime(P.mute?0:.32,audio.currentTime,.025);
 if(!P.mute)chime([72,79]);if(!battle&&!atTitle()&&mode!=='intro')save()
}
function tone(note,t=0,d=.1,vol=.15,shape='square',sweep=0){
 if(!audio||P.mute||!note)return;
 const a=audio.currentTime+t,v=audio.createGain(),o=audio.createOscillator(),f=440*2**((note-69)/12);
 o.frequency.setValueAtTime(f,a);if(sweep)o.frequency.exponentialRampToValueAtTime(f*2**(sweep/12),a+d);
 o.type=shape;v.gain.setValueAtTime(.0001,a);v.gain.linearRampToValueAtTime(vol,a+.008);v.gain.exponentialRampToValueAtTime(.0001,a+d+.035);o.connect(v);v.connect(master);o.start(a);o.stop(a+d+.05)
}
function chime(notes,d=.09){notes.forEach((n,i)=>{tone(n,i*d,d*1.9,.12);tone(n+12,i*d,d,.055,'sine')})}
function sfx(n){
 if(n==='tap')tone(76,0,.075,.13);
 if(n==='select')chime([70,77],.053);
 if(n==='bad')tone(45,0,.16,.15,'triangle',-8);
 if(n==='pet')chime([64,76,74],.085);
 if(n==='item')chime([64,67,72,79]);
 if(n==='bell')chime([79,83,86,91],.16);
 if(n==='punch'){tone(68,0,.13,.34,'triangle',-40);tone(45,.03,.18,.16,'sawtooth',-15)}
 if(n==='win')chime([67,72,76,79,81,84,88,91],.105);
 if(n==='lose')chime([64,60,55,51],.22);
}
function music(){
 if(!audio||audio.state!=='running'||P.mute||document.hidden)return;
 let track=mode==='credits'?'credits':mode==='home'?'home':atTitle()?'title':mode==='battle'?(battle.kind==='unisphere'?'unisphere':battle.kind==='hellgate'?'hellgate':battle.kind==='headliner'?'headliner':battle.kind==='carousel'?'carousel':battle.kind==='kraken'?'kraken':battle.kind==='king'?'king':battle.kind==='tug'?'tug':['train','osprey'].includes(battle.kind)?'train':'battle'):mode==='win'||mode==='lose'||mode==='end'?'end':inFlushing()?'flushing':inAstoria()?'astoria':inHills()?'hills':inForest()?'forest':inRockaway()?'rock':inMarket()?'store':inChannel()?'island':inRefuge()?'marsh':'street';
 if(air!==track){air=track;beat=0;nextBeat=audio.currentTime+.14}
 if(track==='end')return;
 if(nextBeat<audio.currentTime)nextBeat=audio.currentTime+.02;
 while(nextBeat<audio.currentTime+.12){
 if(track==='credits'){
  creditsMusic(beat%32,nextBeat-audio.currentTime);nextBeat+=.24;beat++;continue
 }
 if(track==='flushing'||track==='unisphere'){
  const t=nextBeat-audio.currentTime;
  if(track==='unisphere'){const hot=!!battle.foes[0].second;unisphereMusic(beat%32,t,hot);nextBeat+=hot?.114:.140}
  else{flushingMusic(beat%32,t);nextBeat+=.166}
  beat++;continue
 }
 if(track==='astoria'||track==='hellgate'){
  const t=nextBeat-audio.currentTime;
  if(track==='hellgate'){const hot=!!battle.foes[0].second;hellGateMusic(beat%32,t,hot);nextBeat+=hot?.118:.144}
  else{astoriaMusic(beat%32,t);nextBeat+=.168}
  beat++;continue
 }
 if(track==='hills'||track==='headliner'){
  const t=nextBeat-audio.currentTime;
  if(track==='headliner'){const hot=!!battle.foes[0].second;headlinerMusic(beat%32,t,hot);nextBeat+=hot?.122:.148}
  else{hillsMusic(beat%32,t);nextBeat+=.172}
  beat++;continue
 }
 if(track==='forest'||track==='carousel'){
  const t=nextBeat-audio.currentTime;
  if(track==='carousel'){const hot=!!battle.foes[0].second;carouselMusic(beat%48,t,hot);nextBeat+=hot?.128:.156}
  else{forestMusic(beat%32,t);nextBeat+=.185}
  beat++;continue
 }
 if(track==='rock'||track==='kraken'){
  const t=nextBeat-audio.currentTime;
  if(track==='kraken'){const hot=!!battle.foes[0].second;krakenMusic(beat%64,t,hot);nextBeat+=hot?.125:.15}
  else{rockMusic(beat%32,t);nextBeat+=.175}
  beat++;continue
 }
 if(track==='store'||track==='king'){
  const i=beat%32,t=nextBeat-audio.currentTime,boss=track==='king',base=[40,36,38,35][i>>3];
  if(i%4===0||boss&&i%4===3)tone(base+(i%8>=4?7:0),t,.43,.14,'triangle');
  const pitch=[76,0,79,0,83,82,0,0,76,0,79,72,0,0,71,0,74,0,77,0,81,79,0,74,75,0,71,0,0,71,75,0][i];
  if(pitch)tone(pitch-(boss?12:0),t,.25,.066,boss?'square':'sine');
  if(i%8===6)tone(boss?89:93,t,.085,.036,'sine');
  if(boss&&i%2)tone(41,t,.09,.12,'triangle',-15);
  nextBeat+=boss?(battle.foes[0].second?.12:.147):.205;beat++;continue
 }
 if(track==='tug'){
  const hot=!!battle.foes[0].second;
  tugMusic(beat%48,nextBeat-audio.currentTime,hot);
  nextBeat+=hot?.135:.16;beat++;continue
 }
 if(track==='home'){
  const i=beat%16,t=nextBeat-audio.currentTime;
  tone([62,69,74,78,64,71,78,79,59,66,74,71,57,64,69,73][i],t,.8,.095,'sine');
  if(i%4===0)tone([38,40,35,33][i/4],t,1.4,.085,'triangle');
  nextBeat+=.36;beat++;continue
 }
 if(track==='title'){
  titleMusic(beat%64,nextBeat-audio.currentTime);nextBeat+=.21;beat++;continue
 }
 if(track==='island'){
  const i=beat%32,t=nextBeat-audio.currentTime,bar=floor(i/8);
  if(i%4===0)tone([38,35,43,45][bar]+(i%8?7:0),t,.5,.14,'triangle');
  if(i%4===2){for(const note of [[54,57,64],[54,57,62],[55,59,62],[55,61,64]][bar])tone(note,t,.21,.05,'sine')}
  const note=[78,0,76,74,0,69,0,74,73,0,0,74,76,0,74,0,71,0,74,78,0,81,0,78,76,0,73,0,69,0,0,0][i];
  if(note){tone(note,t,.51,.095,'triangle');tone(note+12,t,.15,.043,'sine')}
  if(i%2===1)tone(94,t,.045,.045,'triangle',-6);
  nextBeat+=i%2?.196:.254;beat++;continue
 }
 if(track==='marsh'){
  const step=beat%32,t=nextBeat-audio.currentTime;
  if(step%4===0)tone([45,48,41,43,45,48,43,40][step>>2],t,.58,.13,'triangle');
  const melody=[76,0,79,0,83,0,84,79,76,0,72,0,74,76,0,0,81,0,84,0,88,86,84,0,79,0,74,0,76,0,0,0];
  if(melody[step]){tone(melody[step],t,.3,.08,'triangle');tone(melody[step]+12,t+.17,.22,.026,'sine')}
  if(step%2===1)tone(92,t,.065,.025,'square',-9);
  nextBeat+=.217;beat++;continue
 }
 let t=nextBeat-audio.currentTime,i=beat%64,j=i%8,bar=i>>3,fast=track!=='street',rate=fast?.134:.179,
 root=(fast?[38,38,41,36,38,41,43,45]:[41,41,40,45,38,43,36,36])[bar],
 lead=(fast?[74,0,74,77,81,0,72,74,0,70,74,77,0,81,82,81,77,0,77,72,75,0,72,69,67,0,72,75,0,72,69,67]:[69,0,0,72,0,76,0,79,0,0,76,77,0,72,69,0,67,0,71,0,74,0,0,76,72,0,0,0,0,0,0,0,65,0,69,72,74,0,72,0,71,0,67,0,0,69,0,71,72,0,0,76,74,0,72,0,67,0,0,0,0,0,0,0])[i%(fast?32:64)];
 if(j===0||j===4||j===3||j===6)tone(root+(j===3?7:j===6?12:0),t,.32,.18,'triangle');
 if(lead)tone(track==='train'?lead-12:lead,t,rate*(fast?1.55:2.2),.046,fast?'square':'triangle');
 if(j===2||j===6){tone(root+19,t,.15,.026);tone(root+26,t,.16,.023);tone(53,t,.12,.13,'sine',-10)}
 if(j%2===0)tone(35,t,.105,.19,'sine',-10);if(j%2||fast)tone(99,t,.038,.017,'square',-15);
 nextBeat+=rate;beat++
 }
}
function announce(t){$('reader').textContent=t}
function notify(t){message=t;toastTime=time+2.7;announce(t)}
function heal(player=P){player.hp=hpMax();player.sp=spMax();if(player===P){restAnna();restDimitri()}}
function see(id){if(!told(id))P.met.push(id);save()}
function halt(){arrive=null;route=[];keys={};step=0;dog.step=0}
function roam(){halt();announce(locationName()+'. '+objective()[0]);mode='world';battle=null;conversation=null;toastTime=0;inputList=[];selected=0;save()}
function openUI(name){
 if(mode==='world')halt();if(name!=='neighbors')backMode=mode;
 mode=name;sub='';selected=0;inputList=[];buttons=[];toastTime=0;sfx('select');
 if(name==='bag')bagRosa=false;
 if(name==='journal')journalTab=inFlushing()?8:inAstoria()?7:inHills()?6:inForest()?5:inRockaway()?4:inMarket()?3:inRefuge()||inChannel()?2:currentChapter().number;
 if(name==='map'){
  flushingMapOpen=inFlushing();astoriaMapOpen=inAstoria();hillsMapOpen=inHills();forestMapOpen=inForest();rockMapOpen=inRockaway();channelMapOpen=inChannel();trailMapOpen=inRefuge();
  const stop=objective()[1];
  selected=flushingMapOpen?max(0,flushingGoal()[1]):astoriaMapOpen?max(0,astoriaGoal()[1]):hillsMapOpen?max(0,hillsGoal()[1]):forestMapOpen?max(0,forestGoal()[1]):rockMapOpen?max(0,rockGoal()[1]):inMarket()?storeGoal()[1]:stop==='market'?12:channelMapOpen?max(0,stop):trailMapOpen?refugeGoal()[1]:stop===10||stop===13?stop:stop>5?mapStops.length:max(0,stop)
 }
 if(name==='medicine'||name==='pharmacy')selected=firstRemedy();
 announce(name==='map'?objective()[0]+'. Choose a stop to walk there.':name==='menu'?'Game menu. '+objective()[0]:
  name==='confirm'?restartWarning+' Cancel selected. Choose Start over to replace this save.':
  name==='pharmacy'?'Welcome to Walgreens. Choose medicine to buy.':
  name==='medicine'?'Medicine. Select an item to use.':
  name==='stats'?'Character stats. Level '+level()+'. Use arrows to browse. '+statLabel(0):
  name==='neighbors'?'Choose a neighbor to walk over and talk. '+neighborLabel(localNeighbors()[0]):name);
 if(name==='menu'||name==='journal')save()
}
function talk(name,text,after=roam){
 halt();mode='talk';toastTime=0;
 conversation={name,speaker:name===freezerBoy.name?freezerBoy:folk.find(n=>n.name===name),pages:typeof text==='string'?[text]:text,after,index:0};
 announce(name+'. '+conversation.pages[0]);sfx('select')
}
function advance(){
 if(mode!=='talk')return;
 const a=conversation;
 if(++a.index>=a.pages.length){conversation=null;a.after();return}
 announce(a.pages[a.index]);sfx('tap')
}
function speak(n){
 if(n===flushingSouth||n===flushingBoss){flushingEvent(n);return}
 if(n===astoriaEast||n===astoriaBoss){astoriaEvent(n);return}
 if(n===astoriaDimitri){dimitriQuest();return}
 if(n===hillsSouth||n===hillsAstoria||n===hillsFlushing||n===hillsStadium){hillsEvent(n);return}
 if(n===forestSouth||n===forestNorth||n===forestCarousel||n===forestGateTrigger){forestEvent(n);return}
 if(n===forestAnna){annaQuest();return}
 if(n===rockBridge||n===rockConch||n===rockBridgeTrigger){rockEvent(n);return}
 if(n===marketDoor||shopStops.includes(n)){storeEvent(n);return}
 if(n===jettyBell){visitTug();return}
 if(n===bcJetty&&won('tug')){see(n.id);talk(n.name,"Thanks for bringing back the Overdraft. I put Chumley down as first mate. He put himself down for a nap.");return}
 if(n===glassArtist){rosaQuest();return}
 if(n===brendanHome){openHome();return}
 halt();if(n.kind){if(n.active&&clearStreet(P,n))streetBattle(n);return}
 if(railOpen()&&isStation(n)){offerTrain(n);return}
 const id=n.id,N=n.name,lines=n.lines||sidewalkTalk[id];
 const chat=lines&&nextChat(n,lines),first=!told(id);
 see(id);
 if(refugeFolk.includes(n))return refugeTalk(id,first);
 if(chat)return talk(N,chat);
 if(flushingFolk.includes(n))return flushingShop(n);
 if(astoriaFolk.includes(n))return astoriaShop(n);
 if(hillsFolk.includes(n))return hillsShop(n);
 if(forestFolk.includes(n))return forestShop(n);
 if(rockFolk.includes(n))return rockShop(n);
 if(channelFolk.includes(n))return islandShop(n);
 switch(id){
 case 'officer':
 if(P.shopKey){talk(N,won('king')?"Good work at Stop & Shop. We took the register in for questioning. It asked if we wanted cash back.":"Still got the store key? Stop & Shop is stop 13 on the Howard Beach map. Please find that missing employee.");break}
 talk(N,bridgeOpen()?[
  "Dispatch says you two stopped the Phantom A! You're clear to cross. Broad Channel's straight ahead.",
  "Chumley, I clocked you doing twelve in a ten. I'm letting you off with a belly rub."
 ]:[
  "Road to Broad Channel's closed until you beat the Phantom A at Coleman Square.",
  "I tried to pull it over. It told me to stand clear of the closing doors."
 ]);break;
 case 'chef':
 if(!won('gull'))talk('Sal at New Park',[
 "Brendan! Did you see the news? That A train stopped right here last night. It didn't even leave a tip.",
 "It was six inches off the pavement. Doors opened. No passengers. Then the door chime broke into three notes and flew away.",
 "One went down Cross Bay toward Vetro. One went across the water to Charles Park. And the last one...",
 "That seagull has it. He's also got your slice."
 ],()=>startBattle('gull'));else{heal();save();talk('Sal at New Park',P.done?"The train's back on the tracks. Your slice is on the house. Brendan's HP and SP restored!":"I kept a pie warm for you. Brendan's HP and SP restored! If you're heading east, take 157th past the deli.")}break;
 case 'deli':openUI('shop');break;
 case 'walgreens':openUI('pharmacy');break;
 case 'baygear':case 'starline':openGear(n);break;
 case 'petco':openPup(true);break;
 case 'library':
 if(P.tokens.length===8&&!told('reward')){
 P.read=true;see('reward');heal();P.bag[2]+=2;save();talk(N,["Eight tokens! A whole set. Look at the backs. Put them together and there's a tiny map of Howard Beach.","The little star showing where you live is a paw print. That's a first.","You earned the Golden Paw! Big Bark now costs 2 Pep. You learned Rewind and got two pasta trays."]);sfx('bell')
 }else if(!P.read){
 P.read=true;save();talk(N,["We have a recording of every train that's passed through Coleman Square since 1956. Listen to the silence between the last train and the first one.","Hear that little scratch? It's a dog waiting for someone at the station. He comes back every night.","You learned Rewind! Spend 4 SP in battle to restore 24 HP. I marked eight vintage subway tokens on your map. Bring them here for a reward."])
 }else talk(N,told('reward')?"Chumley is the only dog in Queens with his own library card.":'You have '+P.tokens.length+' of 8 vintage tokens. Look for the gold dots on your map.');break;
 case 'vetro':
 if(!won('crab'))talk('Vinny at Vetro',[
 "Brendan, the whole dining room can hear a train coming out of Shellbank Basin. Every time it whistles, the forks stand up.",
 "There's a crab on the dock wearing the clock from our kitchen. He's got one of those notes wedged under the minute hand."
 ],()=>startBattle('crab'));
 else {heal();save();talk(N,"We named a pasta special after you. Chumley has strong opinions about the portion size. Brendan's HP and SP restored!")};break;
 case 'park':
 if(!won('radio'))talk(N,["An old radio washed up on the bay. It keeps playing a subway chime. Listen.","I thought that was the echo. Then it asked me for a transfer."],()=>startBattle('radio'));
 else talk(N,"There's that sound again. A ball hitting a glove, a plane overhead, and the bay against the rocks. Glad we got it back.");break;
 case 'station':
 if(bridgeOpen()){talk(N,["Welcome home, Brendan. We kept a seat for your little friend. He takes up two, actually.","Service to Broad Channel is suspended. That tug at the South Pier keeps trying to tow the station away. Stop the S.S. Overdraft and we'll roll again."]);break}
 if(notes()===3){visitPhantom();break}
 else talk(N,["My train rolled in without a sound. Then the doors sealed up. We need all three notes from the chime to open them.",'Listen near '+[!won('gull')?'New Park Pizza':'',!won('crab')?'Vetro':'',!won('radio')?'Charles Park':''].filter(Boolean).join(', ')+'. Your map can take you there.']);break;
 case 'chapel':
 if(!told('tie')){see('tie');talk(N,["The ceremony was perfect. Then my brother left his bow tie on the pew and went to the reception at Russo's On The Bay.","Mind taking it down to 162nd on Cross Bay? Your dog seems very interested in the position of best man.","Got the red bow tie! The star on your map marks the party."])}
 else talk(N,told('bestdog')?"My brother sent me the photos. Your dog is in every single one of them.":"Look for Theo at Russo's On The Bay, on the east side of Cross Bay near 162nd.");break;
 case 'party':
 if(!told('tie'))talk(N,"My sister Gia is still at St. Helen, just west of 84th Street. I hope she found my bow tie.")
 else if(!told('bestdog')){see('bestdog');talk(N,["You found it! But the way that little guy looks at it... you know what? I own another one.","Theo fastens the red bow tie around Chumley's collar. The entire wedding party applauds.","Chumley earned the title of Best Dog! Big Bark does 6 extra damage."]);sfx('bell')}
 else talk(N,"Everyone loved Chumley's toast. Very short. Got right to the point.");break;
 case 'bruno':if(!told('pasta')){P.bag[2]++;see('pasta');talk(N,"Don't tell me you ate already. Take this tray of pasta for later. It'll fill your HP and SP.")}else talk(N,"We have a special today. It's the same thing as yesterday. It was special then, too.");break;
 case 'bakery':if(!told('loaf')){P.bag[0]++;see('loaf');talk(N,"I traded a loaf of bread for a slice from New Park. Here, it's yours. You look like you've been walking all day. +1 slice!")}else talk(N,"I made a bagel with no hole this morning. Apparently that's a roll.");break
 }
}
function interact(){
 if(route.length){halt();return}
 let a=nearest();if(a){speak(a);return}
 notify(objective()[0])
}
const N=5,NC=floor(DW/N),NR=floor((FLY+FLH+40)/N);
let nav=null,navBridgeOpen,navRockOpen,navForestOpen;
function graph(){
 const pass=new Uint8Array(NC*NR);
 for(let y=1;y<NR-1;y++)for(let x=1;x<NC-1;x++)if(!blocked(x*N,y*N))pass[y*NC+x]=1;
 return pass
}
function snap(x,y,maxRadius=24){
 let a=clamp(round(x/N),1,NC-2),b=clamp(round(y/N),1,NR-2),index=b*NC+a;
 if(nav[index])return index;
 let best=1e8,res=-1;
 for(let i=max(1,a-maxRadius);i<=min(NC-2,a+maxRadius);i++)for(let j=max(1,b-maxRadius);j<=min(NR-2,b+maxRadius);j++){
 let d=(i*N-x)**2+(j*N-y)**2;
 if(d<best&&nav[j*NC+i]){best=d;res=j*NC+i}
 }return res
}
// One search at a time. Reuse the grid for short enemy detours and long walks.
const searchQueue=new Int32Array(NC*NR),parents=new Int32Array(NC*NR);
function findRoute(x,y,from=P,budget=NC*NR){
 // Both the victory and New Game can change the crossing in this session.
 if(!nav||navBridgeOpen!==bridgeOpen()||navRockOpen!==rockOpen()||navForestOpen!==forestOpen()){navBridgeOpen=bridgeOpen();navRockOpen=rockOpen();navForestOpen=forestOpen();nav=graph()}
 let start=snap(from.x,from.y),end=snap(x,y);
 if(start<0||end<0)return [];
 let q=searchQueue,p=parents;p.fill(0);q[0]=start;let head=0,tail=1;p[start]=-1;
 const dirs=[1,NC,-1,-NC,NC+1,NC-1,1-NC,-1-NC],dx=[1,0,-1,0,1,-1,1,-1];
 while(head<tail&&head<budget&&!p[end]){
 let k=q[head++];
 for(let i=0;i<8;i++){
 let h=k+dirs[i];if(p[h]||!nav[h]||i>3&&(!nav[k+dx[i]]||!nav[h-dx[i]]))continue;
 q[tail++]=h;p[h]=k
 }}
 if(!p[end])return [];
 let a=[];for(let h=end;h!==-1;h=p[h])a.push({x:h%NC*N,y:floor(h/NC)*N});return a.reverse()
}
function go(x,y,who=null){
 if(atRoadblock(x,y)){x=CB;y=gateY-2;who=bridgeOfficer}
 if(atRockGate(x,y)){x=CB;y=6022;who=rockBridgeTrigger}
 if(atForestGate(x,y)){x=CB;y=160;who=forestGateTrigger}
 halt();route=findRoute(x,y);
 if(!route.length){notify('Try a nearby sidewalk.');return}
 let end=route[route.length-1];routeX=end.x;routeY=end.y;arrive=who;
}
function toNPC(n){
 if(n===bridgeOfficer&&byBarricade()){speak(n);return}
 if(dist(P,n)<(n.id==='chef'?66:39)&&(!n.kind||clearStreet(P,n))){speak(n);return}
 if(n===flushingSouth){go(FLX+860,FLY+1130,n);return}
 if(n===flushingBoss){go(FLX+770,FLY+362,n);return}
 if(n===astoriaEast){go(ASX+1612,ASY+616,n);return}
 if(n===astoriaBoss){go(ASX+290,ASY+326,n);return}
 if(n===hillsAstoria){go(HX+60,HY+584,n);return}
 if(n===hillsSouth){go(HX+840,HY+1094,n);return}
 if(n===hillsFlushing){go(HX+1255,HY+120,n);return}
 if(n===hillsStadium){go(HX+370,HY+364,n);return}
 if(n===forestGateTrigger){go(CB,forestOpen()?118:160,n);return}
 if(n===forestSouth){go(FX+800,FY+1076,n);return}
 if(n===forestNorth){go(FX+800,FY+116,n);return}
 if(n===forestCarousel){go(FX+800,FY+356,n);return}
 if(n===rockBridgeTrigger){go(CB,rockOpen()?6044:6022,n);return}
 if(n===rockBridge){go(RX+780,RY+90,n);return}
 if(n===rockConch){go(RX+1295,RY+972,n);return}
 if(n===jettyBell){go(n.x-15,n.y+4,n);return}
 if(n===bridgeOfficer&&bridgeOpen()){go(n.x-22,n.y,n);return}
 go(n.x,n.y+(n.kind?0:18),n)
}
function goToMap(i){
 let n=folk[i];roam();toNPC(n)
}
function tapMap(x,y){
 if(route.length&&Math.hypot(P.x-x,P.y-y)<14){halt();return}
 let all=[...folk.filter(n=>(n!==glassArtist||!P.rosa)&&(n!==forestAnna||!P.anna)&&(n!==astoriaDimitri||!P.dimitri)),...wild.filter(e=>e.active)];
 let n=all.find(a=>abs(a.x-x)<(a.id==='nell'?23:19)&&y-a.y<=7&&a.y-y<=(a.kind?40:residentHeight(a)+26));
 if(inFlushing()&&!n)n=flushingTap(x,y);
 if(inAstoria()&&!n)n=astoriaTap(x,y);
 if(inHills()&&!n)n=hillsTap(x,y);
 if(inForest()&&!n)n=forestTap(x,y);
 if(inMarket()&&!n)n=shopStops.find(a=>abs(x-a.x)<(a===kingLane?58:a===frontDoors?64:29)&&y>=a.y-(a===kingLane?94:52)&&y<=a.y+14);
 if(inRockaway()&&!n)n=rockTap(x,y);
 if(!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&!n&&x>=724&&x<=874&&y>=88&&y<=160)n=forestGateTrigger;
 if(!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&!n&&x>=550&&x<=709&&y>=981&&y<=1098)n=marketDoor;
 if(!n&&tapBridgeSign(x,y))n=bridgeOfficer;
 if(!n&&!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&y>=channelStart)n=channelTap(x,y);
 else if(!n&&!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&y>=refugeStart)n=trailTap(x,y);
 if(!n&&atHome(x,y))n=brendanHome;
 if(!n&&atPetco(x,y))n=petcoClerk;
 if(!n&&x>=908&&x<=1054&&y>=841&&y<=932)n=pharmacist;
 if(!n&&x>=555&&x<=708&&y>=516&&y<=608)n=gearClerk;
 if(!n&&x>=starline.x-3&&x<=starline.x+starline.w+3&&y>=starline.y-starline.h&&y<=starline.y+6)n=weaponClerk;
 if(!n){
 let index=[[905,304,1069,408],[1080,315,1202,405],[545,128,707,207],[893,1613,1060,1708],[1399,1803,1540,1832],[1886,647,2084,754],[553,318,693,403],[1723,755,1814,780],[75,1388,171,1420],[1880,1390,1975,1420],[908,1109,1058,1233],[281,677,450,762],[68,497,172,599],[906,1313,1062,1397],[551,664,698,747]].findIndex(([x1,y1,x2,y2])=>x1<=x&&x<=x2&&y1<=y&&y<=y2);
 if(index!==-1)n=folk[index]
 }
 if(n){toNPC(n);return}
 if(dimitriActive()){const r=companionPos('dimitri');if(Math.hypot(x-r.x,y-r.y+20)<14){openDimitri();return}}
 if(annaActive()){const r=companionPos('anna');if(Math.hypot(x-r.x,y-r.y+20)<14){openAnna();return}}
 if(nickActive()){const r=companionPos('nick');if(Math.hypot(x-r.x,y-r.y+20)<14){openNick();return}}
 if(rosaActive()){const r=companionPos('rosa');if(Math.hypot(x-r.x,y-r.y+20)<14){openRosa();return}}
 if(abs(x-P.x)<10&&y<P.y+3&&y>P.y-34){interact();return}
 let a=spots.find(([u,v],i)=>!P.tokens.includes(i)&&Math.hypot(x-u,y-v+9)<15);
 if(a)go(...a);else go(x,y)
}
function moveBy(dx,dy,auto=false){
 let startX=P.x,startY=P.y;
 if(!blocked(P.x+dx,P.y))P.x+=dx;
 if(!blocked(P.x,P.y+dy))P.y+=dy;
 else if(!auto&&dy>0&&atRoadblock(P.x,P.y+dy)){speak(bridgeOfficer);return false}
 else if(!auto&&dy>0&&atRockGate(P.x,P.y+dy)){speak(rockBridgeTrigger);return false}
 else if(!auto&&dy<0&&atForestGate(P.x,P.y+dy)){speak(forestGateTrigger);return false}
 let len=Math.hypot(P.x-startX,P.y-startY);if(len<.00001)return false;
 P.face=abs(dx)>abs(dy)?(dx>0?1:3):dy>0?0:2;walk+=len;step=[0,1,0,-1][floor(walk/5)%4];
 trail.push({x:P.x,y:P.y,face:P.face,d:walk});
 while(trail.length>1&&trail[1].d<walk-92)trail.shift();
 if(walk>=30&&trail[0]){let a=trail.findLast(p=>p.d<=walk-30)||trail[0];dog.x=a.x;dog.y=a.y;dog.face=a.face}
 dog.step=step;checkSteps(len);
 if(mode==='world'&&!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inRockaway()&&!inMarket()&&!inChannel()&&!inRefuge()&&forestOpen()&&P.y<=136&&abs(P.x-CB)<76){forestWarp(true);return false}
 if(mode==='world'&&inForest()&&P.y>=FY+1066&&abs(P.x-(FX+800))<74){forestWarp(false);return false}
 if(mode==='world'&&inForest()&&hillsOpen()&&P.y<=FY+106&&abs(P.x-(FX+800))<74){hillsWarp(true);return false}
 if(mode==='world'&&inHills()&&P.y>=HY+1086&&abs(P.x-(HX+840))<78){hillsWarp(false);return false}
 if(mode==='world'&&inHills()&&astoriaOpen()&&P.x<=HX+46&&abs(P.y-(HY+584))<52){astoriaWarp(true);return false}
 if(mode==='world'&&inHills()&&flushingOpen()&&P.y<=HY+114&&abs(P.x-(HX+1255))<74){flushingWarp(true);return false}
 if(mode==='world'&&inFlushing()&&P.y>=FLY+1116&&abs(P.x-(FLX+860))<78){flushingWarp(false);return false}
 if(mode==='world'&&inAstoria()&&P.x>=ASX+1616&&abs(P.y-(ASY+616))<52){astoriaWarp(false);return false}
 if(mode==='world'&&inChannel()&&rockOpen()&&P.y>=6040&&abs(P.x-CB)<76){rockWarp(true);return false}
 if(mode==='world'&&inRockaway()&&P.y<=RY+96&&abs(P.x-(RX+780))<72){rockWarp(false);return false}
 if(mode==='world'&&!inFlushing()&&!inAstoria()&&!inHills()&&!inForest()&&!inMarket()&&!inRockaway()&&startY!==P.y)refugeStep(startY);
 return mode==='world'
}
function update(dt){
 if(mode==='officer'){if(!document.hidden)officerTick(dt);return}
 if(mode==='world'&&won('tug')&&!P.shopKey&&!inMarket()&&!inRockaway()&&!inForest()&&!inHills()&&!inAstoria()&&!inFlushing()){sendOfficer();return}
 if(mode==='intro'){if(!document.hidden)tickIntro(dt);return}
 if(mode==='ride'){if(!document.hidden)rideTick(dt);return}
 music();
 if(mode==='battle'){tickBattle();return}
 if(mode!=='world'||document.hidden)return;
 if(arrive?.kind&&(!route.length||Math.hypot(routeX-arrive.x,routeY-arrive.y)>30)){
  if(arrive.active)toNPC(arrive);else halt();
  if(mode!=='world')return
 }
 let dx=+(keys.d||keys.arrowright||0)-+(keys.a||keys.arrowleft||0),dy=+(keys.s||keys.arrowdown||0)-+(keys.w||keys.arrowup||0);
 let moving=dx||dy||route.length;
 if(dx||dy){
 route=[];arrive=null;let len=(keys.shift?156:99)*dt/Math.hypot(dx,dy);let iter=Math.ceil(len/2);
 for(let i=0;i<iter&&mode==='world';i++)moveBy(dx*len/iter,dy*len/iter)
 }else if(route.length){
 let distance=dt*166,limit=30;
 while(route.length&&distance>.02&&--limit){
 let a=route[0],d=dist(P,a);if(d<.05){P.x=a.x;P.y=a.y;route.shift();continue}
 let delta=min(d,distance,2);if(!moveBy((a.x-P.x)*delta/d,(a.y-P.y)*delta/d,true)){halt();break}distance-=delta
 }
 if(arrive){
  const reached=arrive===bridgeOfficer&&byBarricade()||dist(P,arrive)<(route.length?26:41);
  if(reached&&(!arrive.kind||clearStreet(P,arrive))){let t=arrive;halt();speak(t);return}
 }
 }else{step=dog.step=0}
 if(mode!=='world')return;
 if(moving&&time>sak){save();sak=time+.75}
 for(let i=0;i<spots.length;i++){
 let [a,b]=spots[i];if(!P.tokens.includes(i)&&Math.hypot(a-P.x,b-P.y)<15){
 P.tokens.push(i);P.money+=2;save();sfx('item');notify('Subway token '+P.tokens.length+'/8   +$2')
 }}
 updateStreets(dt)
}
window.addEventListener('blur',()=>{keys={};if(mode==='world')save()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='world')save();if(audio)audio.suspend()}else if(audio)audio.resume().catch(()=>{})});
