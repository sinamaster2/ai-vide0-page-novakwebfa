import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY_FONT, FitText, FONT, HANDLE, NovaMark, pad2, SAFE, SAFE_W, SHADOW_3D_LIGHT, Title, YELLOW } from "./shared";

/** STYLE 4 — Bold typography on a flat energetic colour, 3D headline + blue/yellow highlight box. For breaking news hooks. */

const RED = "#E5423A";

const Waves: React.FC = () => (
  <svg width="1080" height="1350" viewBox="0 0 1080 1350" style={{ position: "absolute", inset: 0 }}>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path
        key={i}
        d={`M-40 ${160 + i * 60} C 220 ${40 + i * 90}, 420 ${380 + i * 50}, 700 ${220 + i * 80} S 1080 ${60 + i * 110}, 1160 ${300 + i * 90}`}
        fill="none"
        stroke="rgba(255,255,255,0.10)"
        strokeWidth="2.5"
      />
    ))}
    <circle cx="1010" cy="1240" r="260" fill="rgba(255,255,255,0.07)" />
    <circle cx="40" cy="520" r="180" fill="rgba(0,0,0,0.05)" />
  </svg>
);

const Badge: React.FC = () => (
  <div style={{ position: "absolute", top: SAFE.top - 6, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ width: 96, height: 96, borderRadius: "50%", border: "5px solid #fff", display: "grid", placeItems: "center", boxShadow: "0 10px 20px rgba(0,0,0,.2)" }}>
      <NovaMark size={74} bg="transparent" fg="#fff" star="#fff" />
    </div>
  </div>
);

const Glass: React.FC<{ top: number; height: number; children?: React.ReactNode }> = ({ top, height, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: SAFE.x - 8,
      width: SAFE_W + 16,
      height,
      borderRadius: 40,
      background: "linear-gradient(160deg, rgba(255,255,255,.26), rgba(255,255,255,.10))",
      border: "2px solid rgba(255,255,255,.45)",
      boxSizing: "border-box",
      overflow: "hidden",
    }}
  >
    {children}
  </div>
);

/** Heavy extruded numeral / word used as the hero graphic. */
const Extruded: React.FC<{ text: string; size: number; color?: string; style?: React.CSSProperties }> = ({ text, size, color = "#fff", style }) => {
  const layers = Array.from({ length: 16 }, (_, i) => `${i * 1.4}px ${i * 1.8}px 0 ${i < 8 ? "#B72821" : "#8F1C17"}`).join(",");
  return (
    <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSynthesis: "none", fontSize: size, lineHeight: 1, color, textShadow: `${layers}, 30px 46px 40px rgba(60,0,0,.35)`, ...style }}>
      {text}
    </div>
  );
};

const GhostTitle: React.FC<{ lines: string[]; max: number }> = ({ lines, max }) => (
  <Title
    lines={lines}
    max={max}
    color="transparent"
    shadow="none"
    lineHeight={1.34}
    align="start"
    style={{ WebkitTextStroke: "2px rgba(255,255,255,.45)", position: "absolute", top: 26, left: 0, right: 0 }}
  />
);

export type Style4CoverProps = {
  tag: string;
  hero: string;
  heroNote: string[];
  headline: string[];
  highlight: string[];
  foot: string;
};

