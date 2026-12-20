'use strict';
function partyCard(x,y,w,h,isDog,b=null){
 const member=isDog?'Chumley':'Brendan',name=b&&glued(b,member)?'Sticky':member,hp=isDog?pup().hp:P.hp,maxHP=isDog?dogMax():hpMax();
 const choosing=b?.phase==='choose',active=b&&(choosing?!!b.pickingPup===isDog:b.phase===(isDog?'pup':'hero'));
 const hit=b&&time-(isDog?b.dogHurt:b.hurt)<.32;
 const accent=hit||!hp?ROSE:active?GOLD:isDog?ICE:MILK;
 const fill=hit?'#712d51':active?'#393652':PANEL;
 panel(x,y,w,h,accent,fill);
 if(h<28){
  const text=name+' '+hp+'/'+maxHP+'  '+(isDog?'Pep '+b.pep:'SP '+P.sp);
  mid(text,x+w/2,y+8,accent,1,measure(text,1,1)<w-9?1:0);
  return
 }
 const tall=h>=46,iconSize=tall?min(w<132?21:w<143?25:32,h-12):22;
 const ax=x+6,ay=y+floor((h-iconSize)/2)+(hit?1:0);
 cut(ax,ay,iconSize,iconSize,active?'#926252':'#43648b',3);
 crop(ax,ay,iconSize,iconSize,()=>{
  if(isDog)puppy(ax+floor(iconSize/2),ay+floor((iconSize+21)/2),0,active&&sin(time*7)>.3?1:0);
  else{updatePortrait();stamp(portrait,ax,ay,1,iconSize,round(iconSize*1.12))}
 });
 const left=ax+iconSize+4,right=x+w-8,span=right-left;
 const hpColor=hp>maxHP*.25?MINT:ROSE;
 const hpText=hp?hp+'/'+maxHP:isDog?'Rest':'Down';
 const titleY=y+(tall?8:6);
 const value=(span>106?'HP ':'')+hpText;
 label(name,left,titleY,active?GOLD:MILK,1,span-measure(value)>=measure(name,1,1)+3?1:0);
 label(value,right,titleY,hpColor,1,0,'right');
 const detail=isDog?(b?'Pep '+b.pep+'/'+pepMax:hp?'Lv.'+dogLevel():'Feed'):'SP '+P.sp+'/'+spMax();
 const barY=y+(tall?20:19);
 bar(left,barY,tall?span:span-measure(detail)-5,hp,maxHP,hpColor,hp>maxHP*.25?'#229476':'#c04653');
 label(detail,right,y+(tall?32:18),isDog?GOLD:ICE,1,0,'right');
 if(tall){
  if(isDog){
   for(let j=0;j<pepMax;j++)cut(left+j*8,y+32,6,7,j<b.pep?GOLD:EDGE,1)
  }else bar(left,barY+12,span-measure(detail)-6,P.sp,spMax(),ICE,'#3680bf')
 }else if(!b&&isDog&&w>=145){
  const c=wornCollar();
  if(c)box(ax+1,ay+iconSize-2,iconSize-2,2,c.color)
 }
}
// Keep the center of the playfield clear on short windows.
function shortPartyHud(x,bottom){
 const rows=[
  ...(dimitriActive()?[['Dimitri',P.dimitri.hp,dimitriMax(),'SP '+P.dimitri.sp,'#52e0a8',openDimitri,'K']]:[]),
  ...(annaActive()?[['Anna',P.anna.hp,annaMax(),'SP '+P.anna.sp,'#ff88b0',openAnna,'U']]:[]),
  ...(nickActive()?[['Nicholas',P.nick.hp,nickMax(),'SP '+P.nick.sp,ICE,openNick,'N']]:[]),
  ...(rosaActive()?[['Rosa',P.rosa.hp,rosaMax(),'SP '+P.rosa.sp,'#ffad7b',openRosa,'R']]:[]),
  ['Brendan',P.hp,hpMax(),'SP '+P.sp,MILK,()=>openUI('stats'),'C'],
  ...(pupOut()?[['Chumley',pup().hp,dogMax(),'Lv.'+dogLevel(),GOLD,()=>openPup(),'P']]:[])
 ];
 const h=rows.length*20+8,y=bottom-h,w=145;
 panel(x,y,w,h);
 rows.forEach(([name,hp,cap,detail,tint,run,k],i)=>{
  const top=y+4+i*20,c=hp>cap*.25?MINT:ROSE;
  const hot=button(x,top,w,20,run,(name==='Brendan'?'Stats':name)+' ('+k+')');
  if(hot)box(x+5,top,w-10,19,'#354568');
  label(name,x+8,top+3,tint,1,1);
  label(hp?hp+'/'+cap:'Down',x+100,top+3,c,1,0,'right');
  label(detail,x+w-7,top+3,name==='Chumley'?GOLD:ICE,1,0,'right');
  box(x+8,top+13,w-16,3,INK);
  box(x+8,top+13,round((w-16)*hp/cap),2,c)
 });
 return y
}
function partyHud(x,y){
 const ids=activePartyIds();
 if(W<399&&H<362&&ids.length>2)return shortPartyHud(x,y+69);
 const bottom=y+69;
 const order=[...syncParty().filter(id=>id!=='pup').reverse(),'hero',...(pupOut()?['pup']:[])];
 const top=bottom-order.length*35;
 order.forEach((id,i)=>{
  const dy=top+i*35;
  if(id==='dimitri')dimitriHud(x,dy);
  else if(id==='anna')annaHud(x,dy);
  else if(id==='nick')nickHud(x,dy);
  else if(id==='rosa')rosaHud(x,dy);
  else if(id==='hero'){partyCard(x,dy,149,33,false);button(x,dy,149,34,()=>openUI('stats'),'Stats (C)')}
  else{partyCard(x,dy,149,34,true);button(x,dy,149,34,()=>openPup(),'Chumley (P)')}
 });
 return top
}
function partyBattleHud(b,x,y,w,tiny,short){
 if(P.rosa||P.nick||P.anna||P.dimitri){partyTeamHud(b,x,y,w,tiny,short);return}
 if(tiny){
  const half=floor((w-3)/2);
  for(let i=0;i<2;i++)partyCard(x+i*(half+3),y,half,short?23:49,!!i,b)
 }else{
  partyCard(x,y,149,32,false,b);
  partyCard(x,y+34,149,32,true,b)
 }
}
// Chumley's bite closes on the target. Rosa's kick uses the same contact flash.
function contactFlash(x,y,z,age){
 const u=age/.3;if(u<0||u>=1)return;
 g.save();g.globalAlpha=1-u;
 for(let i=0;i<9;i++){
  const a=i*2*Math.PI/9,r=z*(3+u*14),end=r+(1-u)*(i%2?9:5)*z;
  line(x+cos(a)*r,y+sin(a)*r,x+cos(a)*end,y+sin(a)*end,i%2?GOLD:MILK,z)
 }
 shine(x,y,MILK,max(1,round((1-u)*6*z)));g.restore()
}
function biteArt(b,center,bot,by,z){
 const age=time-b.dogAt,u=clamp(age/.81,0,1),side=center(b.target)<W/2?1:-1;
 const foeX=center(b.target),foeY=by-12*z;
 const x=foeX+side*z*(16+min(1,abs(u-.13)*2.6)*20);
 const y=min(bot-3,by+2*z)-round(5*z*sin(u*Math.PI*2));
 g.save();g.globalAlpha=clamp((1-u)*4,0,1);
 oval(x,by,z*10,z*2,'#15173e88');
 at(x,y,()=>{g.scale(z,z);puppy(0,0,side===1?3:1,u<.42?1:0)});
 if(age<.4&&b.target.hit>=b.dogAt){
  const open=clamp(1-age/.13,0,1)*8+max(0,age-.16)*23;
  g.globalAlpha=clamp((.4-age)*6,0,1);
  for(const d of [-1,1]){
   const base=foeY+d*z*(6+open);
   for(let j=-2;j<=2;j++){
    const tip=foeX+j*z*5,edge=base+d*z*abs(j),h=z*(j%2?5:8);
    poly(INK,tip-3*z,edge,tip+3*z,edge,tip,edge-d*h);
    poly(MILK,tip-2*z,edge,tip+2*z,edge,tip,edge-d*(h-2*z))
   }
  }
  contactFlash(foeX,foeY,z,age-.13)
 }
 g.restore()
}
function dogMoveArt(b,center,bot,by,z){
 if(b.pet==='Bite'){biteArt(b,center,bot,by,min(3,z));return}
 const u=clamp((time-b.dogAt)/.81,0,1),bounce=sin(u*Math.PI);
 const dash=b.pet==='Zoomies',jump=b.pet==='Pounce'||dash,bark=['Big Bark','Intimidating Bark'].includes(b.pet),guard=b.pet==='Guard Dog';
 const scale=clamp(z,1,3),side=b.foes.length>1&&!b.target.slot?1:-1;
 const home=b.foes.length===3?(center(b.foes[0])+center(b.foes[1]))/2:b.foes.length>1?W/2:W*.25;
 const x=dash?center(b.target)+side*(.48-u)*min(W,105*scale):jump?clamp(center(b.target)+side*(18*z+40*u),14*scale,W-14*scale):home;
 const y=min(bot-5,max(45+21*scale,by+scale*3))-round(bounce*(jump?13:4));
 g.save();g.globalAlpha=min(1,(1-u)*5);
 if(dash)for(let i=0;i<7;i++){
  const dx=side*(7*scale+round(11*sin(i+u*26)));
  box(x+dx,y-(2+i*3)*scale,side*(11+3*i)*scale,2,i%2?GOLD:MILK)
 }
 if(b.pet==='Grumpy Old Man'||b.pet==='Growl'){
  const angry=b.pet==='Grumpy Old Man';
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,r=scale*(15+u*17);
   line(x+r*cos(a),y-scale*12+r*sin(a),x+(r+6)*cos(a),y-scale*12+(r+6)*sin(a),angry?ROSE:GOLD,2)
  }
  moveIcon(b.pet,x-8,y-22*scale-12)
 }
 if(bark)for(let i=0;i<3;i++){
  const r=mod(u*1.7+i/3,1);
  for(let d of [-1,1]){
   const px=x+d*(r*44+11*scale),py=y-12*scale;
   for(const n of [-1,1])line(px,py,px-d*6,py+n*(6+r*10),b.pet==='Intimidating Bark'?ROSE:i===1?GOLD:MILK,b.pet==='Intimidating Bark'?3:2)
  }
 }
 oval(x,y+2,scale*11,scale*2,'#17173788');
 if(guard){oval(x,y-scale*12,scale*15,scale*15,'#63dafa88');shine(x+10*scale,y-22*scale,ICE,4)}
 at(x,y,()=>{
  g.scale(scale,scale);puppy(0,0,jump?side===1?3:1:0,sin(u*12)>0?1:0)
 });
 if(b.pet==='Good Boy')icon('heart',x+10*scale,y-19*scale-u*11);
 if(b.pet==='Stay')mid('Z',x+10*scale,y-20*scale-u*10,MILK,1,1);
 g.restore()
}

