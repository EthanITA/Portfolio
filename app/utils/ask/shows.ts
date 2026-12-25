/** What Haiku can show in an answer, by writing its name in square brackets. */
export const shows = {
  cv: "a link to Marco's CV, for an answer about past jobs or studies",
  kana: "a picture of a Japanese letter, for an answer about learning Japanese",
  robot: "a picture of the robot Marco built in high school, for an answer that mentions it",
  rulen: "a link to Rulen, for an answer about LexSA or Rulen",
  rules: "a link to the rules Marco's agents work under, for an answer about quality or about how the agents work",
  sage: "a link to Sage, for an answer about it",
  shell: "a link to AI Shell, for an answer about it",
  sidecar: "a link to Sidecar, for an answer about it",
  team: "the faces of the AI agents that build with Marco, for an answer about hiring Marco or about working alone",
};
export type ShowName = keyof typeof shows;
