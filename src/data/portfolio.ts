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
    category: "Motion Design & Direction",
    year: "2025",
    description: "A collection of motion studies, kinetic type, and visual edits.",
  },
  {
    id: "spotify-promo",
    index: "02",
    src: "/SpotifyFinal.mp4",
    title: "Spotify Promo",
    category: "Brand Film & Motion",
    year: "2026",
    description: "A short promotional film built around bold type and audio rhythm.",
  },
  {
    id: "kekka-hiring",
    index: "03",
    src: "/Kekka_Hiring.mp4",
    title: "Kekka Hiring",
    category: "Campaign Edit & Motion",
    year: "2026",
    description: "A vertical campaign edit with masked typography and tight pacing.",
  },
];

export const SKILLS = [
  "Motion Design",
  "Video Editing",
  "Art Direction",
  "Kinetic Typography",
  "Visual Identity",
  "Sound & Pacing",
];

export const BEYOND_PIXELS = [
  {
    title: "Football",
    description: "Keeps me sharp—I love the pace, movement, and teamwork.",
  },
  {
    title: "Music",
    description: "Shapes how I hear rhythm, pacing, and timing in every edit.",
  },
  {
    title: "Drawing",
    description: "Where most ideas begin—just paper, line, and simple form.",
  },
];

export interface AudioLoop {
  id: string;
  label: string;
  src: string;
}

export const FUN_LOOPS: AudioLoop[] = [
  { id: "loop-01", label: "Loop 01", src: "/audio/loop-01.wav" },
  { id: "loop-02", label: "Loop 02", src: "/audio/loop-02.wav" },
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