export const Style4Cover: React.FC<Style4CoverProps> = ({ tag, hero, heroNote, headline, highlight, foot }) => (
  <AbsoluteFill style={{ background: RED, fontFamily: FONT }}>
    <Waves />
    <Badge />
    <Glass top={240} height={560}>
      <div style={{ position: "absolute", top: 28, right: 34, background: YELLOW, color: "#0B101B", fontSize: 32, fontWeight: 800, padding: "8px 26px", borderRadius: 16, boxShadow: "0 5px 0 #B38F00" }} dir="rtl">
        {tag}
      </div>
      <div dir="ltr" style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", justifyContent: "center" }}>
        <Extruded text={hero} size={380} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center" }}>
        <FitText lines={heroNote} width={760} max={36} color="#fff" weight={700} align="center" lineHeight={1.5} />
      </div>
    </Glass>

    <div style={{ position: "absolute", top: 836, left: SAFE.x, width: SAFE_W }}>
      <div style={{ position: "relative" }}>
        <GhostTitle lines={headline} max={108} />
        <Title lines={headline} highlight={highlight} color="#fff" max={108} shadow={SHADOW_3D_LIGHT} lineHeight={1.34} align="start" variant="outline" style={{ position: "relative", zIndex: 1 }} />
      </div>
    </div>

    <div dir="rtl" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, bottom: SAFE.bottom, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", fontSize: 28, fontWeight: 700 }}>
      <span>{foot}</span>
      <span dir="ltr">@{HANDLE}</span>
    </div>
  </AbsoluteFill>
);

export type Style4SlideProps = {
  index: number;
  total: number;
  kicker: string;
  stat: string;
  statLabel: string[];
  bars: { name: string; value: number; label: string }[];
  headline: string[];
  highlight: string[];
};

export const Style4Slide: React.FC<Style4SlideProps> = ({ index, total, kicker, stat, statLabel, bars, headline, highlight }) => (
  <AbsoluteFill style={{ background: RED, fontFamily: FONT }}>
    <Waves />
    <Badge />
    <div dir="ltr" style={{ position: "absolute", top: SAFE.top + 20, right: SAFE.x, color: "#fff", fontSize: 30, fontWeight: 800, background: "rgba(0,0,0,.18)", padding: "4px 20px", borderRadius: 999 }}>
      {pad2(index)}/{pad2(total)}
    </div>

    <div style={{ position: "absolute", top: 212, left: SAFE.x, width: SAFE_W }}>
      <div style={{ position: "relative" }}>
        <GhostTitle lines={headline} max={100} />
        <Title lines={headline} highlight={highlight} color="#fff" max={100} shadow={SHADOW_3D_LIGHT} lineHeight={1.34} align="start" variant="outline" style={{ position: "relative", zIndex: 1 }} />
      </div>
    </div>

    <Glass top={500} height={640}>
      <div dir="rtl" style={{ padding: "34px 40px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ background: YELLOW, color: "#0B101B", fontSize: 30, fontWeight: 800, padding: "6px 24px", borderRadius: 14 }}>{kicker}</div>
          <div dir="ltr" style={{ color: "#fff", fontSize: 240, lineHeight: 0.9, fontFamily: DISPLAY_FONT, fontWeight: 700, fontSynthesis: "none", textShadow: "6px 9px 0 #B72821, 12px 18px 0 #8F1C17, 20px 30px 30px rgba(60,0,0,.3)" }}>
            {stat}
          </div>
        </div>
        <FitText lines={statLabel} width={780} max={36} color="#fff" weight={700} align="start" lineHeight={1.5} />
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: "auto" }}>
          {bars.map((b, i) => (
            <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span dir="ltr" style={{ width: 130, color: "#fff", fontSize: 28, fontWeight: 800, textAlign: "right" }}>{b.name}</span>
              <div style={{ flex: 1, height: 30, borderRadius: 15, background: "rgba(0,0,0,.22)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${b.value}%`, borderRadius: 15, background: i === 0 ? YELLOW : "#fff", opacity: i === 0 ? 1 : 0.8 }} />
              </div>
              <span dir="ltr" style={{ width: 70, color: i === 0 ? YELLOW : "#fff", fontSize: 28, fontWeight: 800 }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Glass>

    <div dir="rtl" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, bottom: SAFE.bottom, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", fontSize: 28, fontWeight: 700 }}>
      <span>ورق بزن، ادامه‌ش جالب‌تره ←</span>
      <span dir="ltr">@{HANDLE}</span>
    </div>
  </AbsoluteFill>
);
