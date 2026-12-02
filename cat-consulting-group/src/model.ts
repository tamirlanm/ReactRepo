export type Page = 'office'|'desk'|'team'|'archive'|'guide'|'shop';
export type Stage = 'intake'|'reception'|'analysis'|'board'|'verdict';
export type Case = {
  id: number;
  question: string;
  a: string;
  b: string;
  answer: string;
  grade: number;
  appeal: boolean;
  minutes?: string;
};
export type Save = {coins:number; xp:number; history:Case[]; upgrades:string[]; badges:string[]; furniture:string[]; crises:number; reputation:number; pending:boolean; event:string};
export type Staff = {id:string; name:string; role:string; color:string; fur:string; trait:string; quote:string; cost:number};
export const STAFF:Staff[] = [
 {id:'miso',name:'Miso',role:'Chief Door Officer',color:'#e5ae66',fur:'#c17c3f',trait:'Indecision specialist',quote:'“Outside? Absolutely. Outside? Absolutely not.”',cost:0},
 {id:'bean',name:'Bean',role:'Head of Risk Analysis',color:'#b3c8bd',fur:'#7b8a85',trait:'Keyboard obstruction',quote:'“Your spreadsheet needed a nap.”',cost:0},
 {id:'ceo',name:'Mr. Worldwide',role:'Chief Executive Cat',color:'#d8c3aa',fur:'#454444',trait:'Executive coin toss',quote:'“I refuse to elaborate.”',cost:0},
 {id:'grandma',name:'Lady Whiskers',role:'Senior Strategy Advisor',color:'#e1b4be',fur:'#bca28a',trait:'Adds 15 quality points',quote:'“Have you eaten yet?”',cost:120},
 {id:'sigma',name:'Chadwick',role:'Director of Aura',color:'#b4b8d6',fur:'#c9c3b2',trait:'Adds 15 reward coins',quote:'“No thoughts. Just stonks.”',cost:180},
];
export const DEFAULT:Save={coins:100,xp:0,history:[],upgrades:[],badges:[],furniture:[],crises:0,reputation:50,pending:false,event:"The office is suspiciously quiet."};
export const STORAGE='ccg-v1';
export function readSave():Save {try {const raw=localStorage.getItem(STORAGE); if(!raw)return DEFAULT;const x=JSON.parse(raw);return {...DEFAULT,...x,history:Array.isArray(x.history)?x.history:[],upgrades:Array.isArray(x.upgrades)?x.upgrades:[],badges:Array.isArray(x.badges)?x.badges:[],furniture:Array.isArray(x.furniture)?x.furniture:[],crises:Number.isFinite(x.crises)?Math.max(0,x.crises):0,reputation:Number.isFinite(x.reputation)?clamp(x.reputation):50,pending:x.pending===true,event:typeof x.event==="string"?x.event:DEFAULT.event};}catch{return DEFAULT;}}
export const FILES=[{name:'Revenue forecast',kind:'work'},{name:'Mysterious cardboard box',kind:'cat'},{name:'Client agreement',kind:'work'},{name:'Emergency tuna',kind:'cat'},{name:'Budget.xlsx',kind:'work'},{name:'Unattended warm laptop',kind:'cat'}];
export const EXAMPLES=[['What should I do tonight?','Go to sleep','Start a new project'],['Dinner strategy','Order pizza','Cook buckwheat'],['Weekend allocation','Go outside','Stay in bed'],['Productivity review','Finish my assignment','Watch one more meme']];
export const BADGES=[['first','First questionable decision','Complete your first case.'],['perfect','Absolute cinema','Achieve a quality score of 90 or higher.'],['appeal','Corporate bureaucracy','Appeal a verdict.'],['repeat','Chronically consulting','Complete five cases.'],['hire','Corporate expansion','Recruit a specialist.'],['crisis','This is fine','Resolve a corporate crisis.'],['decor','Interior design is my passion','Buy an office upgrade.'],['allDecor','Stonks headquarters','Own all office upgrades.'],['crisis3','Professional chaos manager','Resolve three crises.']];
export const random=(n:number)=>Math.floor(Math.random()*n);
export const clamp=(n:number)=>Math.max(0,Math.min(100,n));

export const FURNITURE=[
 {id:'box',name:'Premium cardboard box',icon:'📦',price:80,description:'A luxury sleeping facility.',bonus:'+5 quality per consultation'},
 {id:'coffee',name:'Executive coffee station',icon:'☕',price:140,description:'For the humans. Cats approve the warmth.',bonus:'+10 credits per consultation'},
 {id:'bed',name:'Orthopedic executive bed',icon:'🛏️',price:200,description:'Will probably be ignored in favor of the box.',bonus:'+3 reputation per consultation'},
 {id:'server',name:'Disaster recovery server',icon:'🖥️',price:240,description:'Bean cannot delete this backup. Allegedly.',bonus:'+5 seconds in every crisis'},
];
export const EVENTS=["Bean deleted the financial report. Corporate crisis incoming.","The CEO has escaped the boardroom. Nobody knows why.","A cardboard box delivery caused a company-wide productivity collapse.","The server crashed during a critical spreadsheet nap."];
export const EXTRA_FILES=[{name:'Quarterly tax report',kind:'work'},{name:'Unsupervised laser pointer',kind:'cat'},{name:'Invoice for office rent',kind:'work'},{name:'Suspiciously empty fish tin',kind:'cat'},{name:'Board meeting minutes',kind:'work'},{name:'Keyboard with warm keys',kind:'cat'}];
export function shuffle<T>(items:T[], rng=Math.random):T[]{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
export function rewardFor(grade:number, upgrades:string[], furniture:string[]){return 30+Math.floor(grade/2)+(upgrades.includes('sigma')?15:0)+(furniture.includes('coffee')?10:0);}
export type ActiveCase={stage:Stage;question:string;a:string;b:string;score:number;round:number;door:number;feedback:string;fileIndex:number;votes:string[];verdict:Case|null;beanMoved?:boolean;strategy?:string|null;files:typeof FILES};
export function readActive():ActiveCase|null{try{const x=JSON.parse(localStorage.getItem('ccg-active-v2')||'null');if(!x||!['intake','reception','analysis','board','verdict'].includes(x.stage)||!Array.isArray(x.files)||x.files.length!==6||!Number.isInteger(x.fileIndex)||x.fileIndex<0||x.fileIndex>=6||!Number.isInteger(x.door)||x.door<0||x.door>2||!Number.isInteger(x.round)||x.round<0||x.round>2||(x.stage==='verdict'&&!x.verdict))return null;return x;}catch{return null;}}
export function boardVote(a:string,b:string,strategy:string,rng=Math.random){const votes=Array.from({length:3},()=>rng()<.5?a:b);if(strategy==='tuna')votes[0]=a;if(strategy==='nap')votes[1]=b;return {votes,answer:votes.filter(v=>v===a).length>=2?a:b};}
export function crisisRemaining(start:number,now:number,duration:number,mistakes:number){return Math.max(0,Math.ceil((duration*1000-(now-start)-mistakes*1000)/1000));}

