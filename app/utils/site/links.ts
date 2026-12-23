export const links = {
  cela: "https://cela.madong.me",
  github: "https://github.com/EthanITA",
  identity: "https://madong.me/#identity",
  ink: "https://design.madong.me",
  intellectual: "https://chatgpt.com/g/g-jzyVE3qaS-intellectual-ai",
  linkedin: "https://www.linkedin.com/in/marcodong-838453",
  rulen: "https://rulen.ai",
  sidecar: "https://sidecar.madong.me",
  sidecarSource: "https://github.com/cela-sage/sidecar",
  site: "https://madong.me",
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const nav: NavItem[] = [
  { label: "Sidecar", to: links.sidecar },
  { label: "AI Shell", to: "/shell" },
  { label: "How I work", to: "/how" },
  { label: "About", to: "/about" },
  { label: "CV", to: "/cv" },
];

export const emailParts = ["info", "madong.me"] as const;
