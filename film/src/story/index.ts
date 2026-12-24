import { type Film, type Ink, openStage } from "@cela/design/film";

import { ASK, ask } from "./ask";
import { BEAT } from "./beat";
import { chief, REST, SEAT } from "./chief";
import { finale } from "./finale";
import { headline } from "./headline";
import { shell } from "./shell";
import { team } from "./team";
import { work } from "./work";

export const oneDrop = (root: HTMLElement): Film => {
  const paper = root.querySelector<HTMLElement>(".paper");
  if (!paper) throw new Error("The film needs a sheet of paper for its last scene");
  const stage = openStage(root);
  root.append(paper);
  const opening = headline(stage, REST);
  const crew = team(stage);
  const lead = chief(stage);
  const question = ask(stage);
  const cursor = shell(stage, [{ at: [SEAT.x, SEAT.y], size: SEAT.size }, { at: ASK, size: 72 }, ...crew.mates]);
  const jobs = work(stage);
  const ending = finale(stage, paper, jobs.pool.radius);

  const render = (now: number): void => {
    const inks: Ink[] = [];
    opening.render(now, inks);
    crew.render(now, inks);
    for (const draw of [lead, question, cursor, jobs.render, ending]) draw(now, inks);
    stage.pool(inks);
  };
  return { length: BEAT.end, render };
};
