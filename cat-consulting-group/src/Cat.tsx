import {useEffect, useRef} from 'react';
import type {Staff} from './model';
import {CAT_COLORS, drawPixelCat} from './pixelCat';
import type {DrawPixels} from './pixelCat';

export function Cat({staff,small=false}:{staff:Staff;small?:boolean}) {
  const card = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=card.current;
    const ctx=canvas?.getContext('2d');
    if(!canvas||!ctx)return;
    const colors=CAT_COLORS[staff.id]??CAT_COLORS.miso;
    const rect:DrawPixels=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    function paint(step:number){
      rect(0,0,100,80,colors.frame);
      for(let x=0;x<100;x+=8)rect(x,0,1,80,'#ffffff0d');
      for(let y=0;y<80;y+=8)rect(0,y,100,1,'#ffffff0d');
      rect(10,7,80,65,'#221b2c');
      rect(12,9,76,60,'#2c2238');
      rect(12,61,76,8,colors.suit);
      rect(18,14,22,2,colors.headsetLight);rect(68,14,14,2,colors.tie);
      drawPixelCat(rect,50,57,staff.id,step);
      rect(13,66,23,2,colors.tie);rect(73,66,14,2,colors.headsetLight);
    }
    paint(0);
    const timer=window.setInterval(()=>{
      if(!document.hidden&&!motion.matches)paint(performance.now()/150);
    },120);
    return ()=>window.clearInterval(timer);
  },[staff.id]);
  return <canvas ref={card} className={small?'cat cat-pixel small':'cat cat-pixel'} width={100} height={80}
    role="img" aria-label={`${staff.name}, pixel-art cat consultant`}/>;
}
