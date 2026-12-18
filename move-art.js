'use strict';
function finaleBurst(x,y,z,age){
 const t=clamp(age/.65,0,1);
 if(t>=1)return;
 at(x,y,()=>{
  g.globalAlpha=1-t*t;
  for(let d of [-1,1]){
   const sx=d*z*(20+8*t);
   poly('#fff79242',sx-6,-y,sx+6,-y,14*z,19*z,-14*z,19*z);
   for(let j=0;j<3;j++){
    const a=round(d*z*(18+30*t+4*j));
    box(a,-y,4*z,y+22*z,[ROSE,'#c22a5a','#932353'][j])
   }
  }
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9+.6*t,r=(3+39*t+(i%2)*7)*z;
   shine(cos(a)*r,sin(a)*r,i%2?GOLD:MILK,round((1-t)*4*z))
  }
 })
}
// One 16-pixel sprite per command, shared by battle, the move lists and rewards.
const moveStamps=new Map();
function moveIcon(name,x,y,z=1){
 let sprite=moveStamps.get(name);
 if(!sprite){
  sprite=surface(16,16);moveStamps.set(name,sprite);
  on(sprite,()=>paintMove(name))
 }
 stamp(sprite,x,y,z)
}
function paintMove(name){
 if(['Strike','Flurry','Ice Lock','Blizzard','Snow Fort','Thaw','Avalanche'].includes(name))return iceSymbol(name);
 if(['Cinder','Fireball','Heat Wave','Fire Wall','Kindle','Sunburst'].includes(name))return fireSymbol(name);
 const k=INK,w='#fffada',white='#ffffff',r='#ff5260',rose='#ff96af',amber='#ff982e',
  blue='#3777ec',aqua='#51e8ef',sky='#8dd9ff',green='#4ade94',yellow='#fff274',
  purple='#aa73ff',lilac='#edb8ff',steel='#7595bd';
 const pal={k,w,r,o:amber,y:yellow,b:blue,a:aqua,h:sky,g:green,p:purple,l:lilac,s:steel,i:white,f:rose};
 const draw=rows=>bitmap(0,0,rows,pal);
 function bead(x,y,a,b,c){
  oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)
 }
 function paw(x,y,c){
  bead(x,y+2,4,3,c);
  for(let i of [-1,1]){
   bead(x+4*i,y-1,2,2,c);bead(x+2*i,y-4,2,2,c)
  }
  box(x-2,y+1,3,1,w)
 }
 function bolt(x,y,c,d){
  poly(k,x+4,y,x+10,y,x+7,y+5,x+11,y+5,x,y+16,x+3,y+9,x-1,y+9);
  poly(c,x+5,y+1,x+8,y+1,x+5,y+6,x+9,y+6,x+2,y+13,x+5,y+8,x+1,y+8);
  line(x+5,y+2,x+2,y+7,d)
 }
 switch(name){
 case 'Double Feature':
  draw(`................
 ...kkkk..kkkk...
 ..khhhskkhhhsk..
 .khikihshikihsk.
 .khkkkhshkkkhsk.
 .khikihshikihsk.
 ..kshhskkshhsk..
 ..kkkkkkkkkkk..k
 .kaaaaaaaaak.kkb
 .kawwwaaaaakkkhb
 .kabbbbbbbakabhb
 .kabbbbbbbakkkhb
 .kbbbbbbbbbk.kkb
 ..kkkkkkkkk....k
 ................
 ................`);break;
 case 'Lab Spark':
  bolt(3,0,GOLD,white);shine(2,4,aqua,1);shine(13,12,sky,1);break;
 case 'Rewind':
  for(let d of [0,7]){
   poly(k,d,8,d+8,1,d+8,16);poly(green,d+2,8,d+7,4,d+7,13);
   line(d+2,8,d+6,5,w);box(d+6,6,1,6,'#1eae97')
  }break;
 case 'Bay Mist':
  draw(`....kk....kk....
 ...klpk..klpk...
 ....kk....kk....
 .kk..kkkkkk.....
 kpak.kiiiik.....
 .kk..kh..hk.....
 .....kh..hk..kk.
 ....khw..ihkklpk
 ....khipplhk.kk.
 ...khplllpphk...
 ..khlpwppwpphk..
 .khplpppplppphk.
 .khppplpppplphk.
 .khhhhhhhhhhhhk.
 ..kkkkkkkkkkkk..
 ................`);break;
 case 'Lullaby':
  draw(`................
 .....kkkk.......
 ...kkyywk..kiii.
 ..kyywkk...kiii.
 .kyywk.....ki...
 .kyywk....kki...
 kyywk....kiik...
 kyywk.....kk....
 kyywk...........
 koyywk.......kk.
 .koyywkk...kkyk.
 .koyyyykkkkyyk..
 ..kooyyyyyook...
 ...kkoooookk....
 .....kkkkk......
 ................`);shine(14,6,lilac,1);break;
 case 'Lab Spark II':
  bolt(0,1,purple,lilac);bolt(6,-1,aqua,white);shine(3,3,yellow,1);shine(12,12,yellow,2);break;
 case 'Triple Feature':
  draw(`...........kkkk.
 .......kkkkwwrk.
 ...kkkkwwrrwwrk.
 ..kwwrrwwrrkkk..
 .krwrrrkkkk.....
 .krkkkkkkkkkkkk.
 .kiirrwiirrwiik.
 .krrrrrrrrrrrrk.
 .kkkkkkkkkkkkkk.
 .kr..ww.ww.wwrk.
 .kr..ww.ww.wwrk.
 .kr..ww.ww.wwrk.
 .kr..ww.ww.wwrk.
 .krrrrrrrrrrrrk.
 .kkkkkkkkkkkkkk.
 ................`);break;
 case 'Static Storm':
  draw(`......kkkk......
 ....kkiiiikk....
 ...kihhhhihkk...
 .kkihhhhhhhhkkk.
 kwhhhbhhhhhhhihk
 khhhbbbbbhhhhhhk
 kbbbbbbbbbbbbbbk
 .kkkyykkkkyykkk.
 ...kyyk..kyyk...
 ..kyykk.kyykk...
 ..kyyyykkyyyyk..
 ..kkkyyk.kyyk...
 ....kyk.kyyk....
 ...kyk..kyk.....
 ...kk...kk......
 ................`);break;
 case 'Grand Finale':
  draw(`rkk....yy....kkr
 rork...yy...kror
 rrk...kyyk...krr
 ork...kyyk...kro
 rrk..kywyyk..krr
 rkkyyywwwyyyykkr
 okkywwwwyyooykko
 rrkkyywwyyoykkrr
 yyk.kyyyyook.kyy
 orkk.kyyyok.kkro
 rrk.kyyyyook.krr
 rrk.kyookook.krr
 orrkyykkkkyykrro
 rorkkk....kkkror
 rrrk........krrr
 ................`);shine(2,3,w,1);shine(13,12,w,1);break;
 case 'Bite':
  draw(`................
 ....kkkkkkkk....
 ..kkrffffffrkk..
 .krwwiiiiiiiwrk.
 .kwwwwwwwwwwwwk.
 .kkiiwkwwkwiikk.
 ..kiwk.kk.kwik..
 ..kwk......kwk..
 ...k........k...
 ..k.k......k.k..
 .kwkwk.kk.kwkwk.
 .kiiwkwiiwkwiik.
 .krwwwwwwwwwwrk.
 ..krrrrrrrrrrk..
 ...kkkkkkkkkk...
 ................`);break;
 case 'Kick':
  draw(`...........y....
 ...kkkk...y..y..
 ..krrrfk....yo..
 ..krirrfk.....y.
 .krrrirrk.......
 .krffrirrkk.....
 .krrkrrirrfkk...
 .krrrkrrrrrrikk.
 .kwwwhkkkkkwiiik
 .kwwwwwwwwwwwwik
 ..kkkkkkkkkkkkk.
 ................`);
  box(0,12,9,1,sky);box(4,14,8,1,white);break;
 case 'Pounce':
  paw(7,9,GOLD);shine(13,2,w,2);break;
 case 'Big Bark':
  draw(`................
 ............a...
 ........kk...a..
 ......kkwk.a..a.
 ....kkwwhk..a.a.
 ..kkwhhhhk..a..a
 .khhhhbbhk..a..a
 .khhbbbhhk..a..a
 .kbbbbbkhk..a..a
 ..kkbbkhhk..a.a.
 ...kkwk.kk.a..a.
 ...krkk......a..
 ...krk......a...
 ...krk..........
 ....k...........
 ................`);break;
 case 'Good Boy':
  draw(`................
 ...kkk....kkk...
 ..kfffk..kfffk..
 .kfiiffkkfffffk.
 kfiirrrrrrrrffrk
 kfirrrrwwrrrrrrk
 kfrrrrrwwrrrrrrk
 krrrrwwwwwwrrrrk
 .krrrwwwwwwrrrk.
 .krrrrrwwrrrrrk.
 ..krrrrwwrrrrk..
 ...krrrrrrrrk...
 ....kkrrrrkk....
 ......krrk......
 .......kk.......
 ................`);break;
 case 'Guard Dog':
  draw(`......kkkk......
 ...kkkhiihkkk...
 .kkhiihaahiihkk.
 .khhaaaaaaaahhk.
 .khaabbbbbbaahk.
 .khabbbwwbbbahk.
 .khabbbwwbbbahk.
 .khabbwwwwbbahk.
 ..khbwwwwwwbhk..
 ..khbbwwwwbbhk..
 ...khbbbbbbhk...
 ...khaabbbahk...
 ....khhaaahk....
 .....khhhhk.....
 ......kkkk......
 ................`);break;
 case 'Stay':
  bead(5,12,5,3,sky);bead(11,11,4,4,aqua);oval(8,12,5,2,sky);
  label('Z',5,1,w,1,1);box(0,4,3,1,lilac);dot(1,5,lilac);box(0,6,3,1,lilac);break;
 case 'Growl':
  draw(`................
 .r..r......r..r.
 ..r..........r..
 ...kkkkkkkkkk...
 .kkrrrrrrrrrrkk.
 krwwwwwwwwwwwwrk
 krwwwkwwwwkwwwrk
 krkwkkkkkkkkwkrk
 krkwkkkkkkkkwkrk
 krkkkkkkkkkkkkrk
 krkwwkkkkkkwwkrk
 .kwwwffffffwwwk.
 ..krrrrrrrrrrk..
 ...kkkkkkkkkk...
 ................
 ................`);break;
 case 'Zoomies':
  for(let i=0;i<3;i++)box(i%2?0:1,5+3*i,8-i,1,i===1?yellow:amber);
  paw(10,8,amber);break;
 case 'Intimidating Bark':
  draw(`.......rr.......
 ..r...krrk...r..
 ..ork.krrk.kro..
 ...orkkyykkro...
 ...kyyywwyyyk...
 .kkoyyywwyyyokk.
 .rrooyywwyyooor.
 ...rooywwyoor...
 ...rooowwooor...
 .rrooookkooooorr
 ..krroywwyorrrk.
 ...kroywwyork...
 ..krrooooorrk...
 ..rk..krrk..kr..
 ......krrk......
 .......rr.......`);break;
 case 'Grumpy Old Man':
  draw(`.r.r........r.r.
 ..rr..kkkk..rr..
 rr..kkwwwwkk..rr
 ...kwoowwoowk...
 .kkowwwwiwwwokk.
 kookswwwwwwskook
 kookkwkwwkwkkook
 kookwkkwwkkwkook
 kookwkkwwkkwkook
 kookwwikkwiwkook
 .kkkwwkkkkwwkkk.
 ...kwkkwwkkwk...
 ...kwwwwwwwwk...
 ....kkswwskk....
 .....krrrrk.....
 ......kyyk......`);break;
 case 'Back':
  draw(`................
 .....kk.........
 ....khk.........
 ...khhkkkkkk....
 ..khhhhhhhhhhkk.
 .khiiiiiiiiihhk.
 ..khhhbbbbbbbhhk
 ...khhkkkkkkbhhk
 ....khk.....kbhk
 .....kk.....kbhk
 ............khhk
 ..........kkhhk.
 .........khhhk..
 .........kkkk...
 ................
 ................`);break;
 case 'Run':
  for(let i=0;i<3;i++)box(i%2?0:2,5+i*3,5,1,w);
  line(7,6,9,10,amber,3);line(9,10,13,10,amber,3);box(6,13,9,2,w);
  line(7,6,11,4,r,3);break;
 default:
  bead(7,6,5,6,steel);oval(7,6,2,3,k);
  frame(1,6,13,10,k,'#8293b7');box(3,7,9,1,sky);label('?',5,8,w)
 }
}
