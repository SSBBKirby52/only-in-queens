'use strict';
function bestiaryButton(x,y,w,h){
 const {beaten}=guideProgress();
 inputList.push(openBestiary);
 choice('Bestiary '+beaten.size+'/'+guideTotal,x,y,w,h,9,openBestiary)
}
function bestiarySprite(kind,x,y,z,known){
 if(!known){
  oval(x,y-12*z,9*z,11*z,'#1d2444');
  mid('?',x,y-17*z,FADE,max(1,round(z)),1);
  return
 }
 if(kind==='tug'){
  drawTug(x,y-2,min(1.1,z*.52),'haunt',titleMotion.matches?0:time);
  return
 }
 const boss=['train','osprey','king','kraken','carousel','headliner','hellgate','unisphere'].includes(kind);
 enemySprite(kind,x,y,boss?z*.72:z,false,0,false)
}
function bestiaryView(){
 const {beaten,seen}=guideProgress();
 const ch=guideChapters[bestiaryTab],kinds=ch.kinds;
 if(selected>=kinds.length)selected=0;
 const {x,y,w,h}=modal('Bestiary   /   '+beaten.size+' of '+guideTotal+' beaten',374,284);
 const l=x+11,span=w-22,ty=y+30,th=18,tw=floor((span+3)/guideChapters.length);
 guideChapters.forEach((c,i)=>{
  const bx=l+i*tw,on=i===bestiaryTab;
  const cleared=c.kinds.every(k=>beaten.has(k));
  const hot=button(bx,ty,tw-3,th,()=>setBestiaryTab(i),c.title);
  cut(bx,ty,tw-3,th,on?'#255f78':hot?EDGE:'#313e63',2);
  if(on)box(bx+2,ty+th-2,tw-7,2,cleared?MINT:ICE);
  const tag=c.name.replace('Ch.','C')+(cleared?'*':'');
  mid(tag,bx+floor((tw-3)/2),ty+floor((th-7)/2),on?MILK:cleared?MINT:FADE,1,1)
 });
 // Detail card for the currently highlighted enemy.
 const dy=ty+th+5,dh=h<260?86:98;
 const kind=kinds[selected],clear=beaten.has(kind),known=seen.has(kind);
 cut(l,dy,span,dh,'#253054',3);
 frame(l+5,dy+5,72,dh-10,INK,'#1a2342',2);
 crop(l+7,dy+7,68,dh-14,()=>{
  const sy=dy+dh-12;
  oval(l+41,sy-2,22,4,'#0d1229aa');
  bestiarySprite(kind,l+41,sy,1.2,known)
 });
 const tx=l+84,end=l+span-8;
 const [name,hp,pow,xp,cash,intro]=bestiary[kind];
 const [where,weak,tip]=guideMeta[kind]||[ch.title,'',''];
 label(known?name:'???',tx,dy+7,clear?MINT:known?GOLD:FADE,1,1);
 label(clear?'Beaten':known?'Seen':'Unseen',end,dy+7,clear?MINT:known?GOLD:FADE,1,1,'right');
 if(known){
  label('HP '+hp+'   POW '+pow+'   SPD '+foeSpeed[kind],tx,dy+21,ICE,1,1);
  label('XP '+xp+'   $'+cash+'   /   '+where,tx,dy+34,GOLD);
  label(weak,tx,dy+47,MINT,1,1);
  const lines=wrap(tip||intro,end-tx);
  lines.slice(0,2).forEach((s,i)=>label(s,tx,dy+60+i*12,MILK))
 }else{
  label('Area   /   '+where,tx,dy+24,ICE);
  paragraph('Encounter this foe in '+ch.title+' to record its stats and weaknesses.',tx,dy+41,end-tx,FADE,12)
 }
 // Grid of chapter entries (clickable & keyboard-navigable).
 const gy=dy+dh+5,by=y+h-28,gh=by-gy-4;
 const perRow=kinds.length<=6?kinds.length:kinds.length<=10?5:7;
 cols=perRow;
 const rows=Math.ceil(kinds.length/perRow);
 const cw=floor((span+2)/perRow),rh=min(48,floor((gh+2)/rows));
 inputList=[];
 kinds.forEach((k,i)=>{
  const bx=l+(i%perRow)*cw,ey=gy+floor(i/perRow)*rh;
  const on=selected===i,kClear=beaten.has(k),kKnown=seen.has(k);
  const run=()=>selectPage(i);
  inputList.push(run);
  const hot=button(bx,ey,cw-2,rh-2,run,kKnown?bestiary[k][0]:'Unknown');
  cut(bx,ey,cw-2,rh-2,on?GOLD:hot?EDGE:kClear?'#2a4a5e':'#2c385a',2);
  if(on)box(bx+2,ey+rh-4,cw-6,2,'#df9144');
  const cx=bx+floor((cw-2)/2),cy=ey+rh-6;
  crop(bx+1,ey+1,cw-4,rh-4,()=>bestiarySprite(k,cx,cy,min(.78,(rh-10)/42),kKnown));
  if(kClear){
   const mx=bx+cw-9,my=ey+3;
   oval(mx+2,my+2,3,3,on?NAVY:'#183344');dot(mx+2,my+2,MINT)
  }
 });
 // Bottom bar with chapter switch + close.
 const prevTab=()=>setBestiaryTab(mod(bestiaryTab-1,guideChapters.length));
 const nextTab=()=>setBestiaryTab(mod(bestiaryTab+1,guideChapters.length));
 const bw=floor((span-8)/3);
 choice('< Prev Ch.',l,by,bw,22,-1,prevTab);
 choice('Next Ch. >',l+bw+4,by,bw,22,-1,nextTab);
 choice('Close',l+(bw+4)*2,by,span-(bw+4)*2,22,-1,closeBestiary)
}
