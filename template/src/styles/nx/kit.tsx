import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, BLUE_DARK, DISPLAY_FONT, FONT, HANDLE, INK, NovaMark, SAFE, SAFE_W, Title, YELLOW, BookmarkIcon, ArrowCircle, pad2 } from "../shared";

export * from "../shared";
export { BrowserWin, Check, Cross, Sparkle, Pill, Tile, Glyph } from "../extra/kit";

/* ---------- palette (brand = blue + yellow, neutrals around it) ---------- */
export const NAVY = "#071B5C";
export const DEEP = "#0A2FA8";
export const MIDB = "#2B6BFF";
export const SKY = "#DCE9FF";
export const CREAM = "#FFF5D6";
export const SAND = "#F2E6D4";
export const PAPER = "#FAF7F0";

const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
/** k<1 darker, k>1 lighter (towards white). input and output are hex. */
export const shade = (h: string, k: number) => {
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k <= 1 ? v * k : v + (255 - v) * (k - 1))));
  return "#" + rgb(h).map((v) => f(v).toString(16).padStart(2, "0")).join("");
};

/* ---------- layout atoms ---------- */
export const Stage: React.FC<{ bg: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ bg, children, style }) => (
  <AbsoluteFill style={{ background: bg, fontFamily: FONT, overflow: "hidden", ...style }}>{children}</AbsoluteFill>
);

export const Box: React.FC<{ x?: number; y?: number; w?: number; h?: number; r?: number; b?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, r, b, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, right: r, bottom: b, width: w, height: h, ...style }}>{children}</div>
);

/** Persian text atom. d = Edameh display font. */
export const T: React.FC<{ s?: number; w?: number; c?: string; a?: "right" | "left" | "center"; d?: boolean; lh?: number; ltr?: boolean; children?: React.ReactNode; style?: React.CSSProperties }> = ({ s = 32, w = 500, c = INK, a = "right", d, lh = 1.6, ltr, children, style }) => (
  <div dir={ltr ? "ltr" : "rtl"} lang={ltr ? "en" : "fa"} style={{ fontFamily: d ? DISPLAY_FONT : FONT, fontSize: s, fontWeight: d ? 700 : w, color: c, textAlign: a, lineHeight: lh, whiteSpace: "nowrap", fontSynthesis: "none", ...style }}>
    {children}
  </div>
);

/** headline with a ghost "echo" copy underneath (from the red delivery reference) */
export const EchoTitle: React.FC<{ lines: string[]; width?: number; max?: number; color?: string; echo?: string; dy?: number; align?: "center" | "start" | "end"; highlight?: string[]; lh?: number; shadow?: string }> = ({ lines, width = SAFE_W, max = 110, color = "#fff", echo = "#fff", dy = 78, align = "center", highlight, lh = 1.4, shadow = "none" }) => (
  <div style={{ position: "relative", width }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: dy, opacity: 0.4 }}>
      <Title lines={lines} width={width} max={max} color="transparent" shadow="none" align={align} lineHeight={lh} style={{ WebkitTextStroke: `3px ${echo}` }} />
    </div>
    <Title lines={lines} width={width} max={max} color={color} shadow={shadow} align={align} highlight={highlight} lineHeight={lh} />
  </div>
);

export const glass: React.CSSProperties = { background: "rgba(255,255,255,.55)", backdropFilter: "blur(16px)", border: "2px solid rgba(255,255,255,.75)", borderRadius: 40, boxShadow: "0 24px 50px rgba(10,40,140,.14)" };

/* ---------- chrome ---------- */
export const TopMeta: React.FC<{ c?: string; year?: string; y?: number }> = ({ c = INK, year = "2026", y = SAFE.top - 14 }) => (
  <Box x={SAFE.x} y={y} w={SAFE_W}>
    <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: c, fontFamily: FONT }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <NovaMark size={52} />
        <span style={{ fontSize: 28, fontWeight: 700 }}>@{HANDLE}</span>
      </div>
      <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2 }}>{year}</span>
    </div>
  </Box>
);

