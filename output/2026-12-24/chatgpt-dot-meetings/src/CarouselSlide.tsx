import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import page from "../page.json";
import { DISPLAY, TEXT, useFittedSize } from "./reel/fonts";
import { BORDER, BRAND_BLUE, GridBackdrop, INK, MacWindow, MUTED } from "./ui/MacFrame";
import { renderHighlighted } from "./ui/Highlight";

export type CarouselSlideProps = {
  id: string;
  slide_number: string;
  eyebrow: string;
  headline: string[]; // max 2 lines, fitted to 940px
  highlight?: string[];
  body: string[];
  image: string;
  image_alt: string;
  source: string;
};

/**
 * News carousel slide (1080x1350) following novakweb.fa identity from SKILL.md / template.
 * Frame 0 is fully crisp (cover-ready) and every slide shows real official source media.
 */
export const CarouselSlide: React.FC<CarouselSlideProps> = ({
  eyebrow,
  headline,
  highlight,
  body,
  image,
  image_alt,
  source,
  slide_number,
}) => {
  const headlineSize = useFittedSize(headline, 940, 76, DISPLAY);
  const bodySize = useFittedSize(body, 940, 34, TEXT);

  return (
    <AbsoluteFill dir="rtl" lang="fa" style={{ color: INK, fontFamily: TEXT }}>
      <GridBackdrop dialTop={950} dialLeft={-180} dialSize={480} />

      {/* Top bar: news pill + brand handle */}
      <div style={{ position: "absolute", top: 40, left: 40, right: 40, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            backgroundColor: BRAND_BLUE,
            color: "#FFFFFF",
            fontSize: 27,
            fontWeight: 700,
            lineHeight: "48px",
            padding: "0 20px",
            borderRadius: 10,
          }}
        >
          {eyebrow}
        </div>
        <div
          dir="ltr"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 16px",
            height: 46,
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: `1.5px solid ${BORDER}`,
            fontSize: 24,
            fontWeight: 700,
            color: INK,
          }}
        >
          <span style={{ width: 10, height: 10, backgroundColor: BRAND_BLUE, borderRadius: "50%" }} />
          <span>@{page.handle}</span>
        </div>
      </div>

      {/* Headline — Edameh, 940px safe width, subtle 3D shadow, blue/yellow keyword highlight */}
      <div
        style={{
          position: "absolute",
          top: 126,
          left: 70,
          width: 940,
          fontFamily: DISPLAY,
          fontSize: headlineSize,
          fontWeight: 700,
          fontSynthesis: "none",
          lineHeight: 1.34,
          whiteSpace: "nowrap",
          color: INK,
          textShadow: "0 2px 0 rgba(11, 16, 27, 0.14), 0 4px 0 rgba(11, 16, 27, 0.08), 0 8px 18px rgba(11, 16, 27, 0.12)",
        }}
      >
        {headline.map((line, i) => (
          <div key={line} style={{ color: i === headline.length - 1 && headline.length > 1 ? BRAND_BLUE : INK }}>
            {renderHighlighted(line, highlight)}
          </div>
        ))}
      </div>

      {/* Real official media inside rounded macOS browser frame */}
      <MacWindow
        url={`${page.handle}/news`}
        titlebarHeight={48}
        borderRadius={24}
        style={{ position: "absolute", top: 368, left: 40, width: 1000, height: 604 }}
      >
        <Img
          src={staticFile(image)}
          alt={image_alt}
          style={{ width: "100%", height: "100%", objectFit: "contain", backgroundColor: "#FFFFFF" }}
        />
      </MacWindow>

      {/* Body — IRANSansX */}
      <div
        style={{
          position: "absolute",
          top: 1006,
          left: 70,
          width: 940,
          fontSize: bodySize,
          fontWeight: 500,
          lineHeight: 1.7,
          whiteSpace: "nowrap",
          color: INK,
        }}
      >
        {body.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          bottom: 40,
          paddingTop: 20,
          borderTop: `2px solid ${BORDER}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 25,
          fontWeight: 500,
          color: MUTED,
        }}
      >
        <div>
          <span>منبع: </span>
          <bdi dir="ltr" style={{ color: INK, fontWeight: 700 }}>
            {source}
          </bdi>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span dir="ltr" style={{ fontSize: 23, fontWeight: 700, color: BRAND_BLUE }}>
            {slide_number}
          </span>
          <span dir="ltr" style={{ fontSize: 22, fontWeight: 700, color: BRAND_BLUE, letterSpacing: "0.04em" }}>
            AI NEWS
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
