'use strict';
// Battle effects are clock-driven. Drawing a frame never rolls combat RNG.
function staffNote(x,y,s,color){
 box(x,y,2*s,6*s,color);box(x,y,4*s,s,color);box(x+3*s,y+s,2*s,s,color);
 oval(x-s,y+6*s,2*s,s,color)
}
function phaseLabel(b,f){
 if(b.phase==='shift')return 'PHASE 2';
 if(b.phase!=='choose'||b.opening)return '';
 const aim=enemyAim(b,f);
 if(f.kind==='unisphere'&&unisphereDue(b))return 'Planetary Convergence > All   /   Gale or Riff!';
 if(f.kind==='hellgate'&&hellGateDue(b))return 'Hell Gate Surge > All   /   Gale Counter!';
 if(f.kind==='headliner'&&headlinerDue(b))return 'Stadium Feedback > All   /   Riff Break!';
 if(f.kind==='carousel'&&carouselDue(b))return 'Merry-Go-Roundhouse > All   /   Riff Break!';
 if(f.kind==='kraken'&&tideDue(b))return 'Tidal Surge > All   /   Ice Lock!';
 if(f.kind==='king'&&scanDue(b))return 'Red Scan > All   /   Ice Lock!';
 if(airborne(b,f))return (threatens(b,f)?'Airborne / Dive':'Airborne')+' > '+aim;
 if(f.kind==='tug'&&threatens(b,f))return f.second?'Ghost Wake > All':'Anchor Drop > '+aim;
 if(!f.second)return '';
 if(threatens(b,f)){
  if(trainCharged(f))return 'Express Rush > '+(P.hp&&pup().hp?'Both':P.hp?'Brendan':'Chumley');
  return phaseData[f.boss].move+' > '+aim
 }
 return phaseData[f.boss].title+' > '+aim
}
function drawPhaseLabel(b,f,x){
 if(!f.hp||!f.boss||Object.keys(f.effects).length)return;
 const text=phaseLabel(b,f);if(!text)return;
 const w=measure(text,1,1)+14,c=threatens(b,f)?ROSE:airborne(b,f)?ICE:GOLD;
 cut(x-floor(w/2),43,w,14,INK,3);
 mid(text,x,46,c,1,1);return true
}
function tacticBackground(b,top,bottom){
 const shift=b.phase==='shift',express=b.trick==='express';
 if(!shift&&!express)return;
 const age=time-(express?b.specialAt:b.shiftAt),span=bottom-top;
 const train=b.acting.kind==='train';
 const c=train?GOLD:b.acting.kind==='radio'?MINT:ICE;
 g.save();g.globalAlpha=clamp(min(1,(express?1.12:1.95)-age)*1.7,0,1);
 for(let i=0;i<28;i++){
  const u=mod(i*57+age*(express?680:240),W+98)-50;
  const v=top+mod(i*19+4,span);
  const len=12+i*7%44;
  if(train)box(u,v,len,1+i%3,i%2?'#fff5bc8c':'#ff6757a3');
  else{
   const a=Math.PI*2*i/28,d=mod(77*age+i*13,145),x=W/2,y=top+span/2;
   line(x+d*cos(a),y+d*sin(a),x+(d+len)*cos(a),y+(d+len)*sin(a),i%2?c:'#fff5bc76')
  }
 }
 g.restore()
}
function tacticArt(b,f,x,ay,by,z,cw){
 const wave=noWake(b),solo=boosted(b,f),s=min(z,2);
 if(wave){
  // Cyan ripples connect every protected foe to the buoy.
  const left=x-floor(cw*.41),width=floor(cw*.82);
  for(let i=0;i<width;i+=3){
   const dy=2*sin(time*6+(i+left)*.22);
   box(left+i,by+dy,3,1,ICE);box(left+i,by+dy+2,3,1,'#3885d8')
  }
  if(f.kind==='buoy'){
   const bx=x+min(floor(cw/2)-9,18*z),y=ay-20*z;
   poly(INK,bx-7,y-6,bx+7,y-6,bx+7,y+2,bx,y+9,bx-7,y+2);
   poly(ICE,bx-6,y-5,bx+6,y-5,bx+6,y+2,bx,y+7,bx-6,y+2);
   poly('#245b9c',bx-4,y-3,bx+4,y-3,bx+4,y+1,bx,y+5,bx-4,y+1);
   for(let j=-4;j<4;j++)box(bx+j,y+sin(j+time*4),1,1,MILK)
  }
 }
 if(solo||b.trick==='solo'&&f===b.acting){
  for(let j=0;j<2;j++){
   const pos=mod(time*.95+j*.5,1);
   const a=x+(j?1:-1)*(min(19*z,cw*.38)+sin(pos*7)*3),v=ay-(10+17*pos)*z;
   staffNote(a+1,v+1,s,INK);staffNote(a,v,s,j?GOLD:'#ff9fdf')
  }
 }
 if(airborne(b,f)){
  for(let j=-2;j<=2;j++){
   const a=x+j*z*6,v=by-mod(time*18+j*4,7*z);
   box(a,v,1,3*z,ICE)
  }
 }
 if(f.second&&f.kind==='crab'){
  for(const d of [-1,1])for(let j=0;j<3;j++){
   const age=mod(time*1.6+j*.33,1),a=x+d*z*(20+3*sin(age*3.14));
   box(a,ay-(8+j*7)*z,z,5*z,ICE)
  }
 }
 if(f!==b.acting||!b.trick)return;
 const age=time-b.specialAt;
 if(b.trick==='drain')for(let i=0;i<7;i++){
  const u=clamp(age*1.5-i*.07,0,1);
  if(u>0&&u<1)shine(x+sin(i*3+u*7)*14*z,by-u*23*z,'#80f6ff',3)
 }
 if(b.trick==='theft'||b.trick==='call'){
  const u=clamp(age*4,0,1),text=b.trick==='call'?'HONK!':'SNAG!';
  const a=x+min(cw*.25,24*z),v=ay-23*z-u*5;
  cut(a-23,v-2,46,13,INK);mid(text,a,v+1,GOLD,1,1)
 }
}
