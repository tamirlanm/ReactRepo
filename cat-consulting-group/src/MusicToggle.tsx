import {useEffect, useRef, useState} from 'react';
import {Music2} from 'lucide-react';
import {media} from './media';

export function MusicToggle({intense}:{intense:boolean}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [enabled,setEnabled] = useState(false);
  const [failed,setFailed] = useState(false);
  const volume = intense ? .36 : .20;

  useEffect(() => {
    const player = audio.current;
    if (!player || !enabled) return;
    const start = player.volume;
    const started = performance.now();
    let frame = 0;
    function fade(now:number) {
      if (!player) return;
      const progress = Math.min(1,(now-started)/550);
      player.volume = start + (volume-start)*progress;
      if (progress < 1) frame = requestAnimationFrame(fade);
    }
    frame = requestAnimationFrame(fade);
    return () => cancelAnimationFrame(frame);
  },[enabled,volume]);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setFailed(false);
    player.volume = volume;
    if (player.error) player.load();
    try {
      await player.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setEnabled(false);
      setFailed(true);
    }
  }

  return <>
    <button type="button" className="sound-toggle music-toggle" aria-pressed={enabled}
      onClick={toggle} title={enabled?'Pause soundtrack':'Play soundtrack'}>
      <Music2 size={17}/><span>Music {enabled?'on':'off'}</span>
    </button>
    <audio ref={audio} src={media('the-descent.mp3')} preload="none" loop
      onPlay={()=>setEnabled(true)} onPause={()=>setEnabled(false)} onError={()=>{setEnabled(false);setFailed(true);}}/>
    {failed&&<span role="status" className="music-error">Music unavailable. Tap to retry.</span>}
  </>;
}
