'use strict';
const effectArt={
 poison:'..ooooo.. .ooooooo. oowoooowo o..ooo..o o..ooo..o .ooo.ooo. ..ooooo.. ..o.o.o.. .........',
 cold:'....o.... .o.ooo.o. ..o.o.o.. ...owo... ooowwwooo ...owo... ..o.o.o.. .o.ooo.o. ....o....',
 paralysis:'....oooo. ...owoo.. ..owoo... .owooooo. .oooooo.. ....oo... ...oo.... ..oo..... .o.......',
 sleep:'ooooo.... ...o..... ..o...... .o..wwwww ooooo..w. ......w.. .....w... ....wwwww .........',
 daze:'...o..... .oo.oo... o.....o.. o..oo..o. o.o..o.o. .o..o..o. ..oo..o.. .....o... ....o....'
};
function conditionIcon(k,x,y){
 bitmap(x,y,effectArt[k],{o:ailments[k].color,w:MILK})
}
function conditionStrip(x,y,list){
 const widths=list.map(k=>measure(ailments[k].name)+16);
 const width=widths.reduce((s,a)=>s+a,0)+10;
 panel(x,y,width,22,ailments[list[0]].color);
 let t=x+7;
 list.forEach((k,i)=>{
  conditionIcon(k,t,y+6);label(ailments[k].name,t+11,y+7,ailments[k].color);t+=widths[i]
 });
 return width
}
function battleConditions(b,bot){
 const list=activeConditions(b);
 const rows=max(1,floor((bot-44)/15)),compact=rows<list.length;
 list.forEach((k,i)=>{
  const a=ailments[k],y=45+i%rows*15,x=6+floor(i/rows)*57;
  const name=a.name+(k==='sleep'?' '+b.sleep:'');
  const small=compact&&k==='paralysis'?'Para.':name;
  const w=measure(small)+20;
  cut(x,y,w,14,INK,2);cut(x+1,y+1,w-2,12,PANEL,2);
  conditionIcon(k,x+3,y+2);label(small,x+15,y+3,a.color)
 })
}
function bottle(i,x,y){
 const c=ailments[remedies[i].kind].color;
 cut(x+4,y,10,5,INK,1);box(x+5,y+1,8,3,MILK);
 for(let n=6;n<13;n+=2)box(x+n,y+1,1,3,FADE);
 cut(x+1,y+4,16,17,INK,3);cut(x+2,y+5,14,15,c,2);
 box(x+3,y+7,2,10,'#fffbe980');box(x+4,y+18,10,2,'#25233c48');
 cut(x+3,y+8,12,9,MILK,1);box(x+8,y+9,2,7,'#c22a52');box(x+5,y+11,8,3,'#c22a52')
}
function firstRemedy(){return max(0,remedies.findIndex(r=>sick(r.kind)))}
function bagTab(medicine){
 mode=medicine?'medicine':'bag';selected=medicine?firstRemedy():0;sub='';inputList=[];sfx('tap');
 announce(medicine?'Medicine. Choose a cure.':'Food. Choose an item.')
}
let bagRosa=false;
function inventory(){
 const restaurant=mode==='adriennes',rockStand=mode==='rockfood',forestStand=mode==='forestfood',hillsStand=mode==='hillsfood',astoriaStand=mode==='astoriafood',flushingStand=mode==='flushingfood',rx=mode==='pharmacy',store=restaurant||rockStand||forestStand||hillsStand||astoriaStand||flushingStand||rx||mode==='shop',med=rx||mode==='medicine';
 const rosa=mode==='bag'&&rosterMember(bagRosa)?bagRosa:false;
 const {x,y,w,h}=modal(flushingStand?'Nan Xiang Dumplings':astoriaStand?'Taverna Kyclades':hillsStand?"Martha's Country Bakery":forestStand?'Trailside Cafe':rockStand?'Boardwalk Bites':restaurant?"Adrienne's NYC":rx?'Walgreens':store?'Corner deli':rosterName(rosa)+"'s bag",334,store?254:290);
 label('$'+P.money,x+w-39,y+12,MINT,1,1,'right');
 const tight=h<249;
 if(store){
  if(rx){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#ab2951',3);
   crop(l,y+31,size,size,()=>drawResident(pharmacist,l+floor(size/2),y+31+size+(tight?8:1),mod(time,4.5)<.1));
   label('Mina   /   Cross Bay Blvd',l+size+7,y+(tight?33:37),GOLD,1,1);
   const line=activeConditions().length?'You look a little pixelated.':'The receipt is longer than the A.';
   label(line,l+size+7,y+(tight?47:53),MILK)
  }else if(flushingStand){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#8f1c2b',3);
   crop(l,y+31,size,size,()=>drawResident(flushingFood,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label('Chef Lin   /   Nan Xiang',l+size+7,y+(tight?33:37),GOLD,1,1);
   label('Steaming soup dumplings & boba!',l+size+7,y+(tight?47:53),MILK)
  }else if(astoriaStand){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#1a5aa6',3);
   crop(l,y+31,size,size,()=>drawResident(astoriaFood,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label('Eleni   /   Taverna Kyclades',l+size+7,y+(tight?33:37),GOLD,1,1);
   label('Hot gyros & baklava off Ditmars Blvd!',l+size+7,y+(tight?47:53),MILK)
  }else if(hillsStand){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#752236',3);
   crop(l,y+31,size,size,()=>drawResident(hillsFood,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label("Salina  /  Martha's Country Bakery",l+size+7,y+(tight?33:37),GOLD,1,measure("Salina  /  Martha's Country Bakery",1,1)<=w-size-26?1:0);
   label('Red velvet & berry Napoleons fresh daily!',l+size+7,y+(tight?47:53),MILK)
  }else if(forestStand){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#8f333e',3);
   crop(l,y+31,size,size,()=>drawResident(forestFood,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label('Hector   /   Trailside Cafe',l+size+7,y+(tight?33:37),GOLD,1,1);
   label('Fresh pretzels right off the trail.',l+size+7,y+(tight?47:53),MILK)
  }else if(rockStand){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#b83a4a',3);
   crop(l,y+31,size,size,()=>drawResident(rockFood,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label('Marisol   /   Beach 97 Boardwalk',l+size+7,y+(tight?33:37),GOLD,1,1);
   label('Keep your taco away from pelicans.',l+size+7,y+(tight?47:53),MILK)
  }else if(restaurant){
   const size=tight?30:40,l=x+12;
   cut(l,y+31,size,size,'#21676c',3);
   crop(l,y+31,size,size,()=>drawResident(adriennes,l+floor(size/2),y+31+size+(tight?8:2),mod(time,4.5)<.1));
   label('Lina   /   Van Brunt Rd',l+size+7,y+(tight?33:37),GOLD,1,1);
   label('Chumley booked a table for one.',l+size+7,y+(tight?47:53),MILK)
  }else mid('Rae says, "Take one for the road."',W/2,y+(tight?42:50),MILK)
 }else{
  const tw=floor((w-28)/2);
  for(let i=0;i<2;i++){
   const bx=x+12+i*(tw+4),on=med===!!i,txt=i?'Medicine':'Food';
   const hot=button(bx,y+31,tw,22,()=>bagTab(!!i),txt);
   cut(bx,y+31,tw,22,on?'#326079':hot?EDGE:'#303d61',2);
   if(on)box(bx+2,y+51,tw-4,2,ICE);
   mid(txt,bx+tw/2,y+38,on?MILK:FADE,1,1)
  }
  const line=activeConditions().map(k=>ailments[k].name).join('  /  ');
  if(med)mid(line||'Feeling fine',W/2,y+60,line?GOLD:MINT,1,1);
  else mid('HP '+rosterMember(rosa).hp+'/'+rosterHP(rosa)+'     SP '+rosterMember(rosa).sp+'/'+rosterSP(rosa),W/2,y+60,ICE,1,1);
 }
 const top=y+(store?(tight?64:78):74),bottom=y+h-(tight?52:59);
 const count=store||med?3:hasFlushingFood()?21:hasAstoriaFood()?18:hasHillsFood()?15:hasForestFood()?12:hasRockFood()?9:hasTakeout()?6:3;
 const gridCols=count>=15?3:count>=9?2:1,grid=gridCols>1,rows=grid?Math.ceil(count/gridCols):count,rh=floor((bottom-top)/rows);
 inputList=[];cols=gridCols;
 for(let index=0;index<count;index++){
  const i=flushingStand?index+18:astoriaStand?index+15:hillsStand?index+12:forestStand?index+9:rockStand?index+6:restaurant?index+3:index;
  const {name,kind,price}=med?remedies[i]:{name:food[i][0],price:food[i][2]};
  const amount=med?medCount(i):(P.bag[i]||0),active=med&&sick(kind);
  const effect=med?'Cures '+kind:food[i][1],on=selected===index;
  const action=()=>{
   selected=index;
   if(store){
    if(P.money<price){sfx('bad');sub='Not enough cash.';announce(sub);return}
    P.money-=price;
    if(rx){P.meds??=[0,0,0];P.meds[i]++}else{while(P.bag.length<=i)P.bag.push(0);P.bag[i]++}
    sub=name+' added to your bag.';sfx('item')
   }else{
    const err=med?cure(i):eat(i,rosa);sub=err||(med?remedies[i].relief:'Used '+name.toLowerCase()+'.');
    if(err)sfx('bad')
   }
   announce(sub);save()
  };
  inputList.push(action);
  if(grid){
   const cw=floor((w-24-(gridCols-1)*3)/gridCols),bx=x+12+(index%gridCols)*(cw+3),dy=top+floor(index/gridCols)*rh;
   const sw=(count%gridCols===1&&index===count-1)?w-24:cw,cy=dy+floor((rh-2)/2);
   const hot=button(bx,dy,sw,rh-2,action,'Use '+name);
   cut(bx,dy,sw,rh-2,on?GOLD:hot?EDGE:'#303e61',2);
   const shortName=name.replace('Boardwalk ','').replace('Vanilla ','').replace('Crispy ','').replace('Cheese ','').replace('Maple ','').replace('Red Velvet ','Velvet ').replace('Berry ','').replace('Bakery ','').replace('Taverna ','').replace('Baklava ','Bakl. ').replace('Soup ','').replace('Brown Sugar ','').replace('Flushing ','').replace('Picnic ','').replace('Pasta ','').replace('Pizza ','');
   const disp=measure(name)<sw-24?name:shortName;
   label(disp,bx+5,cy-4,on?NAVY:MILK,1,measure(disp,1,1)<sw-26?1:0);
   label('x'+amount,bx+sw-5,cy-4,on?NAVY:MINT,1,1,'right');
   continue
  }
  const dy=top+rh*index,cy=dy+floor((rh-3)/2);
  const hot=button(x+12,dy,w-24,rh-3,action,(store?'Buy ':'Use ')+name);
  cut(x+12,dy,w-24,rh-3,on?GOLD:hot?EDGE:'#303e61',3);
  const left=x+(med||restaurant||rockStand||forestStand||hillsStand||astoriaStand||flushingStand?40:22);
  if(restaurant||rockStand||forestStand||hillsStand||astoriaStand||flushingStand)plateIcon(i,x+25,cy);
  if(med)bottle(i,x+17,cy-10);
  if(count===6){
   label(name,x+17,cy-4,on?NAVY:MILK,1,1);
   label(effect,x+112,cy-4,on?NAVY:FADE);label('x'+amount,x+w-17,cy-4,on?NAVY:MINT,1,1,'right');
   continue
  }
  label(name,left,cy-10,on?NAVY:MILK,1,1);
  label(effect,left,cy+2,on?'#683849':active?GOLD:FADE);
  if(active)conditionIcon(kind,x+w-105,cy-4);
  label('x'+amount,x+w-(store?76:60),cy-4,on?NAVY:MINT,1,1,'right');
  label(store?'Buy $'+price:'Use',x+w-20,cy-4,on?NAVY:GOLD,1,1,'right')
 }
 const hint=grid&&food[selected]?food[selected][0]+'   /   '+food[selected][1]:flushingStand?'Flushing specialties   /   Use in battle.':astoriaStand?'Greek taverna favorites   /   Use in battle.':hillsStand?"Martha's pastries   /   Use from your bag in battle.":forestStand?'Park snacks   /   Use from your bag in battle.':rockStand?'Boardwalk food   /   Use from your bag in battle.':restaurant?'Takeout   /   Use from your bag in battle.':med&&!store?(sick(remedies[selected]?.kind)?ailments[remedies[selected].kind].effect:'Select a medicine to use.'):store?'Select an item to buy.':touch?'Select an item to use.':'Left / Right to switch tabs.';
 mid(sub||hint,W/2,bottom+3,FADE);
 const by=y+h-(tight?33:38),half=floor((w-28)/2);
 if(med){
  const jump=rx?()=>openUI('medicine'):inFlushing()?()=>visitFlushingStop(1):inAstoria()?()=>visitAstoriaStop(1):inHills()?()=>visitHillsStop(6):inForest()?()=>visitForestStop(0):inRockaway()?()=>visitRockStop(1):inMarket()?()=>visitShopPoint(2):()=>goToMap(folk.indexOf(pharmacist));
  inputList.push(jump);
  choice(rx?'Use medicine':inFlushing()?'Main St 7':inAstoria()?'Ditmars N/W':inHills()?'71st Ave Subway':inForest()?'Park South Exit':inRockaway()?'Beach 90 A Train':inMarket()?'Walk to exit':'Walk to Walgreens',x+12,by,half,24,3,jump);
  inputList.push(closeUI);choice(rx?'Leave':'Back',x+16+half,by,half,24,4,closeUI)
 }else{
  if(store){
   inputList.push(closeUI);choice('Leave',x+12,by,w-24,24,3,closeUI)
  }else{
   const dogItems=()=>openPup();
   if(rosterHumans().length>1){
    gearFooter(x+12,by,w-24,[[rosterName(nextRosterHuman(rosa)),cycleFoodTarget],['Chumley',dogItems],['Back',closeUI]],false)
   }else{
    inputList.push(dogItems,closeUI);
    choice('Feed Chumley',x+12,by,half,24,count,dogItems);
    choice('Back',x+16+half,by,half,24,count+1,closeUI)
   }
  }
 }
}
function plateIcon(i,x,y){
 oval(x,y+2,11,7,NAVY);oval(x,y,11,7,MILK);oval(x,y,9,5,'#e3c28a');
 if(i===3){
  for(let j=0;j<7;j++){const a=x-6+(j*5)%12,b=y-4+(j*7)%8;cut(a-2,b-2,6,5,'#a54425',1);box(a-1,b-2,4,3,'#ffc546');dot(a,b-1,MILK)}
 }else{
  for(let j=4;j>0;j--){oval(x,y,j+3,j,'#ba672c');oval(x+1,y-1,j+2,j-1,'#ffe170')}
  if(i===5)for(let a of [-4,0,4])oval(x+a,y+1,2,2,'#ce4230')
 }
 box(x,y-4,3,2,'#419442');dot(x-2,y-1,'#33653b')
}
