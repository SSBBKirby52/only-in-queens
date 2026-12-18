'use strict';
// Night exterior. Use the very same sign, awning, and brickwork as the
// playable storefront, with the street viewed from across the boulevard.
function newParkNight(t,l,r,top,bottom){
 const w=r-l;
 box(l,top,w,82-top,'#101331');
 for(let j=0;j<12;j++){
  const y=69-j*9;
  box(l,y,w,9,'rgb('+(29+(11-j)*4)+','+(28+(11-j)*2)+','+(69+(11-j)*4)+')')
 }
 for(let i=0;i<95;i++){
  const x=l+mod(37*i*i+13*i,w),y=top+mod(73*i+17,63-top);
  const c=sin(i+t*2)>.43?'#fff6c2':'#9698ce';
  if(i%16===3)shine(x,y,c,2);else dot(x,y,c)
 }
 const moonY=round(35+top*.45);
 for(let n of [33,26,21])oval(192,moonY,n,n,'#9baaff15');
 oval(192,moonY,15,15,'#ffe6b2');oval(190,moonY-1,13,13,'#fff9d9');
 for(const [x,y] of [[185,-2],[191,4],[187,7],[199,-6]])oval(x,moonY+y,2,2,'#efe1be');
 for(let i=0;i<7;i++){
  const x=mod(i*103+.9*t,w+85)+l-70,y=moonY+i*9-24;
  cut(x,y,53,4,'#a08abe4d');cut(x+16,y-4,21,6,'#a08abe4d')
 }
 titlePlane(l-15+mod(89+6*t,w+35),moonY-15);
 // Distant apartments and a rooftop water tank.
 for(let i=0;i<w/14+1;i++){
  const x=l+i*14,y=63+mod(11*i,24);
  box(x,y,16,105-y,'#201f49');box(x+3,y-4,6,4,'#272650');
  for(let a=x+2;a<x+14;a+=5)for(let b=y+4;b<95;b+=6)box(a,b,2,3,(a+b)%7>4?'#e49070':'#414172')
 }
 for(const x of [232,-43,346]){
  for(const a of [x-7,x+6])box(a,58,2,26,INK);
  line(x-7,64,x+6,78,INK);line(x-7,78,x+6,64,INK);
  frame(x-10,43,21,20,INK,'#252449',2);box(x-8,46,3,15,'#59416b');
  poly(INK,x-13,44,x,36,x+13,44);box(x-11,49,23,1,INK);box(x-11,56,23,1,INK)
 }
 for(let i=0;i<w/9+1;i++)oval(l+i*9,100+4*sin(i),13,12,'#152341');
 box(l,103,w,29,'#454164');box(l,108,w,1,'#312f51');
 for(let x=-600;x<r;x+=23)line(x,109,x+floor((x-135)/26),131,'#343052');
 box(l,130,w,4,'#716a86');box(l,133,w,3,'#151930');box(l,136,w,bottom-136,'#272747');
 for(let i=0;i<155;i++){
  const x=l+mod(i*127,w),y=137+mod(i*37,bottom-136);
  box(x,y,2+i%11,1,i%2?'#282f50':'#343557')
 }
 for(let x=-588;x<r;x+=66){box(x,164,31,2,'#c49970');box(x,167,31,1,'#976166')}
 if(bottom>189)for(let i=0;i<9;i++)box(18+i*29,191,15,52,'#585675');
 // Cropped in horizontal strips along the roofline.
 const sx=9,by=119;
 function fromShop(x,y,width,h){
  g.drawImage(ground,905+x,404+y,width,h,sx+x,by+y,width,h)
 }
 fromShop(4,-86,156,7);fromShop(0,-79,164,8);fromShop(-4,-71,172,8);
 fromShop(-3,-63,170,60);fromShop(0,-3,164,3);
 box(sx+4,by-86,156,7,'#15134384');box(sx-1,by-79,166,79,'#1713458c');
 for(let j=0;j<3;j++)cut(sx-7-j*3,by-70-j*3,178+j*6,29+j*6,'#ff8a4918',6);
 fromShop(-3,-67,170,21);
 for(let i=0;i<2;i++){
  const x=sx+10+i*93;
  box(x,by-34,50,25,'#ffaa4e36');box(x,by-15,50,4,'#ffd1779c');
  for(let j=0;j<3;j++){
   const u=x+j*17;box(u,by-33,15,1,'#ffd584');box(u+3,by-29,2,7,'#ffbd563f');
   line(u+8,by-30,u+1,by-23,'#fff1aa4f',2)
  }
  poly('#ffb04d27',x,by,x+50,by,x+61,130,x-9,130);
  const a=sx+7+i*150;
  for(let size of [12,8,5])oval(a,by-30,size,size,'#ffae3e2b');
  box(a-1,by-33,3,5,MILK);
  for(let j=0;j<7;j++)box(x+3+mod(j*17,35),138+j*3,6+mod(j*7,14),1,'#ed937236')
 }
 const a=sx+14;
 frame(a,by-30,42,13,'#171630','#421d3d');mid('CLOSED',a+21,by-27,'#ff8c74',1,1);
 box(sx+74,by-27,16,21,'#ffac4a70');box(sx+75,by-26,14,3,'#ffda76');
 for(let x of [-5,266]){
  const d=x>0?-1:1;
  box(x,51,4,72,INK);box(x+1,53,1,68,'#86739c');
  line(x+1,51,x+d*22,51,INK,3);line(x,65,x+d*17,51,INK,2);
  const a=x+d*23;
  poly('#ffc67413',a-4,55,a+4,55,a+35,128,a-35,128);
  cut(a-8,50,17,6,INK);box(a-6,54,13,3,'#ffed9f');
  for(const n of [20,13,8])oval(a,56,n,n,'#ffbd4920')
 }
}
function escapedNote(x,y,c){
 at(x,y,()=>{
  oval(0,0,9,10,'#ffe47525');
  for(let [n,k] of [[2,INK],[0,c]]){
   oval(-2,4,3+n,2+n,k);box(-n,-6-n,2+2*n,11+n,k);box(1-n,-6-n,5+2*n,3+2*n,k)
  }
  dot(-3,3,MILK);box(1,-6,4,1,MILK)
 })
}
function haunting(t,l,r,top,bottom){
 newParkNight(t,l,r,top,bottom);
 const {index,age}=intro,quiet=titleMotion.matches;
 const arrive=index===0?0:index===1&&!quiet?clamp(age/1.55,0,1):1;
 const phase=1-(1-arrive)**3;
 const x=213,y=126+round(3*sin(2.7*t)),z=1+.82*phase;
 const salX=85+(index===0&&!quiet?round(14*max(0,1-age/1.5)):0);
 oval(salX,145,18,4,'#15152f91');
 at(salX,145,()=>{
  g.scale(1.6,1.6);person(0,0,'chef',0,0,!quiet&&mod(t,4.2)<.14);
  if(index<4)regularDetails('chef',round(sin(t*3)))
 });
 if(index===1||index===2){
  cut(102,81,18,18,INK);cut(103,82,16,16,GOLD);mid('!',111,86,NAVY,1,1);
  poly(GOLD,103,95,108,97,101,102)
 }
 if(index===0){
  for(let j=0;j<3;j++)if(age>1.65+.24*j||quiet)line(207+j*7,96,204+j*11,89-j%2*5,GOLD,2);
  return
 }
 // The train resolves out of a tiny light, without tracks underneath it.
 for(let s=0;s<5;s++)oval(x,93,round((75-10*s)*phase),round((70-10*s)*phase),'#45c8fd13');
 for(let j=0;j<24;j++){
  const u=x+round(sin(9*j+t*.5)*(42+17*sin(j+t))),v=128-floor(mod(t*16+61*j,91));
  if(j%4)box(u,v,2,4,'#a1fffdae');else shine(u,v,MINT,2)
 }
 oval(x,143,50,6,'#0a122eaf');
 for(let i=0;i<11;i++){
  const u=x+round(37*sin(t+i*35)),v=138+i*3;
  box(u-9,v,20,2,i%3?'#3bfdfc55':'#6b96e576')
 }
 at(x,y,()=>{g.globalAlpha=phase;g.scale(z,z);foeArt.train(t,0,false)});
 for(let d of [-1,1]){
  const u=x+d*16*z;
  poly('#8dfff32b',u-3,y-9*z,u+3,y-9*z,u+d*12+20,y+20,u+d*12-20,y+20);
  if(phase>.8)shine(u,y-10*z,MILK,5)
 }
 if(index>=3){
  for(let j=0;j<3;j++){
   const p=index>=4||quiet?1:clamp((age-j*.24)/1.8,0,1);
   if(p<=0||index===4&&j===2)continue;
   const u=x+p*[-83,31,-78][j],v=110+p*[-79,-68,-35][j]-19*sin(p*Math.PI)+3*sin(j+t*4);
   escapedNote(u,v,[GOLD,MINT,ROSE][j])
  }
 }
 if(index===4){
  const p=quiet?1:clamp(age/.95,0,1),gx=round(141-27*(1-p)),gy=round(149-14*(1-p)-23*sin(Math.PI*p)+sin(4*t));
  oval(gx,150,19,3,'#191935aa');
  at(gx,gy,()=>foeArt.gull(t));escapedNote(gx-10,gy-52,ROSE)
 }
}
