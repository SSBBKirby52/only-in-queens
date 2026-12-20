'use strict';
// Each actor uses a foot anchor. Clothes, expression and stride are separate layers.
const hair={k:'#211b30',s:'#422638',m:'#6d3931',l:'#a35536',o:'#c47743',f:'#ffc283',d:'#dc795c',h:'#ffe0a0',a:'#ed8d6a',w:'#fff6db',p:'#4d3352',r:'#af4845'};
const face=`
.......kkkkk..kk.....
.....kkllllskkmsk....
...kkmmoooolllmmk....
..kmmloollllmmmlmkk..
..kmlolllmmmmllmmsk..
.kmlollmmmmmmmmmmsk..
.kmlmlmmmlmmmsmmmsmk.
.kmmmmmmsmmssdmmsmsk.
.ksmmmsdmssddfssmssk.
.kssmsdssddfffdssssk.
..kssdfffffffffddsk..
.kdskffkkffffkkffsdk.
.kffdfhffffffffffdfk.
.kdfdfhkkffffkkffdfk.
..kkdfhkkffffkkfdkk..
...kdfhaaafffaafdkk..
....kdfffkkkkffddk...
.....kddffffffddk....
......kkddddddkk.....
........kkkkkk.......
`;
const side=`
......kkkkk..kk......
....kklllllkkmlkk....
...kmlooolllllmmk....
..kmlolllllmmlmmmk...
.kmlolllmmmmmmlmmkkk.
.kmllmmmmmmmmmmmlmmk.
.kmlmmmmmmsmmmssmmmk.
ksmmmmmmsmssmsddsskk.
ksmmmmsmmssmsdfffdk..
kssmsmmmssmsdffffdk..
.ksmskddsssdfffkkdk..
.ksskfffdssdffffffk..
.ksskfdffdsdffhkkfk..
..kskddffdffffhkkfk..
...kskddffffffffffdk.
...ksskddffffaaafffk.
....kkkddfffffffkkk..
.......kdddffffffk...
........kkdddddkk....
..........kkkkk......
`;
const back=`
.......kkkkk..kk.....
.....kkllllskkmsk....
...kkmmoooolllmmk....
..kmmloollllmmmlmkk..
..kmlolllllmmllmmsk..
.kmlolllmmmmmmmmmsk..
.kmlmlmmlmmmmmsmmsmk.
.kmmmmmlmmmmmmsmmsmk.
.ksmmmlmmmmmsmmmmsmk.
.ksmmmmmmsmmmmmmsmsk.
..kssmmmsmmmmsmsssk..
.kdsmmmsmmmmssmmmsdk.
.kfssmssmmmssmmsssfk.
.kdfssssmsssmmsmsdfk.
..kkssssssssssssskk..
...kkssssssssssskk...
.....kssskssksssk....
......kkkdddkdkk.....
......kdddddddk......
.......kkkkkkk.......
`;
const cloth={k:INK,z:'#253463',p:'#395991',b:'#3874d6',l:'#64b7fa',w:'#fff6dc',s:'#874338',r:'#d84b42',o:'#fc793d',a:'#ffba52',f:'#ffbd80',d:'#c77556',n:'#232647',j:'#354b7c',m:'#5880ab'};
const jackets=[{}, {l:'#ff9480',b:'#dd433b',p:'#a12c3e',z:'#682441'}, {l:'#ffe66b',b:'#f79929',p:'#c56037',z:'#94414a'}, {l:'#c7fabe',b:'#43ac8e',p:'#217a75',z:'#2b4464'}, {l:'#edbbfa',b:'#ae7ccd',p:'#754b9d',z:'#443771'},{l:'#fffada',b:'#fffada',p:'#d1caf1',z:'#958eb2'}];
// Face-local coordinates keep the glasses aligned with the walk cycle and portrait.
function heroGlasses(profile,far,blink,frames=false){
 if(far){
  for(let x of [-8,7])box(x,-23,2,1,INK);
  return
 }
 function lens(x,y,w){
  frame(x,y,w,6,frames?'#9d4326':INK,'#ffe0b4');
  if(frames)box(x,y,w,1,GOLD);
  box(x+1,y+1,w-2,1,'#a7dcec');
  dot(x+1,y+1,'#ffffff');
  dot(x+1,y+2,'#d3f4fc');
  if(blink)box(x+2,y+3,3,1,INK);
  else box(x+2,y+2,2,2,INK);
 }
 if(profile){
  box(-4,-23,8,1,INK);
  lens(3,-25,6);
 }else{
  lens(-7,-24,7);
  lens(1,-24,7);
  dot(0,-22,INK);
 }
}
// Indoor socks for a no-shoes house, matched to each party member.
function sockFoot(who,profile,far,d){
 const pal={
  k:INK,w:'#fff8e6',s:'#cfd7ea',
  c:who==='dimitri'?'#299c7b':who==='anna'?'#c9385a':who==='rosa'?'#8c4fb8':who==='nick'?'#26a9d8':'#3874d6',
  t:who==='dimitri'?'#9effd6':who==='anna'?'#ffadc2':who==='rosa'?'#d4b5ea':who==='nick'?'#a6e5f7':'#a9c1e2'
 };
 if(!profile&&d<0)g.scale(-1,1);
 if(far)bitmap(-3,-4,'kwwwwk kcccck kswwsk kssssk .kkkk.',pal);
 else if(profile)bitmap(-3,-4,'kwwwwk.. kcccckk. kswwwttk ksswwttk .kkkkkk.',pal);
 else bitmap(-3,-4,'kwwwwk. kcccck. kswwttk ksswttk .kkkkk.',pal)
}
function person(x,y,who='hero',dir=0,step=0,blink=false,small=false,gear=P.gear,kick=0){
 let frost=who==='nick',artist=who==='rosa',rocker=who==='anna',wind=who==='dimitri',main=who==='hero'||artist||frost||rocker||wind,cook=who==='chef',girl=artist||rocker||['librarian','kid','pilot'].includes(who), suit=who==='host',cap=who==='conductor'||who==='ranger',rev=dir===3,profile=dir===1||rev,far=dir===2,shift=step===0?0:1;
 let outfit=({chef:5,librarian:4,kid:2,neighbor:1,conductor:0,ranger:3,pilot:5,host:4,clerk:3})[who]||0;
 let col={...cloth,...jackets[outfit]}, skin={...hair};
 const socks=main&&gear?.socks,shoe=main&&!socks&&worn('foot',gear),coat=main&&worn('body',gear),head=main&&worn('head',gear);
 if(frost){Object.assign(col,{p:'#123761',b:'#2479b7',l:'#8cebff',z:'#182f55'});Object.assign(skin,{s:'#2e1d26',m:'#543528',l:'#7d5239',o:'#a67652',f:'#ffcca0',h:'#ffe8c2',d:'#d6886c',a:'#eb977f'})}
 if(artist){Object.assign(col,{p:'#342456',b:'#6952a4',l:'#c39beb',z:'#ab2944'});Object.assign(skin,{s:'#672439',m:'#b4373b',l:'#ef633a',o:'#ffb04c',f:'#e39262',h:'#ffbf86',d:'#af5545'})}
 if(rocker){Object.assign(col,{p:'#541b35',b:'#a82b4d',l:'#ff789a',z:'#2a1d3b'});Object.assign(skin,{s:'#2f1b24',m:'#5e2d31',l:'#8e4742',o:'#c9795b',f:'#ffd2ab',h:'#ffecd0',d:'#d68d70',a:'#ee9494'})}
 if(wind){Object.assign(col,{p:'#164a3e',b:'#299c7b',l:'#7cf2bd',z:'#233252'});Object.assign(skin,{s:'#1d1929',m:'#382a3b',l:'#5c4252',o:'#82606e',f:'#e8a87c',h:'#ffcca0',d:'#b86e52',a:'#df8470'})}
 if(coat){
  const [p,b,l]=coat.colors;
  Object.assign(col,{p,b,l,z:p})
 }
 if(cook||cap||suit)Object.assign(skin,{s:'#242031',m:'#3b3043',l:'#594556',o:'#7d6470'});
 if(who==='pilot'||who==='clerk'||who==='ranger'||who==='conductor')Object.assign(skin,{f:'#c27951',h:'#e09063',d:'#934242',a:'#b15542',s:'#251e38',m:'#38243c',l:'#58354a',o:'#794956'});
 if(who==='neighbor')Object.assign(skin,{s:'#72657a',m:'#ab9fae',l:'#e4d2bf',o:'#fff5d5'});
 if(who==='kid')Object.assign(skin,{s:'#92393d',m:'#cb5b38',l:'#f6873d',o:'#ffc054'});
 if(suit)Object.assign(col,{b:'#38304e',l:'#5c536e',p:'#21223d',z:INK});
 at(x,y,()=>{
 if(small)g.scale(.9,.9);if(rev)g.scale(-1,1);
 for(let d of [-1,1]){
 let a=profile?step*d*4:d*4, lift=step===d?2:0;
 if(kick&&profile&&d===1){
  // Lift the knee first. Extend the sneaker from the knee at contact.
  const reach=kick*kick,kx=round(7*kick),ky=round(-5-7*kick);
  a=round(kx+8*reach);lift=round(11*reach);
  for(const [size,col] of [[3,INK],[2,'#42416c']]){
   const leg=(x1,y1,x2,y2)=>line(x1-size,y1-size,x2-size,y2-size,col,size*2);
   leg(0,-10,kx,ky);leg(kx,ky,a,-4-lift)
  }
  at(a,-lift,()=>{
   if(shoe)gearShoe(shoe,true,false,d);
   else bitmap(-3,-6,'kzzzzk kzwzwk kzzwwwk kwwwwwk .kkkkk.',col)
  });
  continue
 }
 at(a,-lift,()=>{
  if(socks){
   bitmap(-3,-9,'kmmmmk kjmmjk kjmjjk kjjjjk kjjjjk',col);sockFoot(who,profile,far,d)
  }else if(shoe){
   bitmap(-3,-9,'kmmmmk kjmmjk kjmjjk kjjjjk',col);gearShoe(shoe,profile,far,d)
  }else bitmap(-3,-9,'kmmmmk kjmmjk kjmjjk kjjjjk knnnnk kzzzzk kzwzwk kzzwwwk kwwwwwk .kkkkk.',col)
 })}
 at(0,-shift,()=>{
 if(artist){
  const u=profile?-11:far?9:-9;
  oval(u,-23+step,6,7,INK);oval(u,-23+step,5,6,skin.m);oval(u,-25+step,4,4,skin.l);
  oval(u-1,-17+step,4,4,INK);oval(u-1,-17+step,3,3,skin.m)
 }
 if(girl){cut(-10,-26,21,18,INK,3);cut(-9,-25,19,16,skin.s,3)}
 if(profile){
 bitmap(-8,-17,`..kkkkkkkkkk.. .krrskblllbpk. korrrkbbbblbpk koarkkpbbllbpk korrrkppbbbbpk krrrskppbbbpzk kaskkkppbbbpzk krrskkppbpppzk krrskkpppppzzk .kkk.kzzzzzzzk .....kkkkkkkk.`,col);
 bitmap(-3+step*2,-14,`.kkkk.. kbllbk. kbllbk. kpbbpk. kppbpk. kppppk. kzzzzk. kdffdk. .kddk.. ..kk...`,col);
 }else{
 bitmap(-9,-17,`...kkkkkkkkkkkk... ..kbllbbbbbbllbk.. .kbblbbbbbbbbbpbk. kblblpblbblbblpbbk klbbplbpbbpbblpbbk klbbplbwbbwbbppbpk kbbpklbwbbwbbpkbpk kpppklbbbbbbbpkkkk kzzzkpbbbbbbbpkzzk kdddkpbbbbbbbpkffk kffdkzpppppppzkffk .kkk.kkkkkkkkk.kk.`,col);
 if(!artist&&!frost&&!rocker&&!wind&&(main||who==='pilot')){
 if(far)bitmap(-6,-15,`.kkkkkkkkkkk. korrrrrrrrrsk korraaaaarrrk korrrrrrrrrsk korrrrrrrrrsk koaaaaaaaaask kssrrrrrrrrsk krskkkkkkksrk krkrrrrrrrksk krkoaarrarksk krkrrrrrrrksk ksskkkkkkkssk .kkkkkkkkkkk.`,col);
 else for(let u of [-6,5]){box(u,-15,2,6,'#932d30');box(u,-15,1,5,'#ff7842');box(u,-10,2,1,GOLD)}
 }
 if(cook){box(-5,-13,11,8,'#d13936');box(-4,-13,9,7,'#ef5042');box(-3,-10,7,2,'#ffb062');box(-2,-10,5,1,MILK)}
 if(suit)bitmap(-3,-15,`wwwwwww .wwwww. .wwrww. ..wrw.. ...r... ...r...`,col);
 if(cap){box(-4,-8,9,2,INK);box(-1,-8,3,2,GOLD);box(3,-13,2,2,GOLD)}
 }
 if(coat)gearJacket(coat,profile,far);
 if(artist){
  poly('#fb9921',-5,-15,6,-15,1,-10);box(-5,-15,11,2,GOLD);
  box(-5,-14,3,6,'#fe8723');box(-5,-13,3,2,GOLD)
 }
 bitmap(-10,-34,profile?side:far?back:face,skin);
 if(main){
  if(rocker){
   if(!far){
    for(const u of profile?[4]:[-3,3]){box(u-1,-23,3,1,INK);if(blink){box(u,-22,2,2,skin.f);box(u-1,-20,4,1,INK)}}
    // Teal hair clip & guitar strap across her jacket.
    cut(-9,-32,7,4,INK,1);box(-8,-31,5,2,'#44e0d8');dot(-7,-31,MILK);
    line(-6,-15,5,-8,INK,3);line(-6,-15,5,-8,GOLD,1)
   }
   if(head?.id==='frames')heroGlasses(profile,far,blink,true)
  }else if(artist){
   if(!far){
    for(const u of profile?[4]:[-3,3]){box(u-1,-23,3,1,INK);if(blink){box(u,-22,2,2,skin.f);box(u-1,-20,4,1,INK)}}
    cut(-11,-32,10,7,skin.m,3);oval(-6,-30,3,3,skin.l);shine(-9,-28,GOLD,3);dot(-9,-28,MILK)
   }
   if(head?.id==='frames')heroGlasses(profile,far,blink,true)
  }else if(frost){
   if(!head||head.id==='frames'){
    cut(-10,-36,21,10,INK,4);cut(-9,-35,19,8,'#245fa8',3);
    box(-6,-34,10,1,'#59a8e6');box(-1,-37,3,2,INK);dot(0,-36,'#8cebff');
    if(far){
     cut(-4,-30,9,4,INK,1);box(-3,-29,7,2,skin.m);box(-4,-28,9,1,'#173a6b')
    }else if(profile){
     box(-8,-28,24,3,INK);box(-7,-28,22,1,'#59a8e6');box(8,-27,7,1,'#173a6b');
     box(4,-33,3,3,'#8cebff');dot(5,-32,MILK)
    }else{
     box(-10,-28,21,3,INK);box(-9,-28,19,1,'#59a8e6');box(-8,-27,17,1,'#173a6b');
     frame(-2,-33,5,4,'#173a6b','#8cebff');dot(0,-32,MILK)
    }
   }
   box(-7,-16,14,3,'#8df1ff');box(3,-15,3,6,'#428cd0');box(3,-12,3,1,ICE);
   if(!far){box(-6,-12,5,3,MILK);box(-5,-11,3,1,'#804679')}
   if(head?.id==='frames')heroGlasses(profile,far,blink,true);
   else if(blink&&!far)for(let u of profile?[4]:[-3,3]){box(u,-21,2,2,skin.f);box(u-1,-20,4,1,INK)}
  }else heroGlasses(profile,far,blink,head?.id==='frames');
  if(head)gearHat(head,profile,far)
  const weapon=worn('weapon',gear);
  if(weapon)floatingWeapon(weapon,profile,far)
 }
 else if(blink&&!far){for(let i of profile?[4]:[-3,3]){box(i,-21,2,2,skin.f);box(i-1,-20,4,1,INK)}}
 if(!profile&&!far){
 if(cook||suit){box(-4,-19,9,2,INK);box(-5,-18,11,2,INK);box(-1,-17,3,1,skin.f)}
 if(who==='librarian'||who==='neighbor'){for(let i of [-6,1]){frame(i,-23,6,5,INK,'#abccd298');dot(i+1,-22,'#fff')}box(0,-22,1,1,INK)}
 if(girl){box(-8,-22,2,8,skin.m);box(7,-22,2,8,skin.m);box(-9,-17,2,2,GOLD);box(8,-17,2,2,GOLD);box(-2,-18,4,1,'#9b3b52')}
 if(cook)bitmap(-11,-42,`........kkkkkkk........ ......kkwwwwwwwkk...... ..kkkkwwwwwwwwwwwkkkk.. .kwwwwwwwwwwwwwwwwwwwk. kwwwwwwwwwwwwwwwwwwwwwk kwwwwwwwwwwwwwwwwwwwwwk kpwwwwwwwpwwwwpwwwwwwpk .kppwwwwwpwwwwpwwwwppk. ..kkwwpwwpwwwwpwwppkk.. ...kwwpwwwwwwwwwwppk... ...kpppppppppppppppk... ...kwwwwwwwwwwwwwppk... ...kwwwwwwwwwwwwwppk... ...kkkkkkkkkkkkkkkkk...`,col);
 if(cap){cut(-11,-35,23,8,INK,3);cut(-10,-34,21,6,col.p,2);box(-9,-30,19,1,GOLD);box(-10,-28,21,2,INK);box(-2,-33,5,3,GOLD);dot(0,-32,MILK)}
 if(who==='pilot'||who==='kid'){cut(-10,-35,21,8,INK,4);cut(-9,-34,19,6,col.b,3);box(-8,-29,21,2,INK);box(-2,-32,4,3,MILK)}
 }
 })
 })
}
function puppy(x,y,d=0,step=0,collar=wornCollar()){
 at(x,y,()=>{
 if(d===3)g.scale(-1,1);
 let k={k:'#292037',b:'#81503c',c:'#bb7641',s:'#e4a455',t:'#ffd68e',w:'#fff8de',m:'#c3ac9d',p:'#f48483',r:'#d94d3d',z:'#372339'};
 for(let i=0;i<2;i++){cut(-6+7*i,-6-(step===i?1:0),6,7,INK,1);box(-5+7*i,-5-(step===i?1:0),4,5,'#fff6d9')}
 at(0,step===0?0:-1,()=>{
 if(d===1||d===3){bitmap(-13,-14,`..kkk........... .kwwwkk........ kwtkkwwkkkkk... kssk.obwwwwwk.. .kssktwwwwwwk.. ..kkttwccwtwwk. ..kwwttsccwwwk. ..kwwwwwttwwwk. ..kmwwwwwwwwmk. ..kmwmwmwmwmmk. ...kmwkkkmwmk.. ....kk...kkk...`,k);g.translate(5,1)}
 else {bitmap(-8,-12,`...kkkkkkkkkk.. ..kwwwwwswwwwk. .kwwwccttwwwwk. .kwmwwwwwwwmwk. .kwwmwwwwwmwwk. .kmwwwwwwwwwmk. .kmmwwwwwwwmmk. ..kmmwwwwwmmk.. ...kkkkkkkkk...`,k)}
 if(d===2){bitmap(-8,-20,`....kkkkkkkk.... ..kktttccsssksk. .ktttccscccbcck. kcttststcccsssbk kccssttttsssccbk kbccwwtwwwwwscbk kbbswwwwwwwwsbbk .kbswmwwwwmwmbk. ..kkwmwmmwmwkk.. ....kkkkkkkk....`,k);if(collar){box(-6,-10,12,2,collar.color);box(-5,-10,9,1,collar.light)}
 oval(0,-7,4,3,INK);oval(0,-7,3,2,'#fff8de');dot(-1,-8,k.s);return}
 box(-5,-7,11,2,k.r);box(-1,-6,3,3,GOLD);
 if(collar){
  box(-6,-7,13,4,collar.edge);box(-6,-7,13,3,collar.color);
  box(-5,-7,11,1,collar.light);cut(-2,-6,5,5,INK,1);cut(-1,-5,3,3,collar.light,1)
 }
 if(typeof P!=='undefined'&&told('bestdog')){
 poly(INK,-6,-9,0,-6,6,-9,6,-2,0,-4,-6,-2);
 poly('#ff5a4d',-5,-8,0,-5,5,-8,5,-3,0,-5,-5,-3);box(-1,-6,3,3,collar?.light||GOLD)
 }
 bitmap(-10,-21,`......kk.k..kk....... ....kkwwkwkkwwkk..... ...ksttwwwwwwttskk... ..kssttwwwwwttsscck.. .kccssstwwwtssscbcbk. .kcbcttwwwwwttscbcbk. kbccsttwwwwwttssccbbk kbcctkkkwwwkkkttccbbk kbcctkwkwwwkwkttccbbk kbcbtkkkwwwkkkttbcbbk kbcbwwwwwkwwwwwmbbbbk .kbbwwwmkkkmwwwmmbbk. ..kkmwwwwkwwwwwmmkk.. ....kmwwwppwwwmmk.... .....kkmwppwmmkk..... .......kkkkkkk.......`,k)
 })
 })
}
const iconColors={k:'#111631',w:'#fff6d9',s:'#cfdaed',b:'#4e99de',c:'#84eafa',m:'#62c975',g:'#29826b',y:'#ffce55',o:'#ec823f',r:'#df4b42',p:'#933849',h:'#ff8870',v:'#8168b7',n:'#23304b',a:'#b58058',d:'#784449'};
const icons={
sun:`.......yy....... ...y...yy...y... ..y.y......y.y.. ...y..oooo..y... .....oyyyyo..... ....oywwyyyo.... .y.oywyyyyyyo.y. yy.oywyyyyyyo.yy ...oyyyyyyyoo... ....oyyyyooo.... .....oooooo..... ...y........y... ..y....yy....y.. .......yy.......`,
pin:`.....kkkkkk..... ...kkhhhhhhkk... ..khhrrrrrrrpk.. .khrrrkkkrrrrpk. .krrrkwsskrorpk. .khrrkwwskrrrpk. .krrrkwsskrorpk. ..krrrkkkrrrpk.. ..krrrrrrrrppk.. ...krrrrrrppk... ....krrrrppk.... .....krrppk..... ......krpk...... .......kk.......`,
map:`.....kk....kk... ...kkwwkk.kwwkk. .kkwwwwsskmwwwkk kwwmcwwsskwmwyyk kwmmmcwsskwymmyk kwmmmcwsskywmmwk kwyyycwsbywmmmwk kywwwbyybcwwwwwk kwmmwcbsskwrrrwk kwmmwcbsskrwrwwk kwmmwcbsskwrrrwk kwwwkkbsskwrwwwk kwkk..ksskwmwkk. kk.....kkkwkk... .........kk.....`,
bag:`.....kkkkkk..... ....koyyyyok.... ...kkoddddokk... ..khhrrrrrrrpk.. .khhrrrhhhrrrpk. .khrroyyyyorppk. .krrroddddorppk. .krrrrrrrrrrppk. kkrrkkkkkkkkppkk kykkooooooookkyk krkkhrrrrrrpkkpk krkkyyyyyyyykkpk kpkkrddyyddpkkpk .kkkrrooooppkkk. ..kkppppppppkk.. ....kkkkkkkk....`,
sound:`........k....... .......kwk..w... ......kwwk...w.. .....kwwwk.w..w. .kkkkwwwwk..w..w kwwwwwwwsk..w..w kwwwwwwwsk..w..w kwwwwwwwsk..w..w kssssssssk..w..w .kkkkswssk..w..w .....kswsk.w..w. ......kssk...w.. .......ksk..w... ........k.......`,
muted:`........k....... .......kwk...... ......kwwk...... .....kwwwk...... .kkkkwwwwk.h...h kwwwwwwwsk..h.h. kwwwwwwwsk...h.. kwwwwwwwsk..h.h. kssssssssk.h...h .kkkkswssk...... .....kswsk...... ......kssk...... .......ksk...... ........k.......`,
menu:`................ ................ .wwwwwwwwwwwwww. .wwwwwwwwwwwwww. .ssssssssssssss. ................ ................ .wwwwwwwwwwwwww. .wwwwwwwwwwwwww. .ssssssssssssss. ................ ................ .wwwwwwwwwwwwww. .wwwwwwwwwwwwww. .ssssssssssssss.`,
star:`.......kk....... ......kwwk...... ......kwwk...... .....kyyyyk..... kkkkkwyyyyykkkkk kwwyyyyyyyyyyyok .koyyyyyyyyyyok. ..koyyyyyyyyok.. ...koyyyyyyok... ...kyyyyyyyyk... ...kyyyooyyok... ..koyookkoyyok.. ..kookk..kkook.. ..kk........kk..`,
close:`................ ................ ..ww........ww.. ..www......www.. ...www....www... ....www..www.... .....wwwwww..... ......wwww...... .....wwwwww..... ....www..www.... ...www....www... ..www......www.. ..ww........ww.. ................`,
coin:`.....kkkkk...... ...kkwyyyykk.... ..kwyyooooyyk... .kwyookkkkoyok.. .kwooyykyyyook.. kwyoyyykyyyook.. kwyoyykkkyyook.. kwyoyyykyyyook.. kwyoyyykyyyook.. .kyoyykkkyyook.. .koyooyyyyoook.. ..koyyooooyok... ...kkoyyyokk.... .....kkkkk......`,
slice:`..........kk.... ........kkook... ......kkoyyrok.. ....kkoyyrryyok. ..kkoyykyyyyrok. kkoyryyyrryyrok. koyyyryyrryyook. .kyyryyyyyyook.. ..kyyyyyyook.... ...kryyook...... ....kook........ .....kk.........`,
heart:`..kkk..kkk.. .khhrkkrhhk. khhrrrrrrrpk khrwrrrrrrpk khrrrrrrrrpk krrrrrrrrrpk .krrrrrrrpk. ..krrrrrpk.. ...krrrpk... ....krpk.... .....kk.....`
};
function icon(name,x,y,z=1){bitmap(x-8*z,y-7*z,icons[name],iconColors,z)}
function balloon(x,y,t='!',yellow=true){
 at(x,y+round(sin(time*4)*1.5),()=>{
 cut(-10,-19,21,19,INK,4);cut(-9,-18,19,17,yellow?GOLD:MILK,3);box(-6,-18,13,1,'#fff4a9');
 poly(INK,-4,-1,4,-1,0,4);poly(yellow?GOLD:MILK,-3,-2,3,-2,0,2);
 if(t==='!'){box(-1,-15,3,7,INK);box(-1,-6,3,2,INK)}
 else mid(t,0,-13,INK,1,1)
 })
}

