'use strict';
function gearView(){
 if(fitting.item)gearReview();
 else if(fitting.page==='overview')outfitView();
 else gearRack()
}
function gearTitle(title,h){
 const r=modal(title,360,h);
 label('$'+P.money,r.x+r.w-40,r.y+12,MINT,1,1,'right');
 inputList=[];cols=1;
 return r
}
function gearFooter(x,y,w,actions,tall){
 const width=floor((w+4)/actions.length)-4;
 for(const [i,[name,fn]] of actions.entries()){
  const index=inputList.length;inputList.push(fn);
  choice(name,x+i*(width+4),y,width,tall?30:24,index,fn)
 }
}
function fitLabel(str,x,y,w,color){
 label(str,x,y,color,1,measure(str,1,1)<=w?1:0)
}
// Preview an outfit without writing to the player's save or changing combat stats.
function fittingRoom(x,y,w,h,gear,accent=false){
 const armed=!!worn('weapon',gear);
 const z=clamp(floor(min((h-2)/38,w/36)),1,3),cx=round(x+w/2)-(armed?5*z:0),fy=y+floor((h+37*z)/2)-1;
 cut(x,y,w,h,accent?'#276678':'#38466d',3);
 for(let i=0;i<3;i++){
  const dy=y+floor(h*(.48+i*.17));
  box(x+2,dy,w-4,floor(h*.16),['#ffffff0b','#ffffff11','#ffffff18'][i])
 }
 shine(x+9,y+14,accent?GOLD:ICE,2);shine(x+w-10,y+round(h*.36),MILK,1);
 oval(cx,fy,11*z,2,NAVY);
 at(cx,fy,()=>{g.scale(z,z);person(0,0,fitting?.dimitri?'dimitri':fitting?.anna?'anna':fitting?.nick?'nick':fitting?.rosa?'rosa':'hero',0,0,mod(time,4.7)<.13,false,gear)})
}
function outfitView(){
 const multi=rosterHumans().length>1;
 const {x,y,w,h}=gearTitle(multi?'Equipment / '+rosterName(activeWearer()):'Equipment',H>=380?324:288),tall=h>305;
 const by=y+h-(tall?42:35),sy=by-(tall?88:h<252?62:77),top=y+32;
 const portraitW=min(w<300?60:88,round((sy-top-4)*.75));
 const left=x+12+portraitW+5,rw=x+w-12-left,rh=floor((sy-top-3)/gearSlots.length);
 fittingRoom(x+12,top,portraitW,rh*gearSlots.length-3,outfitOwner().gear,true);
 gearSlots.forEach((slot,i)=>{
  const item=outfitItem(slot),dy=top+i*rh,cy=dy+floor((rh-3)/2),focus=selected===i;
  const action=()=>gearPage('closet',i);
  inputList.push(action);button(left,dy,rw,rh-3,action,slotName(slot)+' equipment');
  cut(left,dy,rw,rh-3,focus?GOLD:EDGE,3);
  cut(left+2,dy+2,rw-4,rh-7,focus?'#494561':'#2e3b60',2);
  gearIcon(item,slot,left+6,cy-7);
  const tx=left+25,span=rw-30;
  const prefix=slotName(slot)+' / ',name=outfitName(item,slot),compact=measure(prefix+name)>span;
  const bonus=slot==='weapon'&&!item?attackRange(outfitStats(),item)+' damage':gearBonus(item,span-(compact?measure(prefix):0));
  fitLabel(compact?name:prefix+name,tx,cy-(rh<26?8:9),span,focus?GOLD:MILK);
  label((compact?prefix:'')+bonus,tx,cy+(rh<26?1:2),item?MINT:FADE)
 });
 box(x+12,sy-1,w-24,1,EDGE);
 const total=outfitStats(),base=outfitStats({}),half=floor((w-24)/2),gap=floor((by-16-sy)/3);
 statInfo.forEach(([key,name],i)=>{
  const tx=x+12+(i%2)*half,cy=sy+floor(i/2)*gap+floor(gap/2)+1;
  const bonus=total[key]-base[key],value=String(total[key]),end=tx+half-(i%2||half<135?4:10);
  const extra='(+'+bonus+')';
  statIcon(i,tx+1,cy-6);label(name,tx+17,cy-4,MILK);
  if(bonus&&measure(name)+measure(extra)+measure(value,1,1)+26<=end-tx)
   label(extra,end-measure(value,1,1)-6,cy-4,MINT,1,0,'right');
  label(value,end,cy-4,bonus?MINT:ICE,1,1,'right')
 });
 const count=P.ownedGear?.length||0;
 mid(fitting.notice||count+'/'+gearStock.filter(item=>(!item.rosa||P.rosa)&&(!item.nick||P.nick)&&(!item.anna||P.anna)&&(!item.dimitri||P.dimitri)).length+' owned    /    Select a slot to change',W/2,by-12,FADE);
 let actions=fitting.store?[['Shop',()=>gearPage('shop')],['Leave',()=>{fitting=null;buttons=[];roam()}]]:
  [...(inMarket()?[shopLink(gearClerk)]:[shopLink(gearClerk),shopLink(weaponClerk)]),['Collars',()=>openPup(false,1)],['Back',closeUI]];
 if(multi){
  let who=rosterName(nextRosterHuman(activeWearer()));
  if(w<318&&who==='Nicholas'&&!inMarket())who='Nick';
  const change=[who,changeWearer];
  if(!inMarket()&&!fitting.store&&w<318){actions[0][0]='Clothes';actions[1][0]='Weapons'}
  actions.unshift(change)
 }
 gearFooter(x+12,by,w-24,actions,tall)
}
function shopLink(clerk){
 if(inMarket())return ['To exit',()=>{fitting=null;buttons=[];visitShopPoint(2)}];
 if(inFlushing())return [clerk===weaponClerk?'Armory':'Main St',()=>{fitting=null;buttons=[];visitFlushingStop(clerk===weaponClerk?4:3)}];
 if(inAstoria())return [clerk===weaponClerk?'Armory':'Steinway',()=>{fitting=null;buttons=[];visitAstoriaStop(clerk===weaponClerk?4:3)}];
 if(inHills())return [clerk===weaponClerk?'Strings':'Austin Style',()=>{fitting=null;buttons=[];visitHillsStop(clerk===weaponClerk?3:2)}];
 if(inForest())return [clerk===weaponClerk?'Music':'Oak Ridge',()=>{fitting=null;buttons=[];visitForestStop(clerk===weaponClerk?3:1)}];
 if(inRockaway())return [clerk===weaponClerk?'Armory':"Boarder's",()=>{fitting=null;buttons=[];visitRockStop(clerk===weaponClerk?3:2)}];
 if(inChannel())return [clerk===weaponClerk?'Weapons':'High Tide',()=>{fitting=null;buttons=[];visitChannel(clerk===weaponClerk?4:2)}];
 const name=clerk===weaponClerk?(W<311?'Weapons':'Weapons (9)'):(W<311?'Bay Gear':'Bay Gear (8)');
 return [name,()=>{fitting=null;buttons=[];goToMap(folk.indexOf(clerk))}]
}
function gearRack(){
 const shop=fitting.page==='shop',slot=gearSlots[fitting.slot],items=gearList();
 const clerk=fitting.store,weapons=slot==='weapon',tabs=gearTabs();
 const name=shop?clerk.storeName:'Equip';
 const multi=rosterHumans().length>1;
 const title=shop&&weapons&&multi?name:name+(multi?' / '+rosterName(activeWearer()):shop?'':'   /   Change');
 const {x,y,w,h}=gearTitle(title,H>=380?340:298);
 const tall=h>310,showClerk=shop&&h>=268,tw=floor((w-21)/tabs.length)-3;
 let ty=y+31;
 if(showClerk){
  cut(x+12,ty,34,33,weapons?'#654380':'#196871',3);
  crop(x+12,ty,34,33,()=>drawResident(clerk,x+29,ty+39,mod(time,4.7)<.11));
  fitLabel(clerk.name+'   /   '+(clerk.flushing?'Main Street':clerk.astoria?'Steinway Street':clerk.hills?'Austin Street':clerk.forest?'Forest Park':clerk.rock?'Rockaway Blvd':'Cross Bay Blvd'),x+54,ty+4,w-68,GOLD);
  const line=clerk.flushing?(weapons?(fitting.dimitri?'Forged from 1964 Unisphere steel!':fitting.anna?'Loud enough for all of Citi Field!':fitting.nick?'Colder than a Corona Park winter.':fitting.rosa?'Shines bright across Flushing Meadows.':'Our finest craft for the final fight.'):['Built for Main Street and the Fair.','Finest tailoring in downtown Flushing.','Ready for the Unisphere showdown.'][fitting.slot]):clerk.astoria?(weapons?(fitting.dimitri?'Balanced for East River gale winds!':fitting.anna?'Classic Steinway resonance!':fitting.nick?'Forged on Olympus & 31st St.':fitting.rosa?'Warm Aegean glow for Ditmars.':'Top-tier Astoria craftsmanship.'):['Built for Astoria Park runs.','Sharpest tailoring on Steinway St.','Classic Astoria style.'][fitting.slot]):clerk.hills?(weapons?(fitting.anna?'Custom wound for Forest Hills Stadium!':fitting.nick?'Crystalline edge for the arena.':fitting.rosa?'Warm velvet glow for Austin St.':'Built for Center Court at the Stadium.'):['Cobblestone-ready for Station Square.','Sharpest tailoring on Austin Street.','Classic Forest Hills style.'][fitting.slot]):clerk.forest?(weapons?(fitting.anna?'Tuned for the Seuffert Bandshell!':fitting.nick?'Carved from glacial oak.':fitting.rosa?'Warm glow for night trails.':'Built for the 1903 Carousel.'):['Grip for muddy oak trails.','Keeps the park breeze out.','Noise-canceling for calliopes.'][fitting.slot]):clerk.rock?(weapons?(fitting.nick?'Forged in Atlantic sea spray.':fitting.rosa?'Bright enough for the whole coast.':'Salt-tested out on the East Jetty.'):['Sand shakes right out of these.','SPF fifty built into the stitching.','Blocks glare and pelican stares.'][fitting.slot]):weapons&&fitting.nick?'Keep frozen until equipped.':weapons&&fitting.rosa?(clerk.island?'Handblown. No batteries needed.':'Rosa gets the bright ones.'):clerk.island?(weapons?['The shell hums in B flat.','Low tide. High speed.','Works indoors too.'][selected]:['Squeak free since Tuesday.','The rain goes around you.','No captain license needed.'][fitting.slot]):weapons?['No, the star is not edible.','Chumley thinks it means dinner.','The trailer got a standing ovation.','Mint condition. One eclipse.'][selected]:
   ['Both shoes for one price.','Chumley wears a small, right?','All hats are one head wide.'][fitting.slot];
  label(line||'We take cash. No subway tokens.',x+54,ty+19,MILK);
  ty+=37
 }
 const th=tall?28:22;
 if(shop&&weapons&&multi){
  const list=rosterHumans();
  for(const [i,id] of list.entries()){
   const full=rosterName(id),name=list.length>=5?({Brendan:'Bren',Nicholas:'Nick',Dimitri:'Dimi'})[full]||full:list.length>=4&&full==='Nicholas'?'Nick':full;
   const width=floor((w-21)/list.length)-3,a=x+12+i*(width+3),on=id===activeWearer();
   const hot=button(a,ty,width,th,()=>{if(!on)changeWearer(id)},full+' weapons');
   cut(a,ty,width,th,on?(id==='dimitri'?'#1f6b5a':id==='anna'?'#8c264a':id==='nick'?'#23619c':i?'#923b4f':'#256176'):hot?EDGE:'#303c61',3);
   if(on)box(a+2,ty+th-3,width-4,3,id==='dimitri'?'#52e0a8':id==='anna'?'#ff95b6':i?GOLD:ICE);
   mid(name,a+width/2,ty+floor(th/2)-4,on?MILK:FADE,1,measure(name,1,1)<width-4?1:0)
  }
 }else if(shop&&weapons){
  const current=outfitItem(slot);
  cut(x+12,ty,w-24,th,'#50396c',3);
  gearIcon(current,slot,x+18,ty+floor(th/2)-7);
  label(outfitName(current,slot),x+39,ty+floor(th/2)-4,MILK,1,1);
  label(attackRange(outfitStats(),current)+' damage',x+w-20,ty+floor(th/2)-4,MINT,1,1,'right')
 }else tabs.forEach((k,i)=>{
  const dx=x+12+i*(tw+3),on=slot===k;
  const hover=button(dx,ty,tw,th,()=>gearPage(fitting.page,gearSlots.indexOf(k)),slotName(k));
  cut(dx,ty,tw,th,on?'#256176':hover?EDGE:'#303c61',3);
  if(on)box(dx+2,ty+th-3,tw-4,3,ICE);
  if(tw>92)gearIcon(outfitItem(k),k,dx+9,ty+floor(th/2)-7);
  mid(slotName(k),dx+tw/2+(tw>92?7:0),ty+floor(th/2)-4,on?MILK:FADE,1,1)
 });
 const top=ty+th+4,by=y+h-(tall?42:35),bottom=by-(tall?22:15);
 const rh=floor((bottom-top)/max(4,items.length));
 items.forEach((item,i)=>{
  const dy=top+i*rh,cy=dy+floor((rh-2)/2),focus=selected===i,wearing=outfitItem(slot)===item;
  const state=wearing?(weapons?'Equipped':'Worn'):ownsGear(item)?'Owned':'$'+item.price;
  const action=()=>inspectGear(item,i);
  inputList.push(action);button(x+12,dy,w-24,rh-2,action,item.name);
  cut(x+12,dy,w-24,rh-2,focus?GOLD:'#303e61',3);
  if(focus)box(x+14,dy+rh-4,w-28,2,'#d78c45');
  const z=rh>=36?2:1,tx=x+21+z*16;
  gearIcon(item,slot,x+16,cy-7*z,z);
  label(item.name,tx,cy-(rh<25?4:10),focus?NAVY:MILK,1,1);
  if(rh>=25)label(gearBonus(item,x+w-18-tx),tx,cy+2,focus?'#553442':FADE);
  const color=wearing?MINT:ownsGear(item)?ICE:P.money<item.price?ROSE:GOLD;
  label(state,x+w-19,cy-(rh<25?4:9),focus?NAVY:color,1,1,'right')
 });
 if(!items.length){
  const cy=round((top+bottom)/2);
  gearIcon(null,slot,W/2-15,cy-31,2);
  mid(weapons?'No weapons yet.':'No '+slot+' equipment yet.',W/2,cy+5,MILK,1,1);
  const hint=inFlushing()?(weapons?'Main St Armory is at map stop 5.':'Main St Style is at map stop 4.'):inAstoria()?(weapons?'Steinway Armory is at map stop 5.':'Steinway Style is at map stop 4.'):inHills()?(weapons?'Tudor Strings is at map stop 4.':'Austin Style is at map stop 3.'):inForest()?(weapons?'Woodhaven Music is at map stop 4.':'Oak Ridge Gear is at map stop 2.'):inRockaway()?(weapons?'Jetty Armory is at map stop 4.':"Boarder's Choice is at map stop 3."):inChannel()?(weapons?'Drift Weapons is at map stop 5.':'High Tide is at map stop 3.'):
   (weapons?'Starline Weapons is at map stop 9.':'Bay Gear is at map stop 8.');
  mid(hint,W/2,cy+20,FADE)
 }
 const hint=rh<25&&items[selected]?gearBonus(items[selected],w-24):outfitItem(slot)&&items[selected]===outfitItem(slot)?'Select again to remove.':
  shop&&weapons?'Choose a weapon to compare damage.':
  touch?'Tap a tab or item to compare.':'Left / Right for tabs. Enter to compare.';
 mid(fitting.notice||hint,W/2,by-(tall?15:12),fitting.notice?MINT:FADE);
 const link=shop?['Equipment',()=>gearPage('overview',fitting.slot,fitting.slot)]:
  clerk?['Shop',()=>gearPage('shop')]:shopLink(weapons?weaponClerk:gearClerk);
 gearFooter(x+12,by,w-24,[link,...(multi?[[(rosterHumans().length>2?'':'For ')+rosterName(nextRosterHuman(activeWearer())),changeWearer]]:[]),[shop?'Leave':'Back',closeUI]],tall)
}
function gearReview(){
 const {item}=fitting,{old,next,gear,cost,changes}=gearChange(item);
 const weapon=item.slot==='weapon';
 const {x,y,w,h}=gearTitle((activeWearer()?rosterName(activeWearer())+' / ':'')+(next?weapon?'Compare':'Try on':'Remove')+'   /   '+slotName(item.slot),H>=380?326:290);
 const tall=h>305,by=y+h-(tall?42:35),half=floor((w-28)/2);
 const dy=y+32,ph=by-dy-(h<250?46:60),row=h<250?12:15;
 for(let i=0;i<2;i++){
  const dx=x+12+i*(half+4),cx=dx+half/2,candidate=i?next:old;
  cut(dx,dy,half,ph,i?'#276678':'#38466d',3);
  mid(i?'After':'Current',cx,dy+6,i?MINT:FADE,1,1);
  const lines=wrap(outfitName(candidate,item.slot),half-6,1);
  if(weapon)lines.push(attackRange(outfitStats(i?gear:outfitOwner().gear),candidate)+' damage');
  const extra=(lines.length-1)*10;
  fittingRoom(dx,dy+15,half,ph-32-extra,i?gear:outfitOwner().gear,!!i);
  lines.forEach((line,j)=>mid(line,cx,dy+ph-13-extra+j*10,i?GOLD:MILK,1,1))
 }
 const changeY=dy+ph+floor((by-13-dy-ph-7-floor((changes.length-1)/2)*row)/2);
 changes.forEach(([description,gain],i)=>{
  const cx=changes.length===1?W/2:x+12+(i%2)*(half+4)+half/2;
  const text=description.replace('Gain ','+ ').replace('Lose ','- ');
  mid(text,cx,changeY+floor(i/2)*row,gain?MINT:ROSE,1,measure(text,1,1)<half-2?1:0)
 });
 const short=cost>P.money;
 const detail=short?'Need $'+(cost-P.money)+' more.':!activeWearer()&&next?.immune&&sick(next.immune)?'Also clears your '+next.immune+'.':
  cost?'Cash after purchase   $'+(P.money-cost):next?'Swap gear for free.':'This item stays in your collection.';
 mid(detail,W/2,by-13,short?ROSE:FADE);
 const action=cost?'Buy & equip $'+cost:next?'Equip':'Remove';
 gearFooter(x+12,by,w-24,[[action,confirmGear],['Cancel',closeUI]],tall)
}
function gearDescription(){
 const {page,item}=fitting;
 if(item)return buttons.find(b=>b.run===inputList[selected])?.desc||'';
 if(page==='overview'&&selected<gearSlots.length){
  const slot=gearSlots[selected],current=outfitItem(slot);
  return slotName(slot)+'. '+outfitName(current,slot)+'. '+gearBonus(current)
 }
 const entry=page==='overview'?null:gearList()[selected];
 if(entry)return entry.name+'. '+gearBonus(entry)+'. '+(entry===outfitItem(entry.slot)?'Equipped. Select to remove.':ownsGear(entry)?'Owned.':'$'+entry.price);
 return buttons.find(b=>b.run===inputList[selected])?.desc||''
}
