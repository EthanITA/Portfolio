import { links } from "~/utils/site/links";

import { Picture } from "./picture";

export interface Job {
  logo: string;
  name: string;
  picture: Picture;
  text: string;
  to?: string;
  when?: string;
}

export const jobs: Job[] = [
  {
    logo: "/logos/klarna.svg",
    name: "Klarna",
    picture: Picture.people,
    text: "I work on the app, for 120 million customers. Each drop is a million of them.",
    when: "Since 2025",
  },
  {
    logo: "/logos/moneyfarm.svg",
    name: "Moneyfarm",
    picture: Picture.chart,
    text: "I build Bastian, the AI clients ask about their money, and the tests that decide when it ships.",
    when: "Since 2026",
  },
  {
    logo: "/logos/rulen.svg",
    name: "Rulen",
    picture: Picture.percent,
    text: "I co-founded it as LexSA and was its CTO. It answers tax questions for professionals, and raised €1.8M in 2026.",
    to: links.rulen,
    when: "2024–2025",
  },
  {
    logo: "/logos/intellectual-ai.png",
    name: "Intellectual.AI",
    picture: Picture.bubble,
    text: "A custom GPT that has had 200,000 conversations.",
    to: links.intellectual,
    when: "2023–2024",
  },
  {
    logo: "/logos/sage.svg",
    name: "Sage",
    picture: Picture.voice,
    text: "My own voice assistant, in the Mac's notch.",
    to: "/sage",
  },
];
