export const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;
export type Sound = 'meow' | 'meow-alt' | 'purr';

let playing: HTMLAudioElement | undefined;
export function stopSound() {
  playing?.pause();
  playing = undefined;
}
export function playSound(sound: Sound) {
  stopSound();
  const audio = new Audio();
  const format = audio.canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'mp3';
  audio.src = media(`${sound}.${format}`);
  playing = audio;
  audio.volume = sound === 'purr' ? 0.65 : 0.38;
  audio.play().catch(() => {});
}

type MemeClip = {title:string; caption:string; source:string; asset?:string};
export const MEMES = {
  bruh:{title:'BRUH',caption:'When Legal asks for one tiny change.',
    source:'https://tenor.com/view/bruh-cat-cat-cat-meme-cat-fall-fall-gif-14053511605516846081'},
  stonks:{title:'STONKS',caption:'The Tuna Index is officially up.',
    source:'https://tenor.com/view/cat-jam-stonks-stonk-jam-head-shot-hans-gif-21157324'},
  cinema:{title:'ABSOLUTE CINEMA',caption:'The board gave your case a standing ovation.',
    source:'https://tenor.com/view/absolute-cinema-cat-absolute-cinema-cat-gif-8724746330989628604'},
  nap:{title:'Working remotely.',caption:'Please allow 3–5 business naps for a reply.',
    source:'https://tenor.com/view/eepy-sleepy-kitten-cat-stay-gif-27025962'},
  panic:{title:'This is fine.',caption:'Live footage of our risk management strategy.',
    source:'https://tenor.com/view/cat-spin-spinning-poly-maxwell-gif-27240400'},
  root:{title:'HE HAS ROOT ACCESS',caption:'Risk Analysis, milliseconds before the spreadsheet incident.',asset:'huh',
    source:'https://tenor.com/view/huh-cat-meme-huhcatmeme-huhcat-gif-10082891566464686143'},
  happy:{title:'HAPPY HAPPY HAPPY',caption:'Live from the cardboard peace summit.',
    source:'https://tenor.com/view/happy-happy-happy-happy-happy-cat-happy-happy-happy-cat-happy-happy-happy-cat-meme-gif-114449109236667146'},
  huh:{title:'HUH?',caption:'The board has received your question and would like to return it.',
    source:'https://tenor.com/view/huh-cat-meme-huhcatmeme-huhcat-gif-10082891566464686143'},
  banana:{title:'No refunds.',caption:'The appeal fee has been successfully transferred to the Tuna Fund.',
    source:'https://tenor.com/view/banana-cat-crying-gif-10934960093303974635'},
} satisfies Record<string,MemeClip>;
export type Meme = keyof typeof MEMES;

export function memeAsset(meme:Meme) {
  const clip:MemeClip=MEMES[meme];
  return clip.asset??meme;
}
