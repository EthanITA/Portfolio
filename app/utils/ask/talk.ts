import { links } from "../site/links";
import { Picture } from "../work/picture";

export type Bubble =
  | { kind: "email"; question?: string }
  | { kind: "faces"; names: string[] }
  | { kind: "link"; label: string; to: string }
  | { kind: "picture"; picture: Picture }
  | { kind: "text"; text: string }
  | { kind: "waiting" };

export interface Question {
  id: string;
  isTyped?: boolean;
  text: string;
}

export interface Turn {
  question: Question;
  state: "error" | "idle" | "thinking" | "working";
  words: string;
}

interface Show {
  bubble: Bubble;
  what: string;
}

export const opening: Question = { id: "who", text: "Who are you?" };

export const questions: Question[] = [
  opening,
  { id: "hire", text: "Can I hire you?" },
  { id: "alone", text: "Do you work alone?" },
  { id: "start", text: "How did you get into this?" },
  { id: "startup", text: "What happened to your startup?" },
  { id: "before", text: "Where did you work before?" },
  { id: "learning", text: "What are you learning?" },
];

/** What Haiku can show in an answer, by writing its name in square brackets. */
export const shows: Partial<Record<string, Show>> = {
  cv: { bubble: { kind: "link", label: "See my CV", to: "/cv" }, what: "A link to Marco's CV." },
  kana: { bubble: { kind: "picture", picture: Picture.kana }, what: "A picture of a Japanese letter." },
  robot: {
    bubble: { kind: "picture", picture: Picture.robot },
    what: "A picture of the robot Marco built in high school.",
  },
  rulen: { bubble: { kind: "link", label: "See Rulen", to: links.rulen }, what: "A link to Rulen, once called LexSA." },
  rules: {
    bubble: { kind: "link", label: "The rules they work under", to: "/how" },
    what: "A link to the rules Marco's agents work under.",
  },
  shell: { bubble: { kind: "link", label: "See AI Shell", to: "/shell" }, what: "A link to AI Shell." },
  sidecar: { bubble: { kind: "link", label: "See Sidecar", to: links.sidecar }, what: "A link to Sidecar." },
  team: {
    bubble: { kind: "faces", names: ["Nova", "Pike", "Esme", "Wren", "Ada", "Odin"] },
    what: "The faces of the AI agents that build with Marco.",
  },
};

const NO_ANSWER = "The AI can't answer right now. My CV has the facts, or email me and I'll answer you myself.\n\n[cv]";

const paragraphs = (words: string): Bubble[] =>
  words
    .split(/\n{2,}/)
    .filter((paragraph) => paragraph.trim())
    .map((text) => ({ kind: "text", text }));

// While Haiku is still writing, the last name can be cut short, as in "[rob", so it waits for its bracket.
const parse = (words: string): Bubble[] =>
  words
    .replace(/\[\w*$/, "")
    .split(/\[(\w+)\]/)
    .flatMap((part, index) => (index % 2 ? (shows[part]?.bubble ?? []) : paragraphs(part)));

export const bubblesOf = ({ state, words }: Turn): Bubble[] => {
  if (state === "thinking") return [{ kind: "waiting" }];
  return parse(state === "error" ? `${words}\n\n${NO_ANSWER}` : words);
};
