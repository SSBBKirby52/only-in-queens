'use strict';
// Extra water below the playable grid keeps the bridge in view on tall screens.
const DW=2190,townH=2130,DH=6260,CB=798,AY=500,AVE=160,ground=surface(DW,DH+192),solid=surface(1,1),collide=solid.getContext('2d',{willReadFrequently:true});
const props=[],ripples=[],leaves=[],walkers=[],puffs=[],waters=[],homes=[],stops=[];
let mask;
function block(x,y,w,h,r=0){collide.fillStyle='#000';collide.fillRect(x-r,y-r,w+2*r,h+2*r)}
function unblock(x,y,w,h){collide.clearRect(x,y,w,h)}
function blocked(x,y){if(y>=FLY)return flushingSolid(x,y);if(y>=ASY)return astoriaSolid(x,y);if(y>=HY)return hillsSolid(x,y);if(y>=FY)return forestSolid(x,y);if(y>=RY)return rockSolid(x,y);if(y>=MY)return storeSolid(x,y);return x<0||y<0||x>=DW||y>=DH||mask[floor(y)*DW+floor(x)]>0||atRoadblock(x,y)||atRockGate(x,y)||atForestGate(x,y)}
function texture(x,y,w,h,d,colors,len=2){for(let i=0;i<w*h*d;i++){let j=int(x,x+w-1);box(j,int(y,y+h-1),min(int(1,len),x+w-j),1,pick(colors))}}
const grass=['#62b568','#8fd05f','#a1dc68','#9bd668','#79c060','#70bf61','#b1e674'];
function lawn(x,y,w,h){
 box(x,y,w,h,'#8bd061');texture(x,y,w,h,.045,grass,3);
 for(let i=0;i<w*h/330;i++){let a=int(x+1,x+w-6),b=int(y+1,y+h-3);box(a,b,4,2,'#7bc258');dot(a,b-1,'#4ea85b');dot(a+1,b,'#4ea85b');dot(a+2,b,'#4ea85b');dot(a+3,b-1,'#4ea85b');dot(a+4,b+1,'#b9ea69')}
}
function paving(x,y,w,h,t=16){
 box(x,y,w,h,'#d8c9ad');
 for(let i=x;i<x+w;i+=t){for(let j=y;j<y+h;j+=t){
 let sw=min(t-1,x+w-i),sh=min(t-1,y+h-j);
 box(i+1,j+1,sw,sh,pick(['#efdfc1','#efdfc1','#ebdabc','#ead8b8','#eddcbe','#f0e0c4']));
 box(i+2,j+1,sw-2,1,'#f6e9cc');box(i+1,j+1,1,sh-1,'#f5e6c7');
 if(rand()<.04){line(i+3,j,i+5,j+4,'#d1bb9e');line(i+5,j+4,i+2,j+7,'#d1bb9e');dot(i+3,j+8,'#d1bb9e')}
 }}
 texture(x,y,w,h,.014,['#f8edcb','#d8c7a9','#cfb99e','#ecd1ae'],3)
}
function street(x,y,w,h,v=false,big=false){
 box(x,y,w,h,'#747a8e');texture(x,y,w,h,.052,['#686d84','#797f93','#818499','#6d7388','#777e93'],3);
 let l=v?h:w,q=v?w:h;
 function stripe(a,b,c,d,color){if(v)box(x+b,y+a,d,c,color);else box(x+a,y+b,c,d,color)}
 stripe(0,0,l,4,'#585d78');stripe(0,q-2,l,2,'#51566b');stripe(0,0,l,1,'#424557');
 stripe(0,5,l,1,'#898894');stripe(0,q-5,l,1,'#8c8994');
 for(let i=0;i<l-18;i+=20){stripe(i,0,19,2,'#9193a0');stripe(i,q-1,19,1,'#ada7a1')}
 for(let i=0;i<l-18;i+=29){
 if(big){stripe(i,33,14,2,'#eee8d5');stripe(i,q-35,14,2,'#eee8d5')}
 else stripe(i,floor(q/2)-1,14,2,'#fff1c9')
 }
 if(big){stripe(0,q/2-3,l,2,'#f9ba46');stripe(0,q/2+1,l,2,'#ffcd61');stripe(0,10,l,1,'#e2e5da');stripe(0,q-11,l,1,'#e2e5da')}
 for(let i=0;i<l-12;i+=119){let a=int(2,q-9);stripe(i,a,6,1,'#64677e');stripe(i+5,a+1,3,1,'#64677e');stripe(i+7,a+2,2,1,'#64677e');stripe(i+8,a+3,3,1,'#8b8c99')}
}
function sewer(x,y){
 oval(x,y,8,5,'#b0a8a4');oval(x,y-1,8,5,'#3f445e');oval(x,y-1,7,4,'#5d6274');
 for(let i=-2;i<=2;i+=2){box(x-4,y+i-1,9,1,'#383e55');box(x-1,y+i-1,1,1,'#69697a')}
}
function junction(x,y,r=30,q=30){
 box(x-r,y-q,r*2,q*2,'#747a8e');texture(x-r,y-q,r*2,q*2,.06,['#686d84','#818499','#777c91'],3);
 for(let d of [-1,1]){
 let b=x+d*(r+9),a=y+d*(q+9);
 for(let n=x-r+4;n<x+r-4;n+=8)box(n,a-6,4,13,'#fff3d6');
 for(let n=y-q+4;n<y+q-4;n+=8)box(b-6,n,13,4,'#fff3d6');
 box(b-7,y-q+2,15,q*2-4,'#f6f1de13');box(b+9*d,d===-1?y:y-q,2,q,'#f4edd6');
 box(d===-1?x-r:x,a+d*9,r,2,'#fff3dc');
 }
 if(r>40)sewer(x+24,y-13)
}
const grassDark='#235557',brown='#663a39',wallEdge='#423145';
function foliage(u,v,r,colors,details=1){
 const [k,base,sh,mid,light,hi]=colors;
 let parts=[];
 for(let i=0;i<12;i++){let a=i*Math.PI/6,rr=round(r*int(32,50)/100);parts.push([u+round(cos(a)*r*.66),v+round(sin(a)*r*.59),rr])}
 parts.push([u,v,r*.82|0]);
 for(let [x,y,b] of parts)oval(x,y,b+1,b+1,k);
 for(let [x,y,b] of parts)oval(x,y,b,b,base);
 const clumps=(n,dx,dy,w,h,sz,c,c2)=>{
 for(let i=0;i<n;i++){let a=rand()*6.28,dist=Math.sqrt(rand()),x=round(u+dx+cos(a)*w*dist),y=round(v+dy+sin(a)*h*dist),b=int(2,sz);
 oval(x,y,b,max(1,round(b*.76)),c);box(x-b,y+1,2,2,c2);box(x+b-1,y+1,2,2,c2);dot(x-2,y-b+1,c2);dot(x+b-2,y-1,c2)
 }};
 clumps(24,-r*.04,-r*.12,.81*r,.69*r,max(3,r*.29|0),sh,base);
 clumps(25,-r*.11,-r*.22,.77*r,.67*r,max(2,r*.29|0),mid,sh);
 if(details){
 for(let i=0;i<11;i++){
 let a=i*2.4,dist=Math.sqrt(rand()),x=round(u-r*.18+cos(a)*r*.7*dist),y=round(v-r*.28+sin(a)*r*.65*dist),b=int(3,r*.32|0);
 oval(x,y,b,b*.73|0,mid);oval(x-1,y-2,b-1,max(1,b*.61|0),light);box(x-b+2,y-3,b-2,2,hi);box(x+2,y-4,3,2,light);
 box(x-3,y,2,2,light);box(x-1,y+1,2,1,sh)
 }}
 for(let i=0;i<r*r/5;i++){let a=rand()*6.28,t=Math.sqrt(rand()),x=round(u+.92*cos(a)*r*t),y=round(v+.84*sin(a)*r*t),f=(x-u)*.36+y-v,k=f<-r*.34?pick([light,hi,mid]):f>r*.32?pick([base,sh,mid]):pick([mid,light,sh]);
 box(x,y,int(1,3),1,k);if(rand()<.62)box(x+1,y-1,2,1,k)}
}
const greens=[
 ['#254547','#225756','#337959','#429851','#69b945','#ace04f'],
 ['#244648','#216456','#27835b','#49a657','#79cc4b','#bde969'],
 ['#244344','#205455','#216959','#288f5a','#55b648','#88d65d'],
 ['#354441','#366351','#49894c','#67b948','#9ed744','#e2ef61']
];
const treeArt=[];
function makeTree(i){
 let s=surface(70,84); on(s,()=>{
 let u=31,v=80,r=19+i%4*3;
 poly('#392f39',u-11,v,u-6,v-4,u-5,v-25,u+4,v-29,u+6,v-5,u+11,v,u+3,v,u,v+2,u-3,v);
 box(u-4,v-24,8,22,'#744337');box(u-3,v-20,2,17,'#b5693d');box(u+3,v-24,2,22,'#50323a');box(u-1,v-12,1,4,'#482934');line(u-5,v-20,u-13,v-30,'#4c3334',4);line(u+3,v-17,u+13,v-28,'#4c3334',4);dot(u+2,v-4,'#e49c58');
 foliage(u,v-16-r,r,greens[(i*3+floor(i/4))%4])
 });return s
}
function tree(x,y,n=int(0,11),walk=true){
 const art=treeArt[n]||(treeArt[n]=makeTree(n));
 oval(x+7,y,19+n%4*2,7,'#21354e42');oval(x+3,y,11,4,'#1829484d');
 if(!walk)stamp(art,x-31,y-80);else props.push({x,y,fn:()=>stamp(art,x-31,y-80),tree:true});
 if(walk)block(x-6,y-4,13,7,3)
}
function shrub(x,y,r=8,flowers=false){
 oval(x+2,y+2,r+2,3,SH);foliage(x,y-r+2,r,pick(greens));
 if(flowers){let color=pick(['#ff6387','#ffd644','#fff9dd']);for(let i=0;i<r;i++){let l=x+int(-r+2,r-2),m=y-int(2,2*r-3);box(l-1,m,3,2,color);dot(l,m,MILK)}}
}
function hedge(x,y,w,flowers=false){
 for(let i=x+6;i<=x+w-5;i+=13)shrub(i,y,8,flowers);block(x,y-8,w,9,2)
}
function blooms(x,y,n){
 let hue=pick(['#ff797b','#fffed4','#ffbd47','#f9a6ef']);
 for(let j=0;j<n;j++){let a=x+int(-7,7),b=y+int(-3,3);box(a,b,1,3,'#458554');box(a-2,b+1,2,1,'#429650');box(a-1,b-1,3,2,hue);dot(a,b-2,MILK);dot(a,b-1,'#ff974c')}
}
function pot(x,y,r=8){
 oval(x+2,y,9,3,SH);
 cut(x-6,y-9,13,10,wallEdge,2);box(x-5,y-9,11,8,'#a04f39');box(x-4,y-7,6,6,'#d87443');frame(x-7,y-11,15,4,brown,'#ed9360');foliage(x,y-r-7,r,greens[1])
}
function water(x,y,w,h){
 waters.push([x,y,w,h]);block(x-4,y,w+8,h);box(x,y,w,h,'#439ec7');
 for(let j=0;j<h;j+=4)box(x,y+j,w,4,pick(['#4db5d3','#48aece','#4ab3d2','#49aed0']));
 for(let i=0;i<w*h/30;i++){
 let a=int(x,x+w-10),b=int(y,y+h);
 box(a,b,int(1,10),1,pick(['#5dc6d7','#4bbcd2','#7cdbe3','#3698c2','#3a9ec9']));
 if(rand()<.12)ripples.push([a,b,rand()*7])}
 if(y>1900)return;
 for(let d of [0,1]){
 let n=x+d*w;box(n-5,y,10,h,'#494356');box(n-4,y,8,h,'#81675c');box(n-3,y,6,h,'#b98965');
 box(n-3,y,2,h,'#e1b580');
 box(d?n-9:n+5,y,4,h,'#266c97');box(d?n-15:n+9,y,6,h,'#3589b5');
 for(let j=y;j<y+h;j+=17){let a=d?n-1:n-2;box(n-4,j,8,1,brown);frame(a-3,j-2,7,8,'#3a3347','#89533a');frame(a-3,j-4,7,6,'#5c3940','#fcda99');dot(a,j-2,'#90604c')}
 }
 box(x-5,y-3,w+10,9,wallEdge);box(x-5,y-2,w+10,5,'#b47552');box(x-5,y-2,w+10,2,'#ffd79d');box(x+6,y+6,w-12,4,'#287da8');
 for(let j=x;j<x+w;j+=15)box(j,y-3,1,8,brown)
}
function pier(x,y,w,h,walk=false){
 box(x+2,y+4,w,h,SH);frame(x,y,w,h,'#4c3948','#a46751');
 for(let i=x+1;i<x+w-5;i+=5){box(i,y+1,4,h-3,'#d39261');box(i,y+1,3,h-4,'#e6b275');box(i,y+1,4,1,'#fee5a0');box(i+2,y+int(2,h-5),1,3,'#c08058')}
 for(let i=x;i<=x+w;i+=round(w/3))for(let j of [y,y+h-2]){frame(i-2,j-5,5,8,wallEdge,'#996350');frame(i-2,j-6,5,5,wallEdge,'#ffdc98')}
 if(walk)unblock(x,y+2,w,h-5)
}
function boat(x,y,color){
 oval(x+4,y+1,16,22,'#1d628b85');
 poly('#324057',x-12,y+17,x-13,y-7,x-9,y-16,x,y-26,x+10,y-16,x+13,y-7,x+11,y+17,x+7,y+20,x-8,y+20);
 poly('#fffae7',x-11,y+14,x-12,y-6,x,y-24,x+11,y-6,x+10,y+14,x+7,y+18,x-8,y+18);
 box(x-9,y-5,18,19,color);box(x-7,y-1,14,13,'#7db5c5');box(x-6,y,12,8,'#416a87');box(x-7,y+10,14,3,'#f3d7b7');frame(x-4,y+15,8,8,INK,'#51546a');
 frame(x-8,y-9,16,8,'#274062','#59b2cd');box(x-5,y-8,5,3,'#b1f1ef');box(x,y-9,1,9,'#f5f2d6');
 box(x-2,y-15,5,3,'#c5cfca');box(x-5,y+5,10,2,MILK)
}
function bricks(x,y,w,h,palette=['#bc5e49','#c3664e','#d67c53','#b05448'],mortar='#e59a6a'){
 box(x,y,w,h,mortar);for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=9){let a=i+(j%8?0:-4);box(x+max(0,a),y+j,min(8+min(0,a),w-max(0,a)),min(3,h-j),pick(palette))}
}
function glass(x,y,w,h,lit=false){
 frame(x,y,w,h,'#2c2c44',lit?'#e59e4f':'#305070',2);
 box(x+2,y+2,w-4,round(h*.5),lit?'#ffd980':'#427395');
 box(x+2,y+3,w-4,2,lit?'#fff7bf':'#6498a8');
 crop(x+2,y+2,w-4,h-4,()=>{
 for(let i=0;i<w+9;i+=13){let a=x+i+6;poly('#a4ece64f',a,y,a+4,y,a-9,y+h,a-14,y+h);line(a+7,y,a-5,y+h,'#fff6e357')}
 });
 box(x+2,y+2,1,h-4,'#fff9ca65');box(x+1,y+h-2,w-1,1,'#808196')
}
function windowpane(x,y,w=14,h=19,lit=false){
 frame(x-1,y-1,w+2,h+2,'#573d41','#e8bb84');glass(x,y,w,h,lit);
 box(x+(w>>1),y+1,1,h-2,MILK);box(x+1,y+6,w-2,1,MILK);box(x-2,y+h,w+4,2,MILK);box(x-2,y+h+2,w+4,1,'#6d4648')
}
function shopdoor(x,y,w=20,c='#536279'){
 frame(x,y-32,w,32,'#25253e',c,2);glass(x+3,y-29,w-6,21);
 box(x+4,y-17,2,6,'#282034');box(x+4,y-16,1,5,MILK);box(x,y,w,2,'#49394a');box(x-2,y+2,w+4,2,'#fff0ca');box(x-2,y+4,w+4,2,'#a9938b')
}
function stripeAwning(x,y,w,c1,c2,cream=MILK){
 box(x-2,y+4,w+5,13,'#35223855');box(x-2,y+3,w+4,10,wallEdge);
 for(let n=0;n<w;n+=7){
 let d=min(w-n,7),odd=(n/7)%2,light=odd?cream:c1,dark=odd?'#d9b996':c2;
 box(x+n,y,d,8,light);box(x+n,y+7,d,6,dark);
 box(x+n,y+8,d,3,light);box(x+n,y+11,d,2,wallEdge);box(x+n+1,y+11,d-2,1,dark);box(x+n,y,d,1,'#fff7db4d')
 }
 box(x-2,y-2,w+4,2,wallEdge);box(x-1,y-1,w+2,1,'#f9c288')
}
function rooftop(x,y,w,h){
 frame(x,y,w,h,wallEdge,'#88606a',2);frame(x+3,y+2,w-6,h-4,'#fcdda3','#645867',2);box(x+7,y+5,w-14,h-9,'#887679');texture(x+7,y+5,w-14,h-9,.055,['#a68e87','#665960'],3);
 for(let i=x+13;i<x+w-22;i+=39){
 let k=y+int(3,8);
 if(int(0,1)===0){frame(i,k,15,11,wallEdge,'#9c9693');frame(i,k-3,15,9,wallEdge,'#dcd2b8');oval(i+7,k+1,4,2,'#54485a');box(i+5,k+3,6,1,'#8a8992');box(i+2,k+8,11,1,'#62596c')}
 else{frame(i,k-4,7,14,wallEdge,'#aea3a1');box(i+1,k-3,2,10,'#f6dfbf');frame(i-1,k-6,9,5,wallEdge,'#d1b5a5')}
 }
}
function foundation(x,y,w,h){
 block(x-3,y-h,w+6,h+5);poly('#33223f48',x,y-1,x+w-1,y-h+2,x+w+13,y-h+13,x+w+13,y+8,x+10,y+8);
 frame(x,y-h,w,h,wallEdge,'#cb7653',2);
}
function pizza(x,y){
 let w=164;
 foundation(x,y,w,94);rooftop(x+4,y-96,w-8,31);
 bricks(x+2,y-64,w-4,61);box(x+2,y-6,w-4,4,'#8d4d42');
 for(let side of [0,1]){
 let a=x+10+93*side;
 frame(a-3,y-36,56,32,'#573643','#ffe1ab');
 for(let i=0;i<3;i++){glass(a+i*17-1,y-35,18,27);box(a+i*17,y-15,16,4,'#d08342');box(a+i*17,y-17,16,2,'#ffcd6d')}
 box(a-4,y-9,58,3,'#fbd5a2');box(a-4,y-6,58,1,wallEdge);
 }
 frame(x+23,y-30,29,13,'#201d3a','#4b2843',1);mid('OPEN',x+37,y-27,'#ff9583');
 shopdoor(x+70,y,24,'#bc4942');box(x+74,y-29,16,2,MILK);box(x+76,y-23,12,6,MILK);box(x+78,y-21,8,1,'#c85943');
 for(let a of [x+5,x+w-10]){frame(a,y-36,6,12,INK,'#f4b846');box(a+1,y-34,4,5,'#ffefa6');box(a-1,y-37,8,2,INK)}
 stripeAwning(x-2,y-46,168,'#ee5041','#ae2836');
 poly(wallEdge,x-5,y-71,x+3,y-86,x+w-3,y-86,x+w+5,y-71,x+w+5,y-64,x-5,y-64);
 for(let i=0;i<20;i++){
 let b=max(0,8-floor(i*.55));
 box(x-3+b,y-85+i,w+6-2*b,1,['#9a3342','#e8523d','#f37146','#ce3d37','#ab2c38'][i%5]);
 for(let j=0;j<w;j+=7)box(x+b+j,y-85+i,1,1,'#8f354199')
 }
 frame(x-4,y-68,w+8,23,wallEdge,'#a9353b',2);frame(x-1,y-66,w+2,19,'#fad981','#fff0c9',2);
 mid('NEW PARK PIZZA',x+82,y-63,'#f3b478',2);mid('NEW PARK PIZZA',x+82,y-64,'#c32732',2);
 pot(x+5,y+2,8);pot(x+w-5,y+2,8);
}
function shop(x,y,w,title,shade=0){
 const colors=[['#186864','#369769','#145451','#ffe99c'],['#323055','#6f74ab','#3b4377','#ffd078'],['#1f4b71','#48a5cb','#23719d','#fff6dd'],['#863e4b','#df6347','#ad3e40','#fff2b7'],['#5b3b52','#b9774e','#8e4d45','#ffe4af']][shade], [dark,light,shadow,cream]=colors;
 foundation(x,y,w,84);rooftop(x+2,y-86,w-4,19);
 bricks(x+2,y-66,w-4,64,['#e9ac71','#f6c788','#e7b078','#df965d'],'#f2cf99');
 frame(x-2,y-72,w+4,25,INK,dark,2);box(x,y-71,w,2,light);box(x+2,y-68,w-4,1,cream);box(x+2,y-51,w-4,1,cream);
 if(measure(title,2,1)<=w-8)mid(title,x+w/2,y-66,cream,2,1);else if(measure(title,2)<=w-8)mid(title,x+w/2,y-66,cream,2);else mid(title,x+w/2,y-63,cream,1,1);
 shopdoor(x+10,y,21,dark);
 for(let i=x+37;i<x+w-17;i+=17){glass(i,y-36,17,29);box(i+2,y-14,13,5,light);box(i+2,y-11,13,2,dark);box(i+2,y-32,13,2,'#ffed9a')}
 stripeAwning(x-2,y-47,w+4,light,shadow);pot(x+w-7,y+3);
 if(title==='Walgreens')pharmacyFront(x,y,w)
 if(title==='BAY GEAR')bayGearFront(x,y,w)
}
function pharmacyFront(x,y,w){
 const red='#bd243f',wine='#7a2243',white='#fff7df';
 frame(x-3,y-74,w+6,29,INK,red,2);
 frame(x,y-71,w,23,wine,white,2);
 mid('Walgreens',x+w/2-10,y-65,'#ffc0a2',2,1);mid('Walgreens',x+w/2-10,y-66,red,2,1);
 cut(x+w-25,y-67,18,16,red,3);mid('Rx',x+w-16,y-63,white,1,1);
 box(x-1,y-47,w+2,12,wine);box(x,y-46,w,9,red);
 box(x,y-46,w,2,'#ff7659');box(x,y-37,w,1,'#f49979');
 mid('P H A R M A C Y',x+w/2,y-44,white);
 for(let a of [6,13,20,w-24,w-17,w-10])box(x+a,y-42,3,2,white);
 for(let i=0;i<5;i++){
  const left=x+38+i*17;
  for(let j=0;j<2;j++){
   const top=y-26+j*10;
   for(let m=0;m<3;m++){
    const a=left+1+m*4;
    box(a,top,3,6,[ICE,GOLD,white,'#f692ac',MINT][(i+j+m)%5]);box(a,top+2,3,2,white)
   }
   box(left,top+6,15,2,'#354464')
  }
 }
 cut(x+w-43,y-31,26,9,'#183855',1);mid('OPEN',x+w-30,y-30,MINT);
 cut(x+7,y+6,29,7,red,1);box(x+10,y+7,23,1,'#ffad84')
}


