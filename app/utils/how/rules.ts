export interface Rule {
  rule: string;
  why: string;
}

export const rules: Rule[] = [
  {
    rule: "The board goes up before the first edit.",
    why: "I run several agents at once, and the board is how I see what each one is doing.",
  },
  { rule: "Never guess a fact a lookup could settle.", why: "Every claim rests on something read in that session." },
  {
    rule: "A comment says why, or it doesn't exist.",
    why: "A comment that narrates the code is the first thing to go stale.",
  },
  { rule: "Files change through file tools, never the shell.", why: "So every change is one I can read before it lands." },
  {
    rule: "Nothing is created under my name unless I asked for it.",
    why: "No ticket, merge request or pushed branch shows up as a side effect.",
  },
  {
    rule: "Fix the cause, not the symptom.",
    why: "Cleaning up the damage is step one. The fix is whatever made it possible.",
  },
  {
    rule: "Whether it looks right is my call.",
    why: "Agents prove the logic with types, builds and tests, and I look at what people will see.",
  },
  {
    rule: "A rule I keep breaking is a missing hook.",
    why: "A rule that matters gets a script that stops the agent, not another sentence.",
  },
];
