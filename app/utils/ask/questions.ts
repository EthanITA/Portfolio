export interface Question {
  id: string;
  isTyped?: boolean;
  text: string;
}

const texts = {
  alone: "Do you work alone?",
  bastian: "What is Bastian AI?",
  before: "Where did you work before?",
  hire: "Can I hire you?",
  klarna: "What do you do at Klarna?",
  learning: "What are you learning?",
  quality: "How do you check what your agents write?",
  "sage-languages": "Which languages does Sage understand?",
  "sage-pay": "Can Sage pay for something?",
  "shell-privacy": "What does AI Shell send out?",
  "shell-safe": "Can AI Shell delete my files?",
  "sidecar-open": "Is Sidecar open source?",
  "sidecar-self": "Do you use Sidecar yourself?",
  start: "How did you get into this?",
  startup: "What happened to your startup?",
  who: "Who are you?",
} as const;

export const pick = (...ids: (keyof typeof texts)[]): Question[] => ids.map((id) => ({ id, text: texts[id] }));

/** What About asks by itself, for someone who arrives with nothing asked. */
export const opening: Question = { id: "who", text: texts.who };
