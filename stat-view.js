'use strict';
// Burst, shield, high-top, heart, clover and bulb. Shared with the level-up screen.
const statArt=[
 `......y......
 ...r..y..r...
 .r.ryyy.yr.y.
 ..ryyyyyr.y..
 .ryyywwyyyyr.
 ..yywwwwyyr..
 yyywwwwwwyyy.
 ..yywwwyyyr..
 .ryyywyyyyr..
 ..ryryyyr.yr.
 .yr..yr..r..y
 .....r.......
 ....r........`,
 `.....www.....
 ...wwcccww...
 .wwcccccccww.
 .wcwwwwwwwcw.
 .wcwwwcbbbcw.
 .wcwwwcbbbcw.
 .wcwwwcbbbcw.
 ..wcwwcbbcw..
 ..wccccbbcw..
 ...wcccbbw...
 ....wccbw....
 .....wcw.....
 ......w......`,
 `.............
 .wwwwww......
 .wbbbbw......
 .wbwwbwww....
 .wbwwbbbw....
 .wbbbbwww....
 .wbbbbbbww...
 .wbbbcwwbww..
 .wbccbbbbbww.
 .wwwwwwwwwww.
 .rrrrrrrrrrr.
 .wwwwwwwwww..
 .............`,
 `.............
 ..ppp...ppp..
 .pwwwp.pwwpp.
 pwwpppppppppp
 pwppppppppppr
 ppppppppppppr
 .ppppppppprr.
 ..ppppppprr..
 ...ppppprr...
 ....ppprr....
 .....ppr.....
 ......r......
 .............`,
 `.....m.m.....
 ....mwmmm....
 ....gmmmg....
 .mm..gmg..mm.
 mwwmg.m.gmmmm
 .mmmmmymmmmm.
 mmmgg.m.ggmmm
 .gg..gmg..gg.
 ....gmmmg....
 ....mmgmm....
 .....m.g.....
 ........g....
 .........gg..`,
 `......w......
 ..y.......y..
 ....yyyyy....
 ...ywwyyyy...
 ..ywwyyyyyy..
 w.ywyyyyyyy.w
 ..yyyrrryyy..
 ...yyryryy...
 .y..yrrry..y.
 ....wwwww....
 ....ccccc....
 ....wwwww....
 .....bbb.....`
];
const statPalette={w:MILK,y:GOLD,r:'#f3634e',p:'#ff8a98',c:ICE,b:'#4982db',m:MINT,g:'#29b67f'};
const statPixels=statArt.map(rows=>rows.trim().split(/\s+/));
function statIcon(i,x,y){bitmap(x,y,statPixels[i],statPalette)}
const xpToGo=p=>p.cost?p.remaining+' XP to Lv.'+(p.lv+1):'Max level';
function xpBar(x,y,w,p){
 bar(x,y,w,p.cost?p.current:1,p.cost||1,GOLD,'#ec8841')
}
function xpMeter(x,y,w,p){
 xpBar(x,y,w-47,p);
 label(p.cost?p.current+'/'+p.cost:'MAX',x+w,y,GOLD,1,0,'right')
}
function statsView(){
 if(sub==='moves'){heroMoveBook();return}
 const {x,y,w,h}=modal('Character stats',342,H>=380?312:282);
 const s=statsFor(),xp=xpProgress(P.xp,levelXP);
 label('$'+P.money,x+w-40,y+12,MINT,1,1,'right');
 status(x+11,y+33);
 const right=x+168,span=w-180;
 label(P.xp+' XP',right,y+33,ICE,1,1);
 xpBar(right,y+44,span,xp);
 label(xpToGo(xp),right,y+55,FADE);
 choice('Skills',right,y+66,span,17,6,openMoves);
 const footer=h>=252?74:47;
 const cw=floor((w-28)/2),rh=floor((h-87-footer-8)/3);
 cols=2;
 inputList=statInfo.map(([key,name],i)=>{
  const a=x+12+i%2*(cw+4),b=y+87+floor(i/2)*(rh+4),cy=b+floor(rh/2);
  const choose=()=>{selected=i;announce(statLabel(i));sfx('tap')};
  const hot=selected===i;
  button(a,b,cw,rh,choose,name);
  cut(a,b,cw,rh,hot?GOLD:EDGE,3);
  cut(a+2,b+2,cw-4,rh-4,hot?'#414568':'#2b385c',2);
  statIcon(i,a+7,cy-6);
  const inset=cw<132?6:8,end=a+cw-inset;
  const titleX=a+(cw<132?24:26);
  const gap=end-measure(s[key],2,1)-titleX;
  label(name,titleX,cy-4,hot?GOLD:MILK,1,measure(name,1,1)+5<=gap?1:0);
  label(s[key],end,cy-7,hot?GOLD:ICE,2,1,'right');
  return choose
 });
 const fy=y+h-footer;
 box(x+12,fy+2,w-24,1,EDGE);
 inputList.push(openMoves);
 const lines=selected===6?['Check skills and SP costs.','Preview moves at future levels.']:statInfo[selected][2](s);
 lines.forEach((t,i)=>mid(t,W/2,fy+11+i*14,i?MILK:GOLD,1,!i&&measure(t,1,1)<=w-28?1:0));
 if(footer>47){
  choice(touch?'Equipment':'Equipment (G)',x+12,y+h-35,110,24,-1,()=>openGear());
  choice('Back',x+w-85,y+h-35,73,24,-1,closeUI)
 }
}
