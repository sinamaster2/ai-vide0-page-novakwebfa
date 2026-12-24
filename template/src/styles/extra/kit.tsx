import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowCircle, BookmarkIcon, BLUE, FONT, HANDLE, INK, pad2, SAFE, YELLOW } from "../shared";

export * from "../shared";

/* ------------------------------------------------------------------ */
/* Editorial "paper" tones — all derived from the liked Style 2        */
/* ------------------------------------------------------------------ */

export type Tone = { bg: string; grid: string; ink: string; soft: string; accent: string; frame: string; card: string };

export const CREAM: Tone = { bg: "#FCF1EA", grid: "rgba(214,160,120,0.22)", ink: "#3F3631", soft: "#8A7A6E", accent: "#E7A23B", frame: "rgba(63,54,49,.28)", card: "#FFFDFB" };
export const SKY: Tone = { bg: "#EEF3FF", grid: "rgba(0,87,255,0.10)", ink: "#0B1B4D", soft: "#5C6A92", accent: "#0057FF", frame: "rgba(11,27,77,.30)", card: "#FFFFFF" };
export const BUTTER: Tone = { bg: "#FFF4CC", grid: "rgba(190,140,0,0.20)", ink: "#34290C", soft: "#85723A", accent: "#0057FF", frame: "rgba(52,41,12,.30)", card: "#FFFDF3" };
export const MINT: Tone = { bg: "#E8F6EE", grid: "rgba(20,140,90,0.15)", ink: "#10342A", soft: "#5B8274", accent: "#12A36B", frame: "rgba(16,52,42,.30)", card: "#FBFFFC" };
export const SNOW: Tone = { bg: "#F7F7F4", grid: "rgba(11,16,27,0.07)", ink: "#0B101B", soft: "#6C7280", accent: "#0057FF", frame: "rgba(11,16,27,.28)", card: "#FFFFFF" };

/** Grid paper + thin outline frame + top meta + footer (counter / save). */
export const Paper: React.FC<{
  tone?: Tone;
  index?: number;
  total?: number;
  meta?: string;
  footer?: boolean;
  children: React.ReactNode;
}> = ({ tone = CREAM, index = 1, total = 6, meta = "instagram", footer = true, children }) => (
  <AbsoluteFill style={{ background: tone.bg, fontFamily: FONT, color: tone.ink }}>
    {Array.from({ length: 8 }, (_, i) => (
      <div key={`c${i}`} style={{ position: "absolute", top: 0, bottom: 0, left: i * 135, width: 2, background: tone.grid }} />
    ))}
    {Array.from({ length: 11 }, (_, i) => (
      <div key={`r${i}`} style={{ position: "absolute", left: 0, right: 0, top: i * 135 + 20, height: 2, background: tone.grid }} />
    ))}
    <div style={{ position: "absolute", inset: 36, border: `2px solid ${tone.frame}`, borderRadius: 30 }} />
    <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{ fontSize: 28, lineHeight: 1.4 }}>
        <div>{meta}</div>
        <div style={{ fontWeight: 800 }}>@{HANDLE}</div>
        <div>2026</div>
      </div>
      <ArrowCircle size={70} color={tone.ink} />
    </div>
    {children}
    {footer && (
      <div dir="ltr" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, bottom: SAFE.bottom, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ border: `2.5px solid ${tone.ink}`, borderRadius: 999, padding: "6px 30px", fontSize: 30, fontWeight: 700, background: tone.bg }}>
          {pad2(index)}/{pad2(total)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 42, fontWeight: 800 }}>
          <BookmarkIcon size={38} color={tone.ink} />
          save
        </div>
      </div>
    )}
  </AbsoluteFill>
);

