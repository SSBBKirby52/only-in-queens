'use strict';
function pawPrint(x,y,c){
 oval(x,y+2,4,2,c);oval(x,y,2,2,c);
 for(const d of [-1,1]){oval(x+2*d,y-4,1,1,c);oval(x+5*d,y-2,1,1,c)}
}
function petIcon(item,x,y,z=1){
 at(x,y,()=>{
  g.scale(z,z);
  if(item===0){
   bitmap(0,0,'..........kkk.. .........kooyk. .........koyyk. ........koyokkk .......koyykooyk ......koyyykoyyk .....koyykokkkk .kkkkooyook.... koyykoyook..... koyyoyook...... .kooyook....... .koyykk........ koykkyk........ koyyoyk........ .kkkook........ ....kk.........',iconColors)
  }else if(item===1){
   cut(1,1,14,15,INK,2);box(2,3,12,11,'#bd3851');box(3,4,10,9,'#ff6253');
   for(const a of [2,13]){box(2,a,12,2,'#8ea7c8');box(3,a,9,1,MILK)}
   pawPrint(8,8,'#ffe49d')
  }else{
   cut(0,3,16,10,INK,3);cut(1,4,14,8,item.edge,2);
   cut(2,5,12,4,NAVY,1);box(2,8,12,3,item.color);
   box(1,7,14,1,item.light);frame(3,6,4,5,item.light,item.edge);
   cut(7,9,7,7,INK,2);cut(8,10,5,5,item.light,1);dot(10,12,item.edge)
  }
 })
}
function petcoFront({x,y,w,h}){
 const blue='#1c469d',deep='#152a5e',sky='#61cbfa',coral='#f35657';
 paving(x-22,y-47,w+47,78);
 foundation(x,y,w,h);box(x+2,y-h+2,w-4,h-4,'#91cdea');
 for(let a=x+4;a<x+w-5;a+=7)box(a,y-33,3,32,'#5893bd');
 shopdoor(x+15,y,24,blue);
 cut(x+12,y+6,30,8,deep,1);box(x+14,y+7,26,5,blue);pawPrint(x+27,y+10,MILK);
 frame(x+45,y-32,w-51,30,deep,'#3473a4',2);
 for(let j=0;j<5;j++){
  const left=x+48+j*19;
  box(left,y-30,17,25,'#254771');box(left+1,y-29,15,11,'#2c6087');
  box(left+1,y-30,15,2,'#f9de98');
  petIcon([0,1,collars[1],collars[3],0][j],left+1,y-24);
  box(left,y-7,17,2,sky);box(left+4,y-5,9,1,MILK)
 }
 cut(x-3,y-h,w+6,29,INK,4);cut(x-1,y-h+2,w+2,25,blue,3);
 cut(x+1,y-h+4,w-2,21,MILK,2);
 const center=x+w/2;
 mid('Petco',center,y-65,'#b9d7e9',2,2);mid('Petco',center,y-66,blue,2,2);
 for(const side of [-1,1])at(center+side*53,y-59,()=>{g.scale(2,2);pawPrint(0,0,side<0?coral:blue)});
 stripeAwning(x-1,y-46,w+2,blue,deep,'#9ce7ff');
 cut(x+26,y-47,w-52,15,INK,3);cut(x+28,y-45,w-56,11,blue,2);
 mid('FOOD & COLLARS',center,y-43,MILK,1,1);
 pot(x+w-1,y+5,7);
 for(let i=0;i<3;i++)pawPrint(x+98-i*14,y+14+(i%2)*5,'#b8947e')
}
