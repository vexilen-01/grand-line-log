# 🏴‍☠️ Grand Line Log — One Piece–Inspired Personal Portfolio

A fan-made personal portfolio styled as a pirate's logbook from the Grand Line. Built with **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, the interface pairs manga-ink HUD panels and parchment sheets with an animated sea, a wanted-poster project frame, and a working Tone Dial music player.

**Live site:** [grand-line-log.vercel.app](https://grand-line-log.vercel.app)

> Unofficial fan project. *One Piece* is © Eiichiro Oda / Shueisha. No official artwork is bundled — every mark is drawn in code/SVG.

---

## ✨ Key Features

- **Grand Line intro & page-turn transition** — a "PRESS" / "ANY" / "BUTTON" intro screen over the animated sea, a wax-seal jolly roger, and a parchment wipe into the main interface.
- **Animated ocean backdrop** — sky, low sun, drifting clouds, gulls and layered waves, built entirely from CSS/SVG (no background video required).
- **Custom Log Pose cursor** — a compass needle that reacts to interactive elements (desktop only, falls back to the native pointer on touch).
- **Chapter tabs** — eight log sections (*About Me, Personality, Projects, Game Archive, Music, Milestones, Social Media, My Love*) with springy, tilted poster tabs, a header HUD and a large watermark of the active chapter.
- **Wanted-poster projects** — each project is shown as a bounty poster with a looping ocean clip, "Dead or Alive" stamp, prev/next navigation, a dossier with tech stack and external links.
- **Tone Dial music player** — a brass-and-parchment "Model 001" player with three sea presets (*Calm Seas, Rough Seas, Night Watch*), an OLED-style readout, and persistent playback while switching chapters (starts paused — playback is opt-in).
- **Data-driven panels** — game archive, personality meters, milestones timeline, social cards and a wax-sealed love letter, all driven from a single `src/data/profile.ts`.
- **Responsive & accessible** — touch-scrolling tabs on mobile, `prefers-reduced-motion` support, focus-visible outlines, and keyboard-accessible controls.

---

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 8
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3
- **Animation:** Framer Motion
- **Fonts:** Bangers, Pirata One, IM Fell English, Special Elite, Noto Sans JP (Google Fonts)
- **Deployment:** Vercel

---

## 🚀 Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ (or 22 LTS)
- npm

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/vexilen-01/grand-line-log.git
   cd grand-line-log
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the dev server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   npm run preview
   ```

Other scripts: `npm run lint` (ESLint), `npm run build` (TypeScript + Vite production build).

---

## 📁 Project Structure

```text
public/
  audio/                  Tone Dial tracks (sea-calm, sea-rough, sea-night)
  onepiece-ocean.mp4      Looping ocean clip for the wanted-poster portrait
  favicon.svg             Straw-hat jolly roger favicon
  *.jpg, *.svg            Artist, album and game cover art
src/
  App.tsx                 Intro → main interface switch + page-turn wipe
  index.css               Tailwind layers, parchment/ink/tone-dial utilities
  data/profile.ts         All personal content: bio, stats, projects, games, music, timeline, socials, letter
  components/
    IntroScreen.tsx       Press-any-button landing screen
    MainInterface.tsx     HUD header, chapter tabs, audio controller, paper sheet
    CustomCursor.tsx      Log Pose compass cursor
    panels/               One component per chapter tab
    ui/
      OceanBackdrop.tsx   Animated sea/sky/SeaWaves scene (pure SVG/CSS)
      JollyRoger.tsx      Straw-hat skull mark
      Paper.tsx           Parchment surface, section title, stamp, field label
tailwind.config.js        One Piece colour palette (ink, paper, sea, straw, crimson), fonts, keyframes
```

---

## 🎵 Music Credits

The Tone Dial tracks are by **Alexander Nakarada** (CreatorChords) and are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- *Seven Seas*
- *Pirates Of The Quarantine*
- *Tavern Loop One*

Royalty-free music via [free-stock-music.com](https://www.free-stock-music.com) · [creatorchords.com](https://creatorchords.com)

Attribution is also shown in-app under the Tone Dial in the **Music** chapter — please keep it if you reuse the tracks.

---

## ⚠️ Disclaimer

This is a personal, non-commercial fan project. *One Piece* and all related names are the property of Eiichiro Oda, Shueisha and Toei Animation. This project is not affiliated with or endorsed by them.