// Each reward row rolls its own meter over at that character's thresholds.
// The animation is cosmetic. All XP has already been saved by victory().
function rewardRow(b,x,y,w,h,isDog){
 const dimitri=isDog==='dimitri',anna=isDog==='anna',nick=isDog==='nick',rosa=isDog==='rosa',dog=isDog===true;
 const id=dimitri?'dimitri':anna?'anna':nick?'nick':rosa?'rosa':dog?'pup':'hero';
 const standby=isBench(id)&&!(dimitri&&b.momi)&&!(anna&&b.bandshell)&&!(rosa&&b.beacon);
 const gain=dimitri?(b.dimitriXP||0):anna?(b.annaXP||0):nick?(b.nickXP||0):rosa?(b.rosaXP||0):dog?b.dogXP:b.xp;
 const up=dimitri?b.dimitriLevelUp:anna?b.annaLevelUp:nick?b.nickLevelUp:rosa?b.rosaLevelUp:dog?b.dogLevelUp:b.levelUp;
 const total=dimitri?P.dimitri.xp:anna?P.anna.xp:nick?P.nick.xp:rosa?P.rosa.xp:dog?pup().xp:P.xp,curve=dog?dogLevelXP:levelXP;
 const t=clamp((time-b.wonAt)/.42,0,1);
 const progress=xpProgress(total-gain+floor(gain*t),curve);
 const leveled=up&&progress.lv>(dimitri?b.oldDimitriLv:anna?b.oldAnnaLv:nick?b.oldNickLv:rosa?b.oldRosaLv:dog?b.oldDogLv:b.oldLv);
 const z=max(16,h-9),px=x+4,py=y+3,left=px+z+6,right=x+w-7,top=y+floor((h-20)/2);
 cut(x,y,w,h-3,up?'#403957':standby?'#252c4b':'#2c3a61',3);
 if(dimitri)dimitriPortrait(px,py,z);else if(anna)annaPortrait(px,py,z);else if(nick)nickPortrait(px,py,z);else if(rosa)rosaPortrait(px,py,z);else if(dog)pupPortrait(px,py,z,z);
 else{
  cut(px,py,z,z,'#5172a4',3);
  updatePortrait();stamp(portrait,px,py,1,z,z)
 }
 label(dimitri?'Dimitri':anna?'Anna':nick?'Nicholas':rosa?'Rosa':dog?'Chumley':'Brendan',left,top,standby?FADE:MILK,1,1);
 label('Lv.'+progress.lv+(leveled?' UP!':''),left+(nick?61:54),top,leveled?GOLD:ICE,1,1);
 const joined=(rosa&&b.beacon)||(anna&&b.bandshell)||(dimitri&&b.momi);
 const tag=joined?'Joined!':standby?'Bench +'+gain:gain?'+'+gain+' XP':'Resting +0 XP';
 label(tag,right,top,standby?ICE:gain||joined?MINT:FADE,1,1,'right');
 xpMeter(left,top+10,right-left,progress)
}
function dogGains(oldLv){
 const before=dogStats(null,oldLv),after=dogStats(null);
 return 'Max HP +'+(dogMax()-dogMax(oldLv))+'   ATK +'+(after.attack-before.attack)+
  '   DEF +'+(after.defense-before.defense)+'   SPD +'+(after.speed-before.speed)
}
function heroGains(b,x,y,w,roomy){
 const gains=statGains(b.oldLv);
 const hp='HP +'+(hpMax()-hpMax(b.oldLv))+'   SP +'+(spMax()-spMax(b.oldLv));
 if(!roomy){
  const stats=gains.map((s,i)=>['Off','Def','Spd','Guts','Luck','Int'][i]+' '+s.split(' ')[1]);
  mid(hp+'   '+stats.slice(0,3).join('  '),W/2,y+1,MINT);
  mid(stats.slice(3).join('  ')+'   +50% HP/SP',W/2,y+12,MILK);return
 }
 mid(hp+'   +50% HP/SP',W/2,y+1,MINT,1,1);
 gains.forEach((str,i)=>{
  const tx=x+floor(w/2)*(i%2)+6,ty=y+16+floor(i/2)*14;
  statIcon(i,tx,ty-3);label(str,tx+18,ty,MILK,1,w>=275?1:0)
 })
}
function victoryView(b){
 if(P.rosa||P.nick||P.anna||P.dimitri)return trioWin(b);
 const w=min(W-18,350),x=round((W-w)/2),left=x+12,span=w-24;
 const lines=wrap(b.winText,span),roomy=H>=310;
 const boss=b.kind===chapter.boss,note=['gull','radio','crab'].includes(b.kind);
 const trail=refugeSpecies.includes(b.kind);
 const summary=[b.kind==='kraken'?'Boss 4 cleared!   Surf King Collar':rockKinds.includes(b.kind)?'Rockaway patrols   '+rockWins()+' / '+rockPatrols.length:storeKinds.includes(b.kind)?'Store patrols   '+marketClears()+' / '+shopPatrols.length:b.kind==='tug'?'Boss 2 cleared!   First Mate Collar':channelSpecies.includes(b.kind)?
  (b.rematch?'75% XP':'First win')+'   /   Island '+channelWins()+' of '+channelPatrols.length:b.kind==='osprey'?'Mini-boss cleared!   Fourth note':trail?
  (b.rematch?'75% XP':'First win')+'   /   Trails '+trailWins()+' of '+refugePatrols.length:note?'Door chime   '+notes()+' of 3 notes':boss?'Boss '+chapter.number+' cleared!  '+chapter.area:
  (b.rematch?'75% XP':'First win')+'   /   Streets '+streetWins()+' of '+townPatrols];
 if(b.guideLine)summary.push(b.guideLine);
 else if(!note&&!boss&&b.kind!=='osprey'&&b.kind!=='tug')summary.push('Returns after '+respawnSeconds+'s when you move away.');
 const header=(roomy?44:36)+11*lines.length,row=roomy?39:32;
 const heroH=b.levelUp?(roomy?57:24):0,dogH=b.dogLevelUp?(roomy?17:12):0;
 const spacing=roomy?14:11,footer=roomy?43:37;
 const learned=b.learned||[];
 const base=header+2*row+heroH+dogH+(roomy?7:6)+footer;
 const gap=roomy?20:17;
 // Preserve both learn announcements when they level up together.
 while(summary.length&&base+spacing*summary.length+gap*learned.length>H-8)summary.pop();
 const h=base+spacing*summary.length+gap*learned.length;
 const y=round((H-h)/2);
 panel(x,y,w,h,b.instant?MINT:GOLD);
 label(b.instant?'Instant win!':'You won!',left+1,y+(roomy?14:11),b.instant?MINT:GOLD,2,1);
 label('+$'+b.cash,x+w-13,y+(roomy?14:11),MINT,2,1,'right');
 lines.forEach((l,i)=>mid(l,W/2,y+(roomy?34:30)+i*11));
 let top=y+header;
 rewardRow(b,left,top,span,row,false);top+=row;
 if(b.levelUp){heroGains(b,left,top,span,roomy);top+=heroH}
 rewardRow(b,left,top,span,row,true);top+=row;
 if(b.dogLevelUp){mid(dogGains(b.oldDogLv),W/2,top+(roomy?3:1),MINT);top+=dogH}
 for(const m of learned){
  const line=m.owner+' learned '+m.name+'!';
  const bold=measure(line,1,1)+27<=span?1:0;
  const tx=round((W-measure(line,1,bold)-22)/2);
  cut(left,top,span,gap-1,m.dog?'#254862':'#473b61',3);
  moveIcon(m.name,tx,top+floor((gap-16)/2));
  label(line,tx+22,top+floor((gap-8)/2),m.dog?ICE:GOLD,1,bold);
  top+=gap
 }
 summary.forEach((line,i)=>mid(line,W/2,top+5+i*spacing,i?b.guideLine?MINT:FADE:ICE,1,!i&&measure(line,1,1)<=span?1:0));
 choice('Continue',x+floor((w-140)/2),y+h-footer+3,140,25,0,finishBattle,true)
}
