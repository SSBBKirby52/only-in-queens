'use strict';
let trailMapOpen=false;
function goRefuge(){
 roam();toNPC(bridgeOpen()?fern:bridgeOfficer)
}
function visitTrail(i){
 if(i===refugeStops.length-1){
  trailMapOpen=false;selected=0;inputList=[];buttons=[];
  announce('Choose a Howard Beach stop to walk back across Addabbo Bridge.');return
 }
 const target=refugeStops[i][1];
 roam();if(target.id)toNPC(target);else go(target.x,target.y)
}
function trailMap(){
 const stacked=W<410&&H>=325;
 const maxH=stacked?round(min(296,W-36)/1.1)+176:292;
 const {x,y,w,h}=modal('Jamaica Bay   /   Map',stacked?320:432,maxH);
 const span=min(w-(stacked?24:137),floor((h-(stacked?172:58))*1.1));
 const a=stacked?round((W-span)/2):x+11,b=y+34,ht=round(span/1.1);
 const X=u=>a+round(u*span/1600),Y=v=>b+round((v-2150)*ht/1460);
 const scale=1600/span,thick=max(2,round(28/scale));
 frame(a-1,b-1,span+2,ht+2,INK,'#387f9b');
 for(let j=0;j<ht;j++){
  const v=2150+round(j/ht*1460);
  if(j%6===0)box(a,b+j,span,1,'#498da3');
  if(v<2250||v>3534)continue;
  const [l,r]=coast(v);
  box(X(l)-1,b+j,X(r)-X(l)+2,1,'#efd08f');
  box(X(l),b+j,X(r)-X(l),1,'#79b469');
  for(const p of [westWater,eastWater])if(abs(v-p[1])<p[3]){
   const [left,right]=lakeEdge(p,v);
   box(X(left),b+j,X(right)-X(left),1,'#3faebe')
  }
 }
 for(const trail of pondTrails)for(let i=1;i<trail.length;i++){
  const [u,v]=trail[i-1],[s,t]=trail[i];
  line(X(u)-1,Y(v)-1,X(s)-1,Y(t)-1,'#ffe3a4',thick)
 }
 box(X(722),b,X(875)-X(722),ht,'#dfd3b0');
 box(X(742),b,X(855)-X(742),ht,'#55617a');
 for(let j=1;j<ht-1;j+=6)box(X(CB),b+j,1,2,GOLD);
 mid('N',a+9,b+11,MILK);poly(MILK,a+9,b+3,a+5,b+9,a+13,b+9);
 for(const e of wild)if(e.index>=townPatrols&&e.index<channelPatrolStart&&e.active){
  const m=X(e.x),n=Y(e.y);
  oval(m,n,3,3,NAVY);oval(m,n,2,2,e.partner?'#dc8dff':'#ff5750');dot(m-1,n-1,MILK)
 }
 // Let people point to a trail just like they can point to a street in town.
 button(a,b,span,ht,()=>{
  const x=(hoverX-a)*scale,y=2150+(hoverY-b)*1460/ht;
  const patrol=wild.find(e=>e.active&&e.index>=townPatrols&&e.index<channelPatrolStart&&Math.hypot(X(e.x)-hoverX,Y(e.y)-hoverY)<6);
  roam();if(patrol)toNPC(patrol);else go(x,y)
 },'Walk to this spot');
 for(const [i,[name,n]] of refugeStops.slice(0,5).entries()){
  const m=X(n.x),v=clamp(Y(n.y),b+8,b+ht-8);
  const hot=button(m-9,v-9,19,19,()=>visitTrail(i),'Walk to '+name);
  const c=hot||selected===i?GOLD:i===3&&won('osprey')?MINT:MILK;
  cut(m-7,v-7,15,15,INK,3);cut(m-6,v-6,13,13,c,3);mid(i+1,m,v-4,NAVY,1,1)
 }
 const px=X(P.x),py=Y(P.y),p=round(sin(time*5));
 if(inRefuge()){oval(px,py,4+p,4+p,INK);oval(px,py,3+p,3+p,ICE);oval(px,py,1,1,MILK)}
 const entries=refugeStops.map(([name],i)=>[(i<5?i+1+'  ':'')+name,()=>visitTrail(i)]);
 const row=stacked?28:min(29,floor((h-57)/6));
 const bx=stacked?x+11:a+span+8,by=stacked?b+ht+7:b;
 simpleList(entries,bx,by,x+w-11-bx,row-3,3,stacked?2:1);
 const keyY=by+(stacked?3:6)*row+9;
 if(keyY<y+h-25){
  const offset=stacked?floor(W/2)-68:bx+4;
  for(const [i,[name,c]] of [['You',ICE],['Patrol','#ff5750'],['Pair','#dc8dff']].entries()){
   const dx=offset+[0,34,82][i]+(stacked?i*12:0);
   oval(dx,keyY,3,3,c);label(name,dx+6,keyY-3,MILK)
  }
 }
 mid(selected===5?'Choose a stop back in Howard Beach':selected===4?'Walk south into Broad Channel':refugeGoal()[0],W/2,y+h-17,GOLD,1,W<310?0:1)
}
function trailJournal(){
 const {x,y,w,h}=modal('Refuge journal',317,224);
 const {beaten,seen}=guideProgress();
 label('Jamaica Bay Wildlife Refuge',x+13,y+35,ICE,1,1);
 refugeSpecies.forEach((kind,i)=>{
  const a=y+52+i*15,cleared=beaten.has(kind),known=seen.has(kind);
  frame(x+14,a,7,7,FADE,NAVY);if(cleared)box(x+16,a+2,3,3,MINT);
  label(known?bestiary[kind][0]:kind==='osprey'?'Osprey Platform':'Unknown',x+28,a,cleared?MINT:known?MILK:FADE);
  label(cleared?'Defeated':known?'Spotted':kind==='osprey'?'Mini-boss':'Trail',x+w-14,a,cleared?MINT:GOLD,1,0,'right')
 });
 box(x+13,y+126,w-26,1,EDGE);
 label('Trail patrols beaten',x+14,y+135);label(trailWins()+' / '+refugePatrols.length,x+w-14,y+135,GOLD,1,1,'right');
 label('Fourth note',x+14,y+150,ICE);label(won('osprey')?"Chumley's collar":'Missing',x+w-14,y+150,won('osprey')?MINT:GOLD,1,0,'right');
 mid(refugeGoal()[0],W/2,y+173,GOLD,1,W<310?0:1);
 simpleList([['Map',()=>openUI('map')],['Neighbors',()=>openUI('neighbors')],['Bestiary',openBestiary],['Close',closeUI]],x+12,y+191,w-24,22,3,4)
}
