import React from "react";
import { AbsoluteFill } from "remotion";
import { BLUE, CameraIcon, CopyIcon, FitText, FONT, HANDLE, NovaMark, pad2, SAFE, SAFE_W, Title, YELLOW } from "./shared";
import { useFittedSize } from "../reel/fonts";

/** STYLE 6 — "Screenshot-ready" prompt & code box (dark / light themes) for tutorial slides. */

type Theme = "dark" | "light";

const T = {
  dark: { bg: "#0B101B", glow: "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(0,87,255,.45), transparent 70%)", title: "#fff", box: "#111A2E", boxBorder: "#26365C", bar: "#17223C", text: "#E8EEFF", num: "#5E6F9A", chip: "#FFD400", chipText: "#0B101B", muted: "#8FA0C8" },
  light: { bg: "#F2F5FB", glow: "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(0,87,255,.18), transparent 70%)", title: "#0B101B", box: "#FFFFFF", boxBorder: "#CBD6EE", bar: "#EAF0FC", text: "#0B101B", num: "#95A3C4", chip: "#0057FF", chipText: "#FFD400", muted: "#5B6A8C" },
};

const toPersian = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** Renders one prompt line, colouring [placeholders]. */
const PromptLine: React.FC<{ text: string; theme: Theme }> = ({ text, theme }) => {
  const t = T[theme];
  return (
    <>
      {text.split(/(\[[^\]]+\])/g).map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} style={{ background: t.chip, color: t.chipText, borderRadius: 10, padding: "0 12px", margin: "0 4px" }}>
            {part.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
};

export const PromptBox: React.FC<{
  theme: Theme;
  lines: string[];
  top: number;
  height: number;
  title: string;
  fade?: boolean;
  maxSize?: number;
}> = ({ theme, lines, top, height, title, fade, maxSize = 40 }) => {
  const t = T[theme];
  const inner = SAFE_W - 130;
  const stripped = lines.map((l) => l.replace(/[\[\]]/g, ""));
  const size = useFittedSize(stripped, inner - 40, maxSize, FONT);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE.x,
        width: SAFE_W,
        height,
        borderRadius: 36,
        background: t.box,
        border: `3px solid ${t.boxBorder}`,
        boxShadow: theme === "dark" ? "0 30px 60px rgba(0,0,0,.45), 0 0 0 8px rgba(0,87,255,.12)" : "0 26px 50px rgba(20,50,120,.16)",
        overflow: "hidden",
      }}
    >
      <div dir="ltr" style={{ height: 78, background: t.bar, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px" }}>
        <div style={{ display: "flex", gap: 10 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <span style={{ color: t.muted, fontSize: 26, fontWeight: 700, letterSpacing: "0.1em" }}>{title}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: BLUE, padding: "6px 16px", borderRadius: 12 }}>
          <CopyIcon size={24} />
          <span style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>COPY</span>
        </div>
      </div>
      <div dir="rtl" lang="fa" style={{ padding: "26px 30px 26px 30px", display: "flex", flexDirection: "column", gap: size * 0.28 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <span dir="ltr" style={{ width: 44, textAlign: "left", color: t.num, fontSize: size * 0.7, fontWeight: 500 }}>
              {toPersian(i + 1)}
            </span>
            <span style={{ fontSize: size, fontWeight: 500, color: t.text, whiteSpace: "nowrap", lineHeight: 1.45 }}>
              <PromptLine text={l} theme={theme} />
            </span>
          </div>
        ))}
      </div>
      {fade && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: `linear-gradient(to bottom, transparent, ${t.box})` }} />}
    </div>
  );
};

const CtaButton: React.FC<{ top: number; label: string; theme: Theme }> = ({ top, label, theme }) => (
  <div
    dir="rtl"
    style={{
      position: "absolute",
      top,
      left: SAFE.x,
      width: SAFE_W,
      height: 112,
      borderRadius: 30,
      background: BLUE,
      boxShadow: "0 8px 0 #003BB3, 0 22px 34px rgba(0,87,255,.35)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 18,
      color: "#fff",
      fontSize: 44,
      fontWeight: 800,
      border: theme === "dark" ? "3px solid rgba(255,255,255,.25)" : "none",
    }}
  >
    <CameraIcon size={52} />
    {label}
  </div>
);

const Top: React.FC<{ theme: Theme; right: string }> = ({ theme, right }) => (
  <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "center", color: T[theme].title }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <NovaMark size={60} bg={theme === "dark" ? "#fff" : BLUE} fg={theme === "dark" ? "#0B101B" : "#fff"} star={theme === "dark" ? BLUE : YELLOW} />
      <span style={{ fontSize: 30, fontWeight: 800 }}>@{HANDLE}</span>
    </div>
    <span style={{ fontSize: 28, fontWeight: 700, opacity: 0.8 }}>{right}</span>
  </div>
);

export type Style6Props = {
  index: number;
  total: number;
  theme: Theme;
  headline: string[];
  highlight: string[];
  prompt: string[];
  boxTitle: string;
  cta: string;
  note: string[];
};

const Style6: React.FC<Style6Props & { cover: boolean }> = ({ index, total, theme, headline, highlight, prompt, boxTitle, cta, note, cover }) => {
  const t = T[theme];
  return (
    <AbsoluteFill style={{ background: t.bg, fontFamily: FONT }}>
      <AbsoluteFill style={{ background: t.glow }} />
      <Top theme={theme} right={`${pad2(index)}/${pad2(total)}`} />
      <div style={{ position: "absolute", top: cover ? 190 : 170, left: SAFE.x, width: SAFE_W }}>
        <Title lines={headline} highlight={highlight} color={t.title} max={cover ? 104 : 84} lineHeight={1.34} shadow={theme === "dark" ? "0 3px 0 rgba(0,0,0,.35), 0 10px 20px rgba(0,0,0,.35)" : undefined} />
      </div>
      <PromptBox theme={theme} lines={prompt} top={cover ? 520 : 440} height={cover ? 560 : 635} title={boxTitle} fade={cover} maxSize={cover ? 42 : 36} />
      <CtaButton top={cover ? 1110 : 1100} label={cta} theme={theme} />
      <FitText lines={note} width={SAFE_W} max={28} color={t.muted} weight={500} align="center" style={{ position: "absolute", left: 0, right: 0, bottom: SAFE.bottom - 14, alignItems: "center" }} />
    </AbsoluteFill>
  );
};

export const Style6Cover: React.FC<Style6Props> = (p) => <Style6 {...p} cover />;
export const Style6Slide: React.FC<Style6Props> = (p) => <Style6 {...p} cover={false} />;
