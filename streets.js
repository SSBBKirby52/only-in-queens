'use strict';
// IDs 0-8 belong to the original save format. Nine different wins still earn
// full Journal credit. The other stops are optional, and rematches pay out.
const streetGoal=9,respawnSeconds=30;
const patrolHomes=[
 ['meter',974,794],['case',1558,521],['cart',266,701,'y'],
 ['pigeon',1281,1312],['meter',867,1528,'y'],['case',1877,1184,'y'],
 ['cart',500,1658,'y'],['pigeon',1711,989],['cart',694,287],
 ['bagel',805,500],['hydrant',1300,490],['raccoon',390,1140],
 ['clam',970,1295],['ball',1625,1890],['fare',1810,825],
 ['clam',1700,1460],['raccoon',240,280,'y'],['hydrant',650,980]
];
const townPatrols=patrolHomes.length;
const channelPatrolStart=townPatrols+refugePatrols.length;
const marketStart=channelPatrolStart+channelPatrols.length;
const rockStart=marketStart+shopPatrols.length;
const forestStart=rockStart+rockPatrols.length;
const hillsStart=forestStart+forestPatrols.length;
const astoriaStart=hillsStart+hillsPatrols.length;
const flushingStart=astoriaStart+astoriaPatrols.length;
const wild=[...patrolHomes,...refugePatrols,...channelPatrols,...shopPatrols,...rockPatrols,...forestPatrols,...hillsPatrols,...astoriaPatrols,...flushingPatrols].map(([kind,x,y,axis='x'],i)=>({id:'wild'+i,kind,home:{x,y},axis,index:i}));
// A group patrols, counts toward the Journal and respawns as one street stop.
const patrolPairs={
 [flushingStart+4]:['neonsign','Chrome meets neon along Flushing Meadows!','Both power down quietly.'],
 [flushingStart+5]:['boba','Soup dumplings and brown sugar boba team up!','Order up—check cleared.'],
 [flushingStart+6]:['dumpling','Main Street lunch rush hits full steam!','The sidewalk opens up again.'],
 [astoriaStart+4]:['amphora','Dinner and a classical Greek showdown on Ditmars!','Opa! Both step aside.'],
 [astoriaStart+5]:['piano','Iron rivets meet concert grand chords!','Astoria Park quiets down.'],
 [astoriaStart+6]:['reelghost','Silent film meets live piano accompaniment!','The credits roll.'],
 [hillsStart+4]:['vinyl','Austin Street rush hour turns into a jam!','Both head back to the record shop.'],
 [hillsStart+5]:['espresso','Cake and coffee form an unstoppable brunch!','Check, please.'],
 [hillsStart+6]:['gargoyle','A Station Square duet blocks the sidewalk!','They return to the arches.'],
 [forestStart+4]:['stag','A woodland jam session gets rowdy!','They pack up their antlers and tambourine.'],
 [forestStart+5]:['owl','Night shift meets rush hour on the Blue Trail!','Both clock out for the evening.'],
 [forestStart+6]:['stump','Mushroom and oak form a forest wall!','They agree to share the shade.'],
 [rockStart+4]:['pelican','Surf and turf on Rockaway Blvd!','Both agree to take a rain check.'],
 [rockStart+5]:['urchin','A sandcastle with a spiky moat!','High tide settles the dispute.'],
 [marketStart+3]:['waffle','A frozen breakfast fights back!','Breakfast has been postponed.'],
 [marketStart+4]:['milk','A coupon for one free brawl!','Offer expires immediately.'],
 [marketStart+5]:['snow','The cold chain is unbroken.','Both agree to chill out.'],
 [marketStart+6]:['frank','Breakfast meets lunch.','Brunch is over.'],
 [channelPatrolStart+5]:['eel','The buoy is fully charged!','The pair unplug for the weekend.'],
 [channelPatrolStart+6]:['goose','A bass and a very loud backing singer!','The band breaks up over creative differences.'],
 [townPatrols+5]:['wasp','The picnic committee meets.','They vote to eat somewhere else.'],
 [townPatrols+7]:['mantis','A tollbooth and a toll critic!','The review costs two dollars.'],
 0:['fare','The meter wants a transfer!','The meter accepts the card. Neither one is happy.'],
 1:['pigeon','The pigeon packed its own bag.','The pigeon checks its emotional baggage.'],
 2:['raccoon','A raccoon takes the express lane!','The raccoon returns the cart. He keeps the quarter.'],
 4:['hydrant','No parking by the hydrant!','The hydrant gets a ticket for parking next to itself.'],
 8:['bagel','A bagel takes the cart for a spin!','The bagel rolls away. The cart goes after it.'],
 13:['bagel','The bagel steps up to the plate.','The bagel strikes out. There was a hole in its swing.'],
 15:['case','The clam packed for a beach day.','The clam heads home with a suitcase full of sand.']
};
// The two southern patrols are the first formations with three enemies.
const patrolTrios={
 [flushingStart+7]:['fairdroid','neonsign',"World's Fair & Citi Field all-star lineup!",'Three outs—inning over.'],
 [flushingStart+8]:['dumpling','boba','Main Street dinner rush triple threat!','Table cleared.'],
 [flushingStart+9]:['homerun','neonsign','Unisphere Plaza final honor guard!','The reflecting pool path is clear.'],
 [astoriaStart+7]:['gyro','piano','Astoria Park evening triple feature!','Standing ovation on the lawn.'],
 [astoriaStart+8]:['gyro','riveter','31st Street elevated rush-hour brawl!','The N train rolls smoothly past.'],
 [astoriaStart+9]:['amphora','reelghost','Hell Gate Bridge guard squad!','The waterfront promenade is clear.'],
 [hillsStart+7]:['espresso','viper','A full Forest Hills Gardens ambush!','Match over on Continental Ave.'],
 [hillsStart+8]:['gargoyle','vinyl','Pre-show crowd control outside the Stadium!','The doors stay open.'],
 [hillsStart+9]:['viper','espresso','Queens Blvd triple threat!','All three take the local train home.'],
 [forestStart+7]:['stag','coyote','The Forest Park welcoming committee!','They leave a five-star trail review.'],
 [forestStart+8]:['shroom','owl','Deep woods ambush near Carousel Plaza!','The trail clears out again.'],
 [forestStart+9]:['stag','stump','Three woodland regulars block the north loop!','They trot back into the oaks.'],
 [rockStart+6]:['shark','bucket','Beach day turns into a brawl!','Everyone packs up their towels.'],
 [rockStart+7]:['shark','urchin','The boardwalk lunch crowd strikes!','They waddle back toward the surf.'],
 [marketStart+7]:['milk','snow','The food pyramid topples!','They settle into a balanced diet.'],
 [marketStart+8]:['broc','waffle','Three for the price of one!','Keep the change.'],
 [marketStart+10]:['waffle','frank','An extreme couponing incident!','The receipt is two miles long.'],
 [channelPatrolStart+7]:['bass','buoy','The eel plugged in the entire band!','A blown fuse ends the encore.'],
 [channelPatrolStart+8]:['goose','bass','The goose calls a dockside meeting.','The motion to drop the bass passes.']
};
for(const e of wild){
 const trio=patrolTrios[e.index];
 if(trio)[e.partner,e.third,e.intro,e.winText]=trio;
 const pair=patrolPairs[e.index];
 if(pair)[e.partner,e.intro,e.winText]=pair
}
function behindPatrol(e){
 const dx=P.x-e.x,dy=P.y-e.y;
 return (e.axis==='x'?dx:dy)*e.dir<-.57*Math.hypot(dx,dy)
}
function streetOpening(e){
 if(e.state==='patrol'&&behindPatrol(e))return 'hero';
 const facing=[e.y-P.y,e.x-P.x,P.y-e.y,P.x-e.x][P.face];
 if(e.state==='chase'&&facing<-.6*dist(e,P))return 'foe';
 return ''
}
const patrolInstantWin=e=>canInstantWin([e.kind,e.partner,e.third].filter(Boolean),e.id);
function streetBattle(e,trip=null){
 startBattle(e.kind,e.id,e,streetOpening(e));battle.trip=trip
}
const streetWins=()=>wild.filter(e=>e.index<townPatrols&&won(e.id)).length;
const trailWins=()=>wild.filter(e=>e.index>=townPatrols&&e.index<channelPatrolStart&&won(e.id)).length;
// Sight distance, running speed and patrol distance in world pixels.
const habits={
 dumpling:[150,188,34],boba:[122,134,26],homerun:[134,158,30],neonsign:[144,176,32],fairdroid:[124,138,26],
 gyro:[148,186,34],reelghost:[136,162,30],piano:[124,140,28],amphora:[120,132,26],riveter:[118,128,24],
 espresso:[142,178,34],gargoyle:[118,128,24],viper:[138,172,32],vinyl:[130,152,30],bistro:[112,122,24],
 stag:[136,162,32],shroom:[114,124,24],owl:[138,168,34],stump:[108,118,22],coyote:[140,174,34],
 shark:[136,162,32],urchin:[108,118,22],bucket:[115,126,26],pelican:[128,150,30],
 waffle:[105,136,24],snow:[115,108,29],frank:[122,171,22],broc:[110,138,24],cobra:[114,144,24],milk:[105,138,26],
 goose:[122,155,28],buoy:[116,113,27],eel:[132,164,31],bass:[125,133,30],
 squirrel:[135,173,32],wasp:[130,146,27],terrapin:[101,87,20],mantis:[131,141,30],
 meter:[118,114,19],case:[126,122,27],cart:[134,144,35],pigeon:[145,135,28],
 bagel:[104,124,26],hydrant:[111,116,21],raccoon:[135,129,31],
 clam:[108,110,22],ball:[124,148,35],fare:[128,138,30]
};
function placeEnemy(e,returning=false){
 Object.assign(e,e.home,{active:true,state:'patrol',stride:0,dx:0,dy:0,
  dir:e.index%2?1:-1,rest:0,age:0,avoid:false,path:[],repath:0,
  sparkle:returning?1:0})
}
function prepareStreets(){
 P.respawns??={};
 invuln=1.25;
 for(const e of wild){
  placeEnemy(e);
  if(won('unisphere')||P.respawns[e.id])e.active=false;
  // Older saves may open right on top of a new patrol.
  if(dist(e,P)<60)e.avoid=true
 }
}
function defeatStreetEnemy(id){
 const e=wild.find(n=>n.id===id);
 if(!e)return;
 e.active=false;
 P.respawns[id]=Date.now()+respawnSeconds*1000
}
function changePace(e,state){
 e.state=state;e.age=0;e.repath=0;e.path=[]
}
function scatterEnemies(seconds){
 invuln=seconds;
 for(const e of wild)if(e.active&&(e.state!=='patrol'||dist(e,P)<habits[e.kind][0])){
  changePace(e,'return');e.avoid=true
 }
}
// Check both recognition and contact against the same solid pixels as walking.
function clearStreet(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,n=Math.ceil(max(abs(dx),abs(dy)));
 for(let i=1;i<=n;i++)if(blocked(a.x+dx*i/n,a.y+dy*i/n))return false;
 return true
}
function strideTo(e,point,distance){
 const len=dist(e,point);
 if(len<.001)return;
 let step=min(distance,len);
 e.dx=(point.x-e.x)/len;e.dy=(point.y-e.y)/len;
 e.x+=step*e.dx;e.y+=step*e.dy;e.stride+=step
}
function patrol(e,dt){
 if(e.rest>0){e.rest-=dt;return}
 const edge=e.home[e.axis]+habits[e.kind][2]*e.dir;
 const point={...e.home,[e.axis]:edge};
 const step=min(dist(e,point),dt*(e.kind==='cart'?30:18));
 const next={...e.home,[e.axis]:e[e.axis]+step*e.dir};
 if(step<.001||blocked(next.x,next.y)){
  e.dir=-e.dir;e.rest=.6+(e.index%3)*.27;return
 }
 strideTo(e,point,step)
}
function pursue(e,target,dt,speed){
 // Run straight when possible. Around parked cars and corners, look a few
 // steps ahead on a short grid route instead of pushing against the obstacle.
 let point=target;
 if(!clearStreet(e,target)){
  e.repath-=dt;
  if(e.repath<=0){
   e.path=findRoute(target.x,target.y,e,26000);e.repath=.3;
   if(!e.path.length)return false
  }
  let i=min(8,e.path.length-1);
  while(i>=0&&!clearStreet(e,e.path[i]))i--;
  if(i<0){e.repath=0;return false}
  if(i)e.path.splice(0,i);
  point=e.path[0]
 }else e.repath=0;
 strideTo(e,point,dt*speed);return true
}
function updateStreets(dt){
 if(won('unisphere'))return;
 invuln=max(0,invuln-dt);
 for(const e of wild){
  const isFlushing=e.index>=flushingStart,isAstoria=e.index>=astoriaStart&&e.index<flushingStart,isHills=e.index>=hillsStart&&e.index<astoriaStart,isForest=e.index>=forestStart&&e.index<hillsStart,isRock=e.index>=rockStart&&e.index<forestStart,isShop=e.index>=marketStart&&e.index<rockStart;
  if(isFlushing!==inFlushing()||isAstoria!==inAstoria()||isHills!==inHills()||isForest!==inForest()||isRock!==inRockaway()||isShop!==inMarket())continue;
  if(e.index>=townPatrols&&!bridgeOpen())continue;
  if(!e.active){
   // Wait for an open sidewalk. Never materialize under the player.
   if(Date.now()<P.respawns[e.id]||dist(P,e.home)<90)continue;
   delete P.respawns[e.id];placeEnemy(e,true)
  }
  const [sight,speed]=habits[e.kind],d=dist(e,P),weak=patrolInstantWin(e);
  e.age+=dt;e.sparkle=max(0,e.sparkle-dt);
  if(e.avoid&&d>sight+15)e.avoid=false;
  const ready=!invuln&&!e.sparkle&&!e.avoid;
  if(e.state==='patrol'){
   if(ready&&weak&&d<=sight*.75&&clearStreet(e,P)){
    changePace(e,'flee')
   }else if(ready&&!weak&&d<=sight&&!behindPatrol(e)&&clearStreet(e,P)){
    changePace(e,'alert');
    chime([73,85],.065);announce(bestiary[e.kind][0]+' spotted you!')
   }else patrol(e,dt)
  }else if(e.state==='flee'){
   if(!weak||d>sight+25||!ready)changePace(e,'return');
   else{
    const nx=e.x+(e.x-P.x)/max(1,d)*dt*44,ny=e.y+(e.y-P.y)/max(1,d)*dt*44;
    if(dist({x:nx,y:ny},e.home)<=85&&!blocked(nx,ny))strideTo(e,{x:nx,y:ny},dt*44);
    else{e.dx=(e.x-P.x)/max(1,d);e.dy=(e.y-P.y)/max(1,d)}
   }
  }else if(e.state==='alert'){
   if(e.age>=.34)changePace(e,'chase')
  }else if(e.state==='chase'){
   // A player running with Shift (156) or tapping a destination (166)
   // can break pursuit. Carts accelerate, baseballs travel in bursts.
   let pace=speed;
   if(e.kind==='cart')pace=min(speed,80+e.age*95);
   if(e.kind==='ball'&&e.age%1.1>.87)pace=66;
   if(d>sight+63||dist(e,e.home)>280||!pursue(e,P,dt,pace))changePace(e,'return')
  }else if(e.state==='return'){
   if(dist(e,e.home)<1.5){
    e.x=e.home.x;e.y=e.home.y;changePace(e,'patrol')
   }else if(!pursue(e,e.home,dt,80)&&e.age>4&&d>220)placeEnemy(e)
  }
  if(ready&&e.state!=='return'&&dist(e,P)<17&&clearStreet(e,P)){
   const trip=route.length&&arrive!==e?{x:routeX,y:routeY,who:arrive}:null;
   streetBattle(e,trip);return
  }
 }
}
function drawStreetEnemy(e){
 const chase=e.state==='chase',alert=e.state==='alert',flee=e.state==='flee',weak=patrolInstantWin(e),rolling=['cart','case'].includes(e.kind);
 const stride=(e.state==='patrol'&&e.rest>0)||alert?0:sin(e.stride*.29);
 const lift=alert?round(5*sin(e.age*9)):round(abs(stride)*(rolling?1:chase?4:flee?3:2));
 actorShadow(e.x,e.y,11,4);
 if(chase){
  for(let i=0;i<3;i++){
   const f=mod(e.stride/33+i/3,1),len=9+f*19;
   const x=e.x-e.dx*len+e.dy*(i-1)*4,y=e.y-e.dy*len-3-f*4;
   oval(x,y,3-floor(f*3),1,f<.5?'#fff8d9dc':'#ffeec387')
  }
 }
 at(e.x,e.y-lift,()=>{
  const dir=e.state==='patrol'&&e.axis==='x'?e.dir:e.dx;
  if(['pigeon','goose','eel','pelican','coyote'].includes(e.kind)?dir>0:['cart','squirrel','terrapin','frank','shark','stag'].includes(e.kind)&&dir<0)g.scale(-1,1);
  if(e.partner==='raccoon')enemySprite('raccoon',0,-21,1,false,0);
  enemySprite(e.kind,0,0,1,false,stride)
 });
 if(e.sparkle>0){
  for(let i=0;i<4;i++)shine(e.x+(i%2?1:-1)*(16+4*sin(e.sparkle*7+i)),e.y-5-i*8-10*(1-e.sparkle),ICE,2)
 }
 if(mode!=='world')return;
 const top=e.y-(e.partner==='raccoon'?62:43)-lift;
 if(flee){
  const drop=round(mod(time*14,6));
  for(const d of [-1,1]){box(e.x+d*13,top+8+drop,2,3,ICE);dot(e.x+d*13,top+8+drop,MILK)}
 }
 if(alert||chase)balloon(e.x,top,'!',alert);
 if(e.partner){
  cut(e.x+12,top-3,18,12,INK,2);mid(e.third?'x3':'x2',e.x+21,top-1,e.third?'#ff9b77':GOLD,1,1)
 }
 if(weak&&(flee||e.state==='patrol'&&dist(e,P)<105&&clearStreet(e,P))){
  cut(e.x-15,top-13,30,13,INK,2);mid('Win',e.x,top-10,MINT,1,1)
 }else if(e.state==='patrol'){
  const sneak=behindPatrol(e)&&dist(e,P)<105&&clearStreet(e,P);
  const dx=e.axis==='x'?e.dir:0,dy=e.axis==='y'?e.dir:0;
  const x=e.x+dx*23,y=e.y+6+dy*10;
  for(const [r,c] of [[6,INK],[4,sneak?MINT:GOLD]]){
   poly(c,x+dx*r,y+dy*r,x-dx*r*.6-dy*r,y-dy*r*.6+dx*r,x-dx*r*.6+dy*r,y-dy*r*.6-dx*r)
  }
  if(sneak){cut(e.x-19,top-13,38,13,INK);mid('Sneak',e.x,top-10,MINT,1,1)}
 }
}
