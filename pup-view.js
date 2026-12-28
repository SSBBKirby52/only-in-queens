'use strict';
// Petco and Chumley's page share their inventory, preview and item descriptions.
// Shop stock and earned collars are distinct. Previewing never equips an item.
let pupMenu=null;
const pupTabs=()=>pupMenu.shop?['Food','Collars']:['Food','Collars','Moves'];
function collarRows(){
 const tier=x=>x?.flushing?'flushing':x?.astoria?'astoria':x?.hills?'hills':x?.forest?'forest':x?.rock?'rock':x?.island?'island':'town';
 return collars.filter(c=>c.reward?!pupMenu.shop&&pup().owned.includes(c.id):pupMenu.shop?tier(c)===tier(pupMenu.store):(!c.island&&!c.rock&&!c.forest&&!c.hills&&!c.astoria&&!c.flushing)||pup().owned.includes(c.id))
}
function openPup(shop=false,tab=0,store=petcoClerk){
 pupMenu={store,shop,atShop:shop,from:mode,previous:backMode,origin:selected,previousTab:sub};
 openUI('pup');pupTab(tab)
}
function pupTab(tab,index=0,notice=''){
 Object.assign(pupMenu,{tab:mod(tab,pupTabs().length),item:null,notice});
 selected=index;buttons=[];inputList=[];cols=1;
 const xp=xpProgress(pup().xp,dogLevelXP);
 announce(notice||((pupMenu.shop?pupMenu.store.storeName+'. ':'')+'Chumley. '+pupTabs()[pupMenu.tab]+'. Level '+xp.lv+'. '+xpToGo(xp)+'. '+pup().hp+' of '+dogMax()+' HP. '+(pupMenu.tab===2?'Use arrows to browse moves. ':'Left and right change tabs. ')+pupLabel()))
}
function pupBack(){
 const m=pupMenu;
 if(m.item){pupTab(1,m.index);return}
 if(m.atShop&&!m.shop){m.shop=true;pupTab(min(m.tab,1));return}
 pupMenu=null;buttons=[];inputList=[];
 if(m.from==='world'){roam();return}
 mode=m.from;backMode=m.previous;selected=m.origin;sub=m.previousTab;announce(mode==='stats'?statsFocus(selected):mode)
}
function pupLabel(){
 const {item,tab,shop}=pupMenu;
 if(item)return selected?'Cancel':collarAction(item);
 if(tab===0&&selected<2){
  const snack=snacks[selected];
  return snack.name+'. '+snack.detail+'. '+pup().food[selected]+' owned.'+(shop?' Buy for $'+snack.price+'.':'')
 }
 if(tab===1&&selected<collarRows().length){
  const c=collarRows()[selected];
  return c.name+'. '+c.info+' '+(pup().owned.includes(c.id)?collarAction(c):'$'+c.price+(c.flushing?' at Flushing Paws.':c.astoria?' at Astoria Paws.':c.hills?' at Continental Paws.':c.forest?' at Bark & Trail.':c.rock?' at Surf Paws.':c.island?' at Salty Paws.':' at Petco.'))
 }
 if(tab===2&&selected<moveBook(true).length)return moveBookLabel(true,selected);
 return buttons.find(a=>a.run===inputList[selected])?.desc||''
}
function pupNotice(s,success=false){
 pupMenu.notice=s;announce(s);if(!success)sfx('bad')
}
function useDogItem(i){
 const m=pupMenu,it=snacks[i],p=pup();
 selected=i;
 if(m.shop){
  if(P.money<it.price)return pupNotice('Not enough cash.');
  P.money-=it.price;p.food[i]++;sfx('item');pupNotice(it.name+' added. You have '+p.food[i]+'.',true)
 }else{
  const old=p.hp,err=feedPup(i);
  if(err)return pupNotice(err);
  pupNotice(old?'Chumley recovered '+(p.hp-old)+' HP!':'Chumley is ready to fight again!',true)
 }
 save()
}
function collarAction(c){
 return wornCollar()===c?'Remove':pup().owned.includes(c.id)?'Equip':'Buy & equip $'+c.price
}
function inspectCollar(i){
 const m=pupMenu,c=collarRows()[i];if(!c)return;
 selected=i;
 if(!m.shop&&!pup().owned.includes(c.id))return pupNotice('Sold at Petco for $'+c.price+'. See stop 10.');
 m.item=c;m.index=i;
 selected=!pup().owned.includes(c.id)&&c.price>P.money?1:0;
 inputList=[];buttons=[];sfx('select');announce(c.name+'. '+c.info+' '+collarAction(c))
}
function equipCollar(){
 if(mode!=='pup'||!pupMenu?.item)return;
 const m=pupMenu,c=m.item,p=pup();
 if(!collars.includes(c))return;
 if(!p.owned.includes(c.id)){
  if(!m.shop||!collarRows().includes(c)||P.money<c.price){pupNotice('Not enough cash.');return}
  P.money-=c.price;p.owned.push(c.id)
 }
 p.collar=p.collar===c.id?null:c.id;
 save();chime([67,72,79]);pupTab(1,m.index,(p.collar?'Equipped ':'Removed ')+c.name+'.')
}
function pupPortrait(x,y,w,h,c=wornCollar()){
 const z=h>=48?2:1;
 cut(x,y,w,h,INK,3);cut(x+1,y+1,w-2,h-2,c?.edge||'#38537d',2);
 box(x+2,y+2,w-4,round(h*.54),c?.color||'#5786ac');
 const feet=y+floor((h+20*z)/2);
 oval(x+w/2,feet,10*z,2,'#16193377');
 at(x+w/2,feet,()=>{g.scale(z,z);puppy(0,0,0,sin(time*3)>.5?1:0,c)})
}
function pupHeader(x,y,w,h,collar){
 const compact=h<44,portrait=compact?34:54,left=x+portrait+8,right=x+w-2;
 const s=dogStats(collar),xp=xpProgress(pup().xp,dogLevelXP);
 const top=y+(compact?1:3),gap=compact?10:13,hpColor=pup().hp?MINT:ROSE;
 pupPortrait(x,y,portrait,h,collar);
 label('Chumley',left,top,MILK,1,1);
 label('Lv.'+xp.lv,left+54,top,GOLD,1,1);
 const name=collar?.name||'No collar';
 label(measure(name)+89>right-left?name.replace(' Collar',''):name,right,top,collar?.light||FADE,1,0,'right');
 label('HP',left,top+gap,hpColor,1,1);
 bar(left+19,top+gap,right-left-56,pup().hp,dogMax(),hpColor,'#24967e');
 label(pup().hp+'/'+dogMax(),right,top+gap,hpColor,1,0,'right');
 label('XP',left,top+gap*2,GOLD,1,1);
 xpMeter(left+19,top+gap*2,right-left-19,xp);
 label('ATK '+s.attack+'   DEF '+s.defense+'%   SPD '+s.speed,left,top+gap*3,ICE,1,1)
}
function collarReview(){
 const {item:c,notice}=pupMenu,takingOff=c===wornCollar(),next=takingOff?null:c;
 const {x,y,w,h}=gearTitle('Chumley   /   Collar',260),l=x+13,span=w-26;
 pupHeader(l,y+32,span,52,next);
 petIcon(c,l,y+91);label(c.name,l+23,y+96,GOLD,1,1);
 paragraph(c.info,l,y+114,span,MILK,12);
 const a=dogStats(),b=dogStats(next);
 const line=['attack','defense','speed'].map((k,i)=>['ATK','DEF','SPD'][i]+' '+a[k]+(a[k]===b[k]?'':' > '+b[k])).join('    ');
 mid(line,W/2,y+h-68,ICE);
 const price=pup().owned.includes(c.id)?0:c.price;
 mid(notice||(price>P.money?'Not enough cash.':takingOff?'Remove this collar?':wornCollar()?'Replaces '+wornCollar().name+'.':'Chumley gets one collar slot.'),W/2,y+h-53,price>P.money?ROSE:FADE);
 gearFooter(l,y+h-37,span,[[collarAction(c),equipCollar],['Cancel',pupBack]],false)
}
function pupView(){
 const m=pupMenu;
 if(m.item){collarReview();return}
 const {shop,tab,notice}=m,p=pup(),tabs=pupTabs();
 const {x,y,w,h}=gearTitle(shop?m.store.storeName+'   /   '+(m.store.flushing?'Main St':m.store.astoria?'30th Ave':m.store.hills?'Austin St':m.store.forest?'Forest Park':m.store.rock?'Rockaway':'Cross Bay'):'Party   /   Chumley',H>=380?342:301);
 const left=x+12,width=w-24,short=h<265,tall=h>=330;
 const th=short?18:24,portrait=short?40:54,ty=y+35+portrait;
 pupHeader(left,y+31,width,portrait,wornCollar());
 const tw=floor((width+3)/tabs.length);
 tabs.forEach((name,i)=>{
  const a=left+i*tw,on=tab===i;
  const hot=button(a,ty,tw-3,th,()=>{sfx('tap');pupTab(i)},name);
  cut(a,ty,tw-3,th,on?'#245e75':hot?EDGE:'#313d63',2);
  if(on)box(a+2,ty+th-2,tw-7,2,ICE);
  mid(name,a+floor((tw-3)/2),ty+floor((th-7)/2),on?MILK:FADE,1,1)
 });
 const by=y+h-(tall?42:short?33:36),top=ty+th+4,bottom=by-(short?15:20);
 if(tab===2)moveBookGrid(true,left,top,width,by-top-33);
 else{
 const rows=tab===0?snacks:collarRows(),row=floor((bottom-top)/rows.length);
 rows.forEach((it,i)=>{
  const dy=top+row*i,cy=dy+floor((row-(row<14?0:3))/2),on=selected===i;
  const owned=tab===1&&p.owned.includes(it.id),equipped=tab===1&&wornCollar()===it;
  const run=()=>tab===0?useDogItem(i):inspectCollar(i);
  inputList.push(run);
  const title=it.name;
  const hot=button(left,dy,width,row-2,run,tab===0?(shop?'Buy ':'Use ')+title:title);
  cut(left,dy,width,row-(row<14?1:2),on?'#425478':hot?'#39486b':'#2c385d',3);
  if(on){box(left,dy+3,3,row-8,GOLD);if(row>=14)box(left+3,dy,width-6,1,GOLD)}
  const detail=it.detail;
  const two=row>=28;
  const price=tab===0?(shop?'Buy $'+it.price:'Use'):equipped?'Worn':owned?'Owned':'$'+it.price;
  const z=tab===0&&row>=49?2:1;
  if(row>=18)petIcon(tab===0?i:it,left+8,cy-8*z,z);
  const tx=row>=18?left+16*z+15:left+9,right=left+width-8;
  label(title,tx,cy-(two?10:4),on?GOLD:MILK,1,1);
  if(two)label(detail,tx,cy+2,FADE);
  if(tab===0)label('x'+p.food[i],right-54,cy-4,MINT,1,1,'right');
  label(price,right,cy-4,equipped||owned?MINT:GOLD,1,1,'right')
 });
 const hint=tab===1?rows[selected]?.detail:
  shop?(m.store.flushing?"Hana  /  Best boy in all of Flushing!":m.store.astoria?"Yasmine  /  Chumley loves Astoria Park!":m.store.hills?"Nadia  /  VIP treatment for Chumley!":m.store.forest?"Sora  /  Best trail collars in Queens!":m.store.rock?"Toby  /  Chumley already picked the sunny aisle.":m.store.island?"Omar  /  Yes, we do take paw prints.":"Penny  /  He asked for a loyalty card."):!p.hp?'Feed Chumley or rest at home to revive him.':'Treats, dog food or rest at home heal him.';
 mid(notice||hint||(touch?'Tap a tab to switch.':'Left / Right to switch tabs.'),W/2,by-(short?12:15),notice?GOLD:ICE);
 }
 const link=m.atShop?[shop?'Feed & gear':'Shop',()=>{m.shop=!m.shop;sfx('tap');pupTab(min(1,m.tab))}]:
  inMarket()?['To exit',()=>{pupMenu=null;fitting=null;visitShopPoint(2)}]:
  inFlushing()?['Flushing Paws',()=>{pupMenu=null;fitting=null;visitFlushingStop(5)}]:inAstoria()?['Astoria Paws',()=>{pupMenu=null;fitting=null;visitAstoriaStop(5)}]:inHills()?['Cont. Paws',()=>{pupMenu=null;fitting=null;visitHillsStop(4)}]:inForest()?['Bark & Trail',()=>{pupMenu=null;fitting=null;visitForestStop(2)}]:inRockaway()?['Surf Paws',()=>{pupMenu=null;fitting=null;visitRockStop(4)}]:inChannel()?['Salty Paws',()=>{pupMenu=null;fitting=null;visitChannel(3)}]:['Petco (10)',()=>{pupMenu=null;fitting=null;goToMap(folk.indexOf(petcoClerk))}];
 gearFooter(left,by,width,[link,[tabs[(tab+1)%tabs.length]+' >',()=>{sfx('tap');pupTab(tab+1)}],[shop?'Leave':'Back',closeUI]],tall)
}
