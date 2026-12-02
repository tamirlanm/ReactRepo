# Cat Consulting Group

[Play Cat Consulting Group on GitHub Pages](https://tamirlanm.github.io/ReactRepo/cat-consulting-group/)

A React and TypeScript mini-game about a consulting firm staffed entirely by cats. The player submits a dilemma and gets a verdict, provided the consultants can be coaxed into doing their jobs first.

## Play

- Open a case, follow Miso's changing door requests, and sort six documents. Halfway through sorting, Bean commandeers the keyboard.
- At the executive meeting, influence the vote, then catch the moving laser dot or spend three Tuna to lure the CEO back. You can also call the vote immediately.
- HQ has four animated pixel-art rooms. The cat sprites have suit jackets, black gloves and color-matched headphones. They walk on two legs and have separate tugging, jumping and sleeping poses. Select Risk Analysis and show Bean the laptop. Drag the cardboard box into the marked square, or use the Move the box button, to rescue the report and earn +5 case quality.
- Put out one box in the Staff Lounge and three cats start a tug-of-war. Distract each one by tapping the three numbered paws before the clock runs out to earn +5 Tuna. The live activity panel offers another response for each incident.
- Cats can also call on their own. Each call lasts up to 20 seconds. Outcomes change your Tuna balance, reputation, or the quality of your next verdict.
- Click a log entry in **Live activity** to open its CCTV meme. Toggle **Sound** for cat recordings and **Music** for the orchestral soundtrack. Music swells during office incidents and crisis drills.
- Save documents, catch the runaway CEO, and recover backups in timed drills. Use rewards to hire consultants, purchase office upgrades, or appeal a verdict.
- Your active case, office events, currency, achievements, and case archive are stored in your browser. Recordings and all eight animated meme clips are bundled. Reduced-motion users see still frames.

[Media credits and licenses](public/media/credits.html)

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run typecheck
npm run build
npm run preview
```

## Deployment

This React and TypeScript game is published to the `cat-consulting-group/`
folder of the `gh-pages` branch in the ReactRepo repository.

From this project directory, run:

```sh
npm ci
npm run deploy
```

## AI Development Prompt

*This brief consolidates the prompts and follow-up requests used to develop the project.*

Build an original, responsive browser game called **Cat Consulting Group**
using React, TypeScript, and Vite. The game is a parody of a consulting
firm run entirely by cats. The player submits a dilemma with two possible
answers, works through a series of office mishaps, and receives an official
verdict from the feline board.

- **Consultations.** Turn each case into three playable stages. Interpret
  Miso’s changing door requests, sort documents while Bean tries to take
  over the keyboard, and negotiate with the board while the CEO chases
  a laser pointer.
- **Office incidents.** Build four interactive rooms in a neon pixel-art
  office. Let players lure Bean away from a laptop with a cardboard box
  or break up a tug-of-war between three cats. Successful interventions
  should affect case quality, company reputation, or the Tuna balance.
- **Characters and reactions.** Give the cats distinct coat colors, suits,
  black gloves, and headphones that match their fur. Animate them walking
  upright, jumping, sleeping, and pulling on the box. Use animated cat
  memes as feedback: BRUH for a bad call, STONKS for a profitable move,
  and ABSOLUTE CINEMA for an excellent verdict.
- **Progression and audio.** Let players earn Tuna Credits, buy office
  upgrades, hire consultants, and appeal a verdict. Save progress locally
  in the browser. Add separate controls for cat sounds and the orchestral
  soundtrack.
- **Delivery.** Make the game playable with mouse, touch, and keyboard.
  Configure the Vite build for GitHub Pages and include a README with
  the game concept, controls, setup instructions, and a link to the live game.


The link to the requested BRUH clip is shown as its resolved Tenor URL. The two Absolute Cinema references were Google image links.
