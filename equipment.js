'use strict';
// Slots are optional on old saves. The wardrobe combines both shops' stock.
const apparelSlots=['foot','body','head'],gearSlots=[...apparelSlots,'weapon'];
const slotName=slot=>slot[0].toUpperCase()+slot.slice(1);
const gearStock=[
 {id:'frostfork',nick:true,slot:'weapon',name:'Frost Fork',price:0,power:4,stats:{intelligence:1},colors:['#1969ad','#59cde5','#caffff'],notes:[67,79,83]},
 {id:'rime',nick:true,slot:'weapon',name:'Rime Trident',price:55,power:8,stats:{speed:5},colors:['#474aab','#8294ff','#b6faff'],notes:[67,74,86]},
 {id:'sleet',nick:true,slot:'weapon',name:'Sleet Scepter',price:72,power:10,stats:{defense:4},colors:['#3372a4','#50dad6','#dcfffb'],notes:[64,76,79]},
 {id:'polar',nick:true,island:true,slot:'weapon',name:'Polar Pike',price:91,power:12,stats:{intelligence:5},colors:['#713ca0','#9ca6ff','#fce1ff'],notes:[69,76,81]},
 {id:'auric',nick:true,island:true,slot:'weapon',name:'Arctic Crown',price:120,power:15,stats:{intelligence:7},colors:['#1753af','#59c4ff','#fff293'],notes:[67,74,83,91]},
 {id:'firefly',rosa:true,slot:'weapon',name:'Firefly Lamp',price:12,power:3,stats:{speed:3},colors:['#255448','#41d8a4','#fbfca6']},
 {id:'ruby',rosa:true,slot:'weapon',name:'Ruby Lantern',price:26,power:5,stats:{intelligence:2},colors:['#902949','#ff5570','#ffeca6']},
 {id:'carnival',rosa:true,island:true,slot:'weapon',name:'Carnival Lamp',price:42,power:6,stats:{luck:7},colors:['#652999','#d653e7','#fff686']},
 {id:'sunset',rosa:true,island:true,slot:'weapon',name:'Sunset Lantern',price:52,power:7,stats:{speed:5},colors:['#a43350','#ff8129','#fff073']},
 {id:'aurora',rosa:true,island:true,slot:'weapon',name:'Aurora Lantern',price:65,power:9,stats:{intelligence:4},colors:['#2f428a','#38bffe','#e1fffe']},
 {id:'navy',slot:'foot',name:'Navy High Top Sneakers',price:8,stats:{speed:5},colors:['#23356c','#3d65a6','#80caff']},
 {id:'black',slot:'foot',name:'Black High Top Sneakers',price:8,stats:{defense:4},colors:['#141831','#33354a','#8b91a5']},
 {id:'red',slot:'foot',name:'Red High Top Sneakers',price:8,stats:{guts:5},colors:['#972744','#e83b4c','#ff8870']},
 {id:'boots',slot:'foot',name:'Rubber Boots',price:12,stats:{},immune:'paralysis',colors:['#ad5727','#ffb638','#fff19b']},
 {id:'varsity',slot:'body',name:'Varsity Jacket',price:10,stats:{offense:3},colors:['#7c224b','#d63a55','#ffe3ad']},
 {id:'hoodie',slot:'body',name:'Lucky Hoodie',price:9,stats:{luck:8},colors:['#15605c','#209576','#7ee3a2']},
 {id:'coat',slot:'body',name:'Lab Coat',price:16,stats:{intelligence:1},immune:'poison',colors:['#638ab2','#d7edff','#fffadc']},
 {id:'winter',slot:'body',name:'Winter Jacket',price:14,stats:{defense:2},immune:'cold',colors:['#423570','#8955c6','#efbeff']},
 {id:'cap',slot:'head',name:'Queens Cap',price:10,stats:{offense:2,speed:2},colors:['#193967','#2864bf','#ffa441']},
 {id:'frames',slot:'head',name:'Focus Frames',price:12,stats:{intelligence:4},colors:['#9d4326','#ffb53a','#fff9ca']},
 {id:'phones',slot:'head',name:'Headphones',price:12,stats:{},immune:'sleep',colors:['#122850','#17aaaf','#a7ffda']},
 {id:'helmet',slot:'head',name:'Bike Helmet',price:15,stats:{defense:2},immune:'daze',colors:['#9d322d','#f76b2c','#fff29a']},
 {id:'pop',slot:'weapon',name:'Star Pop',price:8,power:2,stats:{},colors:['#d35d32','#ffb72e','#fff39c'],notes:[76,83]},
 {id:'bell',slot:'weapon',name:'Basin Bell',price:18,power:3,stats:{speed:3},colors:['#11689c','#28d7ce','#baffea'],notes:[79,86,91]},
 {id:'reel',slot:'weapon',name:'Lucky Reel',price:22,power:3,stats:{guts:6},colors:['#ae316e','#ff6488','#ffccae'],notes:[72,76,79,84]},
 {id:'moon',slot:'weapon',name:'Phantom Moon',price:36,power:5,stats:{},colors:['#6934bb','#b38bff','#ffe0ff'],notes:[68,75,80,87]},
 // Broad Channel stock. Ownership is shared, the counters remain separate.
 {id:'deck',island:true,slot:'foot',name:'Deck High Tops',price:29,stats:{speed:8,luck:3},colors:['#163566','#27aaa5','#f4d563']},
 {id:'reef',island:true,slot:'foot',name:'Reef Boots',price:34,stats:{defense:6},immune:'paralysis',colors:['#273d66','#ef674d','#ffdf78']},
 {id:'slicker',island:true,slot:'body',name:'Storm Slicker',price:38,stats:{defense:7},immune:'cold',colors:['#9b4232','#ffb728','#fff5a2']},
 {id:'regatta',island:true,slot:'body',name:'Regatta Jacket',price:42,stats:{offense:6,speed:3},colors:['#243463','#327bb2','#93f0f3']},
 {id:'skipper',island:true,slot:'head',name:'Skipper Cap',price:33,stats:{offense:4},immune:'sleep',colors:['#214575','#fff3c3','#ffbc47']},
 {id:'tidephones',island:true,slot:'head',name:'Sonar Headset',price:39,stats:{intelligence:6},immune:'daze',colors:['#422878','#b266e1','#96edff']},
 {id:'shellstar',island:true,slot:'weapon',name:'Echo Shell',price:44,power:6,stats:{intelligence:4},colors:['#9c3c61','#ff8b78','#ffedac'],notes:[72,79,83,86]},
 {id:'tidegem',island:true,slot:'weapon',name:'Tide Prism',price:52,power:7,stats:{speed:5},colors:['#2551aa','#25cfc5','#adffea'],notes:[64,71,76,83]},
 {id:'solar',island:true,slot:'weapon',name:'Sun Dial',price:65,power:9,stats:{guts:4},colors:['#a0294f','#ff963d','#fff79e'],notes:[62,69,74,78,81]},
 // Rockaway Beach stock (Boarder's Choice & Jetty Armory).
 {id:'sandals',rock:true,slot:'foot',name:'Boardwalk Sneakers',price:58,stats:{speed:10,guts:6},colors:['#184a6e','#2cc8c2','#fff28b']},
 {id:'fins',rock:true,slot:'foot',name:'Tide Runners',price:64,stats:{defense:9},immune:'cold',colors:['#203a74','#4ea4eb','#c9faff']},
 {id:'wetsuit',rock:true,slot:'body',name:'Neon Wetsuit',price:72,stats:{defense:10,speed:4},immune:'poison',colors:['#1b2e59','#1bc2b5','#ff7b54']},
 {id:'hawaiian',rock:true,slot:'body',name:'Aloha Shirt',price:68,stats:{offense:9,luck:10},colors:['#a82c4e','#ff6e54','#ffe675']},
 {id:'shades',rock:true,slot:'head',name:'Surf Shades',price:62,stats:{offense:6,speed:6},immune:'daze',colors:['#18294d','#35a4e6','#ffe46b']},
 {id:'sunhat',rock:true,slot:'head',name:'Lifeguard Visor',price:70,stats:{intelligence:8,defense:4},immune:'paralysis',colors:['#9c2240','#f24452','#fff4c4']},
 {id:'conchbell',rock:true,slot:'weapon',name:'Conch Bell',price:88,power:11,stats:{speed:5},colors:['#b8425e','#ff9982','#fff2cc'],notes:[69,76,81,88]},
 {id:'atlantic',rock:true,slot:'weapon',name:'Atlantic Star',price:118,power:14,stats:{guts:8},colors:['#1f489c','#3fd4e8','#fff69c'],notes:[64,71,76,83,88]},
 {id:'lighthouse',rock:true,rosa:true,slot:'weapon',name:'Lighthouse Lamp',price:92,power:11,stats:{intelligence:6},colors:['#a62e49','#ff7b47','#fff39c']},
 {id:'flare',rock:true,rosa:true,slot:'weapon',name:'Solar Flare',price:124,power:14,stats:{speed:7},colors:['#b5284c','#ff9a2e','#ffffb8']},
 {id:'glacier',rock:true,nick:true,slot:'weapon',name:'Glacier Trident',price:135,power:17,stats:{defense:6},colors:['#1b5c9e','#4de3f2','#e8ffff'],notes:[69,76,83,88]},
 {id:'permafrost',rock:true,nick:true,slot:'weapon',name:'Permafrost Lance',price:165,power:20,stats:{intelligence:9},colors:['#3c3496','#7ab8ff','#f2feff'],notes:[67,74,81,86,93]},
 // Anna's starting guitar & Forest Park stock (Oak Ridge Gear & Woodhaven Music).
 {id:'acoustic',anna:true,slot:'weapon',name:'Acoustic Guitar',price:0,power:6,stats:{intelligence:2},colors:['#7d432a','#d98a4a','#ffe5ad'],notes:[64,68,71,76]},
 {id:'hollowbody',forest:true,anna:true,slot:'weapon',name:'Hollowbody Six',price:110,power:12,stats:{speed:4},colors:['#6b1f3b','#c9385a','#ffd1dc'],notes:[64,69,73,76]},
 {id:'strat',forest:true,anna:true,slot:'weapon',name:'Bandshell Strat',price:150,power:16,stats:{intelligence:6},colors:['#185478','#38b8d6','#e3ffff'],notes:[67,71,74,79]},
 {id:'lespaul',forest:true,anna:true,slot:'weapon',name:'Queens Les Paul',price:195,power:20,stats:{guts:8},colors:['#7a2626','#e88c28','#fff08a'],notes:[64,68,71,76,83]},
 {id:'trailboots',forest:true,slot:'foot',name:'Trail Boots',price:84,stats:{defense:12,guts:6},immune:'poison',colors:['#4a2d24','#8c5238','#e6ba7e']},
 {id:'hikerunners',forest:true,slot:'foot',name:'Blue Trail Runners',price:88,stats:{speed:13,luck:6},colors:['#1c4f6e','#38a2d8','#c7f7ff']},
 {id:'parka',forest:true,slot:'body',name:'Ranger Parka',price:96,stats:{defense:12,intelligence:6},immune:'cold',colors:['#244a3b','#3d8c5e','#a8e882']},
 {id:'bandjacket',forest:true,slot:'body',name:'Bandshell Jacket',price:94,stats:{offense:12,speed:6},colors:['#5c1c3d','#ba345c','#ffa1b8']},
 {id:'beanie',forest:true,slot:'head',name:'Acorn Beanie',price:86,stats:{intelligence:10,guts:5},immune:'sleep',colors:['#6b3c28','#c97c3e','#ffdf96']},
 {id:'studio',forest:true,slot:'head',name:'Studio Headset',price:92,stats:{offense:8,speed:8},immune:'daze',colors:['#26244d','#5c52a8','#88e8ff']},
 {id:'parkbaton',forest:true,slot:'weapon',name:'Carousel Baton',price:148,power:17,stats:{speed:7},colors:['#9c2944','#f5b73b','#fff5b8'],notes:[69,73,76,81,88]},
 {id:'oakstaff',forest:true,slot:'weapon',name:'Oak Ridge Star',price:188,power:21,stats:{guts:10},colors:['#255c44','#52c478','#f2ffa8'],notes:[64,71,76,83,88]},
 {id:'amberlamp',forest:true,rosa:true,slot:'weapon',name:'Amber Lantern',price:155,power:17,stats:{intelligence:8},colors:['#9c3c1e','#ff9e2e','#fff3a6']},
 {id:'evergreen',forest:true,nick:true,slot:'weapon',name:'Evergreen Pike',price:195,power:23,stats:{defense:8,intelligence:6},colors:['#1b5c6e','#42d4c2','#e8ffff'],notes:[69,76,83,88,93]},
 // Forest Hills stock (Austin Style & Tudor Strings).
 {id:'chelsea',hills:true,slot:'foot',name:'Tudor Chelsea Boots',price:118,stats:{defense:14,guts:8},immune:'cold',colors:['#4a242b','#8c3a3e','#f0c29e']},
 {id:'metroshoes',hills:true,slot:'foot',name:'Austin High Tops',price:124,stats:{speed:16,luck:9},immune:'paralysis',colors:['#1a3666','#3a7bd5','#fff29e']},
 {id:'tudorcoat',hills:true,slot:'body',name:'Tudor Overcoat',price:134,stats:{defense:14,intelligence:9},immune:'poison',colors:['#2f3e4f','#59788e','#e8d9b8']},
 {id:'stagejacket',hills:true,slot:'body',name:'Stadium Tour Jacket',price:138,stats:{offense:15,speed:9},colors:['#4d1a3b','#b82e5c','#ffe680']},
 {id:'beret',hills:true,slot:'head',name:'Station Sq. Beret',price:120,stats:{intelligence:14,guts:7},immune:'sleep',colors:['#5c2038','#a8324a','#ffcad4']},
 {id:'tennisvisor',hills:true,slot:'head',name:'West Side Visor',price:128,stats:{offense:11,speed:11},immune:'daze',colors:['#16543d','#2eb872','#ffffff']},
 {id:'austinstaff',hills:true,slot:'weapon',name:'Austin Bell Rod',price:215,power:23,stats:{speed:9},colors:['#25488a','#4fa8e8','#fff6b8'],notes:[67,74,79,86,91]},
 {id:'usopenstar',hills:true,slot:'weapon',name:'Grand Slam Star',price:255,power:27,stats:{guts:12},colors:['#185c42','#9ee638','#ffffb8'],notes:[64,71,76,83,88,95]},
 {id:'velvetlamp',hills:true,rosa:true,slot:'weapon',name:'Velvet Lantern',price:225,power:22,stats:{intelligence:12},colors:['#7d1f44','#ff577f','#fff5ad']},
 {id:'crystalpike',hills:true,nick:true,slot:'weapon',name:'Crystal Halberd',price:260,power:28,stats:{defense:10,intelligence:9},colors:['#1e4a8c','#6be3ff','#ffffff'],notes:[71,78,83,90,95]},
 {id:'stadiumaxe',hills:true,anna:true,slot:'weapon',name:'Stadium Custom',price:265,power:26,stats:{intelligence:10,guts:10},colors:['#381a59','#ff4a7e','#ffe878'],notes:[64,68,71,76,80,88]},
 // Dimitri's starting staff & Astoria stock (Steinway Style & Steinway Armory).
 {id:'boomstaff',dimitri:true,slot:'weapon',name:'Boom-Mic Staff',price:0,power:16,stats:{speed:6},colors:['#26344d','#4e688c','#b8e8ff'],notes:[64,69,74,79]},
 {id:'astoriaboots',astoria:true,slot:'foot',name:'Astoria Park Boots',price:162,stats:{defense:16,guts:11},immune:'poison',colors:['#1f4d44','#38a87e','#c2ffdb']},
 {id:'steinwaykicks',astoria:true,slot:'foot',name:'Steinway Runners',price:174,stats:{speed:20,luck:12},immune:'cold',colors:['#1c3f8a','#3ca8e8','#fff6a8']},
 {id:'aegeancoat',astoria:true,slot:'body',name:'Aegean Trench',price:184,stats:{defense:16,intelligence:12},immune:'paralysis',colors:['#184a85','#2e8be0','#d4f4ff']},
 {id:'bridgejacket',astoria:true,slot:'body',name:'Hell Gate Jacket',price:192,stats:{offense:18,speed:12},colors:['#7a1c2b','#d93644','#ffdf78']},
 {id:'laurelcap',astoria:true,slot:'head',name:'Laurel Wreath Cap',price:168,stats:{intelligence:17,guts:10},immune:'sleep',colors:['#245c44','#54bf76','#fff29e']},
 {id:'directorhat',astoria:true,slot:'head',name:'MoMI Director Cap',price:178,stats:{offense:14,speed:14},immune:'daze',colors:['#1f2442','#4a588c','#ff85a8']},
 {id:'steinwaystar',astoria:true,slot:'weapon',name:'Steinway Grand Star',price:335,power:34,stats:{guts:15,speed:10},colors:['#1f233b','#e6b43c','#ffffff'],notes:[64,71,76,83,88,95]},
 {id:'aegeanlamp',astoria:true,rosa:true,slot:'weapon',name:'Aegean Sun Lamp',price:325,power:29,stats:{intelligence:16},colors:['#1a5496','#ff992e','#fff6b8']},
 {id:'olympuspike',astoria:true,nick:true,slot:'weapon',name:'Olympus Frost Pike',price:345,power:35,stats:{defense:12,intelligence:12},colors:['#1b4587','#52e3ff','#ffffff'],notes:[71,78,83,90,95]},
 {id:'astoriaaxe',astoria:true,anna:true,slot:'weapon',name:'Bohemian SG',price:350,power:33,stats:{intelligence:14,guts:12},colors:['#6b1d32','#e64258','#ffe878'],notes:[64,68,71,76,80,88]},
 {id:'zephyrpole',astoria:true,dimitri:true,slot:'weapon',name:'Zephyr Bo Staff',price:280,power:28,stats:{speed:12,guts:8},colors:['#19594b','#38d6a3','#d6ffeb'],notes:[67,71,74,79,86]},
 {id:'hellgatestaff',astoria:true,dimitri:true,slot:'weapon',name:'Hell Gate Halberd',price:360,power:35,stats:{offense:10,speed:14},colors:['#7d1c2b','#e63b4b','#ffe878'],notes:[64,69,74,79,86,91]},
 // Flushing stock (Main St Style & Main St Armory — Ultimate Endgame Gear!).
 {id:'queencrownboots',flushing:true,slot:'foot',name:'Queens Crown Boots',price:215,stats:{defense:20,guts:14},immune:'poison',colors:['#214b8c','#4a96e8','#e6f7ff']},
 {id:'mainstkicks',flushing:true,slot:'foot',name:'Main St High Tops',price:225,stats:{speed:26,luck:15},immune:'cold',colors:['#78246e','#d94ab8','#fff2b8']},
 {id:'flushingcoat',flushing:true,slot:'body',name:'Flushing Silk Coat',price:240,stats:{defense:20,intelligence:16},immune:'paralysis',colors:['#8f1f30','#e6424a','#ffe885']},
 {id:'metsjacket',flushing:true,slot:'body',name:'Citi Field Jacket',price:250,stats:{offense:22,speed:16},colors:['#163878','#2968d9','#ff7729']},
 {id:'worldsfaircap',flushing:true,slot:'head',name:"World's Fair Cap",price:220,stats:{intelligence:20,guts:14},immune:'sleep',colors:['#1b4585','#52b2ff','#fff5b8']},
 {id:'unishades',flushing:true,slot:'head',name:'Unisphere Shades',price:235,stats:{offense:18,speed:18},immune:'daze',colors:['#263452','#7cc8f2','#ffffff']},
 {id:'queencrownstar',flushing:true,slot:'weapon',name:'Queens Crown Star',price:420,power:44,stats:{guts:18,speed:14},colors:['#1f3f85','#7cd8ff','#ffffff'],notes:[60,67,72,76,79,84,91]},
 {id:'worldsfairlamp',flushing:true,rosa:true,slot:'weapon',name:"World's Fair Lamp",price:410,power:38,stats:{intelligence:22},colors:['#9e263c','#ff852e','#ffffb8']},
 {id:'coronalance',flushing:true,nick:true,slot:'weapon',name:'Corona Glacier Lance',price:430,power:45,stats:{defense:16,intelligence:16},colors:['#184285','#7af2ff','#ffffff'],notes:[72,79,84,91,96]},
 {id:'sheaaxe',flushing:true,anna:true,slot:'weapon',name:'Shea Custom SG',price:435,power:43,stats:{intelligence:18,guts:16},colors:['#1b3b85','#ff6e24','#fff4b8'],notes:[64,68,71,76,80,88,92]},
 {id:'unispherepike',flushing:true,dimitri:true,slot:'weapon',name:'Unisphere Gale Pike',price:445,power:46,stats:{offense:14,speed:18},colors:['#185c4f','#52f2c2','#ffffff'],notes:[67,71,74,79,86,91,95]}
];
const gearById=Object.fromEntries(gearStock.map(item=>[item.id,item]));
const ownsGear=item=>!!P.ownedGear?.includes(item.id);
function worn(slot,gear=P.gear){
 const item=gearById[gear?.[slot]];
 return item?.slot===slot?item:null
}
function protection(kind,gear=P.gear){
 return gearSlots.map(slot=>worn(slot,gear)).find(item=>item?.immune===kind)
}
function gearName(item,slot){
 return item?.name||(slot==='weapon'?'Bare fists':'Empty')
}
function gearBonus(item,space=Infinity){
 if(!item)return 'No bonuses';
 const list=Object.entries(item.stats).map(([k,v])=>'+'+v+' '+slotName(k));
 if(item.power)list.unshift('+'+item.power+' Attack');
 if(item.immune)list.push(ailments[item.immune].name+' immunity');
 const line=list.join('  /  ');
 if(measure(line)<=space)return line;
 const short=line.replace('Intelligence','INT').replace('Defense','DEF').replace('  /  ',' / ');
 return measure(short)<=space?short:short.replace(' immunity',' immune')
}
function gearChange(item){
 const old=outfitItem(item.slot),next=old===item?null:item;
 const gear={...outfitOwner().gear,[item.slot]:next?.id||null};
 const before=outfitStats(),after=outfitStats(gear),changes=[];
 if(item.slot==='weapon'){
  const from=attackPower(before,old),to=attackPower(after,next);
  if(from!==to)changes.push(['Attack '+from+' to '+to,to>from])
 }
 for(const [key,name] of statInfo){
  if(before[key]!==after[key])changes.push([name+' '+before[key]+' to '+after[key],after[key]>before[key]])
 }
 if(old?.immune&&next?.immune!==old.immune)changes.push(['Lose '+old.immune+' immunity',false]);
 if(next?.immune&&old?.immune!==next.immune)changes.push(['Gain '+next.immune+' immunity',true]);
 return {old,next,gear,changes,cost:ownsGear(item)?0:item.price}
}
// The shop and the wardrobe share one set of tabs. A purchase always
// needs a separate confirmation and equips the item in the same save.
let fitting=null;
const outfitOwner=()=>rosterMember(activeWearer());
const outfitStats=(gear=outfitOwner().gear)=>fitting?.dimitri?dimitriStats(gear):fitting?.anna?annaStats(gear):fitting?.nick?nickStats(gear):fitting?.rosa?rosaStats(gear):statsFor(level(),gear);
const outfitItem=slot=>worn(slot,outfitOwner().gear);
const outfitName=(item,slot)=>!item&&slot==='weapon'&&fitting?.dimitri?'Bare hands':!item&&slot==='weapon'&&fitting?.anna?'Air guitar':!item&&slot==='weapon'&&fitting?.nick?'Bare hands':!item&&slot==='weapon'&&fitting?.rosa?'Bare flame':gearName(item,slot);
function changeWearer(which){
 if(rosterHumans().length<2||!fitting||fitting.item)return;
 const id=which===undefined?nextRosterHuman(activeWearer()):which;
 if(!rosterHumans().includes(id))return;
 fitting.dimitri=id==='dimitri';fitting.anna=id==='anna';fitting.nick=id==='nick';fitting.rosa=id===true;
 gearPage(fitting.page,fitting.slot,fitting.page==='overview'?fitting.slot:0);
 announce('Equipment for '+rosterName(activeWearer()))
}
function openGear(store=null,rosa=false){
 const slot=store?gearSlots.indexOf(store.slots[0]):0;
 fitting={store,slot,rosa:!!(P.rosa&&rosa===true),nick:!!(P.nick&&rosa==='nick'),anna:!!(P.anna&&rosa==='anna'),dimitri:!!(P.dimitri&&rosa==='dimitri'),page:store?'shop':'overview',notice:'',item:null,returnTo:backMode};
 openUI('gear');
 announce(store?.island||store?.rock||store?.forest||store?.hills||store?.astoria||store?.flushing?store.storeName+'. Choose an item to compare.':store===weaponClerk?'Starline Weapons. Choose a weapon to compare.':
  store?'Bay Gear. Foot equipment. Left and right change categories.':'Equipment. Choose Foot, Body, Head or Weapon.')
}
function gearTabs(page=fitting.page){
 return page==='shop'?fitting.store.slots:gearSlots
}
function gearPage(page,slot=fitting.slot,index=0,notice=''){
 const tabs=gearTabs(page);
 if(!tabs.includes(gearSlots[slot]))slot=gearSlots.indexOf(tabs[0]);
 Object.assign(fitting,{page,slot,item:null,notice});
 selected=index;buttons=[];inputList=[];
 if(!notice)sfx('tap');
 announce(notice||(page==='overview'?'Equipment':(page==='shop'?fitting.store.storeName+'. ':'Your gear. ')+slotName(gearSlots[slot])+' equipment.'))
}
function gearList(){
 const {page,slot}=fitting;
 const tier=x=>x?.flushing?'flushing':x?.astoria?'astoria':x?.hills?'hills':x?.forest?'forest':x?.rock?'rock':x?.island?'island':'town';
 const wOwner=item=>item.dimitri?'dimitri':item.anna?'anna':item.nick?'nick':!!item.rosa;
 return gearStock.filter(item=>item.slot===gearSlots[slot]&&(item.slot!=='weapon'||wOwner(item)===activeWearer())&&(page==='shop'?item.price>0&&tier(item)===tier(fitting.store):ownsGear(item)))
}
function inspectGear(item,index){
 if(!gearList().includes(item))return;
 fitting.item=item;fitting.index=index;fitting.notice='';
 const {changes,cost,next}=gearChange(item);
 selected=P.money<cost?1:0;inputList=[];buttons=[];sfx('select');
 announce((!next?'Remove ':cost?'Buy and equip ':'Equip ')+item.name+'. '+changes.map(c=>c[0]).join('. ')+
  (cost?'. Costs $'+cost+'. You have $'+P.money+'.':'')+(cost>P.money?' Not enough cash.':''))
}
function confirmGear(){
 if(mode!=='gear'||!fitting.item)return;
 const {item,page,slot,index,store}=fitting;
 if(!gearList().includes(item))return;
 const {gear,next,cost}=gearChange(item);
 if(cost&&(page!=='shop'||!store?.slots.includes(item.slot)||!gearList().includes(item)))return;
 if(cost&&P.money<cost){
  announce('Not enough cash.');sfx('bad');return
 }
 if(cost){
  P.money-=cost;P.ownedGear??=[];P.ownedGear.push(item.id)
 }
 outfitOwner().gear=gear;
 let notice=(next?'Equipped ':'Removed ')+item.name+'.';
 if(!activeWearer()&&next?.immune&&sick(next.immune)){
  removeCondition(next.immune);
  notice=ailments[next.immune].name+' cleared! '+item.name+' on.'
 }
 save();chime(next?[64,71,76]:[67,62],.07);
 if(page==='shop')gearPage('shop',slot,index,notice);
 else gearPage('overview',slot,slot,notice)
}
function gearBack(){
 const {item,page,slot,index,store}=fitting;
 if(item){gearPage(page,slot,index);return}
 if(page==='closet'){gearPage('overview',slot,slot);return}
 if(page==='overview'&&store){gearPage('shop',slot);return}
 const previous=fitting.returnTo;
 fitting=null;buttons=[];inputList=[];
 if(backMode==='menu'){mode='menu';selected=2;backMode='world'}
 else if(['stats','bag','medicine','rosa','nick','anna','dimitri'].includes(backMode)){mode=backMode;selected=0;backMode=previous}
 else roam()
}
function gearHorizontal(delta){
 if(fitting.item||fitting.page==='overview')return false;
 const tabs=gearTabs();
 if(tabs.length===1){if(rosterHumans().length<2)return false;changeWearer(nextRosterHuman(activeWearer(),delta));return true}
 const next=mod(tabs.indexOf(gearSlots[fitting.slot])+delta,tabs.length);
 gearPage(fitting.page,gearSlots.indexOf(tabs[next]));return true
}
