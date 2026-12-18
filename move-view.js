'use strict';
// The short names only appear on narrow tiles. The readout uses the full
// name, exact resource cost and a description for the highlighted command.
const shortMoves={
 'Ice Lock':'Lock','Snow Fort':'Fort','Blizzard':'Snow','Avalanche':'Slide','Double Feature':'Double','Lab Spark':'Spark','Lab Spark II':'Spark II',
 'Triple Feature':'Triple','Static Storm':'Storm','Grand Finale':'Finale',
 'Intimidating Bark':'Intimidate','Grumpy Old Man':'Grumpy','Guard Dog':'Guard',
 'Big Bark':'Bark','Good Boy':'Heal','Bay Mist':'Mist','Zoomies':'Dash'
};
function moveTile(name,x,y,w,h,on,hot,cost,dim=false,locked=false){
 const cap=(h>=27),card=on?'#495578':hot?'#394f7d':dim?'#26304e':'#303e64';
 const edge=on?GOLD:hot?ICE:dim?'#354163':'#485b80';
 cut(x,y,w,h,edge,3);cut(x+1,y+1,w-2,h-2,card,2);
 if(on){box(x+2,y+h-2,w-4,1,GOLD);box(x+2,y+1,w-4,1,'#ffe9a344')}
 const cy=y+floor((h-(cap?9:0))/2),amount=cost===999||cost==null?'':cost<0?'+'+(-cost):String(cost);
 const numW=amount?measure(amount,1,1)+4:0;
 const cx=x+floor(w/2),z=cap&&h>=47&&w>=numW+36?2:1;
 const iconX=cx-floor(numW/2)-8*z;
 g.save();if(dim&&!on&&!hot)g.globalAlpha=.55;
 moveIcon(locked?'???':name,iconX,cy-8*z,z);g.restore();
 if(amount)label(amount,iconX+16*z+4,cy-3,dim?'#ffabab':cost<=0?MINT:ICE,1,1);
 if(cap){
  const tiny={'Intimidating Bark':'Scare','Lab Spark II':'Zap II','Grumpy Old Man':'Mad','Pounce':'Leap'};
  const title=[name,shortMoves[name],tiny[name]].find(t=>t&&measure(t)<=w-4)||name;
  mid(title,cx,y+h-10,on?GOLD:dim?FADE:MILK,1,measure(title,1,1)<=w-6?1:0)
 }
}
function moveGrid(b,fn,x,y,w,h){
 const gap=2,pad=5,step=floor((w-2*pad+gap)/cols),rh=floor((h-8+gap)/2);
 const start=x+floor((w-step*cols+gap)/2);
 fn.forEach(([name,tip,cost],i)=>{
  const bx=start+(i%cols)*step,by=y+4+floor(i/cols)*rh;
  const sw=(i===fn.length-1&&fn.length%2?2:1)*step-gap;
  const hot=button(bx,by,sw,rh-gap,inputList[i],name);
  const dim=!!moveUnavailable(b,name,cost);
  moveTile(name,bx,by,sw,rh-gap,selected===i,hot,cost,dim)
 })
}
function moveReadout(b,opts,x,y,w){
 const dog=b.pickingPup,[name,tip,cost]=opts[selected];
 const reason=moveUnavailable(b,name,cost),resource=moveCost(cost,dog);
 const left=x+10,right=x+w-10;
 label(name,left,y+7,GOLD,1,1);
 let tx=left+measure(name,1,1)+7;
 if(resource){
  const tw=measure(resource,1,1)+9;
  cut(tx,y+5,tw,12,reason?'#7e334f':cost<=0?'#175552':'#224c7a',2);
  label(resource,tx+5,y+7,reason?MILK:cost<0?MINT:ICE,1,1);tx+=tw+4
 }
 const low=reason===lowEnergy(b);
 const prompt=low?(dog?'Low Pep':'Low SP'):b.preview===selected&&!reason?'Tap again':dog?'Chumley':b.pickingNick?'Nicholas':b.pickingRosa?'Rosa':'Skills';
 const plan=b.pickingNick&&b.plannedRosa&&!low?b.plannedRosa.cmd+' / ':b.pickingRosa&&b.plannedDog&&!low?b.plannedDog.cmd+'  /  ':dog&&b.heroPlan&&!low?b.heroPlan.cmd+'  /  ':'';
 const caption=measure(plan+prompt)<=right-tx?plan+prompt:prompt;
 if(measure(caption)<=right-tx)label(caption,right,y+7,low?ROSE:FADE,1,0,'right');
 const warning=b.choiceError||(!low&&reason);
 mid(warning||tacticMoveHint(b,name,tip),x+w/2,y+20,warning?ROSE:MILK)
}
// A touch screen has no hover. A first tap shows the price and effect.
// A second tap commits. Back, Run and the keyboard keep their usual behavior.
function previewMove(target){
 const i=inputList.indexOf(target.run),b=battle;
 if(i<0||i===inputList.length-1||b.preview===i)return false;
 b.choiceError='';b.preview=selected=i;tellMove(b,i);sfx('tap');return true
}
function moveBook(dog){
 const all=dog?pupMoves():heroSkills();
 for(const entry of moveLevels)if((dog?dogLevel():level())<entry.lv)all.push(entry[moveRole(dog)]);
 return all
}
const unlockLevel=(dog,name)=>moveLevels.find(m=>m[moveRole(dog)][0]===name)?.lv;
function moveBookLabel(dog,i){
 const move=moveBook(dog)[i];if(!move)return '';
 const lv=unlockLevel(dog,move[0]);
 return (lv?'Level '+lv+'. ':'')+moveDescription(move,dog)
}
function moveBookGrid(dog,x,y,w,h){
 const moves=moveBook(dog),lv=dog?dogLevel():level();
 cols=dog?5:3;inputList=[];
 const gap=3,cw=floor((w+gap)/cols),rh=floor((h+gap)/Math.ceil(moves.length/cols));
 moves.forEach(([name,tip,cost],i)=>{
  const need=unlockLevel(dog,name),locked=need>lv||name==='???';
  const left=x+i%cols*cw,top=y+floor(i/cols)*rh;
  const choose=()=>{selected=i;sfx('tap');announce(moveBookLabel(dog,i))};
  inputList.push(choose);
  const hot=button(left,top,cw-gap,rh-gap,choose,name);
  moveTile(name,left,top,cw-gap,rh-gap,selected===i,hot,locked?null:cost,locked,locked);
  if(need>lv)label(need,left+cw-8,top+4,FADE,1,0,'right')
 });
 const [name,tip,cost]=moves[selected]||moves[0],need=unlockLevel(dog,name);
 const text=need>lv?'Learn at Lv.'+need:name==='???'?'Library':moveCost(cost,dog);
 mid(name+'   '+text,W/2,y+h+7,GOLD,1,1);mid(tip,W/2,y+h+20,MILK)
}
function statsFocus(i){
 if(sub==='moves')return moveBookLabel(false,i)||'Back to stats';
 return i===statInfo.length?'Skills':statLabel(i)
}
function openMoves(){
 sub='moves';selected=0;buttons=[];inputList=[];cols=3;sfx('select');announce('Brendan. Skills. '+moveBookLabel(false,0))
}
function heroMoveBook(){
 const {x,y,w,h}=modal('Brendan   /   Skills',342,310);
 label('Lv.'+level(),x+w-38,y+12,MINT,1,1,'right');
 moveBookGrid(false,x+12,y+33,w-24,h-104);
 choice('Back to stats',x+12,y+h-37,w-24,26,inputList.length,closeUI);
 inputList.push(closeUI)
}
