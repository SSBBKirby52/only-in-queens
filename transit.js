'use strict';
// Unlock off the existing victory record, including saves made before the
// trains ran. Rockaway Beach (Beach 90th St) opens after clearing Chapter 3.
const railStops=[
 {agent:folk.find(n=>n.id==='station'),name:'Howard Beach',short:'Howard Bch'},
 {agent:bcAgent,name:'Broad Channel',short:'Broad Ch.'},
 {agent:rockAgent,name:'Rockaway Beach',short:'Rockaway'},
 {agent:hillsAgent,name:'Forest Hills',short:'Forest Hills'},
 {agent:astoriaAgent,name:'Astoria',short:'Astoria N/W'},
 {agent:flushingAgent,name:'Flushing',short:'Flushing 7'}
];
const railOpen=()=>won('tug');
const activeRailStops=()=>flushingOpen()?railStops:astoriaOpen()?railStops.slice(0,5):hillsOpen()?railStops.slice(0,4):rockOpen()?railStops.slice(0,3):railStops.slice(0,2);
const isStation=n=>activeRailStops().some(stop=>stop.agent===n);
const ticketPrice=3,rideSeconds=2.8;
let ticket=null;
function railHint(agent){
 if(!railOpen()){
  if(agent===bcAgent)return 'Noel Rd   /   Service suspended';
  return bridgeOpen()?'Trains resume after the S.S. Overdraft.':'Coleman Square   /   Meet the conductor'
 }
 const opts=activeRailStops().filter(s=>s.agent!==agent);
 return (opts.length>2?'Subway fast travel ('+opts.length+' stops)':opts.length>1?'Subway to '+opts.map(s=>s.short).join(' or '):'Ride to '+opts[0].name)+'   /   $'+ticketPrice+' per person'
}
function railQuote(agent,dest=null){
 const stops=activeRailStops();
 const from=stops.find(s=>s.agent===agent),options=stops.filter(s=>s.agent!==agent);
 const to=dest&&options.includes(dest)?dest:options[0];
 // All human party members travel, including at zero HP.
 const passengers=['Brendan',...(rosaActive()?['Rosa']:[]),...(nickActive()?['Nicholas']:[]),...(annaActive()?['Anna']:[]),...(dimitriActive()?['Dimitri']:[])];
 return {from,to,options,passengers,total:passengers.length*ticketPrice,south:stops.indexOf(to)>stops.indexOf(from)}
}
function ticketDescription(){
 const {from,to,total,passengers}=ticket;
 return 'A train from '+from.name+' to '+to.name+'. '+passengers.join(' and ')+
  ', $'+ticketPrice+' each. Chumley rides free. Total $'+total+'. You have $'+P.money+'. '+
  (P.money>=total?'Enter to board. Escape to leave.':'You need $'+(total-P.money)+' more. Leave selected.')
}
function offerTrain(agent){
 if(!railOpen()||!isStation(agent)||dist(P,agent)>43)return;
 see(agent.id);ticket=railQuote(agent);
 openUI('fare');announce(ticketDescription())
}
function leaveStation(){
 if(mode!=='fare')return;
 ticket=null;buttons=[];roam()
}
function boardTrain(quote,dest=quote?.to){
 // Only the displayed ticket can be paid. Repeated taps, old controls
 // and canceled purchases cannot start another trip.
 if(mode!=='fare'||!ticket||ticket!==quote)return;
 const stops=activeRailStops();
 const {from,total}=ticket,to=dest||ticket.to;
 if(!railOpen()||dist(P,from.agent)>43){leaveStation();return}
 if(railQuote(from.agent,to).total!==total){offerTrain(from.agent);return}
 if(P.money<total){sfx('bad');announce(ticketDescription());return}
 ticket.to=to;ticket.south=stops.indexOf(to)>stops.indexOf(from);
 halt();buttons=[];inputList=[];selected=0;mode='ride';sub='';backMode='world';
 routeX=routeY=null;trail=[];walk=0;
 P.money-=total;
 P.x=to.agent.x;P.y=to.agent.y+35;P.face=0;
 if(to.agent===rockAgent)P.enteredRockaway=true;
 if(to.agent===hillsAgent)P.enteredHills=true;
 if(to.agent===astoriaAgent)P.enteredAstoria=true;
 if(to.agent===flushingAgent)P.enteredFlushing=true;
 dog={x:P.x-24,y:P.y+2,step:0,face:0};
 scatterEnemies(3);
 // Store the fare and the new location together, even if the page
 // reloads during the crossing. No walking, healing or status ticks.
 save();
 ticket.elapsed=0;
 announce('Paid $'+total+'. Next stop, '+to.name+'. Press Enter to skip the ride.');
 chime([71,66],.19);
 if(titleMotion.matches)finishRide()
}
function rideTick(dt){
 ticket.elapsed+=dt;
 if(ticket.elapsed>=rideSeconds)finishRide()
}
function finishRide(){
 if(mode!=='ride'||!ticket)return;
 const {to,total}=ticket;
 ticket=null;buttons=[];roam();
 chime([62,69,74],.105);notify(to.name+'   /   Paid $'+total+'   /   $'+P.money+' left')
}
function railMarker(x,y){
 const v=y-11+(titleMotion.matches?0:round(sin(time*3)));
 poly(INK,x-5,v+7,x+5,v+7,x,v+15);
 poly(MINT,x-3,v+8,x+3,v+8,x,v+13);
 oval(x,v,11,11,INK);oval(x,v,10,10,MINT);oval(x,v,8,8,'#2358c7');
 mid('A',x,v-3,MILK,1,1)
}
function fareView(){
 const q=ticket,{from,to,options,total,passengers}=q,grid=options.length>2,tallGrid=options.length>3;
 const {x,y,w,h}=modal('     From '+from.name,356,tallGrid?322:grid?306:288);
 const l=x+12,r=x+w-12,span=w-24,cx=x+round(w/2);
 const badge=from.agent===flushingAgent?'7':from.agent===astoriaAgent?'N':from.agent===hillsAgent?'F':'A',bCol=from.agent===flushingAgent?'#a8329e':from.agent===astoriaAgent?'#f5c236':from.agent===hillsAgent?'#f27a24':'#2863d1';
 oval(x+21,y+15,9,9,bCol);mid(badge,x+21,y+12,from.agent===astoriaAgent?NAVY:MILK,1,1);
 const top=y+30,sceneH=h-(tallGrid?192:grid?176:154);
 frame(l-1,top-1,span+2,sceneH+2,INK,INK);
 railScene(l,top,span,sceneH,q,false);
 const a=top+sceneH;
 mid('To '+to.name,cx,a+8,MILK,2,1);
 const names=[...passengers,...(pupOut()?['Chumley']:[])];
 const stride=floor(span/names.length);
 names.forEach((name,i)=>{
  const midX=l+round((i+.5)*stride),dog=name==='Chumley';
  if(i)box(l+i*stride,a+32,1,21,EDGE);
  mid(name,midX,a+33,FADE,1,measure(name,1,1)<stride-3?1:0);
  mid(dog?'Free':'$'+ticketPrice,midX,a+45,dog?MINT:MILK,1,1)
 });
 for(let i=0;i<span-1;i+=5)box(l+i,a+61,3,1,'#596283');
 const canPay=P.money>=total;
 label('Fare  $'+total,l,a+70,GOLD,1,1);
 label('Cash  $'+P.money,r,a+70,canPay?MINT:ROSE,1,1,'right');
 const by=y+h-(tallGrid?74:grid?59:38);
 if(canPay){
  if(grid){
   const compact=span<296||tallGrid;
   simpleList([
    ...options.map(opt=>[compact?opt.short:opt.name,()=>boardTrain(q,opt)]),
    ['Leave',leaveStation]
   ],l,by,span,tallGrid?20:23,3,tallGrid?3:2)
  }else if(options.length>1){
   const compact=span<296;
   simpleList([
    [compact?options[0].short:options[0].name,()=>boardTrain(q,options[0])],
    [compact?options[1].short:options[1].name,()=>boardTrain(q,options[1])],
    ['Leave',leaveStation]
   ],l,by,span,27,4,3)
  }else{
   simpleList([['Ride for $'+total,()=>boardTrain(q,to)],['Leave',leaveStation]],l,by,span,27,4,2)
  }
 }else{
  const half=floor((span-4)/2);
  cut(l,by+(grid?21:0),half,27,'#3e2c49',3);
  mid('Need $'+(total-P.money)+' more',l+floor(half/2),by+(grid?31:10),ROSE,1,1);
  simpleList([['Leave',leaveStation]],l+half+4,by+(grid?21:0),span-half-4,27)
 }
}
function rideView(){
 const q=ticket,progress=clamp(q.elapsed/rideSeconds,0,1);
 railScene(0,0,W,H,q,true);
 const w=min(W-18,318),x=round((W-w)/2),cy=round(W/2);
 panel(x,9,w,40);
 oval(x+19,28,10,10,'#2863d1');mid('A',x+19,25,MILK,1,1);
 const a=x+39,b=x+w-15;
 label(q.from.name,a-3,18,FADE,1,1);
 label(q.to.name,b+3,18,GOLD,1,1,'right');
 box(a,33,b-a,3,EDGE);box(a,33,(b-a)*progress,3,MINT);
 oval(a,34,4,4,MINT);oval(b,34,4,4,GOLD);oval(b,34,2,2,NAVY);
 const u=round(a+(b-a)*progress);
 oval(u,34,5,5,INK);oval(u,34,4,4,MILK);oval(u,34,2,2,'#2964d5');
 const text='Next stop   '+q.to.name;
 cut(cy-floor(measure(text,1,1)/2)-9,H-61,measure(text,1,1)+18,19,'#10152ee8',4);
 mid(text,cy,H-55,MILK,1,1);
 inputList=[finishRide];cols=1;choice('Skip ride',cy-44,H-35,88,25,0,finishRide,true)
}
