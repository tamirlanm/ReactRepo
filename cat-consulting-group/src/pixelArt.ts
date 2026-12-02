import type {RoomId} from './chaos';
import {drawPixelCat as cat} from './pixelCat';
import type {DrawPixels as Draw} from './pixelCat';

export const WIDTH = 332;
export const HEIGHT = 190;
export const BOX_HOME = {x:58,y:148};
export const BOX_TARGET = {x:224,y:135};
export const DUEL_TARGETS = [{x:104,y:107},{x:221,y:106},{x:166,y:143}];
export type Point = {x:number;y:number};
export type SceneFrame = {
  room:RoomId; active:boolean; resolved:boolean; settled:number; elapsed:number; time:number;
  box:Point; round:number; upgrade:boolean; coffee:boolean; showChadwick:boolean;
};

const INK='#241b37';

function carton(r:Draw,x:number,y:number,highlight=false){
  r(x-13,y-9,27,21,INK);r(x-12,y-6,25,17,'#a85e56');
  r(x-12,y-4,19,15,'#ca815e');r(x-9,y-10,20,9,'#783f47');r(x-9,y-12,20,4,'#efb478');
  r(x-15,y-8,7,4,'#e29e68');r(x+8,y-7,8,4,'#e29e68');r(x-3,y+2,5,5,'#f8ca88');
  if(highlight)r(x-3,y-14,8,2,'#f8db8e');
}

function plant(r:Draw,x:number,y:number){
  r(x-9,y+2,18,5,'#241b3744');r(x-7,y-3,14,8,'#aa6871');r(x-5,y-7,10,4,'#e4ad99');
  r(x-2,y-21,4,15,'#476e69');r(x-9,y-18,8,5,'#88ba8d');r(x+2,y-24,7,7,'#70a98a');
  r(x+4,y-16,7,4,'#aed098');r(x-7,y-24,5,7,'#629989');
}
function windowTile(r:Draw,x:number){
  r(x,8,42,24,'#261c3b');r(x+3,10,36,18,'#5a77b7');r(x+4,12,34,13,'#2c376d');
  r(x+6,17,9,8,'#594b89');r(x+18,15,8,10,'#674982');r(x+32,19,6,6,'#406596');
  r(x+8,18,2,2,'#e993e1');r(x+32,21,3,1,'#73f9e9');
  r(x+20,10,2,17,'#b4a9e1');r(x+3,24,36,2,'#87f0ed');r(x+6,27,30,2,'#5695ad');
}
function table(r:Draw,x:number,y:number,w:number){
  r(x-3,y+10,w+7,19,'#211a3030');r(x+5,y+10,5,16,INK);r(x+w-10,y+10,5,16,INK);
  r(x,y,w,17,'#513953');r(x,y,w,13,'#946b83');r(x+2,y+2,w-4,4,'#c08ca0');
}
function couch(r:Draw,x:number,y:number,w:number){
  r(x,y,w,25,'#413250');r(x+2,y+2,w-4,9,'#a66f9b');
  r(x+5,y+10,w-10,11,'#83587f');r(x+8,y+12,w-16,6,'#ba80a7');r(x+6,y+23,5,5,INK);r(x+w-11,y+23,5,5,INK);
}
function rug(r:Draw,x:number,y:number,w:number,h:number,a:string,b:string){
  r(x,y,w,h,a);r(x+3,y+3,w-6,h-6,b);r(x+7,y+6,w-14,h-12,a);
  for(let i=8;i<w-6;i+=9){r(x+i,y+2,4,2,b);r(x+i,y+h-4,4,2,b);}
}
function background(r:Draw,room:RoomId){
  const colors={reception:['#65517e','#7b6698'],analysis:['#446469','#60898e'],board:['#584578','#736093'],lounge:['#78536f','#926d8b']}[room];
  r(0,0,WIDTH,HEIGHT,INK);r(4,5,WIDTH-8,35,'#30274e');r(6,7,WIDTH-12,2,'#746096');
  r(8,36,WIDTH-16,HEIGHT-41,colors[0]);
  for(let y=38;y<184;y+=9){
    r(8,y,WIDTH-16,1,colors[1]);for(let x=12+(y%2)*17;x<320;x+=34)r(x,y+1,1,7,colors[1]);
  }
  r(5,34,322,4,'#392b49');r(7,38,318,2,'#c07ec1');r(7,183,318,3,'#493658');
  r(45,15,26,2,'#f691e6');r(48,17,20,1,'#7c468e');r(263,16,23,2,'#8bf2ef');
  windowTile(r,109);windowTile(r,153);windowTile(r,197);
  plant(r,27,58);plant(r,303,58);
}
function sparks(r:Draw,x:number,y:number,time:number,color:string){
  for(let n=0;n<6;n++){
    const angle = n*Math.PI/3;
    const radius=14+((time*17+n)%13);
    r(Math.round(x+Math.cos(angle)*radius),Math.round(y+Math.sin(angle)*radius),3,3,color);
  }
}
function words(ctx:CanvasRenderingContext2D,text:string,x:number,y:number,color:string,size=7){
  ctx.font=`bold ${size}px monospace`;
  ctx.fillStyle=color;
  ctx.fillText(text,x,y);
}

