import type { FC } from "react";
import { Composition } from "remotion";

import { OneDrop } from "./one-drop";
import { BEAT } from "./story/beat";

const FPS = 60;

export const Root: FC = () => (
  <Composition
    component={OneDrop}
    durationInFrames={BEAT.end * FPS}
    fps={FPS}
    height={1080}
    id="one-drop"
    width={1920}
  />
);
