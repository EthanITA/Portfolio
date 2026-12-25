import type { Agent } from "@cela/design";

import { Cast } from "../site/cast";
import { links } from "../site/links";
import { Picture } from "../work/picture";
import { opening, type Question } from "./questions";

export type Bubble =
  | { kind: "email"; question?: string }
  | { agents: Agent[]; kind: "faces" }
  | { kind: "link"; label: string; to: string }
  | { kind: "picture"; picture: Picture }
  | { kind: "text"; text: string }
  | { kind: "waiting" };

export interface Turn {
  question: Question;
  state: "error" | "idle" | "thinking" | "working";
  words: string;
}

interface Show {
  bubble: Bubble;
  what: string;
}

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
  sage: {
    bubble: { kind: "link", label: "See Sage", to: "/sage" },
    what: "a link to Sage, for an answer about it",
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
    bubble: { agents: [Cast.lachlan, Cast.odin, Cast.bill, Cast.mo, Cast.wren, Cast.pike], kind: "faces" },
    what: "the faces of the AI agents that build with Marco, for an answer about hiring Marco or about working alone",
  },
};

const NO_ANSWER = "My Chief of Staff can't answer right now. My CV has the facts, or email me and I'll answer you myself.\n\n[cv]";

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

const emailOf = ({ id, isTyped, text }: Question): Bubble[] =>
  id === opening.id ? [] : [{ kind: "email", question: isTyped ? text : undefined }];

/** What an answer shows. Only the last one in a talk offers an email, so there is one button for it at a time. */
export const bubblesOf = ({ question, state, words }: Turn, isLast: boolean): Bubble[] => {
  if (state === "thinking") return [{ kind: "waiting" }];
  const email = isLast && state !== "working" ? emailOf(question) : [];
  return [...parse(state === "error" ? `${words}\n\n${NO_ANSWER}` : words), ...email];
};
