export interface PageSeo {
  description: string;
  path: string;
  title: string;
}

export const seo = {
  home: {
    path: "/",
    title: "Marco Dong · AI product engineer",
    description:
      "Marco Dong, AI product engineer in Milan. I build AI products end to end, at Klarna and Moneyfarm and in my own Sidecar and AI Shell.",
  },
  shell: {
    path: "/shell",
    title: "AI Shell",
    description:
      "AI Shell turns plain words into shell commands, runs the ones that only look, and stops before anything you can't take back.",
  },
  sage: {
    path: "/sage",
    title: "Sage",
    description:
      "Sage is a Mac assistant in the notch. Hold a key, say what you want, and it does the steps, asking before anything it can't undo.",
  },
  how: {
    path: "/how",
    title: "How I work",
    description: "How Marco Dong works with AI agents: eight rules they work under, and the way from an ask to a merge.",
  },
  about: {
    path: "/about",
    title: "About",
    description: "Marco Dong: computer science in Bologna, an MBA, Deloitte, Indra, Klarna, Moneyfarm and Cela.",
  },
  cv: {
    path: "/cv",
    title: "CV",
    description: "The CV of Marco Dong, AI product engineer. Agent products, end to end.",
  },
} as const satisfies Record<string, PageSeo>;
