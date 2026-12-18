'use strict';
// All scales, including the guide thumbnail, share a native pixel drawing.
// The origin is the waterline amidships. No visual effect rolls a combat die.
const tugFrame=surface(96,60);
function tugAnchor(x,y,c){
 at(x,y,()=>{
  oval(0,-10,3,3,INK);oval(0,-10,2,2,c);oval(0,-10,1,1,INK);
  box(-2,-8,5,11,INK);box(-1,-8,2,10,c);
  frame(-5,-7,11,4,INK,c);
  for(const d of [-1,1]){
   poly(INK,0,1,d*5,-2,d*4,-3,d*9,-5,d*8,1,d*7,0,d*2,4,0,5);
   poly(c,0,1,d*6,-2,d*5,-3,d*8,-4,d*7,-1,d*2,3,0,4)
  }
  box(-3,-6,4,1,MILK);box(-1,-3,1,4,MILK)
 })
}
function tugPixels(t,form){
 const storm=form==='storm',calm=form==='calm',hull=calm?'#168298':storm?'#993466':'#c7394b';
 const edge=storm?'#ff4361':'#ff7048',rim=storm?'#ffbc48':'#ffdf89';
 const ghost=storm?'#ff9050':'#3bfbda',core=storm?'#fff596':'#dcffec',midTone=storm?'#ff4665':'#18b5ce';
 const black='#11152c',blue='#213154',iron='#516086';
 // Stacks and the two independent plumes.
 for(const [x,y] of [[26,-33],[14,-37]]){
  if(calm){
   for(let i=0;i<3;i++){
    const a=mod(t*.85+i/3,1);
    oval(x+round(a*7),y-2-round(a*10),2+floor(2*a),2,'#fff2d28c')
   }
  }else{
   for(let i=0;i<13;i++){
    const wave=sin(t*5+i*.46+x);
    const v=y-i+1,u=x+round(i*.65+wave*i*.26),r=round((13-i)*.42);
    box(u-r-2,v,2*r+4,1,storm?'#9b235d':'#24538d');
    box(u-r,v,2*r+1,1,midTone);
    if(i<11)box(u-r,v,1+r,1,ghost);
    if(i<6)box(u-r+1,v,r-1,1,core)
   }
   for(let i=0;i<5;i++){
    const a=mod(t*1.1+i/5+x*.53,1),dx=6+9*a+2*sin(t*6+i);
    box(x+dx,y-3-a*10,1+(i%2),2,ghost)
   }
  }
  frame(x-4,y,10,-y-13,black,blue);box(x-3,y+1,2,-y-16,iron);
  frame(x-5,y-1,12,4,black,'#71829c');box(x-3,y,4,1,MILK);
  box(x-3,y+4,8,5,'#bf2a40');box(x-3,y+4,4,4,edge);
  box(x-3,y+5,8,2,rim);box(x-2,y+5,2,2,MILK)
 }
 // The wheelhouse bell, pennant and foghorn.
 frame(-12,-47,3,18,black,'#ffa34a');
 const sway=round(1.5*sin(5*t));
 poly(black,-10,-46,-4,-47,4,-45+sway,1,-43,4,-40+sway,-5,-41,-10,-40);
 poly(calm?GOLD:edge,-10,-45,-4,-46,2,-44+sway,-1,-43,2,-41+sway,-5,-42,-10,-41);
 box(-7,-45,3,3,MILK);dot(-6,-44,black);
 frame(-21,-41,6,7,black,GOLD);box(-20,-40,4,1,MILK);box(-22,-37,8,2,black);
 frame(-29,-33,10,5,black,GOLD);frame(-33,-35,6,9,black,'#de6639');box(-32,-34,2,7,rim);
 // Railings and the off-white cabin below the wheelhouse.
 for(const d of [-1,1]){
  const a=d===1?6:-36;
  for(let i=0;i<4;i++)frame(a+6*i,-22,3,10,black,iron);
  box(a-1,-24,23,3,black);box(a,-23,21,1,'#cdd6dd')
 }
 cut(-27,-26,51,17,black,3);box(-25,-24,47,12,'#ca8663');
 box(-25,-24,36,9,'#ffcf8b');box(-23,-21,22,6,'#ffe5a9');
 for(let i=0;i<4;i++){
  const a=2+i*5;
  frame(a,-23,4,6,blue,calm?'#83dcec':ghost);box(a+1,-22,2,1,MILK)
 }
 cut(-26,-36,33,16,black,3);cut(-24,-34,29,13,'#fff1b6',2);
 box(-22,-33,25,10,blue);box(-21,-32,23,8,black);
 cut(-28,-38,37,6,black,2);box(-26,-37,33,2,edge);box(-25,-37,24,1,rim);
 box(-26,-22,33,2,black);box(-24,-21,28,1,'#d28553');
 if(calm){
  for(let a=-21;a<2;a+=6){
   box(a,-32,5,8,'#3a94b6');box(a,-32,5,3,'#85ede7');line(a,-29,a+2,-31,MILK)
  }
 }else{
  // A spectral eye stares out of the otherwise empty windows.
  const eye=-10+round(2*sin(t*1.9)),blink=mod(t,4.7)>4.56;
  for(const d of [-1,1]){
   for(let j=0;j<3;j++){
    const px=-10+d*(8+2*j);
    box(px,-32+j,1,8-2*j,midTone)
   }
  }
  if(blink)box(-17,-29,15,2,ghost);
  else{
   oval(-10,-28,8,6,black);oval(-10,-28,7,5,midTone);oval(-10,-28,6,5,ghost);
   oval(eye,-28,4,4,core);oval(eye,-28,2,4,black);dot(eye,-29,storm?ROSE:'#45ffea');
   box(eye-2,-31,2,2,MILK)
  }
  if(storm)for(const d of [-1,1]){
   // At full steam the skylights burst open.
   const x=-10+d*14;
   poly(black,x,-35,x+d*3,-38,x+d*7,-45,x+d*6,-36,x+d*4,-32);
   poly(ghost,x+d,-35,x+d*5,-41,x+d*5,-36,x+d*3,-34)
  }
 }
 // Raked bow, raised stern, boot stripe and riveted belly.
 poly(black,-43,-20,-31,-20,-23,-16,22,-16,26,-19,40,-19,40,-10,35,-3,22,1,-28,1,-37,-6);
 poly(hull,-41,-18,-31,-18,-23,-14,23,-14,27,-17,38,-17,38,-10,33,-4,21,-1,-28,-1,-35,-7);
 poly(edge,-40,-17,-32,-17,-23,-13,22,-13,27,-16,38,-16,37,-14,21,-10,-31,-10,-36,-12);
 poly(blue,-35,-8,-22,-6,34,-8,30,-4,20,-1,-26,-1);
 box(-24,-3,44,2,calm?'#3ac4d2':'#a33959');
 for(let i=0;i<20;i++)dot(-22+3*i,-6,iron);
 line(-41,-18,-31,-18,rim);line(-31,-18,-23,-14,rim);box(-23,-14,46,1,rim);line(23,-14,27,-17,rim);box(27,-17,11,1,rim);
 if(!calm){
  poly(black,-39,-16,-30,-13,-22,-11,-8,-12,-2,-13,-7,-7,-15,-4,-25,-4,-34,-8);
  for(let j=0;j<6;j++){
   const px=-35+j*5,py=[-13,-11,-10,-10,-10,-11][j];
   poly(core,px,py,px+4,py+1,px+2,py+3+(j%2));
   if(j>0)poly(ghost,px+1,-6,px+3,-9+j%2,px+4,-6)
  }
 }else{
  for(let x=-29;x<=-6;x+=7){oval(x,-11,2,2,black);box(x-1,-12,2,2,MILK)}
 }
 // Hanging tire fenders, anchor and running lights.
 for(let x of [5,17,29]){
  const v=x===29?-11:-8;
  box(x-1,v-8,3,7,black);box(x,v-7,1,6,'#c6b6ad');
  oval(x,v,5,5,black);oval(x,v,4,4,iron);oval(x+1,v+1,4,4,blue);oval(x,v,2,2,black);
  box(x-2,v-4,3,1,'#b2b0bc');dot(x,v,edge)
 }
 if(!calm){
  for(let i=0;i<4;i++)frame(-36-i%2,-21+i*2,4,4,black,'#829dc5');
  // Hanging anchor stamped in whole pixels even on small screens.
  box(-39,-15,5,12,black);frame(-42,-14,11,4,black,'#79a3c2');
  box(-38,-14,2,12,'#b5ecff');
  for(let d of [-1,1]){
   poly(black,-37,-5,-37+d*7,-10,-37+d*6,-5,-37,-1);
   poly('#79c7dd',-37,-4,-37+d*5,-8,-37+d*4,-5,-37,-2)
  }
 }
 for(const x of [-36,35]){
  const y=x<0?-22:-21;
  frame(x-2,y-1,5,6,black,x<0?'#f03548':'#17cc9a');dot(x-1,y,MILK);
  if(sin(4*t+x)>.5)shine(x,y-1,core,2)
 }
 for(let i=0;i<16;i++){
  const x=-40+i*5,v=round(.7+sin(i*1.7+t*4)*1.3);
  box(x,v,6,2,'#176f9d');box(x+1,v,4,1,i%3?MILK:ICE);
  if(i<4||i>11)box(x-2,v-1-abs(i-8)%4,4,1,calm?MILK:ghost)
 }
}
function drawTug(x,y,z,form,t,flash=false){
 on(tugFrame,()=>{
  g.clearRect(0,0,96,60);
  at(48,52,()=>tugPixels(t,form));
  if(form==='hidden'||flash){
   g.save();g.globalCompositeOperation='source-in';box(0,0,96,60,form==='hidden'?'#171b39':'#ffefc3aa');g.restore()
  }
 });
 stamp(tugFrame,x-48*z,y-52*z,z)
}
foeArt.tug=(t,stride,charged)=>drawTug(0,0,1,charged?'storm':'haunt',t);
function southPier(t){
 const clear=won('tug');
 const x=1474+round(sin(1.3*t)*2),y=5901+round(2*sin(t*2)),z=clear?1.13:1.54;
 for(let j=0;j<12;j++){
  const d=round(j*2.6),u=x+sin(t*1.8+j)*7;
  box(u-47+d,y+5+d,94-d*2,2,j%3?'#29386469':'#2486a1');
  box(u-25+d,y+6+d,16,1,j%2?ICE:clear?GOLD:MINT)
 }
 line(1395,5886,x-33*z,y-15*z,INK,2);line(1395,5886,x-33*z,y-15*z,'#f6ca7c');
 drawTug(x,y,z,clear?'calm':'haunt',t);
 const u=jettyBell.x,v=jettyBell.y;
 at(u,v,()=>{
  oval(1,1,14,3,SH);
  for(const dx of [-12,9]){frame(dx,-27,5,31,INK,'#b26342');box(dx+1,-25,1,27,'#fcbf77')}
  frame(-15,-30,32,6,INK,'#a25347');box(-14,-29,30,1,'#fec181');box(-1,-25,4,6,INK);
  oval(0,-9,3,3,INK);oval(0,-9,2,2,GOLD);
  cut(-6,-22,13,13,INK,4);cut(-5,-21,11,11,'#d68335',3);
  box(-4,-18,6,8,GOLD);frame(-8,-13,17,5,INK,GOLD);box(-3,-18,2,4,MILK);
  if(!clear&&sin(3*t)>.15)shine(6,-20,MILK,3);
  if(mode==='world'&&(!clear||dist(P,jettyBell)<55))balloon(0,-36,clear?'*':'!',!clear)
 })
}

