import { Picture } from "~/utils/work/picture";
import { links } from "~/utils/site/links";

export type Bubble =
  | { kind: "email"; isAddress?: boolean }
  | { kind: "faces"; names: string[] }
  | { kind: "link"; label: string; to: string }
  | { kind: "picture"; picture: Picture }
  | { kind: "text"; text: string };

export interface Turn {
  answer: Bubble[];
  id: string;
  question: string;
}

const text = (words: string): Bubble => ({ kind: "text", text: words });

export const opening: Turn = {
  id: "who",
  question: "Who are you?",
  answer: [
    text("Marco. I make software in Milan."),
    text("I work on the app at Klarna, on the AI at Moneyfarm, and on Sidecar, which is mine."),
  ],
};

export const turns: Turn[] = [
  {
    id: "hire",
    question: "Can I hire you?",
    answer: [
      text("Yes. I build web apps with a team of AI agents, and you only ever talk to me."),
      { kind: "faces", names: ["Nova", "Pike", "Esme", "Wren", "Ada", "Odin"] },
      text("Front end, back end and hosting, in Nuxt and TypeScript. AI inside the app too, if you need it."),
      text("Two people, four small companies and one big one have hired me so far."),
      { kind: "email" },
    ],
  },
  {
    id: "alone",
    question: "Do you work alone?",
    answer: [
      text("No. I run the agents in Sidecar, the app I make. A lead splits the work, the others build it, and I decide what ships."),
      text("Nothing goes out under my name that I can't explain."),
      { kind: "link", label: "The rules they work under", to: "/how" },
    ],
  },
  {
    id: "start",
    question: "How did you get into this?",
    answer: [
      text("With a robot. For my high school diploma I built a small humanoid that you drove from a phone."),
      { kind: "picture", picture: Picture.robot },
      text(
        "Then computer science in Bologna, and years later an MBA, because I want to build a business and not only the software inside it.",
      ),
    ],
  },
  {
    id: "startup",
    question: "What happened to your startup?",
    answer: [
      text("I co-founded LexSA, an AI for tax professionals, and was its CTO. I left in 2025."),
      text("It's called Rulen now, and it raised €1.8M in 2026."),
      { kind: "link", label: "See Rulen", to: links.rulen },
    ],
  },
  {
    id: "before",
    question: "Where did you work before?",
    answer: [
      text(
        "At Deloitte I moved the work of receptionists onto software, one branch at a time, with the people whose job it changed.",
      ),
      text("Then at Indra I built apps for Italy's energy companies."),
      { kind: "link", label: "See my CV", to: "/cv" },
    ],
  },
  {
    id: "learning",
    question: "What are you learning?",
    answer: [
      text("Japanese."),
      { kind: "picture", picture: Picture.kana },
      text("That's the first letter. You say it “ah”."),
    ],
  },
];

export const written = (question: string, count: number): Turn => ({
  id: `yours-${count}`,
  question,
  answer: [
    text("Your email app has it now, so press send there. If nothing opened, write to me here."),
    { kind: "email", isAddress: true },
  ],
});
