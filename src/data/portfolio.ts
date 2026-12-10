export interface VideoProject {
  id: string;
  index: string;
  src: string;
  title: string;
  category: string;
  year: string;
  description: string;
}

export const VIDEOS: VideoProject[] = [
  {
    id: "motion-reel",
    index: "01",
    src: "/MotionFinal4.mp4",
    title: "Motion Reel",
    category: "Motion Design / Direction",
    year: "2025",
    description:
      "A rhythmic compilation of kinetic typography, spatial pacing, and visual storytelling built around precision timing.",
  },
  {
    id: "spotify-promo",
    index: "02",
    src: "/SpotifyFinal.mp4",
    title: "Spotify Promo",
    category: "Brand Film / Kinetic Type",
    year: "2026",
    description:
      "High-contrast promotional sequence marrying bold typographic hierarchy with audio-driven motion cadence.",
  },
];

export const SKILLS = [
  "Motion Design",
  "Video Editing",
  "Art Direction",
  "Kinetic Typography",
  "Visual Identity",
  "Sound Sync & Pacing",
];

export const BEYOND_PIXELS = [
  {
    index: "01",
    title: "Football",
    description: "A constant source of energy, spatial awareness, and team strategy.",
  },
  {
    index: "02",
    title: "Music",
    description: "Exploring soundscapes, cadence, and rhythm that shape visual timing.",
  },
  {
    index: "03",
    title: "Drawing",
    description: "Returning to the quiet fundamentals of proportion, form, and line.",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "X",
    label: "Twitter / X",
    href: "https://x.com/0xYatin",
  },
  {
    name: "Instagram",
    label: "Instagram",
    href: "https://www.instagram.com/cr3a4e_?igsh=NXoxd3VsZnAyZzYx",
  },
  {
    name: "Telegram",
    label: "Telegram",
    href: "https://t.me/Yatinxo",
  },
  {
    name: "Discord",
    label: "Discord",
    href: "https://discordapp.com/users/1196343574103609395",
  },
];
