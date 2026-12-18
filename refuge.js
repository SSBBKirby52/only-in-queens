'use strict';
// Positions share the same grid as Howard Beach. The route never swaps saves.
const refugeStart=2240,refugeSouth=3545;
const inRefuge=()=>P.y>=refugeStart&&P.y<channelStart;
const refugeSpecies=['squirrel','wasp','terrapin','mantis','osprey'];
const refugePatrols=[
 ['squirrel',448,2535],['wasp',1000,2690,'y'],['terrapin',140,2890,'y'],
 ['mantis',820,3100,'y'],['terrapin',669,2850,'y'],['squirrel',316,3250],
 ['wasp',788,2770,'y'],['terrapin',1040,3210],['mantis',1068,2456,'y']
];
const fern={id:'fern',name:'Ranger Fern',x:608,y:2637};
const watcher={id:'watcher',name:'Len',x:1110,y:2954};
const captain={id:'osprey',name:'Captain Osprey',x:582,y:3226};
const refugeFolk=[fern,watcher,captain];
const refugeStops=[
 ['Visitor Center',fern],['West Pond',{x:141,y:2770}],['East Pond',watcher],
 ['Osprey Platform',captain],['Broad Channel',{x:798,y:3745}],['Howard Beach',bridgeOfficer]
];
const lastSpan=()=>P.y>=refugeSouth-18&&P.y<channelStart;
const refugeLocation=()=>{
 if(lastSpan())return 'South Exit';
 if(P.y<2435)return 'Refuge Gate';
 if(dist(P,fern)<92)return 'Visitor Center';
 if(dist(P,captain)<108)return 'Osprey Nest';
 if(P.x<713)return P.y<2670?'North Garden':P.y>3130?'South Garden':'West Pond';
 if(P.x>884)return 'East Pond';
 return 'Cross Bay Blvd'
};
function refugeGoal(){
 return won('osprey')?['Head south toward Broad Channel',4]:
  told('fern')?['Meet Captain Osprey at West Pond',3]:['Meet Ranger Fern at the visitor center',0]
}
function refugeTalk(id,first){
 if(id==='fern'){
  if(first){
   P.meds??=[0,0,0];P.meds[0]++;P.bag[1]++;pup().food[1]++;save()
  }
  const lines=won('osprey')?[
   "The birds are flying in a straight line again. All except one. He likes going around twice."
  ]:[
   "Hear that fourth note? An osprey borrowed it to make flight announcements. Every bird in Jamaica Bay is in a holding pattern.",
   "Try his platform south of West Pond. He's wearing a pilot's cap. The other ospreys are furious."
  ];
  if(first)lines.push("Take an Antidote, a vanilla shake and some Dog Food. Chumley signed for all three.");
  else{heal();save();lines.push("Brendan's HP and SP are back. Watch the wasps. They treat every picnic like a personal insult.")}
  talk(fern.name,lines);return
 }
 if(id==='watcher'){
  talk(watcher.name,first?[
   "I've been watching a rare bird for two hours. Just got a good look through the binoculars.",
   "It's the same bird printed on the other end of the binoculars.",
   "Try Big Bark on the terrapins. Shells are great against a pounce. Terrible soundproofing."
  ]:"Keep an eye on that mantis. He gave my documentary half a star. He was in it.");return
 }
 if(won('osprey')){
  talk(captain.name,"This is your captain speaking. We're expecting a smooth walk to Broad Channel. Please keep your dog in the upright position.");return
 }
 talk(captain.name,[
  "Welcome aboard Flight 4 to Broad Channel. Our flying time today is eleven seconds.",
  "Your dog has requested the entire row. That's going to be a problem.",
  "Chumley yawns. The captain tucks a glowing fourth note under his cap and takes off!"
 ],()=>startBattle('osprey'))
}
function clearedForLanding(){
 chime([64,67,72,79],.18);
 talk(captain.name,[
  "Folks, we've been cleared to land. If you look to your left, you'll see the same pond we've been circling since Tuesday.",
  "The captain pins the fourth note to Chumley's collar. Across the bay, a whole flock finally heads south.",
  "Fourth note recovered! Follow Cross Bay south toward Broad Channel."
 ])
}
function refugeStep(fromY){
 if(inChannel()||fromY>=channelStart){channelStep(fromY);return}
 if(fromY<refugeStart&&inRefuge()){
  chime([64,67,72,79],.22);notify('Jamaica Bay Wildlife Refuge');save()
 }else if(fromY>=refugeStart&&!inRefuge()){
  notify('Howard Beach   /   Addabbo Bridge');save()
 }
}
function trailTap(x,y){
 if(x>514&&x<694&&y>2490&&y<2620)return fern;
 if(x>519&&x<646&&y>3129&&y<3242)return captain;
 if(x>1044&&x<1165&&y>2844&&y<2940)return watcher;
 if(y>2325&&y<2420&&(x>586&&x<697||x>895&&x<999))return fern;
 if(x>896&&x<984&&y>3205&&y<3241)return captain;
 if(x>900&&x<1005&&y>2570&&y<2605)return watcher;
 return null
}
