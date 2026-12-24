import { seo } from "../site/seo";
import { pick, type Question } from "./questions";

/** What someone has in front of them when they ask: a part of the site, with what to ask about it. */
export interface Topic {
  asks: Question[];
  hint: string;
  subject?: string;
}

export const topicNames = ["about", "anything", "cv", "how", "sage", "shell", "sidecar", "work"] as const;
export type TopicName = (typeof topicNames)[number];

export const topics: Record<TopicName, Topic> = {
  about: { asks: pick("who", "hire", "alone", "start", "startup", "before", "learning"), hint: "Ask something else" },
  anything: { asks: pick("hire", "who"), hint: "Ask me anything" },
  cv: { asks: pick("before", "start"), hint: "Ask about my CV", subject: "Marco's CV" },
  how: { asks: pick("alone", "quality"), hint: "Ask how I work", subject: "how Marco works with AI agents" },
  sage: { asks: pick("sage-languages", "sage-pay"), hint: "Ask about Sage", subject: "Sage, Marco's Mac assistant" },
  shell: { asks: pick("shell-safe", "shell-privacy"), hint: "Ask about AI Shell", subject: "AI Shell" },
  sidecar: { asks: pick("sidecar-open", "sidecar-self"), hint: "Ask about Sidecar", subject: "Sidecar" },
  work: { asks: pick("klarna", "bastian"), hint: "Ask about my work", subject: "Marco's jobs and products" },
};

export const pageTopics: Partial<Record<string, TopicName>> = {
  [seo.about.path]: "about",
  [seo.cv.path]: "cv",
  [seo.how.path]: "how",
  [seo.sage.path]: "sage",
  [seo.shell.path]: "shell",
};
