import {useEffect, useRef, useState} from 'react';
import {
  Activity, ArrowUpRight, Bell, ChartNoAxesColumnIncreasing, Coffee, DoorOpen, Fish,
  Monitor, PawPrint, Radio, Siren, Sparkles, TrendingUp, X, Zap,
} from 'lucide-react';
import {ROOM_IDS, ROOMS} from './chaos';
import type {CatLog, RoomId} from './chaos';
import {PixelRoom} from './PixelRoom';
import type {Page, Save, Stage} from './model';
import {media, MEMES, memeAsset} from './media';
import type {Meme, Sound} from './media';
import type {useOfficeLife} from './useOfficeLife';

const roomIcons = {reception: DoorOpen, analysis: Monitor, board: ChartNoAxesColumnIncreasing, lounge: Coffee};
const roomUpgrades: Record<RoomId,string> = {reception:'',analysis:'server',board:'bed',lounge:'box'};

type Props = {
  save: Save; stage: Stage; life: ReturnType<typeof useOfficeLife>;
  selected: RoomId; chooseRoom: (room: RoomId) => void;
  onNavigate: (page: Page) => void; onCrisis: () => void;
  play: (sound: Sound) => void; answer: (choice: number) => void; showMeme: (meme: Meme) => void;
};

export function LiveOffice({save, stage, life, selected, chooseRoom, onNavigate, onCrisis, play, answer, showMeme}: Props) {
  const room = ROOMS[selected];
  const incomingRef = useRef<HTMLDivElement>(null);
  const sceneHeading = useRef<HTMLHeadingElement>(null);
  const [response, setResponse] = useState<{room: RoomId; text: string} | null>(null);
  const [resolvedScene,setResolvedScene]=useState<{room:RoomId;time:number}|null>(null);
  const currentCall = life.event?.room === selected;
  function solve(choice:number) {
    if (!life.event || life.seconds<=0 || save.coins+life.event.options[choice].coins<0) return;
    setResolvedScene(choice===0?{room:life.event.room,time:Date.now()}:null);
    setResponse({room:life.event.room,text:life.event.options[choice].result});
    answer(choice);
  }
  function interact() {
    if (life.event) return;
    setResolvedScene(null);
    play(room.sound);
    setResponse({room:selected, text:room.response});
    life.openCall(selected);
  }
  return <>
    <section className="office-banner pixel-banner">
      <div className="banner-content">
        <div className="shift-label"><i/> OFFICE OPEN</div>
        <h1>The cats are <em>in charge.</em></h1>
        <p>Run the office, take on cases, and get paid in tuna.</p>
        <div className="banner-actions">
          <button className="primary mint-button" onClick={() => onNavigate('desk')}>
            {stage === 'intake' ? 'Open a case' : stage === 'verdict' ? 'View verdict' : 'Resume case'} <ArrowUpRight size={17}/>
          </button>
          {(!life.event || life.event.room === 'lounge') && (
            <button
              type="button"
              className="banner-secondary"
              onClick={() => {
                chooseRoom('lounge');

                if (!life.event) {
                  setResolvedScene(null);
                  setResponse(null);
                  play(ROOMS.lounge.sound);
                  life.openCall('lounge');
                }

                sceneHeading.current?.focus();
              }}
            >
              Break up a cat fight
            </button>
          )}
        </div>
      </div>
      <div className="banner-art" aria-hidden="true"/>
      <div className="boss-label"><PawPrint size={13}/> MR. WORLDWIDE <span>·</span> CEO</div>
    </section>

    <div className="overview-stats">
      <Stat icon={TrendingUp} color="lilac" label="Office reputation" value={save.reputation} unit="/ 100"/>
      <Stat icon={Fish} color="mint" label="Tuna credits" value={save.coins}/>
      <Stat icon={Activity} color="peach" label="Cases closed" value={save.history.length}/>
    </div>

    <div className="office-columns">
      <section className="floor-panel">
        <div className="floor-heading">
          <div><h2 ref={sceneHeading} tabIndex={-1}>Office floor</h2><p>Switch rooms and interact with the cats on camera.</p></div>
          <span className="floor-badge"><PawPrint size={14}/> {3 + save.upgrades.length} on payroll</span>
        </div>
        <div className="pixel-tabs" role="group" aria-label="Office rooms">
          {ROOM_IDS.map(id => {
            const Icon = roomIcons[id];
            return <button key={id} aria-pressed={selected===id} onClick={() => {chooseRoom(id);setResponse(null);}}>
              <Icon size={15}/> {ROOMS[id].name}{life.event?.room===id&&<span aria-label="Incident">!</span>}
            </button>;
          })}
        </div>
        <PixelRoom key={selected+'-'+(currentCall?life.deadline:'idle')} room={selected}
          deadline={currentCall?life.deadline:null} seconds={life.seconds}
          upgrade={save.furniture.includes(roomUpgrades[selected])} coffee={save.furniture.includes('coffee')} goToIncident={!!life.event&&!currentCall} showChadwick={save.upgrades.includes('sigma')}
          resolvedAt={resolvedScene?.room===selected&&!currentCall?resolvedScene.time:null}
          onStart={()=>{if(life.event){chooseRoom(life.event.room);return;}interact();}}
          onSolve={()=>solve(0)} onTap={()=>play('meow')}/>
        <div className="floor-detail">
          <img src={media(room.photo)} alt="" className="detail-avatar"/>
          <div className="floor-detail-copy"><h3>{room.cat}</h3><small>{room.job}</small>
            <p aria-live="polite">{response?.room === selected ? response.text : room.quote}</p>
          </div>
          <div className="floor-detail-actions">
            {life.event && life.event.room !== selected
              ? <button className="secondary" onClick={() => chooseRoom(life.event!.room)}>Find active incident</button>
              : life.event&&<button className="secondary" onClick={() => showMeme(life.event!.meme)}><Radio size={15}/> View CCTV</button>}
            {selected === 'lounge' && <button className="text-button" onClick={() => onNavigate('shop')}>Office upgrades</button>}
          </div>
        </div>
      </section>

      <aside className="office-rail">
        <section className={`feed-panel${life.event ? ' feed-alert' : ''}`}>
          <div className="feed-heading"><div><Radio size={19}/><h2>Live activity</h2></div><span><i/> LIVE</span></div>
          {life.event ? <div className="incoming" ref={incomingRef} tabIndex={-1}>
            <div className="incoming-meta"><span>INCOMING FROM {ROOMS[life.event.room].name.toUpperCase()}</span><b>{life.seconds}s</b></div>
            <h3 aria-live="polite">{life.event.title}</h3><p>{life.event.description}</p>
            <div className="incoming-options">{life.event.options.map((option, i) =>
              <button key={option.label} onClick={() => {
                if(i===0&&(life.event?.room==='analysis'||life.event?.room==='lounge')){
                  chooseRoom(life.event.room);
                  sceneHeading.current?.focus();
                  return;
                }
                solve(i);
              }} disabled={save.coins + option.coins < 0}>{i===0&&life.event?.room==='lounge'?'Break up the fight in the Lounge · +5 Tuna':i===0&&life.event?.room==='analysis'?'Move the box in Risk Analysis · +5 quality':option.label}</button>
            )}</div>
          </div> : null}
          <div className="feed-list" aria-label="Latest office activity">{life.log.slice(0, 3).map(entry => <FeedItem key={entry.id} entry={entry} show={showMeme}/>)}</div>
        </section>
        <section className={`crisis-card${save.pending ? ' active-crisis' : ''}`}>
          <div className="crisis-card-title"><Siren size={19}/><h2>{save.pending ? 'Crisis detected' : 'Chaos drills'}</h2></div>
          <p>{save.pending ? save.event : 'Catch a runaway CEO or save the evidence before time runs out.'}</p>
          <button className="text-button" onClick={onCrisis}>{save.pending ? 'Deal with it' : 'Start a drill'} <ArrowUpRight size={16}/></button>
        </section>
      </aside>
    </div>
  </>;
}

