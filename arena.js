'use strict';
const foeEffects={
 poison:['Poison','poison'],sleep:['Sleep','sleep'],paralysis:['Paralysis','paralysis'],confusion:['Confused','daze']
};
function effectTags(f,x,w){
 const keys=Object.keys(f.effects);
 if(!keys.length||!f.hp)return;
 const tags=keys.map(k=>foeEffects[k][0]+' '+f.effects[k]);
 const compact=tags.reduce((n,t)=>n+measure(t)+20,0)>w;
 if(compact&&keys.length*25>w){
  const cell=floor(w/keys.length);
  keys.forEach((k,i)=>{const a=x-floor(w/2)+i*cell;cut(a,44,cell-1,14,INK);conditionIcon(foeEffects[k][1],a+floor((cell-10)/2),46)});
  return
 }
 const widths=tags.map(t=>20+measure(compact?t.slice(-1):t));
 let left=x-round(widths.reduce((a,v)=>a+v,0)/2);
 keys.forEach((k,i)=>{
  const iconKey=foeEffects[k][1],c=ailments[iconKey].color;
  cut(left,44,widths[i]-1,14,INK);conditionIcon(iconKey,left+3,46);
  label(compact?f.effects[k]:tags[i],left+14,47,c);left+=widths[i]
 })
}
function effectArtOnFoe(f,x,y,z){
 const t=time+f.slot*.7;
 if(f.effects.poison)for(let i=0;i<4;i++){
  const u=mod(t*.82+.25*i,1),px=x+z*((i%2?1:-1)*13+2*sin(t*5+i)),py=y+z*(8-22*u);
  oval(px,py,max(1,z-1),z,'#a54cc6');box(px-1,py-z,2,2,'#f4c9ff')
 }
 if(f.effects.paralysis)for(let d of [-1,1]){
  const px=x+d*z*15,py=y+z*round(5*sin(9*t+d));
  if(sin(21*t+d)>-.4)poly(GOLD,px,py-5*z,px-3*z,py+z,px,py+z,px-z,py+6*z,px+3*z,py-z,px,py-z)
 }
 if(f.effects.confusion)for(let i=0;i<3;i++){
  const a=t*4+i*2*Math.PI/3;
  shine(x+z*11*cos(a),y+z*(2*sin(a)-13),i?ROSE:GOLD,2)
 }
 if(f.effects.sleep)for(let i=0;i<2;i++){
  const u=mod(t*.78+.5*i,1);
  const px=x+round((9+5*u)*z),py=y-round((7+11*u)*z);
  mid('Z',px+1,py+1,INK,1,1);mid('Z',px,py,ailments.sleep.color,1,1)
 }
}
function foeCard(f,x,w,active,warn){
 const left=x-floor(w/2),c=!f.hp?FADE:active?GOLD:warn?ROSE:MILK;
 panel(left,8,w,34,c,f.hp?PANEL:'#252341');
 const name=(f.kind==='tug'||f.kind==='king'&&f.second)&&warn&&Object.keys(f.effects).length?phaseLabel(battle,f):measure(f.name)<=w-8?f.name:({waffle:'Waffle',broc:'Broc',milk:'Milk',frank:'Frank',snow:'Frost',cobra:'Cobra',buoy:'Buoy',goose:f.name==='Deputy Goose'?'Deputy':'Goose',bass:'Bass',eel:'Eel'})[f.kind]||f.name;
 mid(name,x,15,c,1,measure(name,1,1)<=w-10?1:0);
 if(!f.hp){mid('KO',x,27,FADE,1,1);return}
 const hp=w<88?String(f.hp):f.hp+'/'+f.max,pad=w<88?7:10,right=left+w-pad;
 bar(left+pad,27,w-pad*2-6-measure(hp),f.hp,f.max,'#fb8981','#d34b6e');
 label(hp,right,27,MILK,1,0,'right');
 effectTags(f,x,w)
}
function featureView(b,center,z,y){
 const reel=b.feature,age=time-b.target.hit;
 const side=reel.played%2?1:-1;
 if(reel.played&&age<.29){
  for(let i=0;i<9;i++){
   const angle=i*Math.PI*2/9,radius=z*(6+age*54);
   shine(center(b.target)-side*z*10+radius*cos(angle),y+radius*sin(angle),
    i%2?MILK:reel.played===1?ICE:GOLD,max(1,round(z*1.5*(1-age/.29))))
  }
 }
 const u=1-(b.next-time)/reelFlight;
 if(living(b).length&&reel.played<reel.hits.length&&u>=0){
  const target=reel.targets[reel.played],cx=center(target.hp?target:living(b)[0]);
  const s=max(1,min(round(z*.75),floor(W/99)));
  const start=min((side<0?cx:W-cx)-11*s,70*z+28);
  filmReel(cx+side*(start*(1-u)+10*z*u),y-z*7*sin(Math.PI*u),s,10*u,side)
 }
}
function battleStage(b,bot,midX,first){
 const count=b.foes.length,group=count>1,trio=count===3,train=['train','osprey'].includes(b.kind);
 const small=group&&W<(trio?412:396);
 // Keep a fixed lane per sprite. Target buttons use the living lineup, so
 // defeating the middle enemy never makes the last enemy untargetable.
 const gap=trio?(small?4:10):small?36:24;
 const cw=trio?min(154,floor((W-(small?46:112)-2*gap)/3)):
  group?min(176,floor((W-(small?48:112))/2)):176;
 const origin=midX-(small&&trio?17:0);
 const center=f=>origin+round((f.slot-(count-1)/2)*(cw+gap));
 const aiming=sub==='aim'&&b.phase==='choose',alive=living(b);
 const top=group?59:54;
 const bottom=bot-(group&&activeConditions(b).length?16:0),zone=bottom-top;
 const king=b.kind==='king'||b.kind==='kraken'||b.kind==='carousel'||b.kind==='headliner'||b.kind==='hellgate'||b.kind==='unisphere',tug=b.kind==='tug';
 const hullZoom=min((W-14)/94,(zone-3)/52,6.5);
 const groceryScale=max(1,min((zone-6)/42,(cw-1)/47,4));
 const z=king?max(1,min((zone-5)/49,W/64,6)):group&&(storeKinds.includes(b.kind)||rockKinds.includes(b.kind)||forestKinds.includes(b.kind)||hillsKinds.includes(b.kind)||astoriaKinds.includes(b.kind)||flushingKinds.includes(b.kind))?floor(groceryScale*4)/4:tug?max(1,round(hullZoom)):clamp(floor((zone-4)/(train?45:39)),1,min(5,floor((trio?cw+2:group?cw+10:W-6)/(train?61:47))));
 // Leave the tall crowns, ghost lights and the bobbing groceries below the
 // effect labels even when the available height just fits another zoom step.
 const height=train?43:b.kind==='gull'?40:b.kind==='radio'?39:37;
 const y=round(top+zone/2);
 const by=king?round(y+21*z):tug?round(y+22*hullZoom):min(bottom-2*z,max(y+z*(train?21:17),60+height*z));
 const sparkAge=b.spark?.landed?time-b.target.hit:time-b.next;
 if(b.spark){
  g.save();g.globalAlpha=.45*clamp(1+sparkAge/sparkCharge,0,1)*clamp(1-sparkAge/.55,0,1);
  box(0,0,W,bot,'#080c38');g.restore()
 }
 const split=aiming&&selected===alive.length&&movieSkill(b.aim.cmd);
 const targetOn=f=>aiming?(split?alive.slice(0,b.aim.cmd==='Triple Feature'?3:2).includes(f):alive[selected]===f):
  b.phase==='dimitri'?b.gale?.targets.includes(f):b.phase==='anna'?b.sound?.targets.includes(f):b.phase==='nick'?b.ice?.targets.includes(f):b.phase==='rosa'?b.fire?.targets.includes(f):b.phase==='pup'?['Big Bark','Intimidating Bark','Growl'].includes(b.pet)||b.focus===f:
  b.phase==='hero'?(b.spark?b.spark.targets.includes(f):b.focus===f):b.acting===f;
 crop(0,42,W,bot-42,()=>{
  tacticBackground(b,top,bottom);
  for(const f of b.foes){
   const age=time-f.hit;
   if(!f.hp&&age>=.45)continue;
   const cx=center(f),active=targetOn(f),sleep=f.effects.sleep;
   const lunge=b.acting===f&&b.lunge&&b.phase==='enemy'?max(0,.2-(time-b.actionAt)):0;
   const evasion=clamp(1-(time-(f.dodgeAt??-1))/.47,0,1);
   const slip=round(sin(evasion*Math.PI)*12*z)*(f.slot?-1:1);
   const ax=cx+slip+(age<.3?round(sin(age*86)*5):0);
   const lift=airborne(b,f)?clamp(by-top-38*z,0,round((9+sin(4*time)*2)*z)):0;
   const entry=f.arrival==null?0:round(17*z*clamp(1-(time-f.arrival)*3,0,1));
   const ay=by-lift+entry+round(sin(time*(sleep?1.5:3.7)+f.slot)*2)+round(lunge*30)+(sleep?2:0);
   if(!f.hp){g.save();g.globalAlpha=clamp(1-age/.45,0,1)}
   if(!tug)oval(cx,by-2,18*z,3*z,active?'#f7ae34':'#16173565');
   if(!tug)oval(cx,by-2,16*z,2*z,active?'#764d57':'#1f153670');
   if(evasion)for(let i=0;i<3;i++)box(cx+slip/2-6*z,ay-(11+5*i)*z,12*z,1,ICE);
   const dive=f.kind==='osprey'?clamp((time-(b.diveAt??-2))/.54,0,1):0;
   if(dive>0&&dive<1)for(const side of [-1,1])for(let i=0;i<6;i++){
    const dx=side*(21+3*i)*z,dy=mod(round(dive*100)+i*9,51);
    line(ax+dx,ay-dy*z,ax+dx-side*4*z,ay-(dy-9)*z,'#e3ffffab',z)
   }
   if(tug)tugStage(b,f,ax,ay,hullZoom,top,bottom,age);
   else enemySprite(f.kind,ax,ay-round(sin(dive*Math.PI*2)*4*z),z,!b.spark&&age<.26,0,trainCharged(f)||!!f.tailwind||king&&f.second);
   if(f.hp)tacticArt(b,f,cx,ay,by,z,cw);
   if(evasion)mid(f.kind==='osprey'?'Miss!':'Dodge!',cx,top+6,GOLD,1,1);
   if(f.hp)effectArtOnFoe(f,ax,ay-15*z,z);
   else g.restore();
   if(aiming&&active){
    const px=cx-min(floor(cw/2)-4,19*z+7)+round(2*sin(8*time));
    poly(INK,px-5,y-8,px+4,y,px-5,y+8);
    poly(GOLD,px-4,y-5,px+2,y,px-4,y+5)
   }
  }
  if(b.phase==='enemy'&&b.foeCrit&&b.lunge){
   const x=center(b.acting);
   cut(x-35,58,70,15,'#88204a',3);mid('CRITICAL!',x,62,GOLD,1,1)
  }
  if(b.pet)dogMoveArt(b,center,bottom,by,z);
  if(b.phase==='dimitri'&&b.dimitriCmd)dimitriArt(b,center,bottom,y,z);
  if(b.phase==='anna'&&b.annaCmd)annaArt(b,center,bottom,y,z);
  if(b.phase==='nick'&&b.iceCmd)iceArt(b,center,bottom,y,z);
  if(b.phase==='enemy'&&b.trick==='orbit')unisphereEffect(b,center(b.acting),y,bottom);
  if(b.phase==='enemy'&&b.trick==='surge')hellGateEffect(b,center(b.acting),y,bottom);
  if(b.phase==='enemy'&&b.trick==='feedback')headlinerEffect(b,center(b.acting),y,bottom);
  if(b.phase==='enemy'&&b.trick==='spin')carouselEffect(b,center(b.acting),y,bottom);
  if(b.phase==='enemy'&&b.trick==='tide')tideEffect(b,center(b.acting),y,bottom);
  if(b.phase==='enemy'&&['scan','syrup'].includes(b.trick))groceryEffect(b,center(b.acting),y,bottom);
  if(b.phase==='rosa'&&b.fireCmd)fireArt(b,center,bottom,y,z);
  if(b.feature)featureView(b,center,z,y);
  if(b.spark){
   for(const f of b.spark.targets){
    const px=center(f),py=round(top+zone*.59);
    labLightning(px,py,z,sparkAge,sparkCharge);
    if(b.spark.cmd==='Lab Spark II'){
     at(px,0,()=>{g.scale(-1,1);g.translate(-px,0);labLightning(px,py,z,sparkAge-.055,sparkCharge)})
    }
   }
   if(b.spark.cmd==='Static Storm')for(let i=0;i<43;i++){
    const dx=mod(i*59-time*98,W),dy=top+mod(i*31+time*210,zone);
    line(dx,dy,dx-4,dy+8,'#a2edff88')
   }
  }
  if(b.finaleAt!=null)finaleBurst(center(b.target),y,z,time-b.finaleAt);
  if(b.weaponHit)weaponBurst(b.weaponHit,center(b.target),y,z,time-b.target.hit);
  for(const f of b.foes){
   const a=time-f.hit;if(a>=.62)continue;
   const fy=max(top+1,round(by-22*z-a*43));
   const side=b.feature?(b.feature.played%2?-1:1):group&&f.slot?-1:1;
   const fx=center(f)+side*min(max(0,floor((cw-measure(f.damage,2,2))/2)-2),(b.spark||b.feature?24:15)*z);
   for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[1,2]])mid(f.damage,fx+dx,fy+dy,INK,2,2);
   mid(f.damage,fx,fy,b.phase==='poison'?ailments.poison.color:b.critical&&(b.phase==='hero'||b.phase==='rosa'||b.phase==='nick'||b.phase==='anna'||b.phase==='dimitri')?GOLD:MILK,2,2)
  }
 });
 for(const f of b.foes){
  const x=center(f);
  if(aiming&&f.hp){
   const left=f.slot?round(x-(cw+gap)/2):0,right=f.slot===count-1?W:round(x+(cw+gap)/2);
   button(left,6,right-left,bot-6,inputList[alive.indexOf(f)],f.name)
  }
  const warn=b.phase==='choose'&&threatens(b,f);
  foeCard(f,x,cw,targetOn(f),warn);
  const phaseShown=!group&&f.boss&&drawPhaseLabel(b,f,x);
  if(!phaseShown&&b.phase==='choose'&&f.hp&&!b.opening&&!Object.keys(f.effects).length){
   const aim=enemyAim(b,f);
   const message=(warn?(f.kind==='osprey'?'Dive':'Big hit'):f.tailwind?'Tailwind':'Aim')+' > '+aim;
   const label=f.chill&&!warn?'Chill '+f.chill:calling(b,f)?'Backup!':willSolo(b,f)?'Solo!':null;
   const line=label||(measure(message)+12<=cw?message:(warn?'! > ':'> ')+aim),span=measure(line)+12;
   cut(x-floor(span/2),43,span,13,INK);
   mid(line,x,46,label?GOLD:warn?ROSE:aim==='Chumley'?ICE:aim==='Dimitri'?'#52e0a8':aim==='Anna'?'#ff88b0':aim==='Rosa'?'#ffad75':MILK)
  }
 }
 if(b.phase==='choose'&&(b.growl||b.grumpy)){
  let left=7;
  for(const [cmd,turns] of [['Growl',b.growl],['Grumpy Old Man',b.grumpy]])if(turns){
   const cy=group?60:45;
   cut(left,cy,27,18,NAVY,3);moveIcon(cmd,left+1,cy+1);label(turns,left+18,cy+5,MILK,1,1);left+=29
  }
 }
 if(!small){
  const edge=center(b.foes[0])-floor(cw/2),ow=min(63,edge-9),ox=edge-4-ow,orderX=ox+round(ow/2);
  panel(ox,8,ow,34,first?ROSE:MINT);
  mid(first?'Foe':'You',orderX,15,first?ROSE:MINT,1,1);mid('first',orderX,27,MILK)
 }
 iconButton(P.mute?'muted':'sound',small&&!trio?midX-14:W-36,8,soundToggle,'Sound');
 if(group){
  const list=activeConditions(b);
  if(list.length){
   let x=6;
   for(const k of list){
    const name=ailments[k].name+(k==='sleep'?' '+b.sleep:'');
    const w=measure(name)+19;
    cut(x,bot-16,w,14,INK);conditionIcon(k,x+3,bot-14);label(name,x+14,bot-13,ailments[k].color);x+=w+1
   }
  }
 }else battleConditions(b,bot)
}
