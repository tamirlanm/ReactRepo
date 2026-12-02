import {useEffect, useRef, useState} from 'react';
import type {CSSProperties, PointerEvent} from 'react';
import {CALL_TIME} from './chaos';
import type {RoomId} from './chaos';
import {BOX_HOME, BOX_TARGET, drawScene, DUEL_TARGETS, HEIGHT, WIDTH} from './pixelArt';
import type {Point} from './pixelArt';

type Props = {
  room: RoomId; deadline: number | null; seconds: number; resolvedAt: number | null;
  upgrade: boolean; coffee: boolean; showChadwick: boolean; goToIncident: boolean; onStart: () => void; onSolve: () => void; onTap: () => void;
};
const position = ({x,y}:Point):CSSProperties => ({left:`${x/WIDTH*100}%`,top:`${y/HEIGHT*100}%`});
const CAT_ACTIONS = ['Distract Miso', 'Distract Mr. Worldwide', 'Distract Lady Whiskers'];

export function PixelRoom({room,deadline,seconds,resolvedAt,upgrade,coffee,showChadwick,goToIncident,onStart,onSolve,onTap}:Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const [box,setBox] = useState(BOX_HOME);
  const [dragging,setDragging] = useState(false);
  const [round,setRound] = useState(0);
  const [tip,setTip] = useState('');
  const active=deadline!==null;
  const frame = useRef({box,round});
  useEffect(()=>{frame.current={box,round};},[box,round]);

  useEffect(()=>{
    const screen=canvas.current;
    const context=screen?.getContext('2d');
    if(!context)return;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let id=0;
    let last=-100;
    function paint(time:number){
      if(!context)return;
      if(time-last>=40&&!document.hidden){
        last=time;
        drawScene(context,{
          room,active,upgrade,coffee,showChadwick,...frame.current,
          resolved:resolvedAt!==null, settled:resolvedAt===null||motion.matches?1:Math.min(1,(Date.now()-resolvedAt)/650),
          elapsed:deadline===null?0:Math.max(0,(Date.now()-(deadline-CALL_TIME))/1000),time:motion.matches?0:time/1000,
        });
      }
      id=window.requestAnimationFrame(paint);
    }
    id=window.requestAnimationFrame(paint);
    return ()=>window.cancelAnimationFrame(id);
  },[room,deadline,active,upgrade,coffee,showChadwick,resolvedAt]);

  function pointer(e: PointerEvent<HTMLButtonElement>):Point {
    const rect=field.current!.getBoundingClientRect();
    const clamp=(value:number,max:number)=>Math.max(14,Math.min(max-14,value));
    return {x:clamp((e.clientX-rect.left)*WIDTH/rect.width,WIDTH),y:clamp((e.clientY-rect.top)*HEIGHT/rect.height,HEIGHT)};
  }
  function drop(e: PointerEvent<HTMLButtonElement>){
    if(!dragging)return;
    setDragging(false);
    const here=pointer(e);
    if(Math.hypot(BOX_TARGET.x-here.x,BOX_TARGET.y-here.y)<34){
      setBox(BOX_TARGET);
      onSolve();
    }else{
      setBox(BOX_HOME);
      setTip('Drop the box inside the dashed square.');
    }
  }
  function separate(){
    if(round===2){onSolve();return;}
    onTap();
    setRound(n=>n+1);
    setTip(`${round+1}/3 cats distracted. Tap the next paw.`);
  }
  const target=DUEL_TARGETS[round];
  const sceneLabel=room==='analysis'?'Show Bean the laptop':room==='lounge'?'Put out one box':room==='reception'?'Ring the doorbell':'Request a meeting';
  return <>
    <div className="pixel-field" ref={field}>
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true"/>
      <div className="pixel-camera" aria-hidden="true"><i/> CAM {room==='reception'?'01':room==='analysis'?'02':room==='board'?'03':'04'}</div>
      {active&&<div className="pixel-clock" aria-label={`${seconds} seconds remaining`}>{seconds}s</div>}
      {!active&&<button className="scene-action" onClick={onStart}>{goToIncident?'Go to active incident':sceneLabel}</button>}
      {active&&room==='analysis'&&<>
        <span style={position(BOX_TARGET)} className="drop-mark" aria-hidden="true"/>
        <button type="button" style={position(box)} className="box-handle" aria-label="Drag cardboard box or move it with Enter"
          onPointerDown={e=>{if(e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);setBox(pointer(e));}}
          onPointerMove={e=>{if(dragging)setBox(pointer(e));}} onPointerUp={drop}
          onPointerCancel={()=>{setDragging(false);setBox(BOX_HOME);}}
          onClick={e=>{if(e.detail===0)onSolve();}}>
          <span>BOX</span>
        </button>
      </>}
      {active&&room==='lounge'&&target&&<button className="paw-target" style={position(target)} onClick={separate} aria-label={CAT_ACTIONS[round]}><span>{round+1}</span></button>}
    </div>
    {(room==='analysis'||room==='lounge')&&active&&<div className="pixel-instructions">
      <span aria-live="polite">{tip || (room==='analysis'?'Drag the box to the dashed square beside Bean.':'Tap the three marked paws to break up the tug-of-war.')}</span>
      <button type="button" onClick={room==='analysis'?onSolve:separate}>{room==='analysis'?'Move the box':CAT_ACTIONS[round]}</button>
    </div>}
  </>;
}
