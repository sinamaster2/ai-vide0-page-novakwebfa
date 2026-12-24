import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export const DISPLAY = "Edameh";
export const TEXT = "IRANSansX";

const files: [family: string, file: string, format: string, weight: string][] = [
  [DISPLAY, "edameh-ExtraBlack.ttf", "truetype", "100 950"],
  [TEXT, "IRANSansXFaNum-Medium.woff2", "woff2", "400 600"],
  [TEXT, "IRANSansXFaNum-Bold.woff2", "woff2", "700 900"],
];

export const fontsReady = Promise.all(
  files.map(async ([family, file, format, weight]) => {
    const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format("${format}")`, { weight });
    document.fonts.add(await face.load());
  }),
);

const handle = delayRender("Loading reel fonts");
fontsReady.then(() => continueRender(handle));

/** Largest size, up to `max`, at which every line fits `width`. 0 until the fonts are in. */
export const useFittedSize = (lines: string[], width: number, max: number, font: string = DISPLAY) => {
  const [size, setSize] = useState(0);
  const [wait] = useState(() => delayRender("Fitting the headline"));
  useEffect(() => {
    fontsReady.then(() => {
      const pen = document.createElement("canvas").getContext("2d")!;
      pen.direction = "rtl";
      pen.font = `700 100px ${font}`;
      const widest = Math.max(...lines.map((line) => pen.measureText(line).width));
      setSize(Math.min(max, Math.floor((width / widest) * 1000) / 10));
      continueRender(wait);
    });
  }, [lines, width, max, font, wait]);
  return size;
};
