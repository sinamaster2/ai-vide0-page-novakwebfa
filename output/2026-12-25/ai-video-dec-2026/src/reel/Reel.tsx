import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import page from "../../page.json";
import { BRAND_BLUE, GridBackdrop, INK, MacWindow, MUTED } from "../ui/MacFrame";
import { renderHighlighted } from "../ui/Highlight";
import { DISPLAY, TEXT, useFittedSize } from "./fonts";
import { Caption } from "./typing";
import { Mixed, Typed } from "./Typed";

// Instagram Reels safe area: balanced top breathing room & 356px clear bottom zone for IG UI.
const SAFE = { left: 56, top: 150, right: 1024, bottom: 1564 };
const MAC_BOX = { left: 48, top: 500, width: 984, height: 870, titlebar: 52 };
const WINDOW = {
  left: MAC_BOX.left,
  top: MAC_BOX.top + MAC_BOX.titlebar,
  width: MAC_BOX.width,
  height: MAC_BOX.height - MAC_BOX.titlebar,
};
const FOCUS = { x: 540, y: WINDOW.top + WINDOW.height / 2 };
const FADE = 64;

type Look = [x: number, y: number, width: number];
export type Shot = { from: number; look: Look; to?: Look; until?: number; top?: number; bottom?: number };
type Crop = [width: number, height: number, x: number, y: number];

export type ReelProps = {
  id: string;
  url: string;
  headline: string[];
  note: string;
  captions: Caption[];
  shots: Shot[];
  source: string[];
  colour: string;
  crop?: Crop;
  guides?: boolean;
  // Optional: frame at which the headline + note fade out (test pattern, one reel only).
  titleUntil?: number;
  displayFont?: string;
  highlight?: string[];
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const camera = (shots: Shot[], [cropWidth, cropHeight]: Crop, frame: number, duration: number): React.CSSProperties => {
  const i = shots.findLastIndex((s) => s.from <= frame);
  const { from, look, to = look, until = shots[i + 1]?.from ?? duration, top: head, bottom = 1 } = shots[i];
  const t = interpolate(frame, [from, until], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const [x, y, w] = look.map((v, k) => v + (to[k] - v) * t);
  const width = WINDOW.width / w;
  const height = (width * cropHeight) / cropWidth;
  const within = (at: number, size: number, room: number) => (size >= room ? Math.min(0, Math.max(room - size, at)) : at);
  const top = within(FOCUS.y - WINDOW.top - y * height, height, WINDOW.height);
  const end = bottom * height;
  const start = head ? `transparent ${head * height}px, #000 ${head * height + 30}px` : "#000";
  return {
    position: "absolute",
    width,
    height,
    left: within(FOCUS.x - WINDOW.left - x * width, width, WINDOW.width),
    top,
    maskImage: top + end < WINDOW.height ? `linear-gradient(${start}, #000 ${end - FADE}px, transparent ${end}px)` : undefined,
  };
};

const InstagramMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3}>
    <rect x={2.2} y={2.2} width={19.6} height={19.6} rx={5.8} />
    <circle cx={12} cy={12} r={4.6} />
    <circle cx={17.4} cy={6.6} r={1.5} fill="currentColor" stroke="none" />
  </svg>
);

export const Reel: React.FC<ReelProps> = ({ id, url, headline, note, captions, shots, source, crop = [1920, 1080, 0, 0], guides, titleUntil, displayFont, highlight }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const activeDisplay = displayFont || DISPLAY;
  const headlineSize = useFittedSize(headline, SAFE.right - SAFE.left - 8, 86, activeDisplay);
  // Title stays for the first `titleUntil` frames, then fades/slides away. Undefined = always on (original behaviour).
  const titleOpacity = titleUntil === undefined ? 1 : interpolate(frame, [titleUntil - 12, titleUntil], [1, 0], clamp);
  const titleLift = titleUntil === undefined ? 0 : interpolate(frame, [titleUntil - 12, titleUntil], [0, -18], clamp);
  const titleStyle: React.CSSProperties = { opacity: titleOpacity, transform: `translateY(${titleLift}px)` };

  return (
    <AbsoluteFill dir="rtl" lang="fa" style={{ color: INK, fontFamily: TEXT }}>
      <GridBackdrop dialTop={-160} dialLeft={-140} dialSize={520} />

      {/* Header: Brand pill + Headline + Subtitle */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: 1080 - SAFE.right,
          top: SAFE.top,
          height: MAC_BOX.top - SAFE.top - 22,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            dir="ltr"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              height: 54,
              padding: "0 18px 0 14px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #DCE3EF",
              boxShadow: "0 4px 14px rgba(11, 16, 27, 0.05)",
              color: BRAND_BLUE,
            }}
          >
            {page.logo ? <Img src={staticFile(page.logo)} style={{ height: 34 }} /> : <InstagramMark size={28} />}
            <span style={{ fontSize: 28, fontWeight: 700, color: INK }}>{page.handle}</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 48,
              padding: "0 16px",
              borderRadius: 999,
              backgroundColor: "#EDF1F8",
              color: MUTED,
              fontSize: source.length > 1 ? 22 : 24,
              fontWeight: 500,
            }}
          >
            <span>منبع:</span>
            {source.map((name, i) => (
              <React.Fragment key={name}>
                {i > 0 && "، "}
                <bdi dir="ltr" style={{ color: INK, fontWeight: 700 }}>{name}</bdi>
              </React.Fragment>
            ))}
          </div>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: activeDisplay,
            fontWeight: 700,
            fontSynthesis: "none",
            fontSize: headlineSize,
            lineHeight: 1.22,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
            textShadow: "0 2px 0 rgba(11, 16, 27, 0.14), 0 4px 0 rgba(11, 16, 27, 0.08), 0 8px 18px rgba(11, 16, 27, 0.12)",
            ...titleStyle,
          }}
        >
          {headline.map((line, i) => (
            <div key={line} style={{ color: i === headline.length - 1 && headline.length > 1 ? BRAND_BLUE : INK }}>
              {renderHighlighted(line, highlight)}
            </div>
          ))}
        </h1>

        <div
          style={{
            fontSize: 31,
            fontWeight: 500,
            lineHeight: "44px",
            whiteSpace: "nowrap",
            color: MUTED,
            paddingInlineStart: 14,
            borderInlineStart: `4px solid ${BRAND_BLUE}`,
            ...titleStyle,
          }}
        >
          <Mixed full={note} typed={note} />
        </div>
      </div>

      {/* Rounded macOS Browser Box */}
      <MacWindow
        url={url}
        titlebarHeight={MAC_BOX.titlebar}
        borderRadius={26}
        style={{
          position: "absolute",
          left: MAC_BOX.left,
          top: MAC_BOX.top,
          width: MAC_BOX.width,
          height: MAC_BOX.height,
        }}
      >
        <OffthreadVideo src={staticFile(`reels/${id}.mp4`)} style={camera(shots, crop, frame, durationInFrames)} />
      </MacWindow>

      <Typed
        captions={captions}
        style={{ top: MAC_BOX.top + MAC_BOX.height + 28, left: SAFE.left, right: 1080 - SAFE.right }}
      />

      {guides && (
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top,
            width: SAFE.right - SAFE.left,
            height: SAFE.bottom - SAFE.top,
            outline: "3px dashed red",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