// A spinning reel with a strip of film trailing the loose end.
function filmReel(x,y,scale,spin,side){
 const rim=side<0?ICE:GOLD,metal=side<0?'#4685b4':'#d77c3f';
 at(x,y,()=>{
  g.scale(-side*scale,scale);
  for(let i=0;i<6;i++){
   const a=-12-i*9,b=round(1.8*sin(spin*.75-i*.8));
   box(a,b-5,10,11,INK);
   box(a+1,b-3,7,7,metal);box(a+2,b-2,5,5,'#2d315a');
   for(let j of [-4,4]){box(a+1,b+j,2,1,MILK);box(a+5,b+j,2,1,MILK)}
   if(i%2===0)shine(a+4,b,rim,1)
  }
  oval(0,0,10,10,INK);oval(0,0,9,9,metal);oval(0,-1,9,8,rim);
  oval(0,0,8,8,INK);oval(0,0,7,7,rim);oval(-1,-1,6,6,MILK);
  for(let i=0;i<5;i++){
   const angle=spin+i*Math.PI*2/5;
   oval(round(5*cos(angle)),round(5*sin(angle)),2,2,INK)
  }
  oval(0,0,2,2,metal);oval(0,0,1,1,INK);dot(0,0,MILK)
 })
}

// The leader travels down from the sky. At age zero the whole bolt lights up.
function labLightning(x,y,z,age,charge){
 if(age>=.6)return;
 const h=y-44,span=min(x-14,W-x-14,h),u=clamp(1+age/charge,0,1);
 const fade=clamp((.4-age)/.22,0,1),jitter=round(sin(floor(age*24)*2.4)*z);
 const blue='#296aff',cyan='#60efff',gold='#ffdb47',white='#fffef0';
 at(x,y,()=>{
  // Keep the forks on the same elbows as the channel, without using combat RNG.
  const elbow=round(.2*span)+jitter,bend=round(-.43*h);
  function arc(path,edge,core){
   const r=max(1,round(z*.48*fade));
   for(const [d,c] of [[r,edge],[0,core]])for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],[p,q]=path[i];
    line(round(a)-d,round(b)-d,round(p)-d,round(q)-d,c,2*d+1)
   }
  }
  if(fade>0){
   const head=round(y*u);
   crop(-x,-y,W,head+1,()=>{
    arc([[elbow,bend],[-.16*span,bend+2*jitter],[-.11*span,-.34*h],[-.46*span,-.26*h],[-.63*span,-.09*h+jitter]],blue,cyan);
    arc([[.68*span,-.76*h],[span,-.61*h+jitter],[.94*span,-.55*h],[1.34*span,-.4*h-jitter]],blue,white);
    // Offset both edges of each zigzag to taper the luminous core to a point.
    function layer(w,c){
     const side=d=>[[span+45+d,-y-1],[.64*span+1.9*d-jitter,-.85*h-.74*d],
      [.89*span+1.9*d-jitter,-.9*h-.74*d],[elbow+2*d,bend-.78*d],
      [.61*span+1.65*d+jitter,-.51*h-.7*d],[0,0]];
     poly(c,...side(-w).concat(side(w).reverse()).flat().map(round))
    }
    const size=z*(age<0 ? .45+.55*u : 1)*fade;
    layer(size*3.2,'#3230bd');layer(size*2.7,blue);layer(size*2,cyan);
    layer(size*1.4,gold);layer(size*.94,white)
   })
  }
  if(age<0)return;
  const burst=clamp(1-age/.28,0,1);
  if(age<.4){
   for(const d of [-1,1]){
    const reach=d*z*(15+min(age*64,10));
    arc([[0,0],[reach*.47,z*4+jitter*d],[reach*.39,z*1],[reach*.78,z*5-jitter],[reach,z*2+jitter*d]],blue,white);
    arc([[reach*.78,z*5-jitter],[reach*.74,z*8],[reach*1.15,z*11+jitter*d]],gold,white)
   }
  }
  if(burst){
   const r=round(11*z*burst);
   for(const [s,c] of [[r,gold],[round(r*.72),white]]){
    const k=round(s*.24);
    poly(c,-s,0,-k,-k,0,-s,k,-k,s,0,k,k,0,s,-k,k)
   }
  }
  for(let i=0;i<14;i++){
   const p=age/(.4+i%4*.065);if(p>=1)continue;
   const a=i*2*Math.PI/14+.22,r=z*(4+(23+i%3*5)*p*(2-p));
   shine(r*cos(a),r*.58*sin(a)-4*z*p,i%2?gold:cyan,max(1,round(z*1.3*(1-p))))
  }
 })
}