function Stat({icon: Icon, color, label, value, unit}: {
  icon: typeof Fish; color: string; label: string; value: number; unit?: string;
}) {
  return <div className="overview-stat"><span className={`stat-icon ${color}`}><Icon size={19}/></span>
    <div><div className="stat-label">{label}</div><strong>{value} {unit && <small>{unit}</small>}</strong></div>
  </div>;
}

function FeedItem({entry, show}: {entry: CatLog; show: (meme: Meme) => void}) {
  return <button className="feed-item" onClick={() => show(entry.meme)} aria-label={entry.title + ' – open CCTV clip'}>
    <img className="feed-avatar" src={media(ROOMS[entry.room].photo)} alt=""/>
    <span><b>{entry.title}</b><small>{entry.detail}</small></span><ArrowUpRight className="feed-arrow" size={15}/>
  </button>;
}

export function MemeImage({meme}: {meme: Meme}) {
  const asset=memeAsset(meme);
  return <picture className={meme==='root'?'cctv-distortion':undefined}>
    <source media="(prefers-reduced-motion: reduce)" srcSet={media(asset+'-still.webp')}/>
    <img src={media(asset+'.gif')} alt=""/>
  </picture>;
}

export function Cctv({meme, close, play}: {meme: Meme; close: () => void; play: (sound: Sound) => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => { if (node?.open) node.close(); };
  }, []);
  return <dialog ref={dialog} className="cctv-modal" aria-labelledby="cctv-title" onCancel={e => {e.preventDefault(); close();}}>
    <div className="cctv-top"><span><Radio size={17}/> OFFICE CCTV</span><button onClick={close} autoFocus aria-label="Close CCTV"><X size={19}/></button></div>
    <MemeImage key={meme} meme={meme}/>
    <div className="cctv-copy"><h2 id="cctv-title">{MEMES[meme].title}</h2><p>{MEMES[meme].caption}</p>
      <a className="meme-source" href={MEMES[meme].source} target="_blank" rel="noreferrer">Original on Tenor</a>
      <button className="secondary" onClick={() => play(meme === 'nap' ? 'purr' : 'meow')}><Sparkles size={16}/> Play cat sound</button>
    </div>
  </dialog>;
}
