'use strict';
// The wordmark uses its own wide, stepped letters so it stays sharp on the game's pixel grid.
const boroughLetters={
 Q:['..######..','.########.','##########','###....###','###....###','###....###','###..#.###','###..#####','#########.','.#########','..####.###'],
 U:['###....###','###....###','###....###','###....###','###....###','###....###','###....###','###....###','##########','.########.','..######..'],
 E:['#########','#########','#########','###......','########.','########.','########.','###......','#########','#########','#########'],
 N:['###....###','####...###','#####..###','#####..###','######.###','##########','###.######','###..#####','###..#####','###...####','###....###'],
 S:['..########','.#########','##########','###.......','########..','.########.','..########','.......###','##########','#########.','########..']
};
function boroughWordmark(rail){
 const sx=min((W-35)/66,rail*.031,6.2),sy=min(sx*1.27,rail*.0265);
 const z=clamp(round(sx*.53),2,3),top=round(min(rail*.21,H*.046+max(0,H-365)*.083));
 const y0=max(38,top+7*z+9),x0=floor((W-66*sx)/2),center=round(W/2),depth=clamp(round(sy),3,6);
 const yTop=y0-7*z-9,span=round(measure('ONLY IN',z,1)/2)+10,ym=yTop+floor(3.5*z);
 for(const side of [-1,1]){
  const wing=min(x0+66*sx-center-span-7,round(sx*12),ym<47?W-center-span-53:W),a=center+side*span;
  for(const [j,c] of ['#ffe17e','#ff8363','#70ebe3'].entries()){
   const y=ym-5+j*5,b=round(wing*(1-.21*j));
   box(side<0?a-b:a,y+2,b,3,'#22184e');box(side<0?a-b:a,y,b,3,c)
  }
  shine(a+side*(wing+8),ym-5,'#ffed9e',4)
 }
 mid('ONLY IN',center,yTop+3,'#251844',z,1);mid('ONLY IN',center,yTop,'#fff6db',z,1);
 let start=0,tiles=[];
 for(const letter of 'QUEENS'){
  const rows=boroughLetters[letter];
  rows.forEach((row,j)=>{
   for(let i=0;i<row.length;i++)if(row[i]==='#'){
    const x=round((start+i)*sx),y=round(j*sy);
    tiles.push({x:x0+x,y:y0+y,w:round((start+i+1)*sx)-x,h:round((j+1)*sy)-y,row:j,
     top:rows[j-1]?.[i]!=='#',left:row[i-1]!=='#',bottom:rows[j+1]?.[i]!=='#',right:row[i+1]!=='#'})
   }
  });
  start+=rows[0].length+1.6
 }
 const edge=sx<4.2?2:3;
 for(const {x,y,w,h} of tiles)box(x-edge,y-edge,w+2*edge,h+2*edge+depth+1,'#201740');
 for(const {x,y,w,h} of tiles)box(x,y+depth,w,h+1,'#a13541');
 const ramp=['#ffffe0','#fffbd1','#fff4af','#ffec91','#ffe475','#ffdb59','#ffbf42','#ffb233','#ffa52c','#ff9027','#ff802a'];
 for(const {x,y,w,h,row,top,left,right,bottom} of tiles){
  box(x,y,w,h,ramp[row]);
  if(bottom)box(x,y+h-1,w,1,'#df4b30');
  if(right)box(x+w-1,y,1,h,'#ef692f');
  if(left)box(x,y,1,h,'#ffed91');
  if(top)box(x,y,w,sy>=4?2:1,'#ffffe6')
 }
 return {x0,y0,sx,sy,bottom:round(y0+11*sy)+depth+edge}
}
function titleBands(y,h,colors,width=W){
 for(let i=0;i<h;i++){
  const u=i*(colors.length-1)/h,n=floor(u),a=colors[n],b=colors[n+1];
  box(0,y+i,width,1,'rgb('+a.map((v,k)=>round(v+(b[k]-v)*(u-n))).join(',')+')')
 }
}
function titleCloud(x,y,w,h,c,glow,random){
 for(let j=0;j<11;j++){
  const dx=round((j/10-.5)*w),r=round((.5+random()*.7)*h*(1-abs(j-5)/8));
  oval(x+dx,y-round(r*.65),round(r*1.65),r,c)
 }
 box(x-w*.55,y-1,w*1.1,3,c);
 box(x-w*.51,y+2,w*.9,1,glow);
 box(x-w*.3,y+5,w*.63,1,c)
}
function titleSkyline(rail,sunX,r,room,random){
 const height=min(room*.74,rail*.29);
 for(const [layer,base,lit,light] of [[0,'#cc637d','#eb8283','#ffcd83'],[1,'#904b79','#b3597f','#ffd687'],[2,'#543868','#794273','#ffb468']]){
  for(let x=-12;x<W;){
   const w=round((6+layer*2+random()*13)*clamp(W/460,.8,1.35));
   const nearSun=abs(x+w/2-sunX)<r*1.35,nearGlobe=abs(x+w/2-W*.76)<room*.52;
   const high=nearSun?.27:nearGlobe?.24:1;
   const h=round(4+(.14+random()*.82)*height*(1-.21*layer)*high),y=rail-h;
   box(x,y,w,h,base);box(x+1,y+1,round(w*.28),h-1,lit);
   if(h>height*.37){
    if(random()<.4){
     const top=y-5,a=x+floor(w/2);
     line(a-2,top,a-3,y,base);line(a+1,top,a+2,y,base);
     box(a-3,top-4,6,5,base);box(a-2,top-3,2,4,lit);
     poly(base,a-4,top-4,a,top-7,a+4,top-4)
    }else{
     box(x+2,y-3,w-5,3,base);box(x+3,y-5,w-7,3,base);
     if(random()>.58){box(x+4,y-12,1,8,base);dot(x+4,y-12,'#ffecad')}
    }
   }
   for(let j=y+3;j<rail-2;j+=4)for(let i=x+2;i<x+w-2;i+=4){
    if(random()>.48)box(i,j,2,2,random()>.6?light:lit)
   }
   x+=w+floor(random()*3)
  }
 }
}
// The Unisphere, with a wire globe and the three orbit rings.
function titleUnisphere(cx,cy,r,rail){
 function ring(rx,ry,angle,c){
  const a=cos(angle),b=sin(angle);
  for(let i=0;i<r*10;i++){
   const t=i*Math.PI*2/(r*10),x=rx*cos(t),y=ry*sin(t);
   dot(cx+a*x-b*y,cy+b*x+a*y,c)
  }
 }
 const dark='#46325e',metal='#674774',edge='#ffd097';
 for(const d of [-1,1]){
  line(cx+d*r*.19,cy+r-1,cx+d*r*.54,rail-3,dark,3);
  line(cx+d*r*.36,rail-3,cx-d*r*.14,cy+r,metal,2)
 }
 box(cx-r*.86,rail-4,1.72*r,4,dark);box(cx-r*.67,rail-5,1.34*r,1,edge);
 ring(r,r,0,dark);ring(r-1,r-1,0,metal);
 for(const a of [.33,.68]){ring(r*a,r,0,metal);ring(r,r*a,0,metal)}
 line(cx-r,cy,cx+r,cy,dark);line(cx,cy-r,cx,cy+r,dark);
 const land=(...p)=>poly(dark,...p.map((v,i)=>round((i%2?cy:cx)+v*r/10)));
 land(-9,-4,-6,-7,-1,-8,2,-6,0,-4,-2,-3,-3,0,-5,1,-7,-2,-8,-2);
 land(-5,0,0,1,1,3,-1,5,-3,8,-4,5,-4,3,-6,1);
 land(4,-6,6,-7,9,-3,6,-3,5,-1,8,0,6,4,4,4,3,0,4,-3,2,-3);
 for(const angle of [-.68,.31,1.18]){
  ring(r*1.32,r*.46,angle,dark);ring(r*1.32,r*.46-1,angle,edge)
 }
}
function titleBridge(rail,deck){
 const bottom=rail+clamp(round((deck-rail)*.22),9,19);
 box(0,rail,W,4,'#201d45');box(0,rail,W,1,'#ffb07a');
 box(0,rail+3,W,2,'#5e3867');
 for(let j=0;j<W;j+=18){
  line(j,rail+5,j+8,bottom-1,'#372455',2);line(j+8,bottom-1,j+16,rail+5,'#372455',2);
  box(j,rail+4,2,bottom-rail-4,'#2a204a')
 }
 box(0,bottom-1,W,3,'#261e49');
 for(let j=round(W*.08);j<W+10;j+=round(W*.275)){
  box(j-5,bottom,10,deck-bottom,'#302351');box(j-5,bottom+2,2,deck-bottom,'#754473');
  for(let d of [-1,1])line(j,bottom+11,j+13*d,bottom,'#251f4a',3);
  box(j-8,deck-6,16,7,'#221b41')
 }
}
function titleWaterfront(layout,word,random,points){
 const {rail,deck,stacked}=layout,room=rail-word.bottom;
 const r=round(min(rail*.177,W*.115)),sunX=round(W*.285);
 const sunY=rail-round(max(.94*r,min(room*.417,r*1.85)));
 for(let k=2;k>=0;k--)oval(sunX,sunY,r+5+k*6,r+5+k*6,'#ffdf6c1e');
 oval(sunX,sunY,r,r,'#fff4a1');
 for(let j=0;j<4;j++){
  const dy=round(r*(.19+.21*j)),hw=round(Math.sqrt(r*r-dy*dy));
  box(sunX-hw,sunY+dy,hw*2,1+floor(j/2),'#ffad6a')
 }
 for(let j=0;j<17;j++){
  const x=round(random()*W),y=rail-round((.18+random()*.42)*room);
  box(x,y,round(random()*W*.12)+5,1,'#ffd982b5')
 }
 titleSkyline(rail,sunX,r,room,random);
 const globe=round(min(W*.082,(room-8)/2.95));
 if(globe>=8)titleUnisphere(round(.76*W),rail-round(globe*1.72+3),globe,rail);
 titleBands(rail,deck-rail,[[230,111,127],[144,84,143],[81,72,141],[45,48,100]]);
 const ripples=round(W*(deck-rail)/75);
 for(let j=0;j<ripples;j++){
  const x=round(W*random()),y=rail+round(random()*(deck-rail)),w=round(1+random()*14);
  const near=abs(x-sunX)<r*.6+random()*r*.77;
  const color=near?(random()>.3?'#ffa769':'#ffe188'):(random()>.6?'#f6999c66':'#291c4d44');
  box(x,y,w,1,color);
  if(near&&j%7===0||!near&&j%38===0)points.push([x,y,random()*6])
 }
 titleBridge(rail,deck);
}
function titlePier({deck,stacked,px,z},random){
 // Wire and timber railings in front of the bay.
 const ry=deck-clamp(round((H-deck)*.46),15,30);
 for(const y of [ry,ry+9]){
  box(0,y,W,4,'#171936');box(0,y,W,1,y===ry?'#ffab76':'#9c5875')
 }
 for(let i=-2;i<=W;i+=36){
  box(i,ry-4,8,deck-ry+8,INK);box(i+1,ry-2,2,deck-ry+2,'#855174');
  cut(i-1,ry-5,10,5,'#392549',1);box(i,ry-5,8,1,'#ffb87d')
 }
 box(0,deck,W,H-deck,'#252143');
 let y=deck;
 while(y<H){
  const h=6+min(11,floor((y-deck)/7)),x0=-round(random()*90);
  for(let x=x0;x<W;x+=93){
   box(x,y,92,h-1,random()>.45?'#563552':'#462f54');
   box(x,y,92,1,y===deck?'#ef8866':'#8b5270');
   box(x+3,y+2,2,1,'#181734');box(x+6,y+2,22,1,'#30214477');
   box(x+36,y+3,42,1,'#2f234e88')
  }
  y+=h
 }
 const lampX=round(W*.057),lampY=deck-clamp(round(H*.23),56,109);
 if(lampX+14<px-10*z){
  for(const a of [lampX,...(stacked?[W-lampX]:[])]){
   box(a-3,lampY,7,deck-lampY+1,INK);box(a-2,lampY,2,deck-lampY,'#6a4261');
   cut(a-6,deck-13,13,16,INK,2);box(a-4,deck-11,2,11,'#6a4261');
   box(a-9,lampY-11,19,4,INK);poly(INK,a-10,lampY-10,a,lampY-18,a+10,lampY-10);
   box(a-1,lampY-21,3,5,INK);
   cut(a-7,lampY-8,15,21,INK,2);box(a-5,lampY-7,11,17,'#ffb259');
   box(a-3,lampY-6,7,14,'#fff5af');box(a-8,lampY+10,17,3,INK);
   for(const r of [26,19,13,9])oval(a,lampY,r,r,'#ffc85e16')
  }
 }
 for(const d of [-1,1]){
  const x=d===1?0:W-1;
  for(let i=0;i<3;i++)for(let k=0;k<36;k++){
   const dx=floor(random()*min(W*.13,54)),dy=round(random()*22+dx*.51+i*5),n=round(3+random()*5);
   const c=['#623664','#30214d','#171835'][i];
   oval(x+dx*d,deck-22+dy,n,n,c);
   if(k%3===0)box(x+dx*d,deck-22+dy-n,3,1,i===0?'#fe9071':'#784468')
  }
 }
}
function titlePlane(x,y){
 at(x,y,()=>{
  const body='#513663';
  poly(body,-12,-4,-9,-4,-5,0,11,0,14,2,9,3,-10,3);
  poly(body,3,1,-5,-6,-2,-6,8,1);poly(body,5,2,-3,7,-6,7,-1,2);
  box(-5,0,15,1,'#fff2af');box(9,1,3,1,'#ff985f');dot(-12,-4,'#fff0b2')
 })
}
function titleTrain(rail,t){
 const scale=W>395&&rail>226?2:1;
 const length=48*4,range=W/scale+length+42;
 const front=round(W+scale*(length+5-mod(t*21+W/scale*.74+length,range)));
 at(front,rail,()=>{
  g.scale(scale,scale);
  for(let i=0;i<4;i++){
   const x=i*48;
   box(x-1,-5,49,2,'#30224d');box(x+4,-3,38,3,'#231c43');
   cut(x,-15,47,13,'#30264a',2);cut(x+1,-14,45,11,'#aca0b1',1);
   box(x+3,-16,39,2,'#73647e');box(x+8,-17,8,1,'#58426d');
   box(x+1,-14,44,1,'#ffe4ca');box(x+1,-6,45,2,'#57527d');
   for(let j=0;j<6;j++){
    const a=x+3+7*j;
    if(j===1||j===4)frame(a-1,-13,7,10,'#6f658a','#9993ad');
    box(a,-12,5,5,'#4a416b');box(a+1,-11,4,3,(i+j)%4?'#ffdf80':'#ffac64');
    if((j+i)%3===1)box(a+2,-10,2,2,'#78496d')
   }
   if(i===0){box(x,-12,2,5,INK);box(x,-6,3,2,'#fffba2');dot(x-1,-5,'#ffb076')}
   if(i===3)box(x+44,-6,3,2,'#ff5056')
  }
 })
}
// Bake static scenery only when the canvas geometry changes. Keep artwork randomness
// independent of enemy patrols, drops and battle rolls.
function buildTitleScene(key,layout){
 let state=715;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const bg=surface(W,H),ink=surface(W,H),points=[],stars=[],{rail}=layout;
 let word;
 on(ink,()=>{word=boroughWordmark(rail)});
 on(bg,()=>{
  titleBands(0,rail,[[30,25,74],[66,47,131],[126,64,163],[221,87,142],[255,138,100],[255,195,104]]);
  for(let j=0;j<W*rail/535;j++){
   const x=floor(random()*W),y=floor(random()*rail*.61);
   dot(x,y,['#fae7c4','#f1a6ca','#bab2e2'][j%3]);if(!(j%10))stars.push([x,y,random()*6])
  }
  for(let d of [0,1]){
   titleCloud(d*W,rail*.5,W*.31,rail*.068,'#ec729b','#ffa599',random);
   titleCloud(d*W,rail*.59,W*.42,rail*.052,'#ef7895','#ffbe93',random);
   titleCloud(d*W,rail*.68,W*.35,rail*.047,'#ff9686','#ffbf89',random)
  }
  titleWaterfront(layout,word,random,points);
  titlePier(layout,random);
  stamp(ink,0,0)
 });
 return {key,bg,layout,word,stars,points}
}
function drawTitleScene(scene,t){
 const {bg,layout,word,stars,points}=scene;
 stamp(bg,0,0);
 const {rail,deck}=layout,{x0,y0,sx,sy,bottom}=word;
 for(const [x,y,a] of stars){
  if(y>=bottom||y<y0-34||x<x0-5||x>W-x0+5){
   const w=sin(t*2+a);
   if(w>.65)shine(x,y,'#fffddd',w>.95?2:1)
  }
 }
 for(const [x,y,a] of points){
  if(sin(a+t*3+x)>.72&&y<deck-30)box(x+2*sin(t+a),y,4,1,'#fff2ae')
 }
 const u=mod(t*.034+.49,1);
 titlePlane(round((W+40)*u)-20,round(bottom+(rail-bottom)*(.45-.27*u)));
 titleTrain(rail,t);
 for(const [x,y,a] of [[x0+2*sx,y0,0],[x0+42*sx,y0+11*sy,2],[W-x0-2,y0+sy,4]]){
  const s=round(sin(t*2+a)*4);
  if(s>0)shine(round(x),round(y),'#fffde2',s)
 }
}