export function drawScene(ctx:CanvasRenderingContext2D, frame:SceneFrame){
  const {room,active,resolved,settled,time,elapsed,box,round,upgrade,coffee,showChadwick}=frame;
  const r:Draw=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h);};
  background(r,room);
  const step=time*13;
  if(room==='analysis'){
    rug(r,34,104,264,62,'#586c82','#b3b2d2');
    table(r,97,73,127);table(r,249,57,49);
    r(107,44,100,35,INK);r(111,47,92,28,'#183746');r(115,50,84,18,'#27504d');r(118,53,79,1,'#42716a');
    const letters=active?'m'.repeat(Math.min(15,1+Math.floor(elapsed*3))):resolved?'REPORT SAVED':'Q4 REPORT';
    words(ctx,letters,119,62,active?'#f8dc94':'#a5f3bb');
    r(144,74,25,5,INK);r(125,85,65,7,'#4e405d');r(128,86,58,3,'#c5c0dc');
    r(260,44,25,14,'#e4d9e5');r(265,49,16,2,'#a895b4');
    if(upgrade){r(268,79,24,38,INK);r(272,82,16,28,'#756c92');r(275,87,3,2,'#b5f19c');r(275,93,3,2,'#b5f19c');}
    const jump=Math.min(1,elapsed/.65);
    const bx=resolved ? 193+31*settled : active ? 193+30*(1-jump) : 225+Math.cos(time*.8)*9;
    const by=resolved ? 86+53*settled : active ? 86+40*(1-jump) : 125;
    cat(r,bx,by,'bean',step,-1,active&&jump<1||resolved&&settled<1?'jump':active||resolved?'sleep':'sit');
    if(!resolved)carton(r,box.x,box.y,active);
    if(resolved){carton(r,224,145,true);sparks(r,224,129,time,'#f5d263');}
    if(!active&&!resolved)words(ctx,'z Z',241,110,'#fff0e9',8);
  } else if(room==='lounge'){
    couch(r,42,55,86);couch(r,207,55,83);
    rug(r,51,80,230,83,'#79607e','#d8a5af');
    table(r,134,51,64);r(149,45,12,9,'#ebe1b5');r(151,46,8,3,'#5e4354');
    if(upgrade)carton(r,269,141,true);
    if(coffee){table(r,256,85,38);r(264,72,21,17,INK);r(267,75,15,3,'#d8a8bd');r(269,82,10,5,'#e9dac8');}
    if(active){
      const point=DUEL_TARGETS[round]??DUEL_TARGETS[2];
      const sway=Math.sin(time*12)*4;
      carton(r,166+sway,112,true);
      cat(r,round>0?91:132+sway,round>0?133:110,'miso',step,-1,round>0?'sit':'tug');
      cat(r,round>1?241:200+sway,round>1?132:110,'ceo',step+1,1,round>1?'sit':'tug');
      cat(r,169-sway,155,'grandma',step+2,-1,'tug');
      sparks(r,point.x,point.y,time,'#ffe6a3');
    } else {
      carton(r,166,113,true);
      cat(r,resolved?120-25*settled:108+Math.sin(time*1.7)*10,resolved?111+18*settled:119,'miso',step,-1,resolved&&settled===1?'sleep':'walk');
      cat(r,resolved?208+26*settled:214+Math.cos(time)*7,110,'ceo',step,1,resolved&&settled<1?'walk':'sit');
      cat(r,164,resolved?150-28*settled:149,'grandma',step,-1,resolved&&settled<1?'walk':'sleep');
      if(resolved){carton(r,95,139);carton(r,234,130);sparks(r,164,108,time,'#ffe6a3');}
    }
    if(showChadwick){cat(r,69,82,'sigma',step,1,'sleep');}
  } else if(room==='board'){
    rug(r,46,79,245,87,'#625680','#b7a0cb');
    table(r,81,85,170);
    for(let x=95;x<240;x+=25){r(x,78,13,10,'#f5decb');r(x+2,80,8,1,'#ae8e9d');}
    couch(r,126,51,77);
    const pace=active?3:.8;
    const move=Math.sin(time*pace)*(active?45:14);
    cat(r,166+move,active?119:78,'ceo',step,Math.cos(time*pace)>0?-1:1,active?'walk':'sit');
    cat(r,88,142,'bean',step,-1,'sit');cat(r,241,142,'miso',step,1,'sit');
    if(upgrade)couch(r,249,62,42);
    if(active){r(166+move,134,4,4,'#ff7099');}
    if(resolved)sparks(r,166,62,time,'#f9c472');
  } else {
    rug(r,42,81,177,80,'#725881','#cd9ab1');
    table(r,55,71,104);couch(r,245,61,52);
    r(239,86,69,12,'#b288a4');
    for(let x=61;x<156;x+=21){r(x,64,15,8,'#e9d1ce');r(x+4,66,6,2,'#a57c99');}
    r(266,103,41,59,INK);r(270,107,33,51,active?'#514069':'#845a78');
    r(274,112,23,38,active?'#41415f':'#a16b8a');r(292,133,3,3,'#f6d08e');
    const pace=active?3.5:1.4;
    const walk=Math.sin(time*pace)*(active?42:36);
    cat(r,200+walk,138,'miso',step,Math.cos(time*pace)>0?-1:1,'walk');
    if(active||resolved)words(ctx,active?'!!':'OK',204+walk,102,'#ffde9c',9);
  }
}
