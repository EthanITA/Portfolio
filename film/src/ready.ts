import { staticFile } from "remotion";

const FACES = [
  { family: "Geist", file: "Geist-400", weight: "400" },
  { family: "Geist", file: "Geist-500", weight: "500" },
  { family: "Geist Mono", file: "GeistMono-400", weight: "400" },
];

const loadFace = async ({ family, file, weight }: (typeof FACES)[number]): Promise<void> => {
  const face = new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)})`, { weight });
  document.fonts.add(await face.load());
};

const loadPicture = async (path: string): Promise<void> => {
  const picture = new Image();
  picture.src = staticFile(path);
  await picture.decode();
};

/** The film measures its own type and never waits while it plays, so everything it draws with is loaded first. */
export const ready = async (pictures: string[]): Promise<void> => {
  await Promise.all([...FACES.map(loadFace), ...pictures.map(loadPicture)]);
};
