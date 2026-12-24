import React from "react";
import page from "../../page.json";
import { DISPLAY_FONT, FONT } from "../font";
import { useFittedSize } from "../reel/fonts";

/**
 * Shared identity for ALL six post-slide styles of novakweb.fa
 *  - Headings: Edameh   - Body: IRANSansX
 *  - Safe margin + auto-fitted text (useFittedSize) so nothing ever leaves the frame
 *  - Keyword highlight: blue box (#0057FF) + yellow text (#FFD400)
 */
export { DISPLAY_FONT, FONT };
export const W = 1080;
export const H = 1350;
/** Safe margins (px). Instagram grid previews crop 4:5 posts to 3:4, so the sides get extra air. */
export const SAFE = { x: 72, top: 84, bottom: 84 };
export const SAFE_W = W - SAFE.x * 2; // 936
export const BLUE = "#0057FF";
export const BLUE_DARK = "#003BB3";
export const YELLOW = "#FFD400";
export const INK = "#0B101B";
export const HANDLE = page.handle;

export type HlVariant = "brand" | "outline";

const hlStyle = (variant: HlVariant): React.CSSProperties => ({
  backgroundColor: BLUE,
  color: YELLOW,
  WebkitTextFillColor: YELLOW,
  WebkitTextStroke: 0,
  padding: "0 16px",
  margin: "0 2px",
  borderRadius: 16,
  display: "inline-block",
  lineHeight: 1.18,
  textShadow: "none",
  border: variant === "outline" ? "4px solid #FFFFFF" : "none",
  boxShadow:
    variant === "outline"
      ? "0 7px 0 #002A80, 0 16px 24px rgba(0, 20, 90, 0.35)"
      : `0 6px 0 ${BLUE_DARK}, 0 14px 22px rgba(0, 87, 255, 0.25)`,
});

/** Wraps keywords of a line in the brand highlight box (blue box / yellow text). */
export const renderHl = (text: string, keywords?: string[], variant: HlVariant = "brand"): React.ReactNode => {
  const ks = (keywords ?? []).filter(Boolean).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!ks.length) return text;
  const re = new RegExp(`(${ks.join("|")})`, "g");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} style={hlStyle(variant)}>
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
};

export const SHADOW_3D_DARK =
  "0 2px 0 rgba(11,16,27,.16), 0 4px 0 rgba(11,16,27,.09), 0 9px 18px rgba(11,16,27,.14)";
export const SHADOW_3D_LIGHT =
  "0 3px 0 rgba(0,0,0,.28), 0 6px 0 rgba(0,0,0,.18), 0 12px 22px rgba(0,0,0,.28)";

type TitleProps = {
  lines: string[];
  width?: number;
  max?: number;
  color?: string;
  highlight?: string[];
  variant?: HlVariant;
  align?: "center" | "start" | "end"; // start = right edge (RTL)
  shadow?: string;
  lineHeight?: number;
  style?: React.CSSProperties;
};

/** Edameh headline whose size is fitted automatically to the safe width. */
export const Title: React.FC<TitleProps> = ({
  lines,
  width = SAFE_W,
  max = 100,
  color = INK,
  highlight,
  variant = "brand",
  align = "center",
  shadow = SHADOW_3D_DARK,
  lineHeight = 1.52,
  style,
}) => {
  const hasHl = !!highlight?.some((k) => lines.some((l) => l.includes(k)));
  const size = useFittedSize(lines, width - (hasHl ? 44 : 0), max, DISPLAY_FONT);
  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        fontFamily: DISPLAY_FONT,
        fontSize: size,
        fontWeight: 700,
        fontSynthesis: "none",
        lineHeight,
        whiteSpace: "nowrap",
        color,
        textShadow: shadow,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : align === "start" ? "flex-start" : "flex-end",
        ...style,
      }}
    >
      {lines.map((l, i) => (
        <div key={i}>{renderHl(l, highlight, variant)}</div>
      ))}
    </div>
  );
};

type FitProps = {
  lines: string[];
  width: number;
  max?: number;
  color?: string;
  weight?: number;
  font?: string;
  align?: "center" | "start" | "end";
  lineHeight?: number;
  style?: React.CSSProperties;
};

/** Body text (IRANSansX) fitted to a width. */
export const FitText: React.FC<FitProps> = ({
  lines,
  width,
  max = 36,
  color = INK,
  weight = 500,
  font = FONT,
  align = "start",
  lineHeight = 1.7,
  style,
}) => {
  const size = useFittedSize(lines, width, max, font);
  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        fontFamily: font,
        fontSize: size,
        fontWeight: weight,
        lineHeight,
        whiteSpace: "nowrap",
        color,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : align === "start" ? "flex-start" : "flex-end",
        ...style,
      }}
    >
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Icons / brand mark                                                  */
/* ------------------------------------------------------------------ */

export const NovaMark: React.FC<{ size?: number; fg?: string; bg?: string; star?: string }> = ({
  size = 64,
  fg = "#FFFFFF",
  bg = BLUE,
  star = YELLOW,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="31" fill={bg} />
    <path d="M32 9 L37.2 26.8 L55 32 L37.2 37.2 L32 55 L26.8 37.2 L9 32 L26.8 26.8 Z" fill={star} />
    <circle cx="32" cy="32" r="6" fill={fg} />
  </svg>
);

export const BookmarkIcon: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = INK }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1z" />
  </svg>
);

