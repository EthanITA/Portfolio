import type { Who } from "@cela/design/film";

/** Every agent on the site. A lead wears its job, and its builders wear its colour. */
export const Cast = {
  chief: { name: "Chief of Staff", rank: "chief" },
  lachlan: { name: "Lachlan", rank: "lead", color: "cobalt", eyes: "keen", wear: "padlock" },
  odin: { name: "Odin", rank: "member", color: "cobalt", eyes: "square", shape: "hex" },
  esme: { name: "Esme", rank: "member", color: "cobalt", eyes: "tall", shape: "loaf" },
  bill: { name: "Bill", rank: "lead", color: "teal", eyes: "half", wear: "money-bag" },
  mo: { name: "Mo", rank: "member", color: "teal", eyes: "round", shape: "clover" },
  rui: { name: "Rui", rank: "member", color: "teal", eyes: "band", shape: "shield" },
  wren: { name: "Wren", rank: "lead", color: "sky", eyes: "half", wear: "hard-hat" },
  pike: { name: "Pike", rank: "member", color: "sky", eyes: "band", shape: "pill" },
} satisfies Record<string, Who>;
