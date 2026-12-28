'use strict';
// Cumulative XP. Chumley needs 20 for his first level, then 8 more per step.
const dogLevelXP=Array.from({length:100},(_,i)=>4*i*(i+4));
const dogLevel=()=>levelIndex(pup().xp,dogLevelXP)+1;
const dogMax=(lv=dogLevel())=>32+5*(lv-1),pepMax=5;
const newPup=(lv=1)=>({xp:dogLevelXP[lv-1],hp:dogMax(lv),food:[2,1],collar:null,owned:[]});
function migratePup(player){
 if(player.chumley?.xp!=null)return;
 // Until now he shared Brendan's level. Keep his current HP and inventory.
 const xp=rescaleXP(player.xp??0,levelXP,dogLevelXP);
 const p=player.chumley??=newPup(levelIndex(xp,dogLevelXP)+1);
 p.xp=xp
}
const pup=()=>P.chumley;
const snacks=[
 {name:'Dog Treat',short:'Treat',price:2,hp:12,detail:'Restore 12 HP'},
 {name:'Dog Food',short:'Food',price:5,hp:Infinity,detail:'Restore all HP'}
];
const collars=[
 {id:'cherry',name:'Cherry Collar',price:8,color:'#ff6358',edge:'#aa294f',light:'#ffd197',attack:2,
  detail:'+2 Attack',info:'Raises the power of Bite, Pounce and Big Bark.'},
 {id:'harbor',name:'Harbor Collar',price:10,color:'#36d9ce',edge:'#14637c',light:'#b7fff4',defense:8,
  detail:'+8 Defense',info:'Blocks an extra 8% of incoming damage.'},
 {id:'jet',name:'Jet Collar',price:14,color:'#70b3ff',edge:'#234bbd',light:'#e0f7ff',speed:4,dodge:20,
  detail:'+4 Speed, 20% dodge',info:'Move sooner and dodge 1 in 5 hits. Guard Dog always takes the hit.'},
 {id:'star',name:'Star Collar',price:18,color:'#cb88ff',edge:'#7336bf',light:'#ffea78',pep:2,endure:true,
  detail:'+2 Pep, hang on once',info:'Start with full Pep and survive one knockout per fight with 1 HP.'},
 {id:'coral',island:true,name:'Coral Collar',price:32,color:'#fa6446',edge:'#902253',light:'#ffdd8e',attack:4,defense:4,
  detail:'+4 ATK, +4 DEF',info:'Stronger bites and 4% more damage blocked. Good for a long walk.'},
 {id:'wake',island:true,name:'Wake Collar',price:39,color:'#00b8bb',edge:'#163b90',light:'#a9ffe4',speed:7,dodge:25,
  detail:'+7 SPD, 25% dodge',info:'Move sooner and dodge 1 in 4 hits. Guard Dog still takes the hit.'},
 {id:'mate',reward:true,name:'First Mate Collar',color:'#1ab6cd',edge:'#284998',light:'#ffe680',attack:3,defense:6,pep:1,
  detail:'+3 ATK, +6 DEF, +1 Pep',info:'A tiny brass bell. Hit harder, take 6% less damage and start with 1 extra Pep.'},
 {id:'beacon',island:true,name:'Beacon Collar',price:49,color:'#efaa35',edge:'#a64a36',light:'#fff399',pep:2,endure:true,defense:10,
  detail:'+10 DEF, full Pep, endure',info:'Block 10% more damage, start at full Pep and survive one knockout with 1 HP.'},
 {id:'coralreef',rock:true,name:'Reef Collar',price:68,color:'#ff6e5e',edge:'#9e294d',light:'#ffe39e',attack:6,defense:8,
  detail:'+6 ATK, +8 DEF',info:'Built for the Rockaway boardwalk. Heavy bites and tough defense.'},
 {id:'riptide',rock:true,name:'Riptide Collar',price:82,color:'#2ad4d8',edge:'#174b8c',light:'#c2ffff',attack:5,speed:10,dodge:30,
  detail:'+5 ATK, +10 SPD, 30% dodge',info:'Move fast and dodge nearly a third of incoming attacks.'},
 {id:'surfking',reward:true,name:'Surf King Collar',color:'#ffb736',edge:'#9e3847',light:'#fff7b5',attack:6,defense:10,pep:2,endure:true,
  detail:'+6 ATK, +10 DEF, full Pep, endure',info:'King Tide trophy collar. Maximum Pep, endure once and huge stats.'},
 {id:'pinecollar',forest:true,name:'Pine Trail Collar',price:95,color:'#3ea86b',edge:'#1b543c',light:'#c2ff9e',attack:8,defense:10,
  detail:'+8 ATK, +10 DEF',info:'Smells like Forest Park evergreens. Heavy bites and solid bark defense.'},
 {id:'rangercollar',forest:true,name:'Ranger Collar',price:112,color:'#cf7c38',edge:'#6b3024',light:'#ffe99e',attack:7,speed:14,dodge:35,
  detail:'+7 ATK, +14 SPD, 35% dodge',info:'Scout speed and slick woodland reflexes.'},
 {id:'bandleader',reward:true,name:'Bandleader Collar',color:'#d63b47',edge:'#5c1836',light:'#ffe875',attack:8,defense:12,pep:2,endure:true,
  detail:'+8 ATK, +12 DEF, full Pep, endure',info:'Grand Galloper trophy collar. Maximum Pep, endure once and top power.'},
 {id:'gardencollar',hills:true,name:'Gardens Collar',price:135,color:'#2b8c6b',edge:'#17473e',light:'#d6ffb8',attack:10,defense:12,
  detail:'+10 ATK, +12 DEF',info:'Tailored on Austin Street. Plush Tudor velvet with heavy bite power.'},
 {id:'tudorcollar',hills:true,name:'Austin VIP Collar',price:158,color:'#9c325e',edge:'#4a1736',light:'#ffd6ec',attack:9,speed:18,dodge:40,
  detail:'+9 ATK, +18 SPD, 40% dodge',info:'Blazing reflexes fit for Forest Hills Stadium.'},
 {id:'headlinercollar',reward:true,name:'Headliner Collar',color:'#ff4a7e',edge:'#3a1c5c',light:'#fff59e',attack:10,defense:14,pep:2,endure:true,
  detail:'+10 ATK, +14 DEF, full Pep, endure',info:'The Headliner trophy collar. Arena-grade power, full Pep and endure.'},
 {id:'olympuscollar',astoria:true,name:'Olympus Collar',price:185,color:'#2980d9',edge:'#143875',light:'#c2f4ff',attack:12,defense:14,
  detail:'+12 ATK, +14 DEF',info:'Aegean blue leather from 30th Avenue. Massive bite & armor.'},
 {id:'hellgatevip',astoria:true,name:'Ditmars Jet Collar',price:215,color:'#e6a82e',edge:'#6b3c1c',light:'#fff6b8',attack:11,speed:22,dodge:45,
  detail:'+11 ATK, +22 SPD, 45% dodge',info:'Lightning reflexes built for Astoria Park sprints.'},
 {id:'hellgatecollar',reward:true,name:'Hell Gate Collar',color:'#d9323e',edge:'#451226',light:'#fff08a',attack:12,defense:16,pep:2,endure:true,
  detail:'+12 ATK, +16 DEF, full Pep, endure',info:'Hell Gate Colossus trophy collar. Legendary power, full Pep and endure.'},
 {id:'worldsfaircollar',flushing:true,name:"World's Fair Collar",price:245,color:'#2678d9',edge:'#142e6b',light:'#ffe878',attack:15,defense:18,
  detail:'+15 ATK, +18 DEF',info:'1964 stainless-and-cobalt collar from Main Street. Ultimate bite & armor.'},
 {id:'express7collar',flushing:true,name:'7-Express Collar',price:275,color:'#a8329e',edge:'#471654',light:'#ffd6ff',attack:14,speed:28,dodge:50,
  detail:'+14 ATK, +28 SPD, 50% dodge',info:'Purple Express 7 speed! Dodge half of all incoming attacks.'},
 {id:'unispherecollar',reward:true,name:'Unisphere Collar',color:'#70b8ff',edge:'#1d366b',light:'#ffffff',attack:16,defense:20,pep:2,endure:true,
  detail:'+16 ATK, +20 DEF, full Pep, endure',info:'Champion of Queens trophy collar. Unmatched power, full Pep and endure.'}
];
const wornCollar=()=>collars.find(c=>c.id===pup().collar&&pup().owned.includes(c.id))||null;
function dogStats(c=wornCollar(),lv=dogLevel()){
 const n=lv-1;
 return {attack:5+n+(c?.attack||0),defense:min(80,min(70,12+2*n)+(c?.defense||0)),speed:7+n+(c?.speed||0)}
}
function dogFoodError(i){
 if(!snacks[i]||!pup().food[i])return 'Out of stock. Try Petco on the map.';
 if(pup().hp>=dogMax())return 'Chumley already has full HP.';
 return ''
}
function feedPup(i){
 const err=dogFoodError(i);
 if(err)return err;
 const p=pup();
 p.food[i]--;p.hp=min(dogMax(),p.hp+snacks[i].hp);
 chime([72,76,79,88],.065);return ''
}
const barkCost=()=>told('reward')?2:3;
const barkPower=s=>s.attack+1+(told('bestdog')?6:0);
const bitePower=s=>s.attack+max(2,round(s.attack*.3));
const pouncePower=s=>s.attack+max(4,round(s.attack*.55));
function pupMoves(s=dogStats()){
 const bite=bitePower(s),pounce=pouncePower(s);
 return [
  ['Bite',bite+'-'+(bite+2)+' physical damage. No Pep used.',0],
  ['Pounce',pounce+'-'+(pounce+2)+' damage to one foe.',-1],
  ['Big Bark',barkPower(s)+' to all. May confuse.',barkCost()],
  ['Good Boy','Restore 12 HP to Brendan.',3],
  ['Guard Dog','Take all hits at 40% damage.',-1],
  ['Stay','Stay out of reach. Recover 2 Pep.',-2],
  ...learnedMoves(true)
 ]
}
const petcoClerk={id:'petco',name:'Penny',x:940,y:247,storeName:'Petco'};
const petcoLot={x:910,y:223,w:152,h:74};
const atPetco=(x,y)=>x>=petcoLot.x-3&&x<=petcoLot.x+petcoLot.w+3&&y>=petcoLot.y-petcoLot.h&&y<=petcoLot.y+5;
