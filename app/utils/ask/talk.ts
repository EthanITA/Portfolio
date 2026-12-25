import type { Agent } from "@cela/design";

import { Cast } from "../site/cast";
import { links } from "../site/links";
import { Picture } from "../work/picture";
import { opening, type Question } from "./questions";
import type { ShowName } from "./shows";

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

const bubbles: Partial<Record<string, Bubble>> = {
  cv: { kind: "link", label: "See my CV", to: "/cv" },
  kana: { kind: "picture", picture: Picture.kana },
  robot: { kind: "picture", picture: Picture.robot },
  rulen: { kind: "link", label: "See Rulen", to: links.rulen },
  rules: { kind: "link", label: "The rules they work under", to: "/how" },
  sage: { kind: "link", label: "See Sage", to: "/sage" },
  shell: { kind: "link", label: "See AI Shell", to: "/shell" },
  sidecar: { kind: "link", label: "See Sidecar", to: links.sidecar },
  team: {
    agents: [Cast.lachlan, Cast.odin, Cast.bill, Cast.mo, Cast.wren, Cast.pike],
    kind: "faces",
  },
} satisfies Record<ShowName, Bubble>;

const NO_ANSWER =
  "My Chief of Staff can't answer right now. My CV has the facts, or email me and I'll answer you myself.\n\n[cv]";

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
    .flatMap((part, index) => (index % 2 ? (bubbles[part] ?? []) : paragraphs(part)));

const emailOf = ({ id, isTyped, text }: Question): Bubble[] =>
  id === opening.id ? [] : [{ kind: "email", question: isTyped ? text : undefined }];

/** What an answer shows. Only the last one in a talk offers an email, so there is one button for it at a time. */
export const bubblesOf = ({ question, state, words }: Turn, isLast: boolean): Bubble[] => {
  if (state === "thinking") return [{ kind: "waiting" }];
  const email = isLast && state !== "working" ? emailOf(question) : [];
  return [...parse(state === "error" ? `${words}\n\n${NO_ANSWER}` : words), ...email];
};
