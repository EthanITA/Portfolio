import type { Row } from "../site/text";

export const tiers: Row[] = [
  { name: "It looks", text: ["Runs straight away, the way it would if you'd typed it."] },
  {
    name: "It changes something",
    text: ["Lands on your line with a note saying what it would do, and waits for Enter."],
  },
  {
    name: "It can't be undone",
    text: ["Explains itself and asks first. Yes only puts it on your line, so it takes two deliberate acts."],
  },
];

export const details: Row[] = [
  { name: "Quick", text: ["It starts in about 25 milliseconds and has no dependencies."] },
  { name: "Follow-ups", text: ["Ask again within ten minutes and it remembers what you were doing."] },
  {
    name: "Pipes",
    text: [{ code: "ai -p" }, " works like ", { code: "claude -p" }, ". Pipe in a staged diff and get a commit message back."],
  },
  {
    name: "Privacy",
    text: ["Your ask and a little context leave the machine, with keys, auth headers and passwords in URLs taken out first."],
  },
];
