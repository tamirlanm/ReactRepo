import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import './live-office.css';
import './pixel-office.css';
import './neon.css';
import {MusicToggle} from './MusicToggle';
import {Archive, BookOpen, Boxes, BriefcaseBusiness, ChevronRight, Fish, LayoutGrid, PawPrint, UsersRound, Volume2, VolumeX} from 'lucide-react';
import {LiveOffice, Cctv, MemeImage} from './LiveOffice';
import {useOfficeLife} from './useOfficeLife';
import {media, playSound, stopSound} from './media';
import type {Meme, Sound} from './media';
import type {RoomId} from './chaos';
import {Cat} from './Cat';
import {Shop, Crisis, MemeReaction} from './Office';
import {STAFF,DEFAULT,STORAGE,readSave,FILES,EXAMPLES,BADGES,random,clamp,FURNITURE,EVENTS,EXTRA_FILES,shuffle,rewardFor,readActive,boardVote} from './model';
import type {Page,Stage,Case,Save,Staff} from './model';

const QUICK_CASES = [
  {
    label: 'Bug or feature?',
    question: 'Should I fix the bug or document it as a feature?',
    a: 'Fix the bug',
    b: 'Document it as a feature',
  },
  {
    label: 'Quick question?',
    question: 'Should I reply to “quick question” or pretend I’m offline?',
    a: 'Reply to the message',
    b: 'Pretend I’m offline',
  },
];