function home(x,y,w=82,large=false){
 let [wall,r1,r2,r3]=pick([
 ['#ebaa76','#6e3748','#b24c3f','#eb8253'],['#f5db9a','#354260','#49618b','#6ca4c1'],['#e99869','#6a3941','#93433f','#d36945'],['#d2ddba','#365260','#42827c','#75b5a0'],['#f7c695','#573953','#8d5471','#cd8081']]);
 let h=large?65:44;foundation(x,y,w,h+29);box(x+2,y-h,w-4,h-4,wall);
 for(let i=y-h+2;i<y-3;i+=4)box(x+2,i,w-4,1,'#773d3b40');
 box(x,y-6,w,4,'#7b5453');box(x+2,y-h,w-4,7,'#7334464f');
 for(let j=0;j<(large?2:1);j++)for(let a=0;a<3;a++){
 let k=x+floor(w*(a+.5)/3);
 if(j===0&&a===1){shopdoor(k-9,y,18,r1);box(k-12,y+2,24,4,'#947977');box(k-11,y+3,22,1,MILK);box(k-12,y+6,24,2,'#ffe3b2')}
 else windowpane(k-7,y-28-25*j,14,17,rand()<.12)
 }
 let b=y-h;
 frame(x+w-23,b-34,12,21,wallEdge,'#b45e45');frame(x+w-25,b-35,16,5,wallEdge,'#d78556');
 poly(wallEdge,x-5,b+1,x+9,b-30,x+w-9,b-30,x+w+5,b+1,x+w+5,b+4,x-5,b+4);
 for(let j=0;j<30;j++){
  let k=floor((29-j)*.45),a=x-3+k,d=w+6-2*k;
  box(a,b-28+j,d,1,[r1,r2,r2,r2,r3][j%5]);
  for(let i=(j%10<5?3:8);i<d-1;i+=10){box(a+i,b-28+j,1,1,r1);if(j%5==4)box(a+i-2,b-28+j,2,1,r2)}
 }
 box(x-3,b+2,w+6,2,MILK);box(x-4,b+4,w+8,1,wallEdge);
 let a=x+round(w/2);
 poly(INK,a-21,b+5,a,b-16,a+21,b+5);
 poly(MILK,a-18,b+5,a,b-13,a+18,b+5);
 poly(wall,a-14,b+5,a,b-9,a+14,b+5);frame(a-4,b-5,9,8,r1,r2);box(a-2,b-3,5,1,r3);box(a-2,b,5,1,r3);
 shrub(x+7,y+3,8,true);shrub(x+w-8,y+2,9);blooms(x+w-10,y+4,7);
}
function flats(x,y,w,h){
 foundation(x,y,w,h);bricks(x+2,y-h+3,w-4,h-6,['#bb6949','#ac5648','#c17352','#ae5c45'],'#dd9360');
 for(let j=0;j<h/34;j++)for(let a=x+11;a<x+w-14;a+=24){let ky=y-j*29-27;windowpane(a,ky,12,16,rand()<.16);if(rand()<.18){frame(a-1,ky+12,14,6,wallEdge,'#b1b4a7');box(a+2,ky+14,7,2,'#56536a')}}
 box(x-3,y-h,w+6,6,wallEdge);box(x-2,y-h+1,w+4,2,'#f9c98e');
 for(let a=x+5;a<x+w-7;a+=7)box(a,y-h+5,4,4,wallEdge);
 shopdoor(x+round(w/2)-10,y);
}
function crossingSign(x,y,avenue,st,faceLeft=false){
 box(x-2,y-48,5,48,INK);box(x-1,y-46,2,46,'#98afb5');box(x-1,y-27,1,26,'#fff1bb');frame(x-4,y-6,9,7,INK,'#466072');
 for(let j=0;j<2;j++){
 let s=[st,avenue][j],w=measure(s)+8,a=x+(j||faceLeft?-w+9:-25),b=y-51+j*14;
 frame(a-1,b-1,w+2,15,'#16453d',MILK);box(a+1,b+1,w-2,11,'#167056');label(s,a+4,b+3,'#fffbe3')
 }
}
function lamp(x,y,d=1,signal=false){
 at(x,y,()=>{
 if(d<0)g.scale(-1,1);
 frame(-3,-68,5,68,INK,'#566077');box(-2,-67,1,64,'#b0b9b0');frame(-4,-14,7,14,INK,'#566077');frame(-6,-4,11,5,INK,'#798192');
 box(-2,-70,21,4,INK);box(16,-71,14,6,INK);box(17,-70,12,2,'#8995a1');box(18,-68,10,3,'#ffe690');box(0,-69,16,1,'#abb8b9');
 line(1,-55,14,-66,INK,2);line(1,-56,14,-67,'#84919d');
 if(signal){
 box(4,-67,3,9,INK);frame(0,-62,12,26,'#39263a','#d56f28');box(1,-61,9,23,'#ffbb37');box(2,-60,7,21,'#282336');
 for(let j=0;j<3;j++){let a=-57+j*7;oval(5,a,2,2,['#fa433d','#815539','#1a6859'][j]);dot(4,a-1,j===0?'#fff06b':'#958758')}
 frame(-8,-30,15,15,INK,'#e78c28');frame(-7,-29,13,13,'#ffc03c','#292234');
 box(-3,-25,5,6,'#ff7649');box(-2,-27,1,4,'#ffab6c');box(0,-27,1,5,'#ffab6c');dot(-4,-23,'#ff7944')
 }})
}
function bench(x,y){
 oval(x+4,y,21,4,SH);
 for(let a of [-14,12]){frame(x+a,y-19,4,20,INK,'#486065');box(x+a+1,y-6,1,5,'#849084')}
 for(let j=0;j<3;j++)frame(x-17,y-18+j*4,35,5,'#542e36','#c16d41');
 for(let j=0;j<3;j++)box(x-16,y-17+j*4,33,1,'#ffbb68');
 frame(x-18,y-9,37,7,wallEdge,'#ed964e');box(x-17,y-8,35,1,'#ffda88');box(x-17,y-6,35,1,'#9a4a36');
 for(let a of [-16,13]){frame(x+a,y-11,4,10,INK,'#41656c');box(x+a,y-11,4,1,'#adc6b6')}
 block(x-18,y-6,37,7,3)
}
function hydrant(x,y){
 oval(x+3,y,8,2,SH);
 bitmap(x-7,y-18,`......kkk...... .....krrrk..... ....kroorrk.... ...krhhhhrrk... ...khrhhhrrk... ..khhhhhrrrrk.. ...krrrrrrrk... ..kkkkkkkkkkk.. kk.khrhhrrrk.kk krkkrrkkkkrkkrk khkkhkrhorpkkrk krkkrkrrrppkkrk kk.krrkkkkpk.kk ...khhrrrrpk... ...khhrrrrpk... ...khrrrrrpk... ..khrhhrrrrpk.. ..krrpppppppk.. ..kkkkkkkkkkk..`,iconColors)
}
function postbox(x,y){
 oval(x+3,y,12,4,SH);cut(x-9,y-25,18,24,INK,4);cut(x-8,y-24,16,19,'#295096',3);box(x-6,y-23,12,2,'#6696cc');
 frame(x-7,y-20,14,5,INK,'#132f65');box(x-6,y-18,12,1,'#517ebb');frame(x-6,y-14,12,7,MILK,'#6ab2cf');box(x-4,y-11,7,1,MILK);for(let d of [-7,4])box(x+d,y-4,3,5,INK)
}
function fence(x,y,w){
 for(let i of [-8,-3])frame(x,y+i,w,4,'#745753','#d9b486');
 for(let i=x+3;i<x+w;i+=8){frame(i,y-12,5,15,'#735c54','#f0d8ad');box(i+1,y-13,3,2,MILK);box(i+1,y-10,1,11,MILK)}
 block(x,y-2,w,5,2)
}
function car(x,y,id=0,v=false,rev=false){
 let [b,m,l]=[['#a34a2c','#ffae1c','#ffe469'],['#5a6177','#acbace','#f3f3ea'],['#783341','#db4146','#ff7d60'],['#344869','#387fbb','#67c4e5'],['#2f2947','#4b4b6d','#8786aa']][id];
 oval(x+3,y-1,v?17:30,8,SH);
 at(x,y,()=>{
 if(rev)g.scale(-1,1);
 if(v){
  if(rev){g.translate(0,-48);g.scale(1,-1)}
  cut(-14,-48,29,49,INK,5);cut(-13,-47,27,46,b,4);cut(-13,-46,26,40,m,4);
  box(-10,-45,19,3,l);frame(-10,-42,21,10,INK,'#42627e');box(-8,-40,16,2,'#7bb3c6');
  cut(-11,-34,23,15,b,3);cut(-10,-34,21,14,l,3);box(-9,-32,19,12,m);
  frame(-11,-19,23,10,INK,'#3a5472');box(-8,-17,15,3,'#6095ae');box(-10,-10,21,1,'#92d6d6');
  for(let d of [-1,1]){frame(d*14-2,-15,5,4,INK,m);box(d*10-2,-7,5,3,MILK);box(d*10-2,-45,5,2,'#df4649')}
  box(-9,-9,18,1,l);box(-5,-6,11,3,INK);box(-3,-4,7,2,GOLD);box(-11,-2,23,1,'#b4b8ba');
  if(!id){frame(-7,-31,15,9,INK,'#ffe289');box(-5,-29,11,2,INK);box(-4,-26,9,1,INK)}
 }else{
 cut(-29,-20,58,16,INK,4);poly(INK,-23,-18,-15,-29,10,-29,21,-18);
 cut(-28,-19,56,12,b,3);box(-26,-18,52,7,m);
 poly(m,-21,-18,-14,-28,9,-28,19,-18);box(-14,-28,23,2,l);
 poly(INK,-19,-18,-13,-26,8,-26,17,-18);poly('#466481',-16,-19,-12,-25,-3,-25,-3,-19);poly('#496783',0,-19,0,-25,7,-25,14,-19);line(-7,-25,-11,-20,'#a4d9e5',2);line(6,-25,2,-20,'#a4d9e5',2);
 box(-25,-18,50,2,l);box(-26,-9,50,1,l);box(24,-16,4,4,MILK);box(-28,-15,4,4,'#e64334');box(-28,-9,4,2,'#a6afc2');box(24,-9,4,2,'#a6afc2');
 for(let a of [-17,17]){oval(a,-6,6,6,INK);oval(a,-6,3,3,'#afb8bf');oval(a,-6,1,1,'#4c4f68')}
 if(!id){frame(-10,-33,16,6,INK,'#ffdf69');box(-7,-31,10,2,INK);for(let a=-9;a<9;a+=3)box(a,a%2?-14:-12,3,2,INK)}
 else{box(-9,-15,4,1,b);box(3,-15,4,1,b)}
 }
 });
 block(x-(v?15:30),y-(v?44:15),v?31:60,v?45:15,3)
}
function station(x,y){
 foundation(x,y,198,93);box(x,y-88,198,7,'#53627c');glass(x+3,y-81,192,73);
 for(let i=x+4;i<x+192;i+=17){box(i,y-80,3,78,'#b1cacc');box(i+3,y-80,1,78,INK)}
 box(x,y-68,198,3,'#bfd3cd');box(x,y-38,198,3,'#c1d2d8');
 for(let i=0;i<7;i++){box(x-6+i,y-97-i*2,210-i*2,3,i%2?'#8aadc2':'#cfe6de')}
 frame(x-7,y-96,212,7,INK,'#7186a0');box(x-5,y-95,208,2,'#d2dadd');
 for(let i=0;i<2;i++)shopdoor(x+68+i*31,y,30);
 frame(x-5,y-62,208,24,'#dadfdb','#191e32',2);oval(x+11,y-50,8,8,'#2f75e7');mid('A',x+11,y-53,MILK,1,1);label('Howard Beach - JFK Airport',x+25,y-54,MILK,1,1);
 for(let k of [x+20,x+172]){box(k,y-30,4,31,INK);oval(k+2,y-31,6,6,INK);oval(k+2,y-32,5,5,'#28bf79');box(k-3,y-31,11,2,MILK)}
}
function greenSign(x,y,s){
 let w=measure(s,1,1)+12;
 for(let i of [x+4,x+w-7])frame(i,y-22,5,22,wallEdge,'#9a6142');
 frame(x,y-29,w,19,wallEdge,MILK);box(x+2,y-27,w-4,15,'#1a6354');label(s,x+6,y-23,MILK,1,1)
}
function library(x,y){
 flats(x,y,162,79);frame(x-2,y-60,166,25,'#263a55','#264f79',2);box(x,y-59,162,2,'#feaf45');
 mid('QUEENS LIBRARY',x+81,y-54,'#ffdc8a',2);shopdoor(x+68,y,26);frame(x+4,y-33,54,15,wallEdge,'#345d77');mid('Howard',x+31,y-29,MILK,1,1);
 frame(x+104,y-33,54,15,wallEdge,'#345d77');mid('Beach',x+131,y-29,MILK,1,1);pot(x+20,y);pot(x+140,y)
}
function vetro(x,y){
 foundation(x,y,167,95);bricks(x+2,y-92,163,89,['#a24b36','#ac563e','#9c483e','#ba6544'],'#dda469');
 for(let a=x+10;a<x+158;a+=24){windowpane(a,y-87,15,20,true);glass(a,y-36,17,29,true)}
 shopdoor(x+70,y,27,'#562944');
 frame(x-3,y-62,173,27,INK,'#312235',2);box(x,y-60,167,1,GOLD);box(x,y-39,167,1,'#e6bd78');
 mid('VETRO',x+83,y-56,'#ffda8c',2,2);
 for(let a of [x+16,x+145]){shine(a,y-49,GOLD,4);pot(a,y,10)}
}


