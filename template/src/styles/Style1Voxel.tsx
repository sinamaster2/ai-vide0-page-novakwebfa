import React from "react";
import { AbsoluteFill } from "remotion";
import { Person } from "./nx/Voxel2";
import { FitText, FONT, HANDLE, NovaMark, pad2, SAFE, SAFE_W, Title, W } from "./shared";

/** STYLE 1 — 3D pixel / voxel mascot ("Nova") standing on a stand. Covers + educational slides. */

const NAVY = "#14264F";
const BROWN = "#8A6A43";
const CREAM_BG = "radial-gradient(ellipse 80% 55% at 50% 66%, #FBF3E7 0%, #EEDFCB 55%, #DFC9AC 100%)";

const Header: React.FC<{ right: string; left?: string }> = ({ right, left = "AI TEST LAB" }) => (
  <div
    dir="ltr"
    style={{
      position: "absolute",
      top: SAFE.top,
      left: SAFE.x,
      right: SAFE.x,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: BROWN,
      fontWeight: 700,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <NovaMark size={58} bg={NAVY} />
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: 30, letterSpacing: "0.04em", color: NAVY, fontWeight: 800 }}>{left}</div>
        <div style={{ fontSize: 23, letterSpacing: "0.06em" }}>2025 - 2026</div>
      </div>
    </div>
    <div style={{ textAlign: "right", lineHeight: 1.3, fontSize: 26, letterSpacing: "0.05em", color: NAVY }}>
      <div style={{ fontWeight: 800 }}>{right}</div>
      <div style={{ fontWeight: 400, color: BROWN, fontSize: 22 }}>@{HANDLE}</div>
    </div>
  </div>
);

export type Style1CoverProps = {
  headline: string[];
  highlight: string[];
  sub: string[];
  tag: string;
  cta: string;
};

export const Style1Cover: React.FC<Style1CoverProps> = ({ headline, highlight, sub, tag, cta }) => (
  <AbsoluteFill style={{ background: CREAM_BG, fontFamily: FONT }}>
    <Header right="NOVAKWEB LAB" />

    <div style={{ position: "absolute", top: 196, left: SAFE.x, width: SAFE_W }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
        <div dir="rtl" style={{ background: NAVY, color: "#fff", fontSize: 28, fontWeight: 700, padding: "6px 26px", borderRadius: 999 }}>
          {tag}
        </div>
      </div>
      <Title lines={headline} highlight={highlight} max={104} color={NAVY} lineHeight={1.36} />
      <FitText lines={sub} width={820} max={34} color={BROWN} weight={500} align="center" style={{ margin: "26px auto 0" }} />
    </div>

    <Person u={16} kind="man" plate="#FFD43B" edge="#003BB3" style={{ position: "absolute", left: (W - 416) / 2, top: 700 }} />

    <div
      dir="rtl"
      style={{
        position: "absolute",
        left: SAFE.x,
        right: SAFE.x,
        bottom: SAFE.bottom,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        color: NAVY,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 700 }}>{cta}</div>
      <div dir="ltr" style={{ display: "flex", alignItems: "center", gap: 16, fontWeight: 800, fontSize: 28, letterSpacing: "0.06em", color: BROWN }}>
        <div style={{ width: 150, height: 7, background: NAVY, borderRadius: 4 }} />
        NOVAKWEB.FA
      </div>
    </div>
  </AbsoluteFill>
);

export type Style1SlideProps = {
  index: number;
  total: number;
  headline: string[];
  highlight: string[];
  items: { name: string; score: string; note: string }[];
  bubble: string[];
};

export const Style1Slide: React.FC<Style1SlideProps> = ({ index, total, headline, highlight, items, bubble }) => (
  <AbsoluteFill style={{ background: CREAM_BG, fontFamily: FONT }}>
    <Header right={`${pad2(index)} / ${pad2(total)}`} left="AI TEST LAB" />

    <div style={{ position: "absolute", top: 190, left: SAFE.x, width: SAFE_W }}>
      <Title lines={headline} highlight={highlight} max={100} color={NAVY} lineHeight={1.34} />
    </div>

    <div style={{ position: "absolute", top: 490, left: SAFE.x, width: SAFE_W, display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((it, i) => (
        <div
          key={it.name}
          dir="rtl"
          style={{
            height: 134,
            borderRadius: 32,
            background: i === 0 ? NAVY : "rgba(255,255,255,0.82)",
            border: i === 0 ? "none" : "2px solid rgba(138,106,67,.28)",
            boxShadow: i === 0 ? "0 8px 0 #0A1330, 0 22px 30px rgba(20,38,79,.25)" : "0 6px 0 rgba(138,106,67,.25), 0 16px 26px rgba(138,106,67,.14)",
            display: "flex",
            alignItems: "center",
            gap: 26,
            padding: "0 34px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              background: i === 0 ? "#FFD400" : "#0057FF",
              color: i === 0 ? NAVY : "#fff",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              fontSize: 44,
              flexShrink: 0,
            }}
            dir="ltr"
          >
            {it.score}
          </div>
          <div style={{ flex: 1 }}>
            <div dir="ltr" style={{ textAlign: "right", fontSize: 34, fontWeight: 800, color: i === 0 ? "#fff" : NAVY }}>
              {it.name}
            </div>
            <FitText lines={[it.note]} width={650} max={30} color={i === 0 ? "#D5E0FF" : "#5B4A33"} style={{ marginTop: 2 }} lineHeight={1.5} />
          </div>
        </div>
      ))}
    </div>

    {/* mascot with a speech bubble */}
    <Person u={8} kind="man" pose="wave" plate="#FFD43B" edge="#003BB3" style={{ position: "absolute", left: SAFE.x - 10, top: 980 }} />
    <div
      dir="rtl"
      style={{
        position: "absolute",
        right: SAFE.x,
        width: 640,
        top: 1040,
        background: "#fff",
        borderRadius: 34,
        padding: "22px 34px",
        boxSizing: "border-box",
        border: `3px solid ${NAVY}`,
        boxShadow: "0 8px 0 rgba(20,38,79,.18)",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <FitText lines={bubble} width={560} max={34} color={NAVY} weight={700} align="center" lineHeight={1.6} />
      <div style={{ position: "absolute", left: -22, top: 56, width: 0, height: 0, borderTop: "16px solid transparent", borderBottom: "16px solid transparent", borderRight: `24px solid ${NAVY}`  }} />
      <div style={{ position: "absolute", left: -16, top: 59, width: 0, height: 0, borderTop: "13px solid transparent", borderBottom: "13px solid transparent", borderRight: "20px solid #fff" }} />
    </div>

    <div
      dir="rtl"
      style={{ position: "absolute", left: SAFE.x, right: SAFE.x, bottom: SAFE.bottom - 40, display: "flex", justifyContent: "flex-end", fontSize: 24, fontWeight: 700, color: BROWN }}
    >
      <span dir="ltr" style={{ letterSpacing: "0.06em" }}>
        NOVAKWEB.FA
      </span>
    </div>
  </AbsoluteFill>
);