export const ArrowCircle: React.FC<{ size?: number; color?: string; dir?: "left" | "right" }> = ({
  size = 64,
  color = INK,
  dir = "right",
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="32" r="29" />
    <g transform={dir === "left" ? "translate(64 0) scale(-1 1)" : undefined}>
      <path d="M19 32h26M34 21l11 11-11 11" />
    </g>
  </svg>
);

export const CameraIcon: React.FC<{ size?: number; color?: string }> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
    <circle cx="12" cy="13.2" r="3.6" />
  </svg>
);

export const CopyIcon: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Phone frame + chat screen mock (used by styles 2, 3, 5)             */
/* ------------------------------------------------------------------ */

export const PhoneFrame: React.FC<{
  w: number;
  h: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  bezel?: string;
}> = ({ w, h, children, style, bezel = "linear-gradient(150deg,#3a3f4c 0%,#10131a 55%,#2a2e39 100%)" }) => {
  const pad = Math.round(w * 0.028);
  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: w * 0.17,
        background: bezel,
        padding: pad,
        boxSizing: "border-box",
        boxShadow: "0 40px 70px rgba(5,15,60,.35), 0 10px 24px rgba(5,15,60,.25), inset 0 0 0 2px rgba(255,255,255,.14)",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: w * 0.145,
          overflow: "hidden",
          background: "#FFFFFF",
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            top: w * 0.03,
            left: "50%",
            transform: "translateX(-50%)",
            width: w * 0.27,
            height: w * 0.075,
            borderRadius: w,
            background: "#05070B",
            zIndex: 5,
          }}
        />
      </div>
    </div>
  );
};

export type ChatProps = {
  w: number;
  h: number;
  model: string;
  question: string[];
  answer: string[];
  score?: string;
  scoreLabel?: string;
  accent?: string;
  tint?: string;
  scale?: number;
  scoreInline?: boolean;
  flat?: boolean; // no phone status-bar space (for screenshot boxes)
};

/** A compact AI-chat UI (RTL) that fills a phone screen or a screenshot box. */
export const ChatScreen: React.FC<ChatProps> = ({
  w,
  h,
  model,
  question,
  answer,
  score,
  scoreLabel = "نمره",
  accent = BLUE,
  tint = "#F1F4FB",
  scale,
  scoreInline = false,
  flat = false,
}) => {
  const s = scale ?? w / 400;
  const f = (n: number) => n * s;
  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        width: w,
        height: h,
        boxSizing: "border-box",
        background: "#fff",
        fontFamily: FONT,
        color: INK,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: flat ? f(70) : f(112),
          flexShrink: 0,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${flat ? 0 : f(54)}px ${f(22)}px 0`,
          background: tint,
          borderBottom: `${Math.max(1, f(1.5))}px solid #E3E9F5`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: f(10) }}>
          <div style={{ width: f(30), height: f(30), borderRadius: "50%", background: accent, display: "grid", placeItems: "center" }}>
            <div style={{ width: f(12), height: f(12), background: YELLOW, transform: "rotate(45deg)", borderRadius: f(3) }} />
          </div>
          <span style={{ fontSize: f(22), fontWeight: 700 }} dir="ltr">
            {model}
          </span>
        </div>
        <span style={{ fontSize: f(16), color: "#6B7690", fontWeight: 500 }}>آنلاین</span>
      </div>

      <div style={{ flex: 1, padding: f(20), display: "flex", flexDirection: "column", gap: f(16), overflow: "hidden" }}>
        <div style={{ alignSelf: "flex-start", maxWidth: "88%", background: accent, color: "#fff", borderRadius: f(22), borderTopRightRadius: f(6), padding: `${f(12)}px ${f(16)}px`, fontSize: f(20), fontWeight: 500, lineHeight: 1.65 }}>
          {question.map((l, i) => (
            <div key={i} style={{ whiteSpace: "nowrap" }}>
              {l}
            </div>
          ))}
        </div>
        <div style={{ alignSelf: "flex-end", maxWidth: "92%", background: tint, borderRadius: f(22), borderTopLeftRadius: f(6), padding: `${f(12)}px ${f(16)}px`, fontSize: f(19), fontWeight: 500, lineHeight: 1.7, border: `${Math.max(1, f(1.2))}px solid #E3E9F5` }}>
          {answer.map((l, i) => (
            <div key={i} style={{ whiteSpace: "nowrap" }}>
              {l}
            </div>
          ))}
        </div>
        {score && (
          <div style={{ marginTop: scoreInline ? f(10) : "auto", alignSelf: "center", display: "flex", alignItems: "center", gap: f(10), background: "#fff", border: `${Math.max(1.5, f(2))}px solid ${accent}`, color: accent, borderRadius: 999, padding: `${f(6)}px ${f(18)}px`, fontSize: f(21), fontWeight: 700 }}>
            <span>{scoreLabel}:</span>
            <span dir="ltr">{score}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/** Renders a slide-number pill like 01/06. */
export const pad2 = (n: number) => String(n).padStart(2, "0");