function chapel(x,y,name='ST. HELEN'){
 foundation(x,y,104,72);bricks(x+2,y-65,100,62);
 poly(INK,x-3,y-59,x+52,y-91,x+107,y-59);
 poly('#696079',x+2,y-60,x+52,y-88,x+102,y-60);
 poly('#df9960',x+8,y-60,x+52,y-81,x+96,y-60);
 for(let i of [x+7,x+80]){
 frame(i,y-85,17,78,wallEdge,'#efb472');poly(INK,i-2,y-80,i+8,y-102,i+18,y-80);poly('#4b607c',i,y-81,i+8,y-99,i+16,y-81);
 box(i+7,y-106,2,12,INK);box(i+4,y-104,8,2,INK);windowpane(i+2,y-73,13,20,true);windowpane(i+2,y-43,13,22,true)
 }
 oval(x+52,y-64,10,10,wallEdge);oval(x+52,y-64,8,8,'#388ba6');for(let i=0;i<8;i++)line(x+52,y-64,x+52+cos(i*.785)*8,y-64+sin(i*.785)*8,MILK);
 const sign=max(63,measure(name,1,1)+8);
 frame(x+52-floor(sign/2),y-50,sign,14,wallEdge,'#3c354e');mid(name,x+52,y-47,'#ffdf8b',1,1);
 shopdoor(x+40,y,24,'#aa543e');pot(x+7,y);pot(x+97,y)
}
function palazzo(x,y){
 foundation(x,y,156,82);box(x+2,y-80,152,78,'#ffd9a5');
 for(let a of [12,39,66,93,120]){glass(x+a,y-70,23,60,true);box(x+a+10,y-69,2,59,MILK)}
 for(let a of [6,33,60,87,114,141]){frame(x+a,y-75,8,75,'#aa6953','#efbb8b');box(x+a+1,y-72,3,70,MILK);frame(x+a-1,y-7,10,6,'#ac6b54','#eec998')}
 frame(x-3,y-84,162,11,wallEdge,'#ffeac3');box(x-2,y-81,159,2,'#ba7550');
 shopdoor(x+65,y,25,'#835449');frame(x-3,y-54,162,19,INK,'#374255',2);mid("RUSSO'S ON THE BAY",x+78,y-48,'#ffea9a',1,1);
 for(let a of [8,146]){pot(x+a,y,9);blooms(x+a,y-15,8)}
}
function buildTown(){
 solid.width=DW;solid.height=DH;
 on(ground,()=>{
 lawn(0,0,DW,townH);block(0,0,DW,133);block(0,0,47,DH);block(2097,0,150,DH);
 const verts=[227,503,798,1355,1615,1932],hs=[280,500,660,820,980,1140,1300,1460,1620,1780];
 for(let x of verts){let r=x===CB?67:26;let h=x===CB?2000:x===1932?1690:1820;paving(x-r-26,0,2*r+52,h)}
 for(let y of hs){let r=y===500?31:22;let end=y===1780?1760:2090;
 if(y<=500)paving(0,y-r-28,DW,2*r+56);
 else{paving(0,y-r-24,1072,2*r+48);paving(1225,y-r-24,(y>=980?1770:end)-1225,2*r+48)}
 }
 for(let x of verts){let r=x===CB?67:26;street(x-r,0,2*r,x===CB?2010:x===1932?1690:1820,true,x===CB)}
 for(let y of hs){
 let r=y===500?31:22;
 if(y<=500)street(0,y-r,DW,2*r);
 else{street(0,y-r,1050,2*r);street(1244,y-r,(y>=980?1747:2090)-1244,2*r)}
 for(let x of verts){if(x===1932&&y>820)continue;junction(x,y,x===CB?67:26,r)}
 }
 street(0,55,DW,77);for(let i=0;i<DW;i+=55){car(i,88,int(0,4));car(i+15,127,int(0,4),false,true);tree(i,159,int(0,11),i<petcoLot.x||i>petcoLot.x+petcoLot.w)}
 greenSign(643,161,'BELT PKWY');
 for(let i=0;i<2;i++){let x=2105+i*34;box(x,0,33,townH,'#8e7065');for(let j=0;j<townH;j+=6)box(x,j,33,3,'#594556');for(let j of [6,26]){box(x+j,0,3,townH,'#3f334d');box(x+j,0,1,townH,'#d8cdc2')}}
 water(1076,549,147,1470);water(1769,889,100,1114);
 for(let i=0;i<7;i++){
 let s=580+i*176; pier(1070,s,61,17);boat(1115,s+43,pick(['#ac3f43','#2869a6','#e79e55']));pier(1178,s+64,49,18);boat(1189,s+109,'#299494');
 if(i<5)boat(1806,975+i*190,'#c54a50')
 }
 pier(1732,1440,186,41,true);greenSign(1882,1421,'Hamilton Beach');
 let rows=[[63,176],[281,450],[557,706],[1240,1307],[1411,1561],[1672,1890],[1981,2082]];
 for(let i=0;i<rows.length;i++){
 let [a,b]=rows[i],w=b-a;
 if(i===2){paving(552,164,151,87);library(545,206);bench(677,237);postbox(563,241)}
 else if(i===3)tree(1270,209);
 else{flats(a,212,w,98);tree(a+9,222);tree(b-6,221);if(w>135)car(a+32,250,2)}
 if(i===2||i===3||i===4)continue;
 if(w>120){flats(a+8,369,w-16,114);hedge(a,389,w,true);car(a+82,438,int(0,4));tree(a,426);tree(b,423)}
 else{home(a+3,397,92,true);tree(b-9,445);fence(a,448,w-42)}
 }
 // Corner of Cross Bay and 157th.
 paving(544,325,186,144);shop(553,403,140,'SUGAR BUN',3);car(607,452,3);tree(704,449);lamp(718,460,1,true);
 paving(866,313,419,156);
 for(let a=897;a<1314;a+=40){tree(a,int(314,339),int(0,11),false)}
 tree(886,383,4,false);pizza(905,404);shop(1080,404,122,'DELI',0);
 hedge(1223,355,74,true);tree(1240,390,7);tree(1280,395,6);fence(1215,411,85);
 bench(1110,448);postbox(1179,450);hydrant(909,461);pot(1075,443,7);crossingSign(880,460,'157 Av','Cross Bay Blvd');lamp(1214,460,-1);
 lamp(874,375,-1,true);car(842,373,0,true,true);car(752,429,2,true);sewer(779,380);
 car(1201,521,3);car(691,522,1,false,true);sewer(1115,497);hydrant(1329,445);
 home(1421,389,116,true);tree(1400,424);tree(1554,421);fence(1406,446,60);fence(1520,446,54);car(1512,450,4);blooms(1550,440,12);
 // Most residential lots have short stoops, front gardens and driveways.
 for(let j=0;j<8;j++){
 let y=500+160*j;
 for(let i=0;i<rows.length;i++){
 let [a,b]=rows[i],w=b-a;
 if(i===3){tree(1256,y+107);if(j%2)bench(1292,y+126);else blooms(1288,y+106,13);continue}
 if(i===5&&j===1){paving(1660,695,429,95);station(1886,753);greenSign(1724,780,'Coleman Sq');bench(1830,778);postbox(2063,775);continue}
 if(i===6&&j===1)continue;
 if(i===5&&j>=2){b=1744;w=b-a}
 if(i===6&&j>=2){if(j===7)continue;if(j%2===0)home(1986,y+107,82);tree(2063,y+119);continue}
 if(i===0&&j===0){chapel(68,599);blooms(78,612,8);blooms(148,611,7);continue}
 if(i===2&&j===3){marketFront(a,1082,w);continue}
 if(i===2&&j===1){shop(551,747,147,"BRUNO'S",1);continue}
 if(i===0&&j>=4){for(let n=0;n<4;n++)tree(int(65,148),y+int(50,110));blooms(165,y+90,16);if(j===5)greenSign(75,y+118,'Spring Creek');continue}
 if(i===1&&j===4){bench(a+16,y+117);tree(a+29,y+81);tree(b-23,y+112);blooms(b-47,y+100,14);greenSign(a+56,y+75,'Rockwood Park');continue}
 let ww=min(w-7,int(78,106)),x=a+(w-ww>>1),base=y+102;
 if((i===1&&j<2)||(i===2&&j%3===0)){
 const title=i===2&&j===0?'BAY GEAR':['BOOKS','MARKET','BAKERY','LAUNDRY','FLORIST','CAFE','BARBER','MARKET'][j];
 shop(a,base,w,title,(j+i)%5)
 }else{
 paving(x+(ww>>1)-11,base+4,22,30);
 if(i===1&&j===6)street89();
 home(x,base,ww,j%4===2);
 if(i===1&&j===6)frontPorch(x,base,ww);
 if(w>135&&rand()<.6){paving(a-2,base-16,24,46);car(a+8,base+28,int(0,4),true)}
 }
 if(j%2)fence(b-35,base+17,33);else blooms(b-21,base+17,9);
 if(w>120||i===0)tree(b-4,base+8);
 if(i===4||i===1)tree(a+4,base+8);
 }
 let top=y+53;
 if(j===0){
 hedge(928,574,134,true);tree(1046,595,9);tree(980,573,4,false);tree(1007,576,6,false);tree(947,571,5,false);
 starlineFront(starline);fence(1031,618,21);greenSign(970,639,'Shellbank Basin');lamp(876,565,-1,true);tree(704,596,6);
 }else{
 paving(870,top-11,198,82);
 if(j===7){vetro(893,1708);bench(917,1743)}
 else if(j===4){shop(908,top+39,150,"LENNY'S CLAM BAR",2);hydrant(889,top+49)}
 else if(j===5){palazzo(906,top+44)}
 else {shop(910,top+54,142,['','DINER','Walgreens','FLORIST','','PASTA','CAFE'][j],j%5);if(j%2===1)postbox(896,top+54);else tree(895,top+23)}
 }
 if(j>0){car(pick([752,845]),y+110,int(0,4),true,j%2===1);if(j%3!==0)car(118,y+15,int(0,4))}
 for(let a of [CB,503,1355,1615]){
 let n=a+(a===CB?78:39);
 if(j!==0||a!==CB)crossingSign(n,y-(j===0?39:31),(j+157)+' Av',a===CB?'Cross Bay Blvd':a===503?'92 St':a===1355?'96 St':'99 St',a===CB&&j===1);
 if(j%2||a===CB&&j)lamp(a-(a===CB?80:39),y+42,1,a===CB);
 if(j%2===0&&a!==CB)hydrant(a+36,y+42)
 }
 }
 // Jamaica Bay, the bridge approach and ball field at Charles Park.
 water(0,1957,DW,180);block(0,1885,720,82);for(let x=14;x<500;x+=28){tree(x,int(1876,1926));tree(x+13,1953)}
 water(873,1844,202,127);water(513,1844,211,126);
 paving(724,1830,148,174);street(737,1829,122,183,true,true);
 for(let x=1230;x<1754;x+=46){if(x<1400||x>1570)tree(x,1864)}
 oval(1607,1884,65,43,'#c59464');poly('#f0c88b',1543,1876,1607,1840,1671,1876,1607,1933);poly('#92c85f',1555,1877,1607,1848,1659,1877,1607,1920);oval(1607,1880,9,6,'#e8c08d');
 for(let [x,y] of [[1549,1877],[1663,1877],[1607,1844],[1607,1926]])box(x-3,y-2,7,5,MILK);
 bench(1330,1921);bench(1537,1922);greenSign(1399,1832,'Charles Memorial Park');blooms(1344,1914,16);blooms(1567,1843,7);
 for(let x=1240;x<1722;x+=47){if(x>1390&&x<1540)continue;shrub(x,1953,12)}
 for(let a of [57,1980])for(let i=0;i<6;i++)tree(a+i*20,1894+int(-13,12));
 for(let a of [710,953,1241,1672,144])hydrant(a,1749);
 crossingSign(875,1748,'165 Av','Cross Bay Blvd');
 for(let y=0;y<1923;y+=45)tree(27,y);
 let oldSeed=seed;
 // North side of 156th, across Cross Bay from the library.
 petcoFront(petcoLot);
 for(let x of [1115,1273]){
 paving(x+40,202,23,51);home(x,223,101,true);tree(x-15,232,7);fence(x+63,245,51);blooms(x+13,239,8)
 }
 buildAddabbo();buildRefuge();buildChannel();
 // North overpass on Woodhaven Blvd / Cross Bay Blvd over Belt Parkway into Forest Park.
 for(let i=props.length-1;i>=0;i--)if(props[i].x>=716&&props[i].x<=880&&props[i].y<=172)props.splice(i,1);
 paving(724,0,148,164);street(737,0,122,164,true,true);
 for(const rx of [725,868]){frame(rx-2,0,6,148,INK,'#5d8c82');box(rx-1,0,2,146,MILK)}
 unblock(722,96,152,98);block(700,78,196,18);
 seed=oldSeed;
 for(let i=0;i<26;i++)leaves.push([rand(),rand(),rand()*7]);
 });
 // Only the alpha channel determines collision. Read a strip at a time so
 // phones never need a full extra RGBA copy of the three neighborhoods.
 mask=new Uint8Array(DW*DH);
 for(let y=0;y<DH;y+=128){
  const pixels=collide.getImageData(0,y,DW,min(128,DH-y)).data;
  for(let a=3,i=y*DW;a<pixels.length;a+=4)mask[i++]=pixels[a]
 }
 solid.width=solid.height=1;
}
function drawTown(cx,cy,actors){
 g.drawImage(ground,cx,cy,W,H,0,0,W,H);
 const visible=(x,y,p=55)=>x>cx-p&&x<cx+W+p&&y>cy-p&&y<cy+H+p;
 at(-cx,-cy,()=>{
 for(let [x,y,phase] of ripples){
 if(!visible(x,y,6))continue;
 let t=phase+time*1.7;box(x+sin(t)*3,y,2+round(cos(t)*1.7),1,'#a7f3e4');if(sin(t)>.96)shine(x,y,MILK,2)
 }
 for(let [x,y,side] of [[1064,495,0],[1077,503,1],[798,990,1],[1711,754,0],[1450,1913,1],[1423,1904,1],[472,714,0]]){
 if(!visible(x,y))continue;
 let a=x+round(3*sin(time*.7+x)),b=y+round(sin(time+y));oval(a+1,b,6,2,SH);
 at(a,b,()=>{if(side)g.scale(-1,1);let p=sin(time*3+x)>.56?3:0;
 box(-2,-3,1,3,'#a94e38');box(1,-3,1,3,'#a94e38');oval(0,-5,5,3,INK);oval(-1,-5,4,2,'#9ca1b6');line(-1,-5,-6,-6,'#4c5972',2);box(-1,-6,2,2,'#8089a4');
 oval(3+p*.6,-8+p,2,3,INK);box(2+p*.6,-10+p,3,4,'#526686');dot(4+p*.6,-9+p,MILK);box(5+p*.6,-8+p,2,1,'#ffb850');box(2,-6,3,1,'#53b6a9')
 })
 }
 if(visible(CB,135,165))forestGateArt();
 if(visible(marketDoor.x,marketDoor.y,155))marketDoorLight();
 if(cy+H>2130&&cy<channelStart)refugeLife(visible);
 if(cy+H>=channelStart-80)channelLife(visible);
 for(let p of props)if(visible(p.x,p.y,90))actors.push(p);
 actors.sort((a,b)=>a.y-b.y);for(let a of actors)if(visible(a.x,a.y,90)){
 if(a.tree&&abs(a.x-P.x)<23&&P.y<a.y&&a.y-P.y<62)g.globalAlpha=.35;
 a.fn();g.globalAlpha=1
 }
 for(let [rx,ry,t] of leaves){
 let x=cx+mod((DW*rx+time*10+12*sin(t+time*.8)-cx),W),y=cy+mod(DH*ry+time*5+4*cos(t+time)-cy,H);
 if(sin(t+time*.6)<.03)continue;
 box(x,y,2,1,'#f7ed8e');dot(x+1,y-1,'#ffffc4');
 }
 })
}