// The waterline is based on the exposed battle area, not the full screen.
// A different sky and reflected window lights announce the second phase.
function ghostBay(w,h,t,mood,moonX=.17,view=h){
 const dawn=mood==='dawn',storm=mood==='storm';
 const sky=dawn?['#6364af','#c584b2','#f6a785','#ffcf90','#ffecaf']:
  storm?['#1a103d','#482465','#822e79','#c74168','#fc8364']:
  ['#131335','#272063','#504899','#3b91ab','#72e2c2'];
 const water=dawn?'#486ba3':storm?'#2c194a':'#142655';
 const wave=dawn?'#74b7d0':storm?'#7b3875':'#257798';
 const reflection=dawn?'#ffcf92':storm?'#ff8675':'#78deeb';
 const tall=view<h&&view>w*.88;
 const horizon=round(view*(tall?.6:.71)),r=max(9,min(round(view*.116),round(w*.084))),s=round(w*moonX);
 const moonY=round(view*(view===h?.29:tall?.27:.48));
 for(let i=0;i<28;i++){
  const p=i/27*(sky.length-1),a=sky[floor(p)],b=sky[min(sky.length-1,1+floor(p))];
  const c=[1,3,5].map(n=>round(parseInt(a.slice(n,n+2),16)*(1-p%1)+parseInt(b.slice(n,n+2),16)*(p%1)));
  box(0,i*horizon/28,w,Math.ceil(horizon/28)+1,'rgb('+c.join(',')+')')
 }
 if(!dawn)for(let i=0;i<67;i++){
  const x=mod(i*87+i*i*23,w),y=mod(i*793,horizon);
  if(sin(2*t+i*3)>.93)shine(x,y,MILK,1);else dot(x,y,i%3?'#827bd3':'#f4defa')
 }
 for(const n of [6,3])oval(s,moonY,r+n,r+n,'#fff6d317');
 oval(s,moonY,r,r,storm?'#ffbbb1':dawn?'#fff4c0':'#adfcf4');
 oval(s-1,moonY-2,r-2,r-2,storm?'#ffdab6':'#f1ffe1');
 for(let i=0;i<11;i++){
  const x=mod(853*i+t*(storm?10:3)+i*i*5,w+97)-50,v=round(horizon*.36)+mod(i*47,round(.49*horizon));
  const c=storm?'#63226089':dawn?'#ffdeb688':'#9e8fda69';
  box(x-28,v,55,2,c);box(x-14,v-2,26,2,c);box(x+11,v+3,24,1,c)
 }
 // Stilt houses, illuminated windows and the long rail trestle.
 box(0,horizon,w,h-horizon,water);
 const far=dawn?'#9d5e82':storm?'#551d52':'#344076',near=dawn?'#553f70':'#141936';
 const floorY=horizon+4;
 for(let i=0;i<w;i+=9){
  const dy=3+floor(4*(1+sin(i*1.4)))+(i%4===0?6:0);
  box(i,horizon-dy,10,dy,far)
 }
 const step=view>165?35:24;
 for(let i=0;i<w+step;i+=step){
  const ht=5+mod(i*7,9),roof=horizon-ht;
  if(i<w*.29||i>w*.79){
   box(i,roof,step-4,ht,near);
   poly(near,i-2,roof,i+floor(step*.44),roof-7,i+step-3,roof);
   if(i%3)box(i+3,roof-7,2,6,near);
   for(let j=5;j<step-7;j+=7){
    const glow=(i+j)%4!==1;
    box(i+j,roof+2,4,3,glow?'#ffd477':'#47709c');
    if(glow){
     box(i+j+2,roof+2,1,3,'#d57d67');
     for(let n=0;n<4;n++)box(i+j+3*sin(t*3+i+n),floorY+3*n,5-n,1,'#ffae6e99')
    }
   }
  }else{
   box(i,horizon-5,step+1,3,near);box(i+4,horizon-4,3,12,near);
   box(i+8,horizon-10,1,5,near);box(i+7,horizon-11,3,1,rimLight(i))
  }
  box(i,horizon-1,step,2,near);box(i+3,horizon,3,7,near);box(i+step-9,horizon,3,7,near)
 }
 function rimLight(i){return (floor(i/step)%2?MILK:ROSE)}
 for(let i=0;i<round(w*.41);i++){
  const v=mod(i*37+i*i*11,floor(view-horizon)+12);
  const x=mod(77*i+i*i*31+3*sin(t*2+i),w);
  box(x,horizon+2+v,4+mod(i*7,15),1,i%5===0?reflection:wave)
 }
 for(let i=0;i<view-horizon;i+=3){
  const x=s+sin(t*1.7+i*9)*r*.42;
  box(x-r*.55,horizon+i+2,r*(1+sin(t*2+i)*.5),1,reflection)
 }
 if(storm)for(let i=0;i<50;i++){
  const x=mod(w+i*i*13-t*87,w),y=mod(i*43+t*157,view);
  line(x,y,x-3,y+5,'#f1bce961')
 }
}
function tugStage(b,f,x,y,z,top,bottom,age){
 const t=titleMotion.matches?0:time,storm=f.second,hot=b.phase==='choose'&&threatens(b,f);
 const u=clamp((time-(b.specialAt??-2))/1.25,0,1);
 const hue=storm?'#ff7652':'#52ffe3',water=storm?'#713d87':'#19628b';
 const shift=b.phase==='shift'?max(0,1-(time-b.shiftAt)/1.2):0;
 if(shift>0)for(const d of [-1,1])for(let i=0;i<13;i++){
  const a=i*.13,v=(1-shift)*(bottom-top)*.75;
  const px=x+d*(19*z+v*cos(a)),py=y-19*z-v*sin(a);
  box(px,py,max(1,z),max(1,z),i%3?GOLD:MILK)
 }
 // The wake crests on both sides before the whistle, then races in.
 const swell=b.trick==='wake'?sin(u*Math.PI):hot&&storm?.27:0;
 const back=y-2*z;
 if(swell)for(let j=0;j<W;j+=3){
  const band=.28+.72*abs(j-W/2)/(W/2);
  const v=back-swell*(bottom-top)*band*(.63+.15*cos(j*.095+t*4)+.08*cos(j*.22-t*5));
  box(j,v,3,max(0,back-v+2),water);
  box(j,v,3,3,ICE);box(j,v,3,1,MILK);
  if(j%9===0)box(j,v+6,6,1,'#a575c8')
 }
 // Keep the bow and its reflection connected when playing in portrait.
 if(bottom>y+5*z)for(let j=1;j<(bottom-y)/2;j++){
  const k=j*2+z*2,span=max(2,round(z*33-k*.58));
  if(y+k>=bottom)break;
  const u=x+round(sin(j*2+t*3)*z*1.7);
  box(u-span,y+k,2*span,1,'#371c4eab');
  if(j%3)box(u-span+mod(j*29,span*2),y+k,6+j%8,1,j%5?hue:'#ffc77c')
 }
 const bow=b.trick==='wake'?round(sin(u*2*Math.PI)*2*z):0;
 drawTug(x,y+bow,z,storm?'storm':'haunt',t,age<.13);
 if(hot&&storm||b.trick==='echo'){
  for(let i=0;i<3;i++){
   const d=mod(t*1.85+i/3,1);
   const a=x-(34+11*d)*z,v=y-31*z;
   for(let j=-7;j<=7;j++){
    const dx=abs(j*j)/12;
    box(a+dx*z,v+j*(.5+d)*z,z*.9,(1+d)*z,b.trick==='echo'?GOLD:ICE)
   }
  }
 }
 if(b.trick==='anchor'||hot&&!storm){
  const p=b.trick==='anchor'?clamp(u*3.5,0,1):0;
  const a=x+min(W*.4,41*z),v=round(y-(26-21*p)*z);
  if(u<.74||hot){
   for(let j=top-9;j<v-10*z;j+=4*z)frame(a-z,j,3*z,5*z,INK,'#b5bfd9',max(1,round(z*.7)));
   at(a,v,()=>{g.scale(z,z);tugAnchor(0,0,p?GOLD:ICE)})
  }
  if(p===1)for(let i=0;i<26;i++){
   const life=clamp((u-.26)*1.65,0,1);
   const bx=a+sin(i*17)*life*z*29,dy=-sin(life*Math.PI)*(3+i%14);
   box(bx,v+z*(4+dy),z,2*z,i%3?ICE:MILK)
  }
 }
 if(b.trick==='wake')for(let j=0;j<W;j+=3){
  const v=bottom-(bottom-top)*swell*(.46+.12*cos(j*.072-t*6)+.05*sin(j*.25+t*7));
  box(j,v,3,bottom-v,'#175592ef');box(j,v,3,3,MILK);box(j,v+3,3,3,ICE);
  if(j%12===0)box(j,v-10*swell,3,3,hue)
 }
 if(b.trick==='echo')for(let i=0;i<3;i++){
  const r=(u*2-i*.3)*W*.33;
  if(r<0||r>W*.35)continue;
  for(let j=0;j<64;j++)box(x+r*cos(j*.1),bottom-r*.7*abs(sin(j*.1)),z,z,GOLD)
 }
}