function App(){
 const [active]=useState(readActive); const [save,setSave]=useState<Save>(readSave);const [page,setPage]=useState<Page>('office');const [stage,setStage]=useState<Stage>(active?.stage??'intake');
 const [crisis,setCrisis]=useState(false);
 const [reaction,setReaction]=useState('');
 const [reactionId,setReactionId]=useState(0);
 const [reactionMeme,setReactionMeme]=useState<Meme>();
 const [cctv,setCctv]=useState<Meme|null>(null);
 const [room,setRoom]=useState<RoomId>('reception');
 const [sound,setSound]=useState(()=>{try{return localStorage.getItem('ccg-sound')==='on';}catch{return false;}});
 const [beanMoved,setBeanMoved]=useState(active?.beanMoved??false);
 const [laser,setLaser]=useState(0);
 const [strategy,setStrategy]=useState<string|null>(active?.strategy??null);
 const life=useOfficeLife(page==='office'&&!crisis&&!cctv);
 function play(clip:Sound) { if(sound) playSound(clip); }
 function showReaction(text:string,meme?:Meme) {
   setReaction(text);
   setReactionId(id=>id+1);
   setReactionMeme(meme);
 }
 function toggleSound() {
   const next=!sound;
   setSound(next);
   try {localStorage.setItem('ccg-sound',next?'on':'off');}catch{}
   if(next)playSound('meow');else stopSound();
 }
 function answerCall(choice:number) {
   const option=life.event?.options[choice];
   if(!option||save.coins+option.coins<0)return;
   const answer=life.answerCall(choice);
   if(!answer)return;
   const {outcome,entry}=answer;
   setSave(current=>({...current,coins:current.coins+outcome.coins,reputation:clamp(current.reputation+outcome.rep)}));
   play(outcome.sound);
   showReaction(outcome.result,entry.meme);
 }
 const [files,setFiles]=useState<typeof FILES>(active?.files??FILES);const [doorHint,setDoorHint]=useState(false);
 const [lastDoor,setLastDoor]=useState<{index:number; round:number}|null>(null);
 const [question,setQuestion]=useState<string>(active?.question??EXAMPLES[0][0]);const [a,setA]=useState<string>(active?.a??EXAMPLES[0][1]);const [b,setB]=useState<string>(active?.b??EXAMPLES[0][2]);
 const [score,setScore]=useState<number>(active?.score??0);const [round,setRound]=useState<number>(active?.round??0);const [door,setDoor]=useState<number>(active?.door??0);const [feedback,setFeedback]=useState<string>(active?.feedback??'');const [fileIndex,setFileIndex]=useState<number>(active?.fileIndex??0);const [votes,setVotes]=useState<string[]>(active?.votes??[]);const [verdict,setVerdict]=useState<Case|null>(active?.verdict??null);const [notice,setNotice]=useState('');
 const boardRecessComplete=/^(treat|laser)-/.test(strategy??'');
 useEffect(()=>{
   if(!strategy||boardRecessComplete||page!=='desk')return;
   const id=window.setInterval(()=>setLaser(position=>(position+1)%3),1000);
   return ()=>window.clearInterval(id);
 },[strategy,page,boardRecessComplete]);
 const beanBlocking=stage==='analysis'&&fileIndex===2&&!beanMoved;
 function moveBean(lure:boolean) {
   if(!beanBlocking)return;
   setBeanMoved(true);
   if(lure){
     setScore(current=>current+5);
     setFeedback('Bean accepts the box. +5 quality.');
   }else{
     setFeedback('Bean quit on the spot. His paws are off the keyboard.');
   }
   play(lure?'purr':'meow-alt');
   showReaction(lure?'Box acquired. Employee relocated.':'Bean has left the meeting.',lure?'nap':'bruh');
 }
 useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(save));}catch{setNotice('Local storage unavailable. Progress will last only for this session.');}},[save]);
 useEffect(()=>{try{localStorage.setItem('ccg-active-v2',JSON.stringify({stage,question,a,b,score,round,door,feedback,fileIndex,votes,verdict,files,beanMoved,strategy}));}catch{}},[stage,question,a,b,score,round,door,feedback,fileIndex,votes,verdict,files,beanMoved,strategy]);
 useEffect(()=>{if(!reaction)return;const timer=window.setTimeout(()=>setReaction(''),reactionMeme?5500:2400);return()=>window.clearTimeout(timer);},[reaction,reactionMeme,reactionId]);
 const unlock=(badges:string[],...ids:string[])=>Array.from(new Set([...badges,...ids]));
 const start=()=>{if(!question.trim()||!a.trim()||!b.trim()||a.trim()===b.trim())return;setQuestion(question.trim());setA(a.trim());setB(b.trim());setScore(0);setRound(0);setBeanMoved(false);setStrategy(null);setLastDoor(null);setDoorHint(false);setFiles(shuffle([...FILES,...EXTRA_FILES]).slice(0,6));setDoor(random(3));setFileIndex(0);setFeedback('Miso requests a very specific door.');setVotes([]);setVerdict(null);setStage('reception');};
 const chooseDoor=(i:number)=>{const correct=i===door;setLastDoor({index:i,round});play(correct?'meow':'meow-alt');if(!correct)showReaction('BRUH','bruh');setDoorHint(false);setScore(s=>s+(correct?10:0));setFeedback(correct?'Miso walked in, walked out, and changed his request.':'Wrong door. Miso is filing an appeal.');if(round===2){setStage('analysis');setFileIndex(0);setFeedback(correct?'Reception cleared. Miso is now requesting another door.':'Reception cleared. Miso has filed a complaint.');}else{setRound(r=>r+1);setDoor((door+1+random(2))%3);}};
 const sortFile=(kind:string)=>{if(beanBlocking)return;const correct=files[fileIndex].kind===kind;if(!correct){play('meow-alt');showReaction('Bean has eaten the evidence.','bruh');}setScore(s=>s+(correct?10:0));setFeedback(correct?'Correctly filed. Bean is moderately impressed.':'Incorrect. Bean has eaten the evidence.');if(fileIndex===files.length-1){setStage('board');setFeedback('The board is ready. Probably.');}else setFileIndex(i=>i+1);};
 const finish=(stance:string)=>{const {votes:boardVotes,answer}=boardVote(a,b,stance);setStrategy(null);setVotes(boardVotes);const grade=clamp(score+10+life.focus+(save.upgrades.includes('grandma')?15:0)+(save.furniture.includes('box')?5:0));
 const minutes = strategy?.startsWith('laser-')
  ? 'The CEO followed a red dot back to his chair. Legal called it a successful negotiation.'
  : strategy?.startsWith('treat-')
    ? 'The CEO returned after accepting three Tuna. Finance filed it under stakeholder engagement.'
    : stance === 'tuna'
      ? 'Miso backed Option A after inspecting the tuna. No further research was requested.'
      : stance === 'nap'
        ? 'Bean backed Option B and adjourned for a scheduled nap.'
        : 'The board voted without a presentation. The projector was warm, though.';
        const entry: Case = {
  id: Date.now(),
  question: question.trim(),
  a: a.trim(),
  b: b.trim(),
  answer,
  grade,
  appeal: false,
  minutes,
};setVerdict(entry);setStage('verdict');life.clearFocus();play(grade>=90?'purr':'meow');showReaction(grade>=90?'ABSOLUTE CINEMA':'IT IS WHAT IT IS',grade>=90?'cinema':'huh');const incident=random(3)===0;const event=EVENTS[random(EVENTS.length)];setSave(s=>{const history=[entry,...s.history];return {...s,coins:s.coins+rewardFor(grade,s.upgrades,s.furniture),xp:s.xp+1,history,reputation:clamp(s.reputation+(grade>=70?4:-3)+(s.furniture.includes('bed')?3:0)),pending:s.pending||incident,event:s.pending?s.event:incident?event:'The board has issued another questionable verdict.',badges:unlock(s.badges,'first',...(grade>=90?['perfect']:[]),...(history.length>=5?['repeat']:[]))};});};
 const appeal=()=>{if(!verdict||verdict.appeal||save.coins<20)return;const entry={...verdict,answer:random(2)?verdict.a:verdict.b,appeal:true};setVerdict(entry);setFeedback('Appeal processed. No refunds.');showReaction(entry.answer===verdict.answer?'Still the same. No refunds.':'APPEAL ACCEPTED',entry.answer===verdict.answer?'banana':'happy');setSave(s=>({...s,coins:s.coins-20,history:s.history.map(h=>h.id===entry.id?entry:h),badges:unlock(s.badges,'appeal')}));};
 const hire=(s:Staff)=>{if(save.coins<s.cost||save.upgrades.includes(s.id))return;setSave(x=>({...x,coins:x.coins-s.cost,upgrades:[...x.upgrades,s.id],badges:unlock(x.badges,'hire')}));setNotice(`${s.name} has joined the firm.`);showReaction('STONKS','stonks');};
 const buy=(id:string)=>{const item=FURNITURE.find(x=>x.id===id);if(!item)return;setSave(s=>{if(s.coins<item.price||s.furniture.includes(id))return s;const furniture=[...s.furniture,id];return {...s,coins:s.coins-item.price,furniture,badges:unlock(s.badges,'decor',...(furniture.length===FURNITURE.length?['allDecor']:[]))};});showReaction('STONKS','stonks');};
 const resolveCrisis=(won:boolean)=>{setCrisis(false);play(won?'purr':'meow-alt');showReaction(won?'THIS IS FINE':'EMOTIONAL DAMAGE',won?'nap':'panic');setSave(s=>{const count=s.crises+(won?1:0);return {...s,pending:false,event:won?'Crisis contained. Nobody learned anything.':'Crisis timed out. The board blames the intern.',crises:count,coins:s.coins+(won?35:0),reputation:clamp(s.reputation+(won?5:-4)),badges:won?unlock(s.badges,'crisis',...(count>=3?['crisis3']:[])):s.badges};});};
 const restart=()=>{setLastDoor(null);setStrategy(null);setStage('intake');setFeedback('');setVerdict(null);setPage('desk');};
 const stages:Stage[]=['intake','reception','analysis','board','verdict'];const steps=['Intake','Reception','Analysis','Board','Verdict'];const current=stages.indexOf(stage);
 const navigation = [
   ['office',LayoutGrid,'Office HQ'], ['desk',BriefcaseBusiness,'Consultation desk'], ['shop',Boxes,'Office upgrades'],
   ['team',UsersRound,'Consultants'], ['archive',Archive,'Case archive'], ['guide',BookOpen,'Handbook'],
 ] as const;
 const navName=navigation.find(([id])=>id===page)?.[2];
 return <div className="shell"><aside className="sidebar">
   <div className="brand"><span className="brand-icon"><PawPrint size={23} strokeWidth={2.4}/></span><div><b>Cat Consulting</b><small>GROUP</small></div></div>
   <div className="nav-label">WORKSPACE</div>
   <nav aria-label="Main navigation">{navigation.map(([id,Icon,label])=><button key={id} className={page===id?'nav active':'nav'} aria-current={page===id?'page':undefined} onClick={()=>{setPage(id);setNotice('');}}><Icon size={19}/><span>{label}</span></button>)}</nav>
   <div className="sidebar-bottom"><div className="status"><i/> All cats operational*</div><small>*Except during naps.</small><div className="rank">{save.xp>=5?'Senior cat wrangler':save.xp>=2?'Associate wrangler':'Junior cat wrangler'}<b>LVL {1+Math.floor(save.xp/3)}</b></div><div className="progress"><span style={{width:`${(save.xp%3)/3*100}%`}}/></div></div>
 </aside><main><header className="app-header">
   <div className="breadcrumb">Workspace <ChevronRight size={15}/> <strong>{navName}</strong></div>
   <div className="header-tools"><MusicToggle intense={crisis||(page==='office'&&!!life.event)}/>
   <button className="sound-toggle" aria-pressed={sound} onClick={toggleSound} title={sound?'Mute cats':'Unmute cats'}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}<span>Sound {sound?'on':'off'}</span></button>
   <div className="wallet"><Fish size={18}/> {save.coins} <small>TUNA</small></div></div>
 </header>
 {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss">×</button></div>}
 {reaction&&<MemeReaction key={reactionId} text={reaction} meme={reactionMeme} close={()=>setReaction('')}/>}
 {cctv&&<Cctv meme={cctv} close={()=>setCctv(null)} play={playSound}/>}
 {page==='office'&&<LiveOffice save={save} stage={stage} life={life} selected={room} chooseRoom={setRoom} onNavigate={setPage} onCrisis={()=>setCrisis(true)} play={play} answer={answerCall} showMeme={setCctv}/>}
 {page==='shop'&&<Shop save={save} onBuy={buy}/>}
 {crisis&&<Crisis duration={save.furniture.includes('server')?20:15} event={save.pending?save.event:undefined} onFinish={resolveCrisis} onClose={()=>setCrisis(false)}/>}
 {page==='desk'&&<><section className="hero"><div><div className="eyebrow"><span className="live-dot"/> INDEPENDENT ADVISORY SINCE 1998</div><h1>Serious advice.<br/><em>Questionable staff.</em></h1><p>Complex decisions deserve an unnecessarily complicated process.</p></div><div className="hero-art"><Cat staff={STAFF[2]}/><span>FIG. 01 — YOUR CEO</span></div></section><div className="metrics"><div><small>CLIENT SATISFACTION*</small><strong>98<span>%</span></strong><p>*Self-reported by cats</p></div><div><small>CASES COMPLETED</small><strong>{String(save.history.length).padStart(2,'0')}</strong><p>Regrets not included</p></div><div><small>AVERAGE NAP</small><strong>16<span>h</span></strong><p>Billable, naturally</p></div></div><section className="case-panel"><div className="panel-head"><div><div className="eyebrow">SERVICE 01 / DECISION ADVISORY</div><h2>{stage==='intake'?'Open a case':stage==='reception'?'Reception department':stage==='analysis'?'Risk analysis':stage==='board'?'Executive board': 'Official verdict'}</h2></div><span className="tag">CASE #{String(save.history.length+(stage==='verdict'?0:1)).padStart(3,'0')}</span></div><div className="steps" aria-label="Consultation progress">{steps.map((s,i)=><div key={s} className={i===current?'step current':i<current?'step done':'step'}><span>{i<current?'✓':`0${i+1}`}</span>{s}</div>)}</div>
 {stage==='intake'&&<form onSubmit={e=>{e.preventDefault();start();}} className="intake">
  <div className="action-row" role="group" aria-label="Example cases">
  {QUICK_CASES.map(example => (
    <button
      key={example.label}
      type="button"
      className="secondary"
      onClick={() => {
        setQuestion(example.question);
        setA(example.a);
        setB(example.b);
      }}
    >
      {example.label}
    </button>
  ))}
  </div><label>What is your dilemma?<input maxLength={100} required value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Describe your dilemma"/></label><div className="options"><label>Option A<input required maxLength={70} value={a} onChange={e=>setA(e.target.value)}/></label><label>Option B<input required maxLength={70} value={b} onChange={e=>setB(e.target.value)}/></label></div><div className="action-row"><button type="button" className="secondary" onClick={()=>{const sample=EXAMPLES[(EXAMPLES.findIndex(x=>x[0]===question)+1)%EXAMPLES.length];setQuestion(sample[0]);setA(sample[1]);setB(sample[2]);}}>↻ Random example</button><button className="primary" disabled={!question.trim()||!a.trim()||!b.trim()||a.trim()===b.trim()}>Begin consultation →</button></div><p className="fineprint">Free consultation. Results are entertainment, not actual advice.</p></form>}
 {stage==='reception'&&<div className="game"><div className="game-person"><Cat staff={STAFF[0]} small/><div><b>Miso</b><p>{round===0||doorHint?`Open door ${['A','B','C'][door]}. I have never been more certain.`:round===1?`I want the door ${['on the left','in the middle','on the right'][door]}. Obviously.`:`Not the ${['middle or right','left or right','left or middle'][door]} door. Do I have to explain everything?`}</p><small>REQUEST {round+1}/3</small></div></div><div className="doors">{['A','B','C'].map((d,i)=><button key={d} className={`door${lastDoor?.index===i&&lastDoor.round===round-1?' door-swing':''}`} onClick={()=>chooseDoor(i)}><span className="door-drawing"><i/></span>Door {d}</button>)}</div><div className="action-row"><button className="secondary" onClick={()=>{setDoorHint(true);play('meow');}}>Ask Miso to clarify</button><span className="feedback">{feedback}</span></div></div>}
 {stage==='analysis'&&<div className="game"><div className="game-person"><Cat staff={STAFF[1]} small/><div><b>Bean</b><p>Separate business documents from cat distractions.</p><small>FILE {fileIndex+1}/{files.length}</small></div></div>{beanBlocking&&<div className="desk-interruption">
    <img src={media('bean.webp')} alt=""/>
    <div><b>Bean has taken the keyboard hostage.</b><p>The next file is stuck under one very committed paw.</p>
    <div className="action-row"><button className="primary" onClick={()=>moveBean(true)}>Offer a box</button><button className="secondary" onClick={()=>moveBean(false)}>Ask politely</button></div></div>
   </div>}
   <div className="file" draggable={!beanBlocking} onDragStart={e=>e.dataTransfer.setData("text/plain","file")}><span>▤</span><strong>{files[fileIndex].name}</strong></div><div className="options"><button className="secondary" disabled={beanBlocking} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='file')sortFile('cat');}} onClick={()=>sortFile('cat')}>♧ Cat distraction</button><button className="primary" disabled={beanBlocking} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='file')sortFile('work');}} onClick={()=>sortFile('work')}>▤ Business document</button></div><p className="feedback" role="status">{feedback}</p></div>}
 {stage==='board'&&<div className="game">
   <div className="game-person"><Cat staff={STAFF[2]} small/><div><b>Mr. Worldwide</b><p>{strategy?'I called a recess. The shareholders are a laser dot.':'Choose how to negotiate with the board.'}</p><small>QUALITY SO FAR: {score}{life.focus>0?` + ${life.focus} OFFICE BONUS`:''}</small></div></div>
   {strategy ? <div className="desk-interruption board-interruption">
     <MemeImage meme={boardRecessComplete?'nap':'panic'}/><div>
     <b>{boardRecessComplete?'The CEO is back in his chair.':'The CEO is chasing a laser pointer.'}</b>
     <p>Catch the laser to lure him back for +5 quality. A treat costs 3 Tuna and gives the same bonus.</p>
     {!boardRecessComplete&&<div className="laser-board" role="group" aria-label="Catch the moving laser dot">{['Left','Middle','Right'].map((position,i)=>
       <button className={i===laser?'laser-lit':''} key={position} aria-label={`${position} spot${i===laser?' with laser dot':''}`} onClick={()=>{
         if(i!==laser){play('meow-alt');setFeedback('The CEO pounced on the wrong spot.');return;}
         setScore(n=>n+5);play('purr');setFeedback('The CEO followed the dot back to his seat. +5 quality.');setStrategy('laser-'+strategy);
       }}>{i===laser?'●':'○'}</button>
     )}</div>}
     <div className="action-row">
       {!boardRecessComplete&&<button className="primary" disabled={save.coins<3} onClick={()=>{
         setScore(n=>n+5);setSave(current=>({...current,coins:current.coins-3}));play('purr');setFeedback('The CEO accepted the treat. +5 quality.');setStrategy('treat-'+strategy);
       }}>Shake the treat jar</button>}
       <button className="secondary" onClick={()=>finish(strategy.replace(/^(treat|laser)-/,''))}>{boardRecessComplete?'CEO is back · Call the vote':'Call the vote'}</button>
     </div>
     <p className="feedback" role="status">{feedback}</p>
   </div></div> : <div className="board-options">
     <button onClick={()=>{play('meow');setStrategy('tuna');}}><b>◉ Offer tuna</b><small>Miso backs option A.</small></button>
     <button onClick={()=>{play('purr');setStrategy('nap');}}><b>☾ Schedule a nap</b><small>Bean backs option B.</small></button>
     <button onClick={()=>{play('meow-alt');setStrategy('neutral');}}><b>◇ Trust the process</b><small>All three votes are up for grabs.</small></button>
   </div>}
 </div>}
 {stage==='verdict'&&verdict&&<div className="game"><div className="certificate"><small>CAT CONSULTING GROUP / CERTIFIED NONSENSE</small><h3>{verdict.answer}</h3><p>Regarding: {verdict.question}</p><div className="seal">CCG<br/>APPROVED</div><p>Quality score: <b>{verdict.grade}/100</b> · {verdict.appeal?'Appealed':'Original ruling'}</p></div>{verdict.minutes && (
  <section className="desk-interruption" aria-label="Board minutes">
    <div>
      <b>Board minutes</b>
      <p>{verdict.minutes}</p>
    </div>
  </section>
)}<div className="vote-list">{votes.map((v,i)=><div key={i}><b>{STAFF[i].name}</b><span>{v}</span></div>)}</div><p className="feedback" role="status">{verdict.appeal?'Appeal processed. The original board votes are shown above.':`Case complete. Your reward has been credited. Check HQ for corporate incidents.`}</p><div className="action-row"><button className="secondary" disabled={verdict.appeal||save.coins<20} onClick={appeal}>Appeal · 20 credits</button><button className="secondary" onClick={()=>setPage('office')}>Return to HQ</button><button className="primary" onClick={restart}>New case →</button></div></div>}
 </section></>}
 {page==='team'&&<><div className="page-heading"><div className="eyebrow">PEOPLE & CULTURE</div><h1>Meet the <em>professionals.</em></h1><p>Every consultant has passed a rigorous sleeping assessment.</p></div><div className="team-grid">{STAFF.map(s=><article className="staff" key={s.id}><Cat staff={s}/><div className="staff-body"><span className="eyebrow">{s.role}</span><h2>{s.name}</h2><p>{s.quote}</p><div className="trait">{s.trait}</div>{s.cost===0||save.upgrades.includes(s.id)?<span className="tag">ON PAYROLL</span>:<button className="primary" disabled={save.coins<s.cost} onClick={()=>hire(s)}>Recruit · {s.cost} credits</button>}</div></article>)}</div></>}
 {page==='archive'&&<><div className="page-heading"><div className="eyebrow">RECORDS & COMPLIANCE</div><h1>Case <em>archive.</em></h1><p>We keep records so you can regret decisions retrospectively.</p></div><div className="case-panel archive">{save.history.length===0?<div className="empty"><h2>No questionable decisions yet.</h2><button className="primary" onClick={()=>setPage('desk')}>Open your first case →</button></div>:save.history.map(c=><article key={c.id}><div><small>{new Date(c.id).toLocaleDateString()} · {c.appeal?'APPEALED':'CLOSED'}</small><h3>{c.question}</h3><p>{c.a} / {c.b}</p><b>Verdict: {c.answer}</b></div><span className="tag">{c.grade}/100</span></article>)}</div></>}
 {page==='guide'&&<><div className="page-heading"><div className="eyebrow">HR / INTERNAL DOCUMENT</div><h1>Employee <em>handbook.</em></h1><p>There are rules. The cats are not aware of them.</p></div><section className="case-panel guide"><h2>How to play</h2><p>Submit a dilemma, open the requested doors, sort six documents, and choose a board strategy. Accurate choices earn quality points; finished cases earn credits. Recruit specialists to improve scores or rewards. Appeal a verdict once for 20 credits. Use Office HQ to explore rooms, resolve timed crises, and buy upgrades. Watch Live Activity at HQ and answer staff calls for bonuses. Progress and your active consultation are saved on this device. Crisis drills may be replayed for rewards.</p><h2>Achievements · {save.badges.length}/{BADGES.length}</h2>{BADGES.map(([id,title,desc])=><div className="achievement" key={id}><span>{save.badges.includes(id)?'✓':'○'}</span><div><b>{title}</b><p>{desc}</p></div><small>{save.badges.includes(id)?'UNLOCKED':'LOCKED'}</small></div>)}<button className="secondary reset" onClick={()=>{if(window.confirm('Reset all cases, credits and achievements?')){setSave(DEFAULT);life.reset();restart();setBeanMoved(false);setQuestion(EXAMPLES[0][0]);setA(EXAMPLES[0][1]);setB(EXAMPLES[0][2]);setScore(0);setRound(0);setFileIndex(0);setVotes([]);setFiles(FILES);setReaction('');setCrisis(false);}}}>Reset saved progress</button></section></>}
 <footer><b>CCG.</b> Fictional cat-owned consulting <a href={`${import.meta.env.BASE_URL}media/credits.html`} target="_blank" rel="noreferrer">Media credits</a></footer></main></div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
