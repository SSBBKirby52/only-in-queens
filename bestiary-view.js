'use strict';
// Render on the original pixel grid before resizing, so even the smallest
// thumbnail keeps the silhouette of the actual combat sprite.
const guideStamps=new Map(),guideFrame=surface(64,52);
function guideSprite(p,x,y,w,h,large=false){
 if(p.kind==='tug'){
  const z=min(w/91,h/54,large?2.5:1);
  const t=large&&!titleMotion.matches?time:0;
  drawTug(x,y+h/2+22*z+round(sin(t*2)),z,p.seen?'haunt':'hidden',t);
  if(!p.seen&&large)mid('?',x,y+h/2-4,GOLD,1,1);
  return
 }
 const key=p.kind+(p.seen?'':'?');
 const moving=large&&p.seen;
 let sprite=moving?guideFrame:guideStamps.get(key);
 if(moving||!sprite){
  if(!sprite)sprite=surface(64,52);
  on(sprite,()=>{
   if(moving)g.clearRect(0,0,64,52);
   enemySprite(p.kind,32,46,1,false,moving?sin(time*3)*.43:0);
   if(!p.seen){
    g.save();g.globalCompositeOperation='source-in';
    box(0,0,64,52,'#171b39');g.restore()
   }
  });
  if(!moving)guideStamps.set(key,sprite)
 }
 const wide=['king','frank','osprey','squirrel','crab','train','radio','raccoon','fare'].includes(p.kind);
 const zoom=min(w/(wide?61:52),h/(p.kind==='king'?54:p.kind==='train'||p.kind==='osprey'?50:45),large?2.55:1);
 const bounce=moving?round(sin(time*3)*zoom):0;
 const foot=round(y+h/2+zoom*(p.kind==='king'?21:p.kind==='train'||p.kind==='osprey'?20:17))+bounce;
 if(large)oval(x,foot+round(zoom)-bounce,round(19*zoom),round(3*zoom),'#201834a8');
 stamp(sprite,x-32*zoom,foot-46*zoom,zoom);
 if(!p.seen&&large){
  const size=zoom>=1.6?2:1;
  mid('?',x,foot-18*zoom-3*size,GOLD,size,1)
 }
}
const shoreColors=[
 ['#3987bc','#65c8d3','#ffdf9a','#3a6b91','#237c9e','#89ddd7','#52628b'],
 ['#755ba5','#ed7791','#ffc976','#75446d','#735791','#f6a279','#633e62'],
 ['#244174','#826cb1','#f0a3ab','#413669','#404b85','#b586cd','#433359'],
 ['#16305e','#36689a','#73b3bb','#243660','#254675','#6d9aca','#343054']
];
// A tiny view across the bay. No calls to the battle random number generator.
function guideScene(p,x,y,w,h){
 if(storeKinds.includes(p.kind)){
  crop(x,y,w,h,()=>at(x,y,()=>{shopBackdrop(w,h,p.kind==='king');guideSprite(p,round(w/2),4,w-10,h-9,true)}));return
 }
 const refuge=refugeSpecies.includes(p.kind)||channelSpecies.includes(p.kind);
 const n=p.kind==='tug'||p.kind==='train'?3:(p.i+1)%3;
 const [sky,haze,light,far,sea,glint,dock]=shoreColors[n];
 const horizon=round(h*.57),pier=round(h*.82),sun=round(w*(p.i%2?.78:.21));
 cut(x,y,w,h,EDGE,4);
 crop(x+2,y+2,w-4,h-4,()=>at(x,y,()=>{
  box(0,0,w,h,sky);
  for(let j=0;j<9;j++){
   const py=round(horizon*j/9);
   box(0,py,w,horizon-py,haze+['14','19','22','29','32','46','50','6b','84'][j])
  }
  const r=max(6,round(h*.115));
  oval(sun,horizon-r*2,r+3,r+3,'#ffebbc40');oval(sun,horizon-r*2,r,r,n===3?MILK:'#fff0a1');
  for(let j=0;j<5;j++){
   const a=round(mod(time*1.8+j*41+p.i*11,w+44))-30,b=round(h*(.09+(j%3)*.115));
   box(a,b,21+j,2,'#fff6eb65');box(a+5,b-2,10,2,'#fff6eb65')
  }
  if(n>=2)for(let i=0;i<12;i++)dot((i*89+13)%w,4+(i*i*13)%floor(h*.25),MILK);
  box(0,horizon-5,w,6,light);
  for(let i=0;i<w;i+=7){
   const ht=3+mod(i*13+p.i*11,round(h*.13));
   if(refuge){
    oval(i+2,horizon-1,7,ht,far);oval(i+1,horizon-1,6,round(ht*.68),'#2c796e');continue
   }
   box(i,horizon-ht,6,ht,far);
   if(i%3===0){box(i+2,horizon-ht-2,2,2,far);box(i+1,horizon-ht+2,2,1,light)}
  }
  box(0,horizon,w,pier-horizon,sea);box(0,horizon,w,1,glint);
  for(let i=0;i<32;i++){
   const b=mod(i*7+floor(i/4),pier-horizon-1);
   box(mod(i*47+floor(time*3),w),horizon+1+b,2+i%7,1,glint+'95');
   if(i%4===0)box(sun+round(3*sin(i+time))-r/2,horizon+1+b,r,1,light)
  }
  box(0,pier,w,h-pier,dock);box(0,pier,w,2,light);
  for(let i=pier+5;i<h;i+=5)box(0,i,w,1,'#211d4266');
  for(let a of [5,w-12]){
   const py=pier-floor(h*.18);
   box(a,py,7,pier-py+3,INK);box(a+1,py+1,5,pier-py+1,dock);box(a,py+3,7,2,light)
  }
  guideSprite(p,round(w/2),4,w-12,h-9,true)
 }))
}
function bestiaryButton(x,y,w,h){
 const i=inputList.length,go=openBestiary,{seen,beaten}=guideProgress();
 inputList.push(go);
 const hot=button(x,y,w,h,go,'Bestiary (F)'),on=selected===i;
 cut(x,y,w,h,on?GOLD:hot?EDGE:'#304566',3);
 icon(beaten.size===guideTotal?'star':'pin',x+13,y+floor(h/2));
 label('Bestiary'+(touch||w<184?'':' (F)'),x+27,y+floor((h-7)/2),on?NAVY:MILK,1,1);
 const text=beaten.size===guideTotal?'Complete!':seen.size+'/'+guideTotal+(w<195?'':' seen');
 label(text,x+w-9,y+floor((h-7)/2),on?NAVY:MINT,1,1,'right');
 if(w<201)return;
 const bw=min(6,floor((w-174)/guideTotal));if(bw<2)return;
 for(let j=0;j<guideTotal;j++)box(x+111+j*bw,y+floor(h/2)-3,bw-1,6,j<seen.size?(on?NAVY:MINT):on?'#b57645':INK)
}
function guidePortrait(p,x,y,w,h){
 const artW=min(floor(w*.45),w-147),left=x+artW+8,width=w-artW-8;
 guideScene(p,x,y,artW,h);
 const step=(h-15)/4,ty=i=>round(y+4+step*i);
 const color=p.beaten?MINT:p.seen?ICE:FADE;
 const badge=measure(p.status,1,1)+9;
 const number=guideNumber(p.i),detail='No. '+number+'  /  '+p.type;
 label(measure(detail)<=width-badge-5?detail:'#'+number+' / '+p.type,left,ty(0),p.boss?GOLD:ICE);
 cut(x+w-badge,ty(0)-3,badge,14,p.beaten?'#18545b':p.seen?'#294c78':'#374263',2);
 mid(p.status,x+w-badge/2,ty(0),color,1,1);
 fitLabel(p.title,left,ty(1),width,p.seen?MILK:FADE);
 icon('pin',left+6,ty(2)+3);fitLabel(p.place,left+17,ty(2),width-17,GOLD);
 const stats=[['HP',p.hp,MINT],['Power',p.power,ROSE],['Speed',p.speed,ICE]];
 const used=stats.reduce((sum,[key,v])=>sum+measure(key)+measure(p.seen?v:'?',1,1)+4,0);
 const gap=floor((width-used)/2);
 let start=left;
 for(const [labelText,val,c] of stats){
  const v=p.seen?String(val):'?';
  label(labelText,start,ty(3),c);
  label(v,start+measure(labelText)+4,ty(3),MILK,1,1);
  start+=measure(labelText)+measure(v,1,1)+4+gap
 }
 const loot=p.seen?p.xp+' XP'+(width<165?'  ':'     ')+'$'+p.cash:'Rewards unknown';
 label(loot,left,ty(4),p.seen?GOLD:FADE,1,1);
 if(p.seen&&p.extra){
  const extra=p.kind==='tug'&&measure(loot,1,1)+measure(p.extra)+5>width?'+ Collar':p.extra;
  label(extra,x+w,ty(4),FADE,1,0,'right')
 }
}
function guideNotes(p,x,y,w,rh,h){
 const tx=x+53,a=y+floor((rh-7)/2),b=a+rh;
 box(x,y-2,w,1,EDGE);
 if(p.seen){
  label('Threat',x+2,a,ROSE,1,1);
  if(p.special)label(p.special,tx,a,MILK);
  let next=tx+(p.special?measure(p.special)+8:0);
  for(const k of p.effects){
   if(next+12>x+w)break;
   const effect=ailments[k];conditionIcon(k,next,a-1);
   if(!p.special)label(effect.name,next+13,a,effect.color,1,1);
   next+=p.special?14:measure(effect.name,1,1)+26
  }
  label(p.tactic[0],x+2,b,MINT,1,1);
  label(p.tactic[1],tx,b,MILK)
 }else{
  label('Seen',x+2,a,ICE,1,1);label('Meet this foe in battle.',tx,a,MILK);
  label('Beaten',x+2,b,MINT,1,1);label('Win the fight for a checkmark.',tx,b,MILK)
 }
 const top=y+2*rh+2;
 const words=wrap(p.seen?p.note:p.hint,w-43);
 cut(x,top,w,h,'#324167',3);
 puppy(x+17,top+floor(h/2)+10);
 const gap=h>=40?12:10,caption=h>=40;
 const textY=top+floor((h-(words.length-1)*gap-8+(caption?gap:0))/2);
 if(caption)label(p.seen?"Chumley's notes":"Chumley's clue",x+35,textY-gap,GOLD,1,1);
 words.forEach((t,i)=>label(t,x+35,textY+i*gap,MILK))
}
function bestiaryView(){
 const {x,y,w,h}=modal('Bestiary',420,348);
 const done=guide.beaten===guideTotal;
 const count=done?'All '+guideTotal+' beaten!':guide.seen+'/'+guideTotal+' seen   '+guide.beaten+'/'+guideTotal+' beaten';
 label(count,x+w-37,y+12,done?GOLD:MINT,1,measure(count,1,1)<w-120?1:0,'right');
 if(done)icon('star',x+w-measure(count,1,1)-50,y+15);
 const left=x+12,span=w-24,top=y+32;
 cols=Math.ceil(guideTotal/(h>=285?3:2));
 const cw=floor((span+2)/cols),rh=min(48,floor(cw*.85)+7,max(27,floor((h-100)/5)));
 const rows=Math.ceil(guideTotal/cols),gy=y+h-9-rows*rh,room=gy-5-top;
 const noteH=room<148?32:room<190?40:50,lineH=room<148?12:room<190?16:19;
 const infoH=room-noteH-lineH*2-7;
 const active=guide.pages[selected];
 guidePortrait(active,left,top,span,infoH);
 guideNotes(active,left,top+infoH+5,span,lineH,noteH);
 inputList=guide.pages.map((p,i)=>{
  const dx=round((W-cw*cols+2)/2)+i%cols*cw,dy=gy+floor(i/cols)*rh;
  const action=()=>selectPage(i),on=selected===i;
  const hot=button(dx,dy,cw-2,rh-2,action,p.brief);
  const fill=p.seen?(p.boss?'#5e417b':'#2c5a72'):(p.boss?'#4a4167':'#38466a');
  cut(dx,dy,cw-2,rh-2,on?GOLD:hot?FADE:fill,3);
  if(on)cut(dx+2,dy+2,cw-6,rh-6,p.seen?'#9f6346':'#aa7950',2);
  guideSprite(p,dx+floor((cw-2)/2),dy+2,cw-6,rh-7);
  if(p.beaten){
   const a=dx+cw-13,b=dy+rh-12;
   cut(a-1,b-1,10,9,INK,2);
   line(a,b+2,a+2,b+4,MINT,2);line(a+2,b+4,a+6,b,MINT,2)
  }
  return action
 })
}
