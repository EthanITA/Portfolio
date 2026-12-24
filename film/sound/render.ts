import { writeFileSync } from "node:fs";

import { score } from "./score.ts";
import { toWav } from "./tape.ts";

writeFileSync(new URL("./score.wav", import.meta.url), toWav(score()));
