export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  status: 'ACTIVE' | 'IN PROGRESS' | 'COMPLETED' | 'ARCHIVED';
  /** Wanted-poster bounty in berries. Falls back to a per-position value if omitted. */
  bounty?: number;
  /** Repository URL opened from the dossier. */
  link?: string;
  /** Live demo / deployed site opened from the dossier. */
  demoUrl?: string;
  /** Walkthrough / demo clip opened from the dossier. */
  videoUrl?: string;
  /** Looping ocean clip shown inside the wanted-poster portrait. */
  oceanUrl?: string;
}

export interface GameItem {
  id: string;
  title: string;
  genre: string;
  platform: string;
  rating: string;
  iconUrl?: string; // ADDED: Allows game icon paths
  personalNote: string;
}

export interface Track {
  id: string;
  /** Tone Dial scene label, e.g. CALM SEAS. */
  preset?: string;
  /** Short mood line printed under the preset on the dial. */
  mood?: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl?: string;
}

export interface MusicItem {
  name: string;
  coverUrl: string;
}

export interface Connection {
  id: string;
  name: string;
  category: 'FRIEND' | 'MENTOR' | 'COMMUNITY' | 'COLLABORATION' | 'INSPIRATION';
  description: string;
  status: string;
  link: string;
}

export const PROFILE_DATA = {
  system: {
    level: 20
  },
  profile: {
    name: "Ray/Rayaan",
    role: "Student / Part-Time Programmer",
    studying: "Computer Science Engineering with Artificial Intelligence",
    interests: ["Retro Tech", "Reverse Engineering", "Game Interface Design"],
    personality: "CHILL / STYLISH / CHALANT ASF",
    bio: "Just a guy who loves tech, programming, video games and music."
  },
  stats: [
    { label: "TECH KNOWLEDGE", value: 88, max: 100 },
    { label: "GENERAL KNOWLEDGE", value: 68, max: 100 },
    { label: "CREATIVITY", value: 50, max: 100 },
    { label: "COURAGE", value: 60, max: 100 },
    { label: "DISCIPLINE", value: 70, max: 100 },
    { label: "GAMING", value: 95, max: 100 },
    { label: "MUSIC", value: 100, max: 100 },
    { label: "CURIOSITY", value: 75, max: 100 }
  ],
  skills: {
    languages: ["TypeScript", "JavaScript", "C", "C++", "HTML/CSS", "SQL"],
    frameworks: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Node.js"],
    tools: ["Git", "VS Code", "Figma", "Webpack"],
    currentlyLearning: ["WebGL Shaders", "Rust", "Web Audio API"]
  },
  projects: [
    {
      id: "p1",
      name: "Grand Line Log",
      status: "ACTIVE",
      bounty: 1500000000,
      description: "This very site — a One Piece inspired personal interface with manga-ink HUD panels on parchment, an animated Grand Line sea, a wanted-poster frame for every project and a working Tone Dial sea-shanty player.",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
      link: "https://github.com/vexilen-01/grand-line-log",
      demoUrl: "https://grand-line-log.vercel.app",
      oceanUrl: "/onepiece-ocean.mp4"
    },
    {
      id: "p2",
      name: "Loop Bench",
      status: "ACTIVE",
      bounty: 500000000,
      description: "A benchmark for LLM coding-agent loops that measures the gap between the success a loop claims and the correctness its code actually has. Every task ships a thin visible test suite and a stricter held-out suite — across 220 runs, both models claimed success every time, yet 8 claims were false.",
      techStack: ["Python", "pytest", "GitHub Actions", "Jupyter Notebook"],
      link: "https://github.com/vexilen-01/loop-bench"
    },
    {
      id: "p3",
      name: "LLM Guardrail",
      status: "ACTIVE",
      bounty: 450000000,
      description: "An automated red-teaming and guardrail evaluation suite for local LLMs. Adversarial probes run through an unfiltered baseline and a guarded pipeline to expose prompt injections, system-prompt exfiltration and context drift — with real-time defenses, CI automation and the latency each defense costs.",
      techStack: ["Python", "Streamlit", "Ollama", "Docker", "GitHub Actions"],
      link: "https://github.com/vexilen-01/llm-guardrail"
    },
    {
      id: "p4",
      name: "P3R About Me (Android)",
      status: "COMPLETED",
      bounty: 200000000,
      description: "The native Android version of my earlier Persona 3 Reload–styled profile site, built with Kotlin and Jetpack Compose. Six tabs, a portable music player loaded with five P3R tracks and a looping video background behind the slanted midnight-blue HUD.",
      techStack: ["Kotlin", "Jetpack Compose", "Android", "Gradle"],
      link: "https://github.com/vexilen-01/p3r-about-me-android"
    }
  ] as Project[],
 games: [
    {
      id: "g1",
      title: "One Piece: Pirate Warriors 4",
      genre: "Musou / Action-Adventure",
      platform: "PC / Console",
      rating: "9 / 10",
      iconUrl: "/op-pirate-warriors.svg",
      personalNote: "Grand Line chaos at full speed — the crew roster, the islands, the wanted-poster energy. The reason this page ended up looking like a bounty notice."
    },
    {
      id: "g2",
      title: "Devil May Cry",
      genre: "Hack and Slash / Action-Adventure",
      platform: "PS2 / PS3 / PC",
      rating: "9.5 / 10",
      iconUrl: "/dmc.jpg",
      personalNote: "One of my favourite games despite being a very old game another game with amazing story with insane combat experience."
    },
    {
      id: "g3",
      title: "Valorant",
      genre: "Tactical Shooter / FPS",
      platform: "PC",
      rating: "7.8 / 10",
      iconUrl: "/valorant.jpg",
      personalNote: "Made me lose some of my sanity but the game overall is fine xD."
    },
    {
      id: "g4",
      title: "Marvel Rivals",
      genre: "Hero Shooter / Action",
      platform: "PC",
      rating: "8.8 / 10",
      iconUrl: "/marvel-rivals.jpg",
      personalNote: "Another game which makes me lose my mind but I somehow manage </3."
    }
  ] as GameItem[],
  music: {
    playlist: [
      {
        id: "m1",
        preset: "CALM SEAS",
        mood: "Drifting between islands",
        title: "Seven Seas",
        artist: "Alexander Nakarada",
        album: "Grand Line Tone Dial",
        coverUrl: "/favicon.svg",
        audioUrl: "/audio/sea-calm.mp3"
      },
      {
        id: "m2",
        preset: "ROUGH SEAS",
        mood: "Storm off the bow",
        title: "Pirates Of The Quarantine",
        artist: "Alexander Nakarada",
        album: "Grand Line Tone Dial",
        coverUrl: "/favicon.svg",
        audioUrl: "/audio/sea-rough.mp3"
      },
      {
        id: "m3",
        preset: "NIGHT WATCH",
        mood: "Lantern light in the tavern",
        title: "Tavern Loop One",
        artist: "Alexander Nakarada",
        album: "Grand Line Tone Dial",
        coverUrl: "/favicon.svg",
        audioUrl: "/audio/sea-night.mp3"
      }
    ] as Track[],
    credit: {
      short: "Music: Alexander Nakarada \u00b7 CC BY 4.0",
      full: "Seven Seas, Pirates Of The Quarantine & Tavern Loop One by Alexander Nakarada (CreatorChords) \u2014 https://creatorchords.com. Royalty Free Music via https://www.free-stock-music.com. Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0) \u2014 https://creativecommons.org/licenses/by/4.0/"
    },
    favorites: [
      { name: "Joji", coverUrl: "/joji.jpg" },
      { name: "aespa", coverUrl: "/aespa.jpg" },
      { name: "Tory Lanez", coverUrl: "/tory-lanez.jpg" },
      { name: "Deftones", coverUrl: "/deftones.jpg" },
      { name: "Slipknot", coverUrl: "/slipknot.jpg" }
    ] as MusicItem[],
    favoriteAlbums: [
      { name: "Piss In The Wind", coverUrl: "/piss-in-the-wind.jpg" },
      { name: "LEMONADE", coverUrl: "/lemonade.jpg" },
      { name: "Koi No Yokan", coverUrl: "/koi-no-yokan.jpg" },
      { name: "Alone at Prom", coverUrl: "/alone-at-prom.jpg" },
      { name: "The Subliminal Verses", coverUrl: "/the-subliminal-verses.jpg" }
    ] as MusicItem[],
    genres: ["Pop", "Kpop", "Alt Metal"]
  },
  timeline: [
    {
      year: "2026",
      title: "First Project",
      category: "MILESTONE",
      description: "Working on my first ever project <3"
    },
    {
      year: "2025",
      title: "Advanced Skill Development",
      category: "MILESTONE",
      description: "Learning Advanced Knowledge of Known Things"
    },
    {
      year: "2024",
      title: "First Step Into The Programming World",
      category: "EDUCATION",
      description: 'Wrote my first line of code: print("Hello World")'
    }
  ],
  socialmedia: [
    {
      id: "c1",
      name: "GitHub Profile",
      category: "COLLABORATION",
      description: "Code repositories and software projects.",
      status: "LINKED",
      link: "https://github.com/vexilen-01"
    },
    {
      id: "c2",
      name: "Instagram",
      category: "COMMUNITY",
      description: "Personal social updates and visuals.",
      status: "LINKED",
      link: "https://www.instagram.com/vexilen_/"
    },
    {
      id: "c3",
      name: "Reddit",
      category: "COMMUNITY",
      description: "Gaming, tech communities, and discussions.",
      status: "LINKED",
      link: "https://www.reddit.com/user/Swimming-Round-1963/"
    }
  ] as Connection[],
  importantDates: [
    { date: "09/14", event: "SYSTEM INITIALIZATION" }
  ],
  socialLinks: {
    github: "https://github.com/vexilen-01",
    instagram: "https://www.instagram.com/vexilen_/",
    reddit: "https://www.reddit.com/user/Swimming-Round-1963/",
    email: "rayaan.ben10@gmail.com"
  },
  loveOfMyLife: {
    addressedTo: "My love",
    letter: [
      "I could try to write down what you mean to me, but I would run out of ink long before I ran out of reasons.",
      "I love your eyes — the way they soften when you look at me, and how they seem to see straight through every wall I put up. I love your smile, the one that turns the most ordinary moment into something I want to keep. I love your laugh — the real one, the one that fills a room and makes me say ridiculous things just to hear it again. And I love your beauty: not just the way you look, but the way you carry yourself, the softness you show when nobody is watching, the way you make everything around you feel a little warmer.",
      "But it is not only those things. It is every little detail that makes you, you — your mood, your voice, the way you care, all the parts you probably think go unnoticed. I notice them. I love them. If I had to put it simply: I love you, and I would choose every part of you, over and over again."
    ],
    signOff: "Yours, always \u2014",
    signature: "Rayaan"
  }
};