import { continueRender, delayRender, staticFile } from "remotion";

export const FONT = "IRANSansX";
export const DISPLAY_FONT = "Edameh";

const faces: [family: string, file: string, format: string, weight: string][] = [
  [FONT, "IRANSansXFaNum-Medium.woff2", "woff2", "400 600"],
  [FONT, "IRANSansXFaNum-Bold.woff2", "woff2", "700 900"],
  [DISPLAY_FONT, "edameh-ExtraBlack.ttf", "truetype", "100 950"],
];

const handle = delayRender("Loading NewsCard fonts");
Promise.all(
  faces.map(async ([family, file, format, weight]) => {
    const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format("${format}")`, {
      weight,
    });
    document.fonts.add(await face.load());
  }),
).then(() => continueRender(handle));