export const BottomMeta: React.FC<{ c?: string; index?: number; total?: number; label?: string; swipe?: string; b?: number; bg?: string }> = ({ c = INK, index, total = 6, label = "Save & Share", swipe, b = 70, bg }) => (
  <Box x={SAFE.x} b={b} w={SAFE_W}>
    <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: c, fontFamily: FONT }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, border: `2.5px solid ${c}`, borderRadius: 999, padding: "12px 28px", fontSize: 27, fontWeight: 600, background: bg }}>
        <BookmarkIcon size={26} color={c} />
        {label}
      </div>
      {index ? (
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 1 }}>{pad2(index)} / {pad2(total)}</div>
      ) : swipe ? (
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 27, fontWeight: 600 }} dir="rtl">
          <ArrowCircle size={58} color={c} dir="left" />
          {swipe}
        </div>
      ) : null}
    </div>
  </Box>
);

/* ---------- icons ---------- */
const P: Record<string, string> = {
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  chat: "M4 5h16v11H9l-5 4z",
  image: "M3 5h18v14H3z M3 16l5-5 5 5 3-3 5 5 M16 9.5h.01",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  doc: "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7M9 17h7",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
  chart: "M4 20V10M10 20V4M16 20v-8M3 21h18",
  film: "M3 5h18v14H3z M8 5v14M16 5v14M3 10h5M3 14h5M16 10h5M16 14h5",
  star: "M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.2 6.4 20.2l1.2-6.3L3 9.6l6.3-.8z",
  check: "M4 12.5l5 5L20 6.5",
  x: "M5 5l14 14M19 5L5 19",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2",
  lock: "M6 11h12v9H6z M8 11V8a4 4 0 0 1 8 0v3",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  mail: "M3 6h18v12H3z M3 7l9 7 9-7",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l5 5",
  heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  share: "M21 3L10 14 M21 3l-7 18-4-7-7-4z",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  cpu: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  rocket: "M12 3c4 2 6 6 5 11l-3 3h-4l-3-3C6 9 8 5 12 3z M9 17l-3 4 4-1 M15 17l3 4-4-1 M12 10.5a1.5 1.5 0 1 0 0 .01",
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  play: "M7 4l13 8-13 8z",
  arrow: "M4 12h16M14 6l6 6-6 6",
  phone: "M7 2h10v20H7z M11 19h2",
  plus: "M12 5v14M5 12h14",
  money: "M3 6h18v12H3z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  copy: "M9 9h12v12H9z M5 15V4h11",
  camera: "M4 8h3l1.6-2.4h6.8L17 8h3v11H4z M12 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
};
export const Ico: React.FC<{ k: string; s?: number; c?: string; sw?: number; fill?: string; style?: React.CSSProperties }> = ({ k, s = 40, c = "#fff", sw = 2.2, fill = "none", style }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d={P[k] ?? P.star} />
  </svg>
);

/** rounded square icon badge */
export const IcoBadge: React.FC<{ k: string; s?: number; bg?: string; c?: string; r?: number; style?: React.CSSProperties }> = ({ k, s = 84, bg = BLUE, c = "#fff", r = 0.3, style }) => (
  <div style={{ width: s, height: s, borderRadius: s * r, background: bg, display: "grid", placeItems: "center", flexShrink: 0, boxShadow: `0 ${s * 0.07}px 0 ${shade(bg, 0.7)}`, ...style }}>
    <Ico k={k} s={s * 0.5} c={c} />
  </div>
);