/** Absolute content column inside the safe area (below the top meta, above the footer). */
export const Col: React.FC<{ top?: number; bottom?: number; gap?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  top = 214,
  bottom = 176,
  gap = 24,
  children,
  style,
}) => (
  <div style={{ position: "absolute", top, bottom, left: SAFE.x, right: SAFE.x, display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>
);

export const Rule: React.FC<{ color: string; w?: number | string }> = ({ color, w = "92%" }) => <div style={{ width: w, height: 3, background: color, margin: "0 auto", flexShrink: 0 }} />;

/** Accent framed box that holds a screenshot-like UI. */
export const ShotFrame: React.FC<{ tone: Tone; children: React.ReactNode; style?: React.CSSProperties; radius?: number }> = ({ tone, children, style, radius = 44 }) => (
  <div style={{ border: `4px solid ${tone.accent}`, borderRadius: radius, padding: 16, boxSizing: "border-box", minHeight: 0, ...style }}>
    <div style={{ width: "100%", height: "100%", borderRadius: radius - 18, overflow: "hidden", border: `2.5px solid ${tone.ink}`, background: "#fff", boxSizing: "border-box", position: "relative" }}>{children}</div>
  </div>
);

/** Browser window chrome. */
export const BrowserWin: React.FC<{ url?: string; children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ url = "novakweb.fa", children, style, dark }) => (
  <div style={{ display: "flex", flexDirection: "column", background: dark ? "#10172A" : "#fff", borderRadius: 26, overflow: "hidden", boxShadow: "0 24px 50px rgba(10,20,60,.22), 0 0 0 2px rgba(11,16,27,.10)", ...style }}>
    <div dir="ltr" style={{ height: 62, flexShrink: 0, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", background: dark ? "#1A2340" : "#F1F3F8", borderBottom: `2px solid ${dark ? "#24305A" : "#E1E5EF"}` }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <span key={c} style={{ width: 16, height: 16, borderRadius: 16, background: c }} />
      ))}
      <div style={{ flex: 1, margin: "0 18px", height: 36, borderRadius: 18, background: dark ? "#0B1226" : "#fff", color: dark ? "#9FB0E0" : "#6B7690", fontSize: 21, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{url}</div>
    </div>
    <div style={{ flex: 1, position: "relative", minHeight: 0, overflow: "hidden" }}>{children}</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Small UI atoms                                                      */
/* ------------------------------------------------------------------ */

export const Check: React.FC<{ size?: number; color?: string; bg?: string; on?: boolean }> = ({ size = 48, color = "#fff", bg = BLUE, on = true }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.3, background: on ? bg : "transparent", border: on ? "none" : `3px solid ${bg}`, boxSizing: "border-box", display: "grid", placeItems: "center", flexShrink: 0 }}>
    {on && (
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
    )}
  </div>
);

export const Cross: React.FC<{ size?: number; bg?: string }> = ({ size = 48, bg = "#E5423A" }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.3, background: bg, display: "grid", placeItems: "center", flexShrink: 0 }}>
    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  </div>
);

export const ArrowLeft: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = INK }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const HeartIcon: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2 0 3.5 1 5.4 3 1.9-2 3.4-3 5.4-3 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z" />
  </svg>
);

export const SendIcon: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
  </svg>
);

export const Sparkle: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({ size = 40, color = YELLOW, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <path d="M32 3 L38.5 25.5 L61 32 L38.5 38.5 L32 61 L25.5 38.5 L3 32 L25.5 25.5 Z" fill={color} />
  </svg>
);

export const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties; border?: string }> = ({ children, bg = BLUE, color = "#fff", size = 28, style, border }) => (
  <div dir="rtl" lang="fa" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: bg, color, fontSize: size, fontWeight: 800, padding: `${size * 0.22}px ${size * 0.9}px`, borderRadius: 999, border, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);

/** Fake app / website tile used in screenshot boxes. */
export const Tile: React.FC<{ c1: string; c2: string; size?: number; glyph?: React.ReactNode }> = ({ c1, c2, size = 80, glyph }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.28, background: `linear-gradient(145deg, ${c1}, ${c2})`, display: "grid", placeItems: "center", boxShadow: "0 6px 0 rgba(0,0,0,.10)", flexShrink: 0 }}>{glyph}</div>
);

export type GlyphKind = "chat" | "image" | "code" | "mic" | "doc" | "bolt" | "chart" | "film";

/** Simple line glyphs for tiles. */
export const Glyph: React.FC<{ kind: GlyphKind; size?: number; color?: string }> = ({ kind, size = 40, color = "#fff" }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind) {
    case "chat":
      return (<svg {...p}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></svg>);
    case "image":
      return (<svg {...p}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="M4 18l5-5 4 4 3-3 4 4" /></svg>);
    case "code":
      return (<svg {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" /></svg>);
    case "mic":
      return (<svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>);
    case "doc":
      return (<svg {...p}><path d="M6 3h8l5 5v13H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></svg>);
    case "bolt":
      return (<svg {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>);
    case "chart":
      return (<svg {...p}><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></svg>);
    case "film":
      return (<svg {...p}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M3 15h18M8 4v16M16 4v16" /></svg>);
  }
};

/** Top brand lockup for dark / blue slides. */
export const BrandBar: React.FC<{ left?: string; right?: string; color?: string; dot?: string }> = ({ left = HANDLE, right = "2026", color = "#fff", dot = YELLOW }) => (
  <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "center", color, fontSize: 28, fontWeight: 700 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <svg width="52" height="52" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="31" fill={BLUE} stroke="#fff" strokeWidth="2" />
        <path d="M32 9 L37.2 26.8 L55 32 L37.2 37.2 L32 55 L26.8 37.2 L9 32 L26.8 26.8 Z" fill={dot} />
        <circle cx="32" cy="32" r="6" fill="#fff" />
      </svg>
      {left}
    </div>
    <div>{right}</div>
  </div>
);
