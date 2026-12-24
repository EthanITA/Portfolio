import { Audio } from "@remotion/media";
import type { Film } from "@cela/design/film";
import { type FC, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";

import score from "../sound/score.wav";
import "./film.css";
import { ready } from "./ready";
import { oneDrop } from "./story";
import { jobs } from "./story/jobs";

export const OneDrop: FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState<Film>();
  const [handle] = useState(() => delayRender("Loading the type and the logos"));
  const now = useCurrentFrame() / useVideoConfig().fps;

  useLayoutEffect(() => {
    void ready(jobs.map(({ logo }) => logo)).then(() => {
      if (root.current) setFilm(oneDrop(root.current));
    });
  }, []);

  useLayoutEffect(() => {
    if (!film) return;
    film.render(now);
    continueRender(handle);
  }, [film, handle, now]);

  return (
    <div className="film" data-theme="dark" ref={root}>
      <Audio src={score} />
      <div className="paper" />
    </div>
  );
};
