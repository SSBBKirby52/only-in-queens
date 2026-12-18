'use strict';
const canvas=document.getElementById('screen'), screen=canvas.getContext('2d',{alpha:false}), floor=Math.floor, round=Math.round, max=Math.max, min=Math.min, abs=Math.abs, sin=Math.sin, cos=Math.cos, clamp=(a,l,h)=>max(l,min(h,a)), mod=(a,b)=>(a%b+b)%b;
let W,H,g=screen, time=0, seed=142;
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function int(a,b){return a+floor(rand()*(b-a+1))}
const pick=a=>a[int(0,a.length-1)], surface=(w,h)=>{let ca=document.createElement('canvas');ca.width=w;ca.height=h;return ca};
function on(c,fn){let prev=g;g=c.getContext('2d');g.imageSmoothingEnabled=false;fn();g=prev}
function stamp(s,x,y,z=1,w=s.width,h=s.height){g.drawImage(s,round(x),round(y),round(w*z),round(h*z))}
function at(x,y,fn){g.save();g.translate(round(x),round(y));fn();g.restore()}
function crop(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function dot(x,y,c){box(x,y,1,1,c)}
function line(x,y,x1,y1,c,n=1){const r=max(abs(x-x1),abs(y-y1),1);for(let i=0;i<=r;i++)box(x+(x1-x)*i/r,y+(y1-y)*i/r,n,n,c)}
function poly(c,...p){
 let len=p.length, lo=1e8,hi=-1e8;
 for(let i=1;i<len;i+=2){lo=min(lo,p[i]);hi=max(hi,p[i])}
 for(let y=lo;y<=hi;y++){let a=[];
 for(let i=0,j=len-2;i<len;j=i,i+=2){if((p[i+1]>y)!=(p[j+1]>y))a.push(round(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1])))}
 a.sort((l,r)=>l-r);for(let i=0;i<a.length-1;i+=2)box(a[i],y,a[i+1]-a[i]+1,1,c)}
}
function oval(x,y,w,h,c){for(let i=-h;i<=h;i++){let d=round(w*Math.sqrt(1-i*i/((h+.35)**2)));box(x-d,y+i,d*2+1,1,c)}}
function frame(x,y,w,h,b,c,n=1){box(x,y,w,h,b);box(x+n,y+n,w-n*2,h-n*2,c)}
function cut(x,y,w,h,c,s=2){box(x,y+s,w,h-s*2,c);for(let i=0;i<s;i++){let d=s-i;box(x+d,y+i,w-d*2,1,c);box(x+d,y+h-1-i,w-d*2,1,c)}}
const INK='#191a33',NAVY='#1b2343',PANEL='#212a4b',EDGE='#45557a',MILK='#fff6db',GOLD='#ffcf57',ICE='#80e5fa',MINT='#80edb4',ROSE='#ff8b86',FADE='#b8c6e5',SH='#28224545',SHADE='#25233c6b';
const glyphs={
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'07020202020207',J:'0701010101110e',K:'11121418141211',L:'1010101010101f',M:'41635549414141',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'111111110a0a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
a:'00000e010f110f',b:'10101e1111111e',c:'00000708080807',d:'01010f1111110f',e:'00000e111f100f',f:'0304040e040404',g:'00000f11110f010e',h:'10101e11111111',i:'01000101010101',j:'0100010101010106',k:'0808090a0c0a09',l:'01010101010101',m:'00007649494949',n:'00001e11111111',o:'00000e1111110e',p:'00001e11111e1010',q:'00000f11110f0101',r:'00000b0c080808',s:'0000070806010e',t:'04040e04040403',u:'0000111111110f',v:'00001111110a04',w:'00004149494936',x:'0000110a040a11',y:'00001111110f010e',z:'00001f0204081f',
0:'0e11131519110e',1:'02060202020207',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204040808',8:'0e11110e11110e',9:'0e11110f01010e',
' ':'00000000000000','!':'01010101010001','?':'0e110102040004','.':'00000000000001',',':'0000000000000102',"'":'01010000000000','"':'05050000000000',':':'00010000000100','-':'0000000f000000','+':'0004041f040400','/':'01010204081010','(':'01020404040201',')':'04020101010204','%':'19190204081313','$':'040f140e051e04','&':'0c12140815120d','>':'00040201020400','<':'00010204020100','#':'000a1f0a1f0a00','*':'0004150e150400','=':'00000f000f0000','@':'0e11171710110e','~':'0000000d120000'
};
const letras={};
for(const [char,data] of Object.entries(glyphs)){
 const lines=data.match(/../g).map(h=>parseInt(h,16)), w=char===' '?3:Math.ceil(Math.log2(max(...lines)+1)), pixels=[];
 lines.forEach((n,y)=>{for(let j=0;j<w;j++)if(n&(1<<(w-j-1)))pixels.push([j,y])});letras[char]={w,pixels};
}
function measure(t,z=1,b=0){let len=-z;for(let ch of ''+t)len+=((letras[ch]||letras['?']).w+1)*z+(ch==' '?0:b);return max(0,len)}
function label(t,x,y,c=MILK,z=1,b=0,align='left'){
 t=''+t;if(align!=='left')x-=round(measure(t,z,b)/(align==='center'?2:1));g.fillStyle=c;
 x=round(x);y=round(y);for(let ch of t){let a=letras[ch]||letras['?'];for(let [i,j] of a.pixels)g.fillRect(x+i*z,y+j*z,z+b,z);x+=(a.w+1)*z+(ch==' '?0:b)}
}
function mid(t,x,y,c=MILK,z=1,b=0){label(t,x,y,c,z,b,'center')}
function wrap(t,w,b=0,z=1){let out=[];for(let part of t.split('\n')){let s='';for(let word of part.split(' ')){if(s&&measure(s+' '+word,z,b)>w){out.push(s);s=''}s+=(s?' ':'')+word}out.push(s)}return out}
function paragraph(t,x,y,w,c=MILK,dy=12,b=0){let ls=wrap(t,w,b);ls.forEach((s,i)=>label(s,x,y+i*dy,c,1,b));return ls.length*dy}
function panel(x,y,w,h,border=MILK,color=PANEL){
 cut(x-1,y+2,w+2,h+1,'#16172e77',5);cut(x,y,w,h,'#12152d',5);cut(x+1,y+1,w-2,h-2,border,4);cut(x+3,y+3,w-6,h-6,'#111832',3);cut(x+4,y+4,w-8,h-8,color,2);
 box(x+6,y+4,w-12,1,'#ffffff18');box(x+6,y+h-5,w-12,1,'#11152b69')
}
function bitmap(x,y,rows,pal,scale=1){let a=typeof rows==='string'?rows.trim().split(/\s+/):rows;for(let j=0;j<a.length;j++)for(let i=0;i<a[j].length;i++){let c=pal[a[j][i]];if(c)box(x+i*scale,y+j*scale,scale,scale,c)}}
function shine(x,y,c=MILK,s=3){box(x-s,y,2*s+1,1,c);box(x,y-s,1,2*s+1,c);if(s>2)box(x-1,y-1,3,3,c);dot(x,y,'white')}