export const Burst: React.FC<{ s: number; fill?: string; n?: number; inner?: number; rot?: number; children?: React.ReactNode; style?: React.CSSProperties; stroke?: string }> = ({ s, fill = YELLOW, n = 14, inner = 0.8, rot = 0, children, style, stroke }) => {
  const p = Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 ? 50 * inner : 50;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <div style={{ position: "relative", width: s, height: s, ...style }}>
      <svg width={s} height={s} viewBox="0 0 100 100" style={{ transform: `rotate(${rot}deg)`, overflow: "visible" }}>
        <polygon points={p} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.6 : 0} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
};

/** Solid card used all over */
export const Card: React.FC<{ bg?: string; r?: number; pad?: number; shadow?: string; border?: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ bg = "#fff", r = 36, pad = 28, shadow = "0 12px 0 rgba(0,30,120,.10), 0 26px 40px rgba(0,30,120,.14)", border, children, style }) => (
  <div style={{ background: bg, borderRadius: r, padding: pad, boxShadow: shadow, border, boxSizing: "border-box", ...style }}>{children}</div>
);

/* ---------- isometric box scene (pure SVG) ---------- */
export type IB = { x: number; y: number; z?: number; w: number; d: number; h: number; c: string; top?: string; cl?: string; cr?: string; op?: number };
export const isoP = (x: number, y: number, z: number, s: number): [number, number] => [(x - y) * 0.866 * s, (x + y) * 0.5 * s - z * s];
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");

export const IsoScene: React.FC<{ boxes: IB[]; s?: number; ox: number; oy: number; width: number; height: number; over?: React.ReactNode; style?: React.CSSProperties }> = ({ boxes, s = 40, ox, oy, width, height, over, style }) => {
  const key = (b: IB) => b.x + b.w / 2 + b.y + b.d / 2 + (b.z ?? 0) * 0.01;
  const sorted = [...boxes].sort((a, b) => key(a) - key(b));
  return (
    <svg width={width} height={height} style={{ overflow: "visible", ...style }}>
      <g transform={`translate(${ox} ${oy})`}>
        {sorted.map((b, i) => {
          const z = b.z ?? 0;
          const q = (x: number, y: number, zz: number) => isoP(x, y, zz, s);
          const top = pts([q(b.x, b.y, z + b.h), q(b.x + b.w, b.y, z + b.h), q(b.x + b.w, b.y + b.d, z + b.h), q(b.x, b.y + b.d, z + b.h)]);
          const right = pts([q(b.x + b.w, b.y, z), q(b.x + b.w, b.y + b.d, z), q(b.x + b.w, b.y + b.d, z + b.h), q(b.x + b.w, b.y, z + b.h)]);
          const left = pts([q(b.x, b.y + b.d, z), q(b.x + b.w, b.y + b.d, z), q(b.x + b.w, b.y + b.d, z + b.h), q(b.x, b.y + b.d, z + b.h)]);
          const tc = b.top ?? shade(b.c, 1.22);
          const lc = b.cl ?? shade(b.c, 0.94);
          const rc = b.cr ?? shade(b.c, 0.72);
          return (
            <g key={i} opacity={b.op ?? 1} strokeLinejoin="round" strokeWidth={0.8}>
              <polygon points={left} fill={lc} stroke={lc} />
              <polygon points={right} fill={rc} stroke={rc} />
              <polygon points={top} fill={tc} stroke={tc} />
            </g>
          );
        })}
        {over}
      </g>
    </svg>
  );
};

/** simple word chip */
export const Chip: React.FC<{ children: React.ReactNode; bg?: string; c?: string; s?: number; style?: React.CSSProperties; border?: string }> = ({ children, bg = BLUE, c = "#fff", s = 28, style, border }) => (
  <div dir="rtl" lang="fa" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: bg, color: c, fontFamily: FONT, fontSize: s, fontWeight: 800, padding: `${s * 0.25}px ${s * 0.9}px`, borderRadius: 999, whiteSpace: "nowrap", border, ...style }}>
    {children}
  </div>
);

export { BLUE, BLUE_DARK, YELLOW, INK, FONT, DISPLAY_FONT };
