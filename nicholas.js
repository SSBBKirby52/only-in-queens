'use strict';
const nickLevel=()=>levelIndex(P.nick.xp,levelXP)+1;
const nickMax=(lv=nickLevel())=>36+6*(lv-1);
const nickSP=(lv=nickLevel())=>16+4*(lv-1);
const nickUp=()=>!!P.nick?.hp;
function nickStats(gear=P.nick.gear,lv=nickLevel()){
 const s=statsFor(lv,gear);
 s.defense+=2;s.speed-=2;s.intelligence+=2;return s
}
function restNick(n=P.nick){
 if(n){n.hp=nickMax();n.sp=nickSP()}
}
function joinNick(){
 if(P.nick)return;
 P.nick={xp:P.xp,gear:{weapon:'frostfork'}};
 P.ownedGear??=[];if(!P.ownedGear.includes('frostfork'))P.ownedGear.push('frostfork');
 restNick()
}
function nickPosition(){
 const gap=P.rosa?83:55;
 if(trail.length&&walk-trail[0].d>=gap)return trail[0];
 const rosa=P.rosa&&rosaPosition();
 for(const [dx,dy] of [[0,-26],[24,2],[-24,2],[0,26],[26,-24],[-26,-24],[26,22],[-26,22]]){
  const n={x:P.x+dx,y:P.y+dy,face:0};
  if(!blocked(n.x,n.y)&&dist(dog,n)>16&&(!rosa||dist(rosa,n)>16)&&clearStreet(P,n))return n
 }
 return P
}
function nickPortrait(x,y,z){
 cut(x,y,z,z,'#285792',3);
 crop(x,y,z,z,()=>at(x+floor(z/2),y+round(z*1.4),()=>{
  g.scale(z/29,z/29);person(0,0,'nick',0,0,false,false,{...P.nick?.gear,weapon:null})
 }))
}
const humanSlots=()=>[false,...(P.rosa?[true]:[]),...(P.nick?['nick']:[])];
const humanName=id=>id==='nick'?'Nicholas':id?'Rosa':'Brendan';
const human=id=>id==='nick'?P.nick:id?P.rosa:P;
const humanHP=id=>id==='nick'?nickMax():id?rosaMax():hpMax();
const humanSP=id=>id==='nick'?nickSP():id?rosaSP():spMax();
function nextHuman(id,d=1){
 const choices=humanSlots();
 return choices[mod(choices.indexOf(id)+d,choices.length)]
}
const wearing=()=>fitting?.nick?'nick':!!fitting?.rosa;
function rotateFood(){
 bagRosa=nextHuman(bagRosa);selected=0;sub='';inputList=[];buttons=[];sfx('tap');
 announce('Food for '+humanName(bagRosa))
}
function openNick(){
 if(P.nick){openUI('nick');announce('Nicholas. Level '+nickLevel()+'. Ice powers. N for skills, G for equipment.')}
}
function nickHud(x,y){
 const n=P.nick;
 panel(x,y,149,33,n.hp?ICE:ROSE);nickPortrait(x+5,y+5,22);
 label('Nicholas',x+32,y+6,MILK,1,1);
 label(n.hp?'HP '+n.hp+'/'+nickMax():'Down',x+143,y+6,n.hp?MINT:ROSE,1,0,'right');
 bar(x+33,y+19,55,n.hp,nickMax(),MINT,'#229476');
 label('SP '+n.sp+'/'+nickSP(),x+143,y+18,ICE,1,0,'right');
 button(x,y,149,33,openNick,'Nicholas (N)')
}
// Portrait, XP, ice skill book and the same equipment/food entry points as Rosa.
function nickView(){
 const n=P.nick,s=nickStats(),xp=xpProgress(n.xp,levelXP);
 const {x,y,w,h}=modal('Nicholas   /   Frozen foods',338,311);
 const small=h<281,z=small?40:51,l=x+12,tx=l+z+7,end=x+w-12;
 nickPortrait(l,y+32,z);
 label('Lv.'+nickLevel(),tx,y+33,GOLD,1,1);label(n.xp+' XP',end,y+33,FADE,1,0,'right');
 for(const [i,a,v,m,c] of [[0,'HP',n.hp,nickMax(),MINT],[1,'SP',n.sp,nickSP(),ICE]]){
  const cy=y+44+i*11;label(a,tx,cy,c,1,1);bar(tx+20,cy,end-tx-70,v,m,c,EDGE);label(v+'/'+m,end,cy,MILK,1,0,'right')
 }
 xpMeter(tx,y+66,end-tx,xp);
 const ty=y+(small?81:94),cw=floor((w-24)/3);
 statInfo.forEach(([key,name],i)=>{
  const a=l+cw*(i%3),b=ty+floor(i/3)*(small?11:15);
  label(i===5?'Intellect':name,a,b,FADE);label(s[key],a+cw-7,b,MILK,1,1,'right')
 });
 const top=ty+(small?24:33),by=y+h-36,rows=iceSkills(true),rh=floor((by-top-14)/4);
 inputList=[];cols=2;
 rows.forEach(([name,tip,cost,lv],i)=>{
  const a=l+i%2*floor((w-21)/2),b=top+floor(i/2)*rh,sw=i===rows.length-1?w-24:floor((w-27)/2),locked=nickLevel()<lv;
  const choose=()=>{selected=i;sfx('tap');announce(name+'. '+tip)};
  inputList.push(choose);const hot=button(a,b,sw,rh-2,choose,name);
  cut(a,b,sw,rh-2,selected===i?'#256592':hot?EDGE:'#303e61',2);
  const cy=b+floor((rh-2)/2);
  moveIcon(name,a+3,cy-8);label(name,a+23,cy-3,locked?FADE:MILK,1,sw>127?1:0);
  label(locked?'L'+lv:cost<0?'+'+(-cost):cost,a+sw-5,cy-3,locked?GOLD:cost<=0?MINT:ICE,1,0,'right')
 });
 mid(rows[selected]?.[1]||'R switches who wears gear or eats.',W/2,by-12,ICE);
 gearFooter(l,by,w-24,[['Equipment',()=>openGear(null,'nick')],['Food',()=>{openUI('bag');bagRosa='nick'}],['Back',closeUI]],false)
}
function nickTeamHud(b,x,y,w,tiny,short){
 const active=b.phase==='choose'?(b.pickingNick?'nick':b.pickingRosa?'rosa':b.pickingPup?'pup':'hero'):b.phase;
 const cards=[
  ['hero','Brendan',P.hp,hpMax(),'SP '+P.sp,b.hurt,MILK],
  ['pup','Chumley',pup().hp,dogMax(),'Pep '+b.pep,b.dogHurt,GOLD],
  ...(P.rosa?[['rosa','Rosa',P.rosa.hp,rosaMax(),'SP '+P.rosa.sp,b.rosaHurt,'#ffae71']]:[]),
  ['nick','Nicholas',P.nick.hp,nickMax(),'SP '+P.nick.sp,b.nickHurt,ICE]
 ];
 const cw=tiny?floor((w+2)/cards.length)-2:149,h=tiny?short?23:49:floor(68/cards.length)-1;
 for(const [i,[id,name,hp,cap,sp,hit,col]] of cards.entries()){
  const a=tiny?x+i*(cw+2):x,v=tiny?y:y+(h+1)*i,on=active===id,hurt=time-hit<.3;
  const c=!hp||hurt?ROSE:on?GOLD:col,bg=hurt?'#6a3348':on?'#48405e':PANEL;
  cut(a,v,cw,h,c,2);cut(a+1,v+1,cw-2,h-2,bg,1);
  const state=b.stuck?.includes(name)?'Sticky':id==='rosa'?(b.rosaSleep?'Sleep':b.rosaParalysis?'Shock':b.rosaTicks?ailments[b.rosaIll].name:''):id==='nick'?(b.nickSleep?'Sleep':b.nickParalysis?'Shock':b.nickTicks?'Poison':''):'';
  const tag=hp?state||name:'Down',val=hp?hp+'/'+cap:'KO';
  if(!tiny){
   label(tag,a+5,v+4,hp?c:ROSE,1,0);
   label(val,a+101,v+4,hp?MINT:ROSE,1,0,'right');label(sp,a+144,v+4,id==='pup'?GOLD:ICE,1,0,'right');
   if(hp)box(a+4,v+h-3,round((cw-8)*hp/cap),1,MINT)
  }else if(short){
   const shortName=state?state.slice(0,3):name[0];
   label(shortName,a+4,v+3,c,1,1);label(hp||'KO',a+cw-5,v+3,hp?MINT:ROSE,1,1,'right');
   mid(sp,a+cw/2,v+13,id==='pup'?GOLD:ICE)
  }else{
   mid(tag,a+cw/2,v+6,c,1,measure(tag,1,1)<=cw-4?1:0);
   mid(val,a+cw/2,v+17,hp?MINT:ROSE);bar(a+4,v+27,cw-8,hp,cap,MINT,'#259361');
   mid(sp,a+cw/2,v+37,id==='pup'?GOLD:ICE)
  }
 }
}
