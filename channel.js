'use strict';
// Broad Channel continues on the same grid. Long stretches of the boulevard
// and the numbered side roads are compressed to fit a walkable neighborhood.
const channelStart=3545;
const inChannel=()=>P.y>=channelStart&&!inMarket()&&!inRockaway()&&!inForest()&&!inHills()&&!inAstoria()&&!inFlushing();
const channelSpecies=['buoy','goose','eel','bass'];
const channelPatrols=[
 ['goose',512,3902],['buoy',1112,3888,'y'],['eel',1142,4100],['bass',335,4270],
 ['goose',673,4830],['buoy',1025,4970],['bass',391,5340],['eel',862,5520,'y'],
 ['buoy',545,5695]
];
const bcClothes={id:'oilskin',name:'Rita',x:629,y:4443,place:'Cross Bay at 9th',storeName:'High Tide',slots:['foot','body','head'],island:true};
const bcPets={id:'saltypaw',name:'Omar',x:957,y:4443,place:'East 9th Rd',storeName:'Salty Paws',island:true};
const bcMagic={id:'drift',name:'Vera',x:959,y:4620,place:'East 10th Rd',storeName:'Drift Weapons',slots:['weapon'],island:true};
const adriennes={id:'adriennes',name:'Lina',x:1150,y:5850,place:'Van Brunt Rd',storeName:"Adrienne's NYC"};
const bcAgent={id:'noel',name:'Lou',x:1420,y:4080,place:'Station on Noel Rd',lines:[
 ["Broad Channel. You can look at the tracks for free. The first train came in yesterday. Sideways.","Service to Howard Beach will resume when someone stops the S.S. Overdraft. Try the pier bell past Adrienne's, stop 9 on the map."],
 ["Chumley tried to pay with a biscuit. I've put it in the lost and found. He's found it three times.","We're still waiting for the all clear from the South Pier. Ring the bell at stop 9."],
 "No boarding until the Overdraft is gone. I promise you'll hear the announcement. I just bought a second microphone."
]};
const bcJetty={id:'jetty',name:'Beck',x:260,y:4625,place:'Shad Creek docks',lines:[
 ["I named my boat Direct Deposit.","Every two weeks I put my whole paycheck into it."],
 "My tug, the S.S. Overdraft, is tied up past Adrienne's. I took the engine out last week. Yesterday it came home with a speeding ticket.",
 "That red buoy? We put it out there to warn people about the rocks. Now the rocks want a warning about the buoy."
]};
const bcKit={id:'shortstop',name:'Kit',x:503,y:3795,place:'Ball field',lines:[
 ["Ground rule. A ball in the water is a home run. A ball in a boat is a double.","A ball in a moving boat is still in play. We're losing by a mile."],
 "Last week we had a goose on third. Nobody tagged him. It was a respect thing."
]};
const bcJune={id:'pages',name:'Mabel',x:635,y:5318,place:'Library on W 17th',lines:[
 ["I found a book of tide tables in the returns bin. It was soaking wet.","I checked. Right on time."],
 "I saved Chumley a spot at story hour. He's the only one who knows when to growl."
]};
const channelFolk=[
 {id:'skiff',name:'Gus',place:'North entrance',x:854,y:3720,lines:[
  ["Welcome to Broad Channel! Keep the bay on your left.","And on your right. If it's in your shoes, you've gone too far."],
  "East on Noel for the station. Shops by 9th. Rosa could use a hand out on the Shad Creek pier."
 ]},
 bcKit,bcAgent,
 {id:'organ',name:'Dot',place:'Church Rd',x:1080,y:4248,lines:[
  "The church bell's a little flat. That bass down the block offered to tune it. Now we get a solo every hour.",
  "There used to be a choir here. Then one goose auditioned. Now it's just the goose."
 ]},
 bcClothes,bcPets,bcMagic,bcJetty,
 {id:'washday',name:'Tess',place:'West 14th Rd',x:570,y:5132,lines:[
  ["The tide carried my laundry over to the next block.","It came back folded. I think I'll do the towels tomorrow."],
  "See those houses up on pilings? My front steps count as a gym membership."
 ]},
 bcJune,
 {id:'kite',name:'Remy',place:'17th Rd playground',x:1069,y:5327,lines:[
  "My kite got stuck on the A train. It came back two days later with a very strong opinion about Manhattan.",
  "Even the eels here are electric. We tried asking them to split the bill."
 ]},
 adriennes
];
const jettyBell={id:'dockbell',name:'Pier bell',x:1384,y:5887};
const rockBridgeTrigger={id:'rockgate',name:'Rockaway Bridge',x:CB,y:6022};
const channelStops=[
 ['Ball field',bcKit],['A train',bcAgent],['High Tide',bcClothes],['Salty Paws',bcPets],
 ['Drift Weapons',bcMagic],['Shad Creek',bcJetty],['Library',bcJune],["Adrienne's",adriennes],
 ['Pier bell',jettyBell],['Rockaway Bridge',rockBridgeTrigger],['Refuge map',null],['Howard Beach',null]
];
const channelSites=[
 [539,4337,714,4429,bcClothes],[884,4337,1055,4429,bcPets],[884,4510,1057,4605,bcMagic],
 [1296,3938,1546,4069,bcAgent],[538,5205,711,5297,bcJune],[1020,5698,1265,5832,adriennes]
];
function channelTap(x,y){
 if(x>=1368&&x<1406&&y>=5848&&y<=5906||x>=1406&&x<=1543&&y>=5821&&y<=5913)return jettyBell;
 if(x>=1510&&x<=1655&&y>=3860&&y<=4320)return bcAgent;
 if(x>=720&&x<=878&&y>=6005&&y<=6065)return rockBridgeTrigger;
 return channelSites.find(([a,b,r,d])=>x>=a&&x<=r&&y>=b&&y<=d)?.[4]
}
function channelLocation(){
 if(dist(P,jettyBell)<66)return 'South Pier';
 if(dist(P,bcAgent)<148)return 'Noel Rd';
 if(dist(P,adriennes)<115)return "Adrienne's NYC";
 for(const n of [bcClothes,bcPets,bcMagic])if(dist(P,n)<82)return n.storeName;
 if(P.y<3900)return P.x<714?'Ball field':'North End';
 if(P.y>5960)return 'Bridge approach';
 if(P.x>874&&P.y>5610)return 'Van Brunt Rd';
 if(P.x<520)return 'Shad Creek';
 if(P.x>1080&&P.y<4280)return 'Noel Rd';
 if(P.y>5180&&P.y<5390&&P.x>914)return 'Playground';
 if(P.x>1080)return 'Channel Rd';
 if(dist(P,bcJune)<99)return 'Library';
 if(P.y>5580&&P.x<720)return 'Big Egg Marsh';
 return 'Cross Bay Blvd'
}
function channelGoal(){
 if(!P.rosa)return ['Meet Rosa at Shad Creek docks',5];
 if(!won('tug'))return ["Ring the bell past Adrienne's",8];
 if(won('king')&&!won('kraken'))return ['Cross Rockaway Bridge to Rockaway Beach',9];
 if(P.shopKey&&!won("king"))return ["A train to Howard Beach / Stop & Shop",1];
 if(!told(bcAgent.id))return ['Meet Lou at the A train on Noel Rd',1];
 if(!told(adriennes.id))return ["Visit Adrienne's on Van Brunt Rd",7];
 return ['Explore Broad Channel',-1]
}
function islandShop(n){
 if(n===adriennes)openUI('adriennes');
 else if(n===bcPets)openPup(true,0,n);
 else openGear(n)
}
function channelStep(from){
 if(from<channelStart&&inChannel()){
  chime([62,69,76,78],.15);notify('Broad Channel   /   Cross Bay Blvd');save()
 }else if(from>=channelStart&&!inChannel()){
  notify('Jamaica Bay Wildlife Refuge');save()
 }
}
const channelWins=()=>wild.filter(e=>e.index>=channelPatrolStart&&e.index<marketStart&&won(e.id)).length;
const localNeighbors=()=>inFlushing()?flushingFolk:inAstoria()?astoriaFolk.filter(n=>n!==astoriaDimitri||!P.dimitri):inHills()?hillsFolk:inForest()?forestFolk.filter(n=>n!==forestAnna||!P.anna):inRockaway()?rockFolk:inChannel()?channelFolk:neighbors;
