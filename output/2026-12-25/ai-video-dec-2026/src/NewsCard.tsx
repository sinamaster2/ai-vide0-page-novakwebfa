import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import page from "../page.json";
import { DISPLAY_FONT, FONT } from "./font";
import { useFittedSize } from "./reel/fonts";
import { Typed } from "./reel/Typed";
import { Caption } from "./reel/typing";
import { BORDER, BRAND_BLUE, GridBackdrop, INK, MacWindow, MUTED } from "./ui/MacFrame";
import { renderHighlighted } from "./ui/Highlight";

export type NewsCardProps = {
  id: string;
  url: string;
  label: string;
  headline: string[]; // max 2 lines
  source: string[];
  accent: string;
  // Optional: frame at which the headline fades out; guide captions then take its place.
  titleUntil?: number;
  captions?: Caption[];
  displayFont?: string;
  highlight?: string[];
};

export const NewsCard: React.FC<NewsCardProps> = ({ id, url, label, headline, source, titleUntil, captions, displayFont, highlight }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const [first, second] = headline;
  const headlineSize = useFittedSize(headline, 940, 84, DISPLAY_FONT);

  const wipe = interpolate(frame, [12, 36], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.2, 1),
  });

  // Title shows for the first `titleUntil` frames, then fades/slides away (undefined = always on).
  const clampOpts = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const titleOpacity = titleUntil === undefined ? 1 : interpolate(frame, [titleUntil - 12, titleUntil], [1, 0], clampOpts);
  const titleLift = titleUntil === undefined ? 0 : interpolate(frame, [titleUntil - 12, titleUntil], [0, -14], clampOpts);

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        fontSize: 132
      }}
    >
      <GridBackdrop dialTop={950} dialLeft={-180} dialSize={480} />

      {/* Top macOS Browser Frame */}
      <MacWindow
        url={url}
        titlebarHeight={48}
        borderRadius={24}
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          width: 1000,
          height: 616,
        }}
      >
        <OffthreadVideo
          src={staticFile(`clips/${id}.mp4`)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </MacWindow>

      {/* Bottom Instagram Editorial Card */}
      <div
        dir="rtl"
        lang="fa"
        style={{
          position: "absolute",
          top: 682,
          left: 0,
          right: 0,
          bottom: 0,
          boxSizing: "border-box",
          padding: "24px 52px 44px",
          color: INK,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        {/* Top bar: Category pill + Brand handle */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: BRAND_BLUE,
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: 700,
              lineHeight: "48px",
              padding: "0 20px",
              borderRadius: 10,
            }}
          >
            {label}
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
            <span
              style={{
                width: 10,
                height: 10,
                backgroundColor: BRAND_BLUE,
                borderRadius: "50%",
              }}
            />
            <span>@{page.handle}</span>
          </div>
        </div>

        {/* Headline */}
        <h1
          style={{
            margin: "36px 0 0",
            fontFamily: displayFont || DISPLAY_FONT,
            fontSize: headlineSize,
            fontWeight: 700,
            fontSynthesis: "none",
            lineHeight: 1.38,
            letterSpacing: "-0.015em",
            whiteSpace: "nowrap",
            color: INK,
            textShadow: "0 2px 0 rgba(11, 16, 27, 0.14), 0 4px 0 rgba(11, 16, 27, 0.08), 0 8px 18px rgba(11, 16, 27, 0.12)",
            opacity: titleOpacity,
            transform: `translateY(${titleLift}px)`,
          }}
        >
          <div>{renderHighlighted(first, highlight)}</div>
          <div
            style={{
              width: "fit-content",
              color: "transparent",
              backgroundImage: `linear-gradient(to left, ${BRAND_BLUE} ${wipe}%, ${INK} ${wipe}%)`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            {renderHighlighted(second, highlight)}
          </div>
        </h1>

        {/* Guide subtitles: take the headline's place after the title fades out */}
        {captions && captions.length > 0 && (
          <Typed captions={captions} style={{ top: 108, left: 52, right: 52 }} />
        )}

        {/* Footer */}
        <div
          style={{
            marginTop: "auto",
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 20,
            borderTop: `2px solid ${BORDER}`,
            fontSize: 25,
            fontWeight: 500,
            color: MUTED,
          }}
        >
          <div>
            <span>منبع: </span>
            {source.map((name, i) => (
              <React.Fragment key={name}>
                {i > 0 && "، "}
                <bdi dir="ltr" style={{ color: INK, fontWeight: 700 }}>
                  {name}
                </bdi>
              </React.Fragment>
            ))}
          </div>
          <div dir="ltr" style={{ fontSize: 22, fontWeight: 700, color: BRAND_BLUE, letterSpacing: "0.04em" }}>
            AI NEWS
          </div>
        </div>
      </div>

      {/* Subtle bottom progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: BORDER,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            backgroundColor: BRAND_BLUE,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
