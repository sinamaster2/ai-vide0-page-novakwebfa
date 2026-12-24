import React from "react";
import { AbsoluteFill } from "remotion";
import { Person } from "../nx/Voxel2";
import { BLUE, BrandBar, ChatScreen, Check, DISPLAY_FONT, FitText, FONT, Glyph, GlyphKind, INK, PhoneFrame, Pill, SAFE, SHADOW_3D_DARK, SHADOW_3D_LIGHT, Sparkle, Tile, Title, YELLOW } from "./kit";

/** Scene family — mascot desk, isometric steps, signpost, split before/after, app collage. */

const BLUEBG = "linear-gradient(165deg,#2272FF 0%,#0049E0 48%,#0A2A94 100%)";
const DOTS = "radial-gradient(rgba(255,255,255,.11) 2px, transparent 2.5px)";
const Fill: React.FC<{ top?: number; bottom?: number; gap?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top = 190, bottom = SAFE.bottom, gap = 24, children, style }) => (
  <div style={{ position: "absolute", top, bottom, left: SAFE.x, right: SAFE.x, display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>
);

/* ---------- B5: مسکات نوا پشت میز کار ---------- */
export type MascotDeskProps = { headline: string[]; highlight: string[]; sub: string[]; chips: { t: string; kind: GlyphKind }[]; cta: string };
export const MascotDesk: React.FC<MascotDeskProps> = ({ headline, highlight, sub, chips, cta }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 50% at 50% 60%, #3A86FF 0%, #0A55F0 50%, #0636B0 100%)", fontFamily: FONT, color: "#fff" }}>
    <AbsoluteFill style={{ backgroundImage: DOTS, backgroundSize: "38px 38px", opacity: 0.7 }} />
    <BrandBar right="NOVA · AI LAB" />
    <Fill top={186} gap={18}>
      <Title lines={headline} highlight={highlight} max={104} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <FitText lines={sub} width={800} max={34} color="#DCE7FF" align="center" />
    </Fill>
    {/* desk */}
    <div style={{ position: "absolute", left: 90, right: 90, top: 1060, height: 46, borderRadius: 24, background: "linear-gradient(#FFFFFF,#DCE5F8)", boxShadow: "0 22px 0 #0A2A94, 0 50px 60px rgba(0,10,60,.45)" }} />
    {[170, 860].map((x) => (<div key={x} style={{ position: "absolute", left: x, top: 1106, width: 50, height: 150, borderRadius: 14, background: "linear-gradient(90deg,#C9D5F0,#8FA2CF)" }} />))}
    {/* laptop */}
    <div style={{ position: "absolute", right: 150, top: 880, width: 260, height: 170, borderRadius: 18, background: "#0B101B", border: "8px solid #1D2850", boxSizing: "border-box", display: "grid", placeItems: "center" }}>
      <NovaMarkSmall />
    </div>
    <div style={{ position: "absolute", right: 120, top: 1046, width: 320, height: 16, borderRadius: 8, background: "#9FB0DA" }} />
    {/* mug */}
    <div style={{ position: "absolute", left: 160, top: 990, width: 70, height: 70, borderRadius: "10px 10px 22px 22px", background: YELLOW, boxShadow: "inset -10px 0 0 rgba(0,0,0,.12)" }} />
    <Person u={13} kind="man" plate={null} style={{ position: "absolute", left: 330, top: 600 }} />
    {chips.map((c, i) => {
      const pos = [{ left: 80, top: 640 }, { right: 70, top: 600 }, { left: 120, top: 860 }][i];
      return (
        <div key={c.t} dir="rtl" style={{ position: "absolute", ...pos, display: "flex", alignItems: "center", gap: 12, background: "#fff", color: INK, borderRadius: 999, padding: "12px 26px 12px 18px", fontSize: 30, fontWeight: 800, boxShadow: "0 8px 0 rgba(0,20,100,.35)" }}>
          <Tile c1="#2E7BFF" c2="#0043D1" size={54} glyph={<Glyph kind={c.kind} size={30} />} />
          {c.t}
        </div>
      );
    })}
    <div style={{ position: "absolute", bottom: SAFE.bottom, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Pill bg="#fff" color={BLUE} size={30}>{cta}</Pill>
    </div>
  </AbsoluteFill>
);
const NovaMarkSmall: React.FC = () => (
  <svg width="64" height="64" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="30" fill={BLUE} />
    <path d="M32 9 L37.2 26.8 L55 32 L37.2 37.2 L32 55 L26.8 37.2 L9 32 L26.8 26.8 Z" fill={YELLOW} />
  </svg>
);

/* ---------- B6: پله‌های ایزومتریک (مسیر ایده → درآمد) ---------- */
type Step = { title: string; desc: string };
export type IsoStairsProps = { headline: string[]; highlight: string[]; steps: Step[] };
const TW = 300;
const TH = 150;
const IsoBlock: React.FC<{ cx: number; cy: number; h: number; top: string; left: string; right: string }> = ({ cx, cy, h, top, left, right }) => {
  const ty = cy - h;
  const P = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");
  return (
    <g>
      <ellipse cx={cx + 40} cy={cy + TH / 2 + 22} rx={TW * 0.62} ry={34} fill="rgba(0,10,60,.35)" style={{ filter: "blur(12px)" }} />
      <polygon points={P([[cx - TW / 2, ty], [cx, ty + TH / 2], [cx, cy + TH / 2], [cx - TW / 2, cy]])} fill={left} />
      <polygon points={P([[cx + TW / 2, ty], [cx, ty + TH / 2], [cx, cy + TH / 2], [cx + TW / 2, cy]])} fill={right} />
      <polygon points={P([[cx, ty - TH / 2], [cx + TW / 2, ty], [cx, ty + TH / 2], [cx - TW / 2, ty]])} fill={top} />
    </g>
  );
};
export const IsoStairs: React.FC<IsoStairsProps> = ({ headline, highlight, steps }) => {
  const blocks = [
    { cx: 830, cy: 940, h: 80, top: "#FFFFFF", left: "#C9D8F7", right: "#9DB4E8" },
    { cx: 540, cy: 860, h: 180, top: "#FFE680", left: "#E8B900", right: "#B88F00" },
    { cx: 250, cy: 780, h: 280, top: "#FFFFFF", left: "#C9D8F7", right: "#9DB4E8" },
  ];
  return (
    <AbsoluteFill style={{ background: BLUEBG, fontFamily: FONT, color: "#fff" }}>
      <AbsoluteFill style={{ backgroundImage: DOTS, backgroundSize: "38px 38px", opacity: 0.7 }} />
      <BrandBar right="ROADMAP" />
      <Fill top={186}>
        <Title lines={headline} highlight={highlight} max={92} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      </Fill>
      <svg width="1080" height="1350" style={{ position: "absolute", inset: 0 }}>
        {[...blocks].reverse().map((b, i) => (<IsoBlock key={i} {...b} />))}
      </svg>
      {blocks.map((b, i) => (
        <div key={i} style={{ position: "absolute", left: b.cx - 140, width: 280, top: b.cy - b.h - 54, height: 108, display: "grid", placeItems: "center", fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 96, color: i === 1 ? INK : BLUE, textShadow: "0 4px 0 rgba(0,0,0,.14)" }}>
          {["۱", "۲", "۳"][i]}
        </div>
      ))}
      <Sparkle size={80} style={{ position: "absolute", left: 210, top: 330 + 40 }} />
      <div dir="rtl" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, top: 1040, bottom: SAFE.bottom, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
        {steps.map((s, i) => (
          <div key={s.title} style={{ borderRadius: 36, background: i === 2 ? YELLOW : "#fff", color: INK, padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6, boxShadow: "0 9px 0 rgba(0,20,100,.35)" }}>
            <div style={{ fontSize: 38, fontWeight: 800 }}>{s.title}</div>
            <div style={{ fontSize: 25, fontWeight: 600, opacity: 0.72, lineHeight: 1.55 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- B7: دوراهی تصمیم (تابلوی راهنما) ---------- */
export type SignpostProps = { headline: string[]; highlight: string[]; left: { sign: string; pros: string[] }; right: { sign: string; pros: string[] }; mid: string };
const Sign: React.FC<{ text: string; dir: "l" | "r"; bg: string; fg: string; top: number; w?: number; rot?: number }> = ({ text, dir, bg, fg, top, w = 620, rot = 0 }) => (
  <div style={{ position: "absolute", top, [dir === "l" ? "left" : "right"]: 70, width: w, height: 150, transform: `rotate(${rot}deg)`, filter: "drop-shadow(0 10px 0 rgba(0,20,100,.35))" }}>
    <div style={{ width: "100%", height: "100%", background: bg, color: fg, clipPath: dir === "l" ? "polygon(0 50%, 15% 0, 100% 0, 100% 100%, 15% 100%)" : "polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%)", display: "grid", placeItems: "center", fontSize: 62, fontWeight: 800, fontFamily: DISPLAY_FONT, paddingLeft: dir === "l" ? 60 : 0, paddingRight: dir === "r" ? 60 : 0, boxSizing: "border-box" }} dir="rtl">
      {text}
    </div>
  </div>
);
export const Signpost: React.FC<SignpostProps> = ({ headline, highlight, left, right, mid }) => (
  <AbsoluteFill style={{ background: BLUEBG, fontFamily: FONT, color: "#fff" }}>
    <AbsoluteFill style={{ backgroundImage: DOTS, backgroundSize: "38px 38px", opacity: 0.7 }} />
    <BrandBar right="CHOOSE" />
    <Fill top={186}>
      <Title lines={headline} highlight={highlight} max={88} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
    </Fill>
    <div style={{ position: "absolute", left: 510, width: 60, top: 520, height: 470, borderRadius: 14, background: "linear-gradient(90deg,#F4F7FF,#AFC0E8 60%,#8A9FD2)", boxShadow: "0 0 0 3px rgba(255,255,255,.3)" }} />
    <div style={{ position: "absolute", left: 410, top: 975, width: 260, height: 60, borderRadius: "50%", background: "rgba(0,10,60,.4)", filter: "blur(12px)" }} />
    <Sign text={left.sign} dir="l" bg="#fff" fg={BLUE} top={560} rot={-3} />
    <Sign text={right.sign} dir="r" bg={YELLOW} fg={INK} top={735} w={600} rot={3} />
    <div style={{ position: "absolute", left: 410, width: 260, top: 470, height: 84, borderRadius: 42, background: "#E5423A", border: "5px solid #fff", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 800, boxShadow: "0 8px 0 #7E1410" }} dir="rtl">{mid}</div>
    <div dir="rtl" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, top: 1060, bottom: SAFE.bottom, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
      {[right, left].map((c, i) => (
        <div key={c.sign} style={{ borderRadius: 38, background: i === 0 ? YELLOW : "#fff", color: INK, padding: "20px 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, boxShadow: "0 9px 0 rgba(0,20,100,.35)" }}>
          {c.pros.map((p) => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 30, fontWeight: 800 }}>
              <Check size={38} bg={i === 0 ? INK : BLUE} color={i === 0 ? YELLOW : "#fff"} />
              {p}
            </div>
          ))}
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

/* ---------- B8: قبل / بعد با برش مورب ---------- */
export type SplitBAProps = { headline: string[]; highlight: string[]; before: { n: string; label: string; desc: string }; after: { n: string; label: string; desc: string } };
export const SplitBA: React.FC<SplitBAProps> = ({ headline, highlight, before, after }) => (
  <AbsoluteFill style={{ background: BLUEBG, fontFamily: FONT, color: "#fff" }}>
    <AbsoluteFill style={{ backgroundImage: DOTS, backgroundSize: "38px 38px", opacity: 0.7 }} />
    <AbsoluteFill style={{ background: "linear-gradient(170deg,#2B3350 0%,#161B2E 100%)", clipPath: "polygon(0 0, 100% 0, 100% 640px, 0 760px)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 0 }} />
    <BrandBar right="BEFORE / AFTER" />
    <Fill top={170} gap={14}>
      <Title lines={headline} highlight={highlight} max={80} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.38} />
    </Fill>
    <div dir="rtl" style={{ position: "absolute", top: 450, left: SAFE.x, right: SAFE.x, height: 200, display: "flex", alignItems: "center", gap: 36 }}>
      <div style={{ flexShrink: 0 }}><Pill bg="#E5423A" size={34}>{before.label} ✗</Pill></div>
      <div style={{ lineHeight: 1.2 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 130, color: "#C5CCE6", textShadow: "0 6px 0 rgba(0,0,0,.3)" }}>{before.n}</div>
        <div style={{ fontSize: 31, fontWeight: 600, color: "#9AA6CF" }}>{before.desc}</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 540 - 62, top: 656, width: 124, height: 124, borderRadius: 124, background: YELLOW, border: "7px solid #fff", display: "grid", placeItems: "center", boxShadow: "0 10px 0 #B38F00", zIndex: 3 }}>
      <svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M5 13l7 7 7-7" /></svg>
    </div>
    <div dir="rtl" style={{ position: "absolute", top: 830, left: SAFE.x, right: SAFE.x, height: 330, display: "flex", flexDirection: "column", gap: 10 }}>
      <div><Pill bg={YELLOW} color={INK} size={34}>{after.label} ✓</Pill></div>
      <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 190, lineHeight: 1.15, color: "#fff", textShadow: SHADOW_3D_LIGHT }}>{after.n}</div>
      <div style={{ fontSize: 38, fontWeight: 800, color: "#DCE7FF" }}>{after.desc}</div>
    </div>
  </AbsoluteFill>
);

/* ---------- B12: کلاژ اپ‌ها (سه گوشی، روشن) ---------- */
export type AppsCollageProps = { headline: string[]; highlight: string[]; sub: string[]; model: string; question: string[]; answer: string[]; score: string };
const SideApps: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "#fff", padding: "86px 22px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18 }} dir="rtl">
    <div style={{ height: 70, borderRadius: 22, background: "linear-gradient(120deg,#2E7BFF,#0043D1)" }} />
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {(["chat", "image", "code", "mic", "film", "chart"] as GlyphKind[]).map((k, i) => (
        <div key={k} style={{ borderRadius: 22, background: "#F3F6FD", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <Tile c1={["#FF8A3D", "#7B5CFF", "#0057FF", "#12A36B", "#FF5C8A", "#22B8E6"][i]} c2={["#E5423A", "#4B2FD6", "#003BB3", "#0B7A50", "#D1316A", "#0B88B8"][i]} size={64} glyph={<Glyph kind={k} size={34} />} />
          <div style={{ width: 70, height: 10, borderRadius: 6, background: "#D5DCEE" }} />
        </div>
      ))}
    </div>
  </div>
);
const SideChart: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "#fff", padding: "86px 22px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 20 }} dir="rtl">
    <div style={{ width: 130, height: 16, borderRadius: 8, background: "#D5DCEE" }} />
    <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 96, color: BLUE, lineHeight: 1.1 }}>۹.۲</div>
    {[92, 86, 71, 64, 40].map((v, i) => (
      <div key={v} style={{ height: 40, borderRadius: 20, background: "#EEF2FB", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: `${v}%`, borderRadius: 20, background: i === 0 ? BLUE : "#9DB8F5" }} />
      </div>
    ))}
    <div style={{ flex: 1, borderRadius: 24, background: "#FFF6CF", display: "grid", placeItems: "center" }}><Sparkle size={70} /></div>
  </div>
);
export const AppsCollage: React.FC<AppsCollageProps> = ({ headline, highlight, sub, model, question, answer, score }) => {
  const cw = 440;
  const chH = 900;
  const pad = Math.round(cw * 0.028);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#F4F8FF 0%,#DCE9FF 100%)", fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: -200, right: -200, top: 760, height: 900, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 20%, #FFFFFF 0%, #E6EFFF 70%)" }} />
      <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700 }}>
        <span>Mobile App</span><span>@novakweb.fa · 2026</span>
      </div>
      <Fill top={170} gap={14}>
        <Title lines={headline} highlight={highlight} max={100} color={INK} lineHeight={1.4} />
        <FitText lines={sub} width={780} max={32} color="#4A5A85" align="center" />
      </Fill>
      <PhoneFrame w={330} h={690} style={{ position: "absolute", left: 40, top: 640, transform: "rotate(-7deg)" }}><SideApps /></PhoneFrame>
      <PhoneFrame w={330} h={690} style={{ position: "absolute", right: 40, top: 680, transform: "rotate(7deg)" }}><SideChart /></PhoneFrame>
      <PhoneFrame w={cw} h={chH} style={{ position: "absolute", left: (1080 - cw) / 2, top: 500 }}>
        <ChatScreen w={cw - pad * 2} h={chH - pad * 2} model={model} question={question} answer={answer} score={score} accent={BLUE} />
      </PhoneFrame>
    </AbsoluteFill>
  );
};

export { SHADOW_3D_DARK };
