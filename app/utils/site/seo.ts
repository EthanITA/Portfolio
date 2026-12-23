export interface PageSeo {
  card: string;
  description: string;
  isProfile?: boolean;
  name: string;
  path: string;
  title: string;
}

export const seo = {
  home: {
    path: "/",
    name: "Marco Dong",
    title: "Marco Dong · AI product engineer in Milan",
    description:
      "Marco Dong is an AI product engineer in Milan. He makes Sidecar and AI Shell, builds Bastian AI at Moneyfarm, and works on the Klarna app.",
    card: "I build AI products end to end",
    isProfile: true,
  },
  shell: {
    path: "/shell",
    name: "AI Shell",
    title: "AI Shell: shell commands in plain words",
    description:
      "AI Shell turns plain words into shell commands, runs the ones that only look, and stops before anything you can't take back.",
    card: "Plain words in, a shell command out",
  },
  sage: {
    path: "/sage",
    name: "Sage",
    title: "Sage: a voice assistant in the Mac's notch",
    description:
      "Sage is a Mac assistant in the notch. Hold a key, say what you want, and it does the steps, asking before anything it can't undo.",
    card: "Sage, a Mac assistant in the notch",
  },
  how: {
    path: "/how",
    name: "How I work",
    title: "How I work with AI agents",
    description: "How Marco Dong works with AI agents: eight rules they work under, and the way from an ask to a merge.",
    card: "Eight rules my agents work under",
  },
  about: {
    path: "/about",
    name: "About",
    title: "About",
    description:
      "Marco Dong studied computer science in Bologna, took an MBA, co-founded LexSA (now Rulen) as CTO, and builds AI products at Moneyfarm, Klarna and Cela.",
    card: "I don't know what I don't know, so I go and find out",
    isProfile: true,
  },
  cv: {
    path: "/cv",
    name: "CV",
    title: "CV, AI product engineer",
    description:
      "The CV of Marco Dong, AI product engineer in Milan: Moneyfarm, Klarna, Indra and Deloitte, and co-founder and former CTO of LexSA, now Rulen.",
    card: "AI Product Engineer. Agent products, end to end",
    isProfile: true,
  },
} as const satisfies Record<string, PageSeo>;
