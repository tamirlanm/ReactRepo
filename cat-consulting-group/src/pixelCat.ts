export type DrawPixels = (x:number,y:number,w:number,h:number,color:string)=>void;
export type CatPose = 'stand'|'sit'|'walk'|'sleep'|'jump'|'tug';
type CatColors = {
  fur:string; shade:string; muzzle:string; highlight:string;
  headset:string; headsetLight:string; suit:string; lapel:string; tie:string; frame:string;
};

export const CAT_COLORS:Record<string,CatColors> = {
  miso:{fur:'#ee9954',shade:'#a95442',muzzle:'#ffe1ad',highlight:'#ffbe76',headset:'#a94b32',headsetLight:'#ffa86b',suit:'#34314c',lapel:'#5c5576',tie:'#ff796d',frame:'#53354d'},
  bean:{fur:'#9d9eb6',shade:'#626a86',muzzle:'#e5e4ec',highlight:'#bfc7df',headset:'#526480',headsetLight:'#b3cae7',suit:'#2b3e50',lapel:'#4d6a84',tie:'#73d8cf',frame:'#38465d'},
  ceo:{fur:'#454353',shade:'#272838',muzzle:'#f1eee3',highlight:'#666378',headset:'#20222d',headsetLight:'#8990ab',suit:'#191a2b',lapel:'#505874',tie:'#b692f2',frame:'#393455'},
  grandma:{fur:'#e8dcd3',shade:'#b69aaa',muzzle:'#fff5e5',highlight:'#fff6ee',headset:'#c9b8ba',headsetLight:'#fff5e3',suit:'#47304a',lapel:'#745470',tie:'#f1b9d5',frame:'#59405c'},
  sigma:{fur:'#c59d83',shade:'#8b6e69',muzzle:'#f9e0bd',highlight:'#e6c3a0',headset:'#937060',headsetLight:'#e6bc9f',suit:'#303848',lapel:'#587287',tie:'#f3c080',frame:'#533c54'},
};

const INK='#191522';
const GLOVE='#101018';
const SHIRT='#f5e8e5';

export function drawPixelCat(
  draw:DrawPixels,x:number,y:number,id:string,step:number,side=1,pose:CatPose='stand',scale=2,
) {
  const c=CAT_COLORS[id]??CAT_COLORS.miso;
  const walking=pose==='walk';
  const tugging=pose==='tug';
  const asleep=pose==='sleep';
  const seated=asleep||pose==='sit';
  const stride=walking?Math.round(Math.sin(step)*3):0;
  const pull=tugging?Math.round(Math.sin(step)*2):0;
  const bob=pose==='jump'?-Math.round(Math.abs(Math.sin(step))*5):seated?3:walking?-Math.round(Math.abs(Math.sin(step))):0;
  const p:DrawPixels=(a,b,w,h,color)=>draw(x+(side===1?a:-a-w)*scale,y+(b+bob)*scale,w*scale,h*scale,color);
  draw(x-11*scale,y+8*scale,23*scale,2*scale,'#130e2859');

  const tail=Math.round(Math.sin(step*.48)*2);
  p(5,0,5,3,INK);p(8,-3+tail,4,6-tail,INK);p(9,-4+tail,3,4,c.shade);
  p(7,0,3,2,c.fur);p(10,-4+tail,2,2,c.highlight);

  // The back foot lifts while the front arm swings forward.
  function leg(offset:number,swing:number){
    const lifted=seated?2:swing>0?Math.ceil(swing/2):0;
    const bend=seated?1:0;
    p(offset+swing,0-bend,5,7-lifted,INK);
    p(offset+swing+1,1-bend,3,5-lifted,c.suit);
    p(offset+swing-1,5-lifted-bend,6,3,INK);
    p(offset+swing-1,5-lifted-bend,4,1,c.lapel);
  }
  leg(1,stride);
  leg(-5,-stride);

  const farArm=walking?-stride:0;
  p(4+farArm,-6,4,9,INK);p(5+farArm,-5,2,5,c.lapel);
  p(5+farArm,0,4,4,GLOVE);p(6+farArm,1,2,1,'#404251');

  p(-6,-10,13,13,INK);p(-5,-9,11,10,c.suit);
  p(-4,-9,7,5,SHIRT);p(-4,-8,2,7,c.lapel);p(2,-8,2,7,c.lapel);
  p(-2,-8,3,2,c.tie);p(-1,-6,2,4,c.tie);
  p(4,-3,1,2,'#ba9bad');p(4,0,1,1,'#ba9bad');

  const reach=tugging?4+pull:walking?stride:0;
  const handY=pose==='jump'?-6:tugging?-2:1;
  p(-8-reach,-7,5+Math.max(0,reach),9,INK);
  p(-7-reach,-6,3+Math.max(0,reach),6,c.lapel);
  p(-8-reach,handY-1,4,5,GLOVE);p(-7-reach,handY,2,1,'#494958');
  if(tugging){p(-10-pull,-6,4,3,GLOVE);p(-9-pull,-6,2,1,'#494958');}

  // Ears and cheeks sit inside the over-ear headphones.
  p(-8,-24,4,7,INK);p(3,-24,4,7,INK);
  p(-7,-23,2,5,c.fur);p(4,-23,2,5,c.fur);
  p(-7,-21,1,2,'#e7a0a8');p(5,-21,1,2,'#e7a0a8');
  p(-7,-21,13,12,INK);p(-9,-17,17,7,INK);
  p(-6,-20,11,11,c.fur);p(-8,-16,15,6,c.fur);
  p(-7,-18,12,2,c.highlight);
  if(id==='miso'){p(-3,-20,2,3,c.shade);p(1,-20,2,2,c.shade);p(-7,-15,2,1,c.shade);}
  if(id==='ceo'){p(-3,-17,4,5,c.muzzle);p(-1,-18,2,2,c.muzzle);}
  if(id==='grandma'){p(-9,-13,4,4,c.muzzle);p(5,-13,4,4,c.muzzle);}
  p(-6,-13,8,3,c.muzzle);p(-3,-12,3,1,'#a6637c');
  const blinking=asleep||step%16>15.3;
  p(-5,-16+(blinking?1:0),2,blinking?1:2,INK);
  p(0,-16+(blinking?1:0),2,blinking?1:2,INK);
  if(!blinking){p(-5,-16,1,1,'#fff9e9');p(0,-16,1,1,'#fff9e9');}
  if(id==='grandma'||id==='bean'){
    p(-6,-17,4,1,c.frame);p(-1,-17,4,1,c.frame);p(-2,-16,1,1,c.frame);
  }

  p(-8,-21,15,2,INK);p(-7,-21,13,1,c.headsetLight);
  p(-10,-18,3,8,INK);p(6,-18,4,8,INK);
  p(-9,-17,2,6,c.headset);p(7,-17,2,6,c.headset);
  p(-9,-16,1,3,c.headsetLight);p(7,-16,1,3,c.headsetLight);
  p(5,-11,4,1,c.headset);p(3,-11,2,1,c.headsetLight);
}
