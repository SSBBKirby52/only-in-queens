'use strict';
// The only transition that replaces a save is completing (or skipping)
// a confirmed New Game. Watching from the title or the TV is read-only.
const openingBeats=[
 ['street','Howard Beach','Sal had just locked up New Park Pizza when he heard a subway chime.',4.2],
 ['street','Sal','The A train? On Cross Bay Boulevard?!',3.4],
 ['street','Sal',"You're six inches off the ground, pal. Want me to slide the pie under you?",4.6],
 ['street','New Park Pizza','The doors slid open. No passengers. The chime split into three notes.',4.6],
 ['street','Sal',"Hey! That seagull took a note! And Brendan's slice!",3.7],
 ['news','Jo Vega  /  Q7 News','Good morning. Anomalies are appearing all over Queens.',4.1],
 ['news','Jo Vega  /  Q7 News','The Unisphere in Flushing Meadows is spinning. We asked it to stop.',5.2],
 ['news','Jo Vega  /  Q7 News','Locals call the train the Phantom A. Its only stop so far? New Park Pizza.',5.1],
 ['room','Brendan',"Chumley, you slept through the whole thing and woke up for the word pizza.",4.6]
];
let intro=null;
function startIntro(destination){
 halt();buttons=[];inputList=[];toastTime=0;
 mode='intro';sub='';backMode='world';titleScene=null;
 intro={destination,index:0,age:0,elapsed:0,paused:false};
 introBeat(0)
}
function introBeat(i){
 if(i>=openingBeats.length){endIntro();return}
 const [,name,line]=openingBeats[i];
 intro.index=i;intro.age=0;buttons=[];
 const context=i===0?'11:47 PM. New Park Pizza. ':i===1?'The Phantom A appears in front of Sal. ':i===5?'The next morning. Breaking news. ':i===8?'Brendan and Chumley at home. ':'';
 announce(context+name+'. '+line+(i===0?' Enter advances, P pauses, Escape skips.':''));
 if(!i){tone(38,0,2.1,.14,'sine');chime([74,69],.4)}
 if(i===1){tone(30,0,1.7,.25,'triangle',14);tone(37,.12,1.35,.09,'triangle',12);tone(74,.83,.95,.11,'sine',-5)}
 if(i===2)tone(42,0,1.6,.12,'triangle',-3);
 if(i===3)chime([74,78,81],.3);
 if(i===4){tone(79,0,.22,.08,'triangle',9);tone(83,.26,.25,.09,'triangle',-4)}
 if(i===5){tone(44,0,.22,.055,'sawtooth',-9);chime([55,62,67,71,74],.105)}
 if(i===8)sfx('pet')
}
function nextIntro(){if(intro)introBeat(intro.index+1)}
function previousIntro(){if(intro)introBeat(max(0,intro.index-1))}
function pauseIntro(){
 intro.paused=!intro.paused;buttons=[];
 announce(intro.paused?'Paused. P to resume.':'Playing. '+openingBeats[intro.index][2])
}
function tickIntro(dt){
 if(intro.paused)return;
 intro.age+=dt;intro.elapsed+=dt;
 if(intro.age>=openingBeats[intro.index][3])nextIntro()
}
function endIntro(){
 if(!intro)return;
 const {destination}=intro;intro=null;storyFrame=null;buttons=[];selected=0;
 if(destination==='new')resetGame();
 else if(destination==='home')openHome(true);
 else showTitle()
}
function introControls(){
 const y=8,x=W-54;
 const hot=button(x,y,46,26,endIntro,'Skip (Esc)');
 panel(x,y,46,26,hot?GOLD:MILK,hot?'#374063':PANEL);mid('Skip',x+23,y+9,GOLD,1,1);
 const a=x-29,hover=button(a,y,26,26,pauseIntro,intro.paused?'Resume (P)':'Pause (P)');
 panel(a,y,26,26,hover?GOLD:MILK,hover?'#374063':PANEL);
 if(intro.paused)poly(GOLD,a+10,y+7,a+18,y+13,a+10,y+19);
 else{box(a+9,y+8,3,10,MILK);box(a+14,y+8,3,10,MILK)}
 iconButton(P.mute?'muted':'sound',a-29,y,soundToggle,'Sound (V)',26)
}
function introView(){
 const {index:i,age,elapsed,paused,destination}=intro,[scene,name,text,duration]=openingBeats[i];
 const quiet=titleMotion.matches,t=quiet?2:elapsed;
 const w=min(436,W-14),x=floor((W-w)/2),h=H<280?73:85,y=H-h-8;
 const height=y+7;
 const draw=scene==='street'?haunting:scene==='news'?newsStudio:(...p)=>livingRoom(...p,true);
 storyScene(height,draw,t);
 if(scene==='street')storyPlace('New Park Pizza','11:47 PM');
 if(scene==='news')storyPlace('Q7 News','8:00 AM');
 if(scene==='room')storyPlace('Home','89th Street',true);
 button(0,0,W,H,nextIntro,'Next');
 introControls();
 panel(x,y,w,h,scene==='news'?ICE:MILK);
 const c=scene==='news'?ICE:scene==='room'?MINT:GOLD;
 label(name,x+13,y+11,c,1,1);
 const prompt=paused?'Paused':i===openingBeats.length-1?(destination==='new'?'Start >':'Return >'):'Next >';
 label(prompt,x+w-13,y+11,paused?GOLD:FADE,1,1,'right');
 const lines=wrap(text,w-27,1);
 lines.forEach((line,j)=>label(line,x+13,y+(h===73?25:30)+j*12,MILK,1,1));
 const step=(w-24)/openingBeats.length;
 for(let j=0;j<openingBeats.length;j++){
  const a=x+12+round(j*step),b=y+h-11,d=floor(step)-2;
  box(a,b,d,3,EDGE);box(a,b,j<i?d:j===i?max(1,round(d*age/duration)):0,3,c)
 }
}
