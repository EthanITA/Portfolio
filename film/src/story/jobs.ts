import { Picture } from "../../../app/utils/work/picture";

export interface Job {
  at: number;
  logo: string;
  name: string;
  picture: Picture;
  says: string[];
  under: string;
}

export const jobs: Job[] = [
  {
    at: 19.5,
    logo: "logos/klarna.svg",
    name: "Klarna",
    picture: Picture.people,
    says: ["120 million", "customers."],
    under: "Each drop is a million of them.",
  },
  {
    at: 21.5,
    logo: "logos/moneyfarm.svg",
    name: "Moneyfarm",
    picture: Picture.chart,
    says: ["The AI clients ask", "about their money."],
    under: "Bastian AI",
  },
  {
    at: 23.5,
    logo: "logos/rulen.svg",
    name: "Rulen",
    picture: Picture.percent,
    says: ["Tax answers for", "professionals."],
    under: "Co-founder and CTO, 2024–2025",
  },
  {
    at: 25,
    logo: "logos/intellectual-ai.png",
    name: "Intellectual.AI",
    picture: Picture.bubble,
    says: ["200,000", "conversations."],
    under: "With one custom GPT",
  },
];
