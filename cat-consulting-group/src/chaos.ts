import type {Meme, Sound} from './media';

export const ROOM_IDS = ['reception', 'analysis', 'board', 'lounge'] as const;
export type RoomId = typeof ROOM_IDS[number];
export const ROOMS = {
  reception: { name: 'Reception', cat: 'Miso', job: 'Chief Door Officer', activity: 'Guarding the exit', quote: '“Open it. No, close it. Now open it.”', action: 'Ring the doorbell', response: 'Miso has filed a complaint about the doorbell.', sound: 'meow', meme: 'bruh', photo: 'miso.webp', icon: 'door' },
  analysis: { name: 'Risk Analysis', cat: 'Bean', job: 'Head of Risk', activity: 'Napping on a laptop', quote: '“I ran the numbers. They were warm.”', action: 'Wake Bean', response: 'Bean opens one eye and deletes a pivot table.', sound: 'meow-alt', meme: 'bruh', photo: 'bean.webp', icon: 'monitor' },
  board: { name: 'Boardroom', cat: 'Mr. Worldwide', job: 'Chief Executive Cat', activity: 'Avoiding shareholders', quote: '“I veto this meeting. I will not elaborate.”', action: 'Request a meeting', response: 'The CEO ran out with the minutes in his mouth.', sound: 'meow-alt', meme: 'panic', photo: 'boss.webp', icon: 'chart' },
  lounge: { name: 'Staff Lounge', cat: 'Staff Lounge', job: 'Unofficial Nap Department', activity: 'On a billable break', quote: '“We could have been an email.”', action: 'Open a cardboard box', response: 'Three cats clock out immediately.', sound: 'purr', meme: 'nap', photo: 'miso.webp', icon: 'coffee' },
} as const satisfies Record<RoomId, {
  name: string; cat: string; job: string; activity: string; quote: string; action: string;
  response: string; sound: Sound; meme: Meme; photo: string; icon: string;
}>;

type Outcome = { label: string; result: string; rep: number; coins: number; focus: number; sound: Sound; meme?: Meme };
type Interruption = {
  id: string; room: RoomId; title: string; description: string; meme: Meme;
  options: readonly [Outcome, Outcome]; expired: string;
};
export const INTERRUPTIONS: readonly Interruption[] = [
  { id: 'keyboard', room: 'analysis', title: 'Bean sat on the keyboard', description: 'The quarterly report is turning into a single very long meow.', meme: 'root',
    options: [
      {label: 'Lure with a box · +5 case quality', result: 'Bean moved. The original spreadsheet lives.', rep: 0, coins: 0, focus: 5, sound: 'purr'},
      {label: 'Submit it anyway · +3 reputation', result: 'The client called it groundbreaking minimalism.', rep: 3, coins: 0, focus: 0, sound: 'meow'},
    ], expired: 'Bean renamed every spreadsheet FINAL_FINAL_CAT.' },
  { id: 'door', room: 'reception', title: 'Miso wants the door open. Again.', description: 'He has filed two conflicting requests in one minute.', meme: 'huh',
    options: [
      {label: 'Prop it open · +3 reputation', result: 'Miso now wants a different door. The queue can finally move.', rep: 3, coins: 0, focus: 0, sound: 'meow-alt'},
      {label: 'Sell a door subscription · +8 Tuna, −2 reputation', result: 'Miso bought it. So did Legal, by mistake.', rep: -2, coins: 8, focus: 0, sound: 'meow', meme: 'stonks'},
    ], expired: 'Miso escalated the door to senior management.' },
  { id: 'escape', room: 'board', title: 'The CEO is under the table', description: 'A shareholder asked for proof that the company exists.', meme: 'panic',
    options: [
      {label: 'Shake the treat jar · −3 Tuna, +5 case quality', result: 'The CEO returned and signed everything with his paw.', rep: 0, coins: -3, focus: 5, sound: 'meow-alt'},
      {label: 'Promote the intern · +2 reputation', result: 'The shareholders praised the swift succession plan.', rep: 2, coins: 0, focus: 0, sound: 'meow'},
    ], expired: 'The CEO adjourned from beneath the table.' },
  { id: 'box', room: 'lounge', title: 'Cardboard custody battle', description: 'Miso, the CEO, and Lady Whiskers are pulling on the same box.', meme: 'happy',
    options: [
      {label: 'Separate the cats · +5 Tuna', result: 'Three cats, three boxes. The custody hearing is adjourned.', rep: 0, coins: 5, focus: 0, sound: 'purr'},
      {label: 'Call a union break · +5 case quality', result: 'The cats declared a ceasefire on company time.', rep: 0, coins: 0, focus: 5, sound: 'purr'},
    ], expired: 'The box lost structural integrity. All three cats deny involvement.' },
];
export const CALL_TIME = 20_000;
export type CatLog = {id: number; room: RoomId; title: string; detail: string; meme: Meme};
export const START_LOG: CatLog[] = [
  {id: 3, room: 'analysis', title: 'Bean deleted a spreadsheet', detail: 'Filed under creative differences.', meme: 'root'},
  {id: 2, room: 'board', title: 'The CEO vetoed the budget', detail: 'His only counterproposal was tuna.', meme: 'panic'},
  {id: 1, room: 'reception', title: 'Miso reopened the door ticket', detail: 'The door remains open.', meme: 'huh'},
];
