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
  cv: {
    bubble: { kind: "link", label: "See my CV", to: "/cv" },
    what: "a link to Marco's CV, for an answer about past jobs or studies",
  },
  kana: {
    bubble: { kind: "picture", picture: Picture.kana },
    what: "a picture of a Japanese letter, for an answer about learning Japanese",
  },
  robot: {
    bubble: { kind: "picture", picture: Picture.robot },
    what: "a picture of the robot Marco built in high school, for an answer that mentions it",
  },
  rulen: {
    bubble: { kind: "link", label: "See Rulen", to: links.rulen },
    what: "a link to Rulen, for an answer about LexSA or Rulen",
  },
  rules: {
    bubble: { kind: "link", label: "The rules they work under", to: "/how" },
    what: "a link to the rules Marco's agents work under, for an answer about quality or about how the agents work",
  },
  shell: {
    bubble: { kind: "link", label: "See AI Shell", to: "/shell" },
    what: "a link to AI Shell, for an answer about it",
  },
  sidecar: {
    bubble: { kind: "link", label: "See Sidecar", to: links.sidecar },
    what: "a link to Sidecar, for an answer about it",
  },
  team: {
    bubble: { kind: "faces", names: ["Nova", "Pike", "Esme", "Wren", "Ada", "Odin"] },
    what: "the faces of the AI agents that build with Marco, for an answer about hiring Marco or about working alone",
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
    .replace(/\[[^\]]*$/, "")
    .split(/\[([^\]]*)\]/)
    .flatMap((part, index) => (index % 2 ? (shows[part]?.bubble ?? []) : paragraphs(part)));

export const bubblesOf = ({ state, words }: Turn): Bubble[] => {
  if (state === "thinking") return [{ kind: "waiting" }];
  return parse(state === "error" ? `${words}\n\n${NO_ANSWER}` : words);
};
