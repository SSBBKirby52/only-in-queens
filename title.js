'use strict';
const restartWarning='Start over from New Park Pizza? This replaces your progress in this browser.';
const chapterTeaser='Somewhere in Queens, a fourth note rings.';
const atTitle=()=>mode==='title'||(backMode==='title'&&(mode==='confirm'||mode==='help'));
function chapterPercent(num=currentChapter().number){
 if(num===2){
  const completion=Number(told('fern'))+Number(won('osprey'))+trailWins()+Number(!!P.rosa)+channelWins()+Number(won('tug'))+channelFolk.filter(n=>told(n.id)).length;
  return floor(100*completion/(4+refugePatrols.length+channelPatrols.length+channelFolk.length))
 }
 if(num===3){
  const completion=Number(!!P.shopKey)+Number(!!P.nick)+Number(!!P.staffCache)+Number(!!P.bakery)+marketClears()+Number(won('king'));
  return floor(100*completion/(5+shopPatrols.length))
 }
 if(num===4){
  const completion=Number(told('rico'))+rockWins()+rockFolk.filter(n=>told(n.id)).length+Number(won('kraken'));
  return floor(100*completion/(2+rockPatrols.length+rockFolk.length))
 }
 if(num===5){
  const pals=forestFolk.filter(n=>n!==forestAnna);
  const completion=Number(!!P.anna)+forestWins()+pals.filter(n=>told(n.id)).length+Number(won('carousel'));
  return floor(100*completion/(2+forestPatrols.length+pals.length))
 }
 if(num===6){
  const completion=Number(told('gideon'))+hillsWins()+hillsFolk.filter(n=>told(n.id)).length+Number(won('headliner'));
  return floor(100*completion/(2+hillsPatrols.length+hillsFolk.length))
 }
 if(num===7){
  const pals=astoriaFolk.filter(n=>n!==astoriaDimitri);
  const completion=Number(!!P.dimitri)+astoriaWins()+pals.filter(n=>told(n.id)).length+Number(won('hellgate'));
  return floor(100*completion/(2+astoriaPatrols.length+pals.length))
 }
 if(num===8){
  if(won('unisphere'))return 100;
  const completion=Number(!!P.enteredFlushing)+flushingWins()+flushingFolk.filter(n=>told(n.id)).length;
  return floor(100*completion/(2+flushingPatrols.length+flushingFolk.length))
 }
 const completion=notes()+Number(bridgeOpen())+min(streetWins(),streetGoal)+P.tokens.length+Number(!!P.read)+Number(told('reward'))+Number(told('bestdog'));
 return floor(100*completion/(15+streetGoal))
}
function titleOptions(){
 return hasGame?[['Continue',resumeChapter],['New Game',()=>openUI('confirm')],['Watch intro',()=>startIntro('title')]]
               :[['New Game',beginChapter],['How to Play',()=>openUI('help')]]
}
function showTitle(){
 if(mode==='menu')save();
 halt();mode='title';backMode='world';buttons=[];sub='';selected=0;cols=1;
 inputList=titleOptions().map(a=>a[1]);
 const cur=hasGame?currentChapter():chapters[0];
 announce(GAME_NAME+'. Chapter '+cur.number+'. '+cur.title+'. '+
  (hasGame?'Continue, level '+level()+', '+chapterPercent(cur.number)+' percent complete. Or choose New Game or Watch intro.':'New Game or How to Play.')+
  ' Use arrows to choose and Enter to select.')
}
function beginChapter(){
 startIntro('new')
}
function resumeChapter(){
 buttons=[];backMode='world';titleScene=null;inputList=[];selected=0;
 if(P.wokeAtHome){openHome();return}
 if(P.ending){
  const num=P.ending===true?1:P.ending;
  if(num===1)finale();else if(num===8)startCredits();else showChapterEnd(num);
  return
 }
 roam();sfx('select');sendOfficer()
}
// An eight-bar theme built around the three chime notes.
const titleChords=[
 [41,57,60,64],[43,59,62,65],[40,55,59,62],[45,60,64,67],
 [38,53,57,60],[43,59,62,69],[36,55,60,64],[36,55,59,62]
],titleTune=[
 76,0,79,0,84,0,0,0, 83,0,0,81,0,79,0,0,
 74,0,76,79,0,0,76,0, 72,0,0,0,0,0,0,0,
 77,0,81,0,84,0,86,0, 83,0,0,81,0,79,0,0,
 76,0,79,0,84,0,0,0, 0,0,0,0,0,0,0,0
];
function titleMusic(i,t){
 const j=i%8,chord=titleChords[i>>3],note=titleTune[i];
 if(j===0||j===4)tone(chord[0]+(j?12:0),t,.85,.16,'triangle');
 tone(chord[[1,2,3,2,1,2,3,2][j]],t,.45,.055,'sine');
 if(note){tone(note,t,.59,.085,'triangle');tone(note+12,t,.36,.036,'sine')}
}
function titleLayout(){
 const stacked=H>W,small=stacked?H<392:H<286,large=stacked&&H>=494;
 const mw=stacked?min(208,W-36):clamp(round(W*.39),144,198);
 const header=small?22:large?34:28,first=small?34:large?49:42,second=small?25:large?36:30;
 const mh=header+first+second+(small?9:12);
 const mx=stacked?round((W-mw)/2):min(W-mw-13,round(W*.745-mw/2));
 const my=H-mh-(stacked?clamp(round(H*.05),13,56):round(H*.072));
 const feet=stacked?my-clamp(round(H*.046),12,42):H-round(H*.103);
 const scale=stacked?clamp(floor((feet+13)/120),2,4):mx<205||H<305?2:3;
 const pals=syncParty().filter(id=>id!=='pup'),span=stacked?W:mx,extra=pals.length>=1,full=pals.length>=2;
 const z=extra?min(scale,max(1,floor(span/(full?72:66)))):scale;
 const separation=full?min(22,max(15,floor(span/(2*z))-13)):extra?min(18,floor(span/(2*z))-15):worn('weapon')?34:25;
 const px=round(extra?span*.5-separation*z:(stacked?W*.50:mx*.525+W*.02)-(separation-1)*z/2);
 const deck=feet-clamp(round(H*.05),10,24),rail=stacked?round(feet*.645):min(my-12,round(H*.554));
 return {stacked,small,large,mx,my,mw,mh,header,first,second,feet,z,px,separation,deck,rail}
}
function titleSign(l,t){
 const {mx:x,my:y,mw:w,mh:h,header,first,second,small}=l,cx=x+floor(w/2);
 for(const a of [x+13,x+w-20]){
  box(a,y+h-2,8,H,INK);box(a+1,y+h,4,H,'#373966');box(a+1,y+h+2,1,H,'#b57170')
 }
 panel(x,y,w,h,'#ffe7b6','#18213f');
 const cur=hasGame?currentChapter():chapters[0];
 const ch='CH. '+cur.number,badge=measure(ch,1,1)+10;
 const left=cx-round((badge+7+measure(cur.area,1,1))/2),cy=y+round(header/2)+2;
 cut(left,cy-7,badge,14,ICE,3);mid(ch,left+badge/2,cy-4,NAVY,1,1);
 label(cur.area,left+badge+7,cy-4,MILK,1,1);
 const options=titleOptions();
 if(mode==='title'){inputList=options.map(a=>a[1]);cols=1}
 options.forEach(([name,fn],i)=>{
  const active=i===selected,split=hasGame&&i>0,midpoint=floor((w-20)*.46);
  const xx=x+8+(i===2?midpoint+4:0),yy=y+header+(i?first+(small?3:4):0);
  const ww=split?(i===1?midpoint:w-20-midpoint):w-16,hh=i?second:first;
  if(mode==='title')button(xx,yy,ww,hh,fn,name);
  cut(xx,yy+2,ww,hh,active?'#b94e38':'#090f2b',3);
  cut(xx,yy,ww,hh,active?'#ffcf4e':'#354467',3);
  box(xx+3,yy,ww-6,2,active?'#ffef98':'#54628a');
  const detail=!i&&hasGame;
  const z=!split&&measure(name,2,1)<=ww-10?2:1,color=active?NAVY:MILK;
  const bold=measure(name,z,1)<=ww-5?1:0;
  const ty=yy+floor((hh-7*z-(detail?12:0))/2);
  mid(name,xx+floor(ww/2),ty,color,z,bold);
  if(detail)mid('Lv. '+level()+'  /  '+chapterPercent(cur.number)+'% complete',cx,ty+7*z+4,active?'#543242':ICE);
  if(active&&!split&&measure(name,z,1)+31<=ww){
   const d=10+round(sin(t*4)*1.4);
   for(let side of [-1,1]){
    const a=cx+side*(floor(ww/2)-d),b=ty+floor(3.5*z);
    for(let j=-4;j<=4;j++)box(a-side*(4-abs(j)),b+j,3,1,'#a84231')
   }
  }
 });
 if(mode==='title')iconButton(P.mute?'muted':'sound',W-37,9,soundToggle,'Sound (V)')
}
const titleMotion=matchMedia('(prefers-reduced-motion: reduce)');
let titleScene=null;
function titleView(){
 const active=syncParty(),key=[W,H,!!worn('weapon'),active.join(',')].join('/');
 if(titleScene?.key!==key)titleScene=buildTitleScene(key,titleLayout());
 const t=titleMotion.matches?3:time,{layout:l}=titleScene;
 drawTitleScene(titleScene,t);
 at(l.px,l.feet,()=>{
  g.scale(l.z,l.z);
  const pals=active.filter(id=>id!=='pup'),extra=pals.length>=1,dy=extra?-4:0,cy=extra?6:2;
  const outfit=gear=>l.px<26*l.z?{...gear,weapon:null}:gear;
  const gearOf=id=>id==='hero'?P.gear:P[id].gear;
  if(pals.length>=2){
   oval(0,dy,12,3,'#11133199');oval(l.separation,dy-2,12,3,'#11133199');
   oval(2*l.separation,dy,12,3,'#11133199');
   g.save();g.scale(-1,1);person(0,dy,pals[0],0,0,mod(t+2.3,5.1)<.13,false,outfit(gearOf(pals[0])));g.restore();
   person(l.separation,dy-2,'hero',0,0,mod(t+1,4.8)<.15,false,{...P.gear,weapon:null});
   person(2*l.separation,dy,pals[1],0,0,mod(t+3.1,4.5)<.13,false,outfit(gearOf(pals[1])));
   if(pals[2]){oval(l.separation,cy+1,12,3,'#11133199');person(l.separation,cy+1,pals[2],0,0,mod(t+1.8,4.6)<.13,false,{...gearOf(pals[2]),weapon:null})}
  }else if(extra){
   oval(0,dy,12,3,'#11133199');oval(2*l.separation,dy,12,3,'#11133199');
   g.save();g.scale(-1,1);person(0,dy,'hero',0,0,mod(t+1,4.8)<.15,false,outfit(P.gear));g.restore();
   person(2*l.separation,dy,pals[0],0,0,mod(t+2.3,5.1)<.13,false,outfit(gearOf(pals[0])))
  }else{
   oval(0,0,12,3,'#11133199');
   person(0,0,'hero',0,0,mod(t+1,4.8)<.15)
  }
  if(pupOut()){oval(l.separation,cy,10,2,'#11133199');puppy(l.separation,cy,0,sin(t*2.7)>.36?1:0)}
 });
 titleSign(l,t)
}
