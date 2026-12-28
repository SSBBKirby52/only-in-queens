'use strict';
// Cumulative XP. The first level costs 16 XP, then each step costs 8 more.
const levelXP=Array.from({length:100},(_,i)=>4*i*(i+3));
const xpVersion=2;
function levelIndex(xp,thresholds){
 let i=0;
 while(i+1<thresholds.length&&xp>=thresholds[i+1])i++;
 return i
}
const level=()=>levelIndex(P.xp,levelXP)+1;
// Map an old save to a new curve without losing levels or progress.
function rescaleXP(xp,from,to){
 const i=levelIndex(xp,from);
 if(i===from.length-1)return to[i]+(xp-from[i]);
 const fraction=(xp-from[i])/(from[i+1]-from[i]);
 return min(to[i+1]-1,to[i]+round(fraction*(to[i+1]-to[i])))
}
function xpProgress(xp,curve){
 const i=levelIndex(xp,curve),next=curve[i+1];
 const current=xp-curve[i],cost=next?next-curve[i]:0;
 return {lv:i+1,current,cost,remaining:cost?cost-current:0}
}
function migrateXP(player){
 if(player.xpVersion)return;
 player.xp=rescaleXP(player.xp??0,[0,10,26,48,76,112,154],levelXP);
 player.xpVersion=xpVersion
}
const hpMax=(lv=level())=>40+(lv-1)*7,spMax=(lv=level())=>12+(lv-1)*3;
function statsFor(lv=level(),gear=P.gear){
 const n=lv-1;
 const stats={offense:9+2*n,defense:min(62,4+2*n),speed:6+2*n,guts:5+2*n,luck:min(60,10+5*n),intelligence:8+3*n};
 for(const slot of gearSlots){
  const item=worn(slot,gear);
  if(item)for(const [key,value] of Object.entries(item.stats))stats[key]+=value
 }
 stats.defense=min(78,stats.defense);
 return stats
}
// Only standard Attack uses weapon power. The $8 Star Pop restores the
// previous damage range, while fists lose two points and Chumley keeps his bark.
const attackPower=(s,weapon)=>s.offense-2+(weapon?.power||0);
function attackRange(s,weapon){
 const base=attackPower(s,weapon);
 return base+'-'+(base+3)
}
const foeSpeed={dumpling:114,boba:92,homerun:96,neonsign:112,fairdroid:86,unisphere:115,gyro:108,reelghost:102,piano:94,amphora:74,riveter:82,hellgate:104,espresso:92,gargoyle:58,viper:88,vinyl:80,bistro:52,headliner:84,stag:68,shroom:48,owl:76,stump:42,coyote:78,carousel:72,shark:70,urchin:50,bucket:46,pelican:64,kraken:66,waffle:39,snow:25,frank:56,broc:32,cobra:46,milk:36,king:40,tug:22,buoy:14,goose:23,eel:30,bass:21,gull:6,crab:4,radio:9,train:13,meter:3,cart:9,case:4,pigeon:10,bagel:5,hydrant:5,raccoon:8,clam:3,ball:11,fare:9,squirrel:32,wasp:21,terrapin:7,mantis:23,osprey:18};
const dodgeRate=s=>min(45,s.speed/2),hangOnRate=s=>min(100,s.guts*2);
function chance(percent){return rand()*100<percent}
const statInfo=[
 ['offense','Offense',s=>[gearName(worn('weapon'),'weapon')+'   '+attackRange(s,worn('weapon'))+' base damage.','Bonuses follow the equipped outfit.']],
 ['defense','Defense',s=>['Take '+s.defense+'% less damage from hits.','Guard cuts the rest by 80%.']],
 ['speed','Speed',s=>['Higher Speed moves first. You win ties.',dodgeRate(s)+'% chance to dodge an attack.']],
 ['guts','Guts',s=>[s.guts+'% chance of a critical hit on Attack.',hangOnRate(s)+'% chance to hold on at 1 HP once per fight.']],
 ['luck','Luck',s=>[s.luck+'% chance to resist ailments or SP theft.','Base cap 60%. Gear can add more.']],
 ['intelligence','Intelligence',s=>['Lab Spark deals '+(s.intelligence+13)+' to '+(s.intelligence+16)+' base damage.','Double Feature deals '+(s.intelligence+8)+' to '+(s.intelligence+11)+' total.']]
];
function statLabel(i){
 const [key,name,info]=statInfo[i],s=statsFor();
 return name+' '+s[key]+'. '+info(s).join(' ')
}
