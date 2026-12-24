import React from "react";
import { AbsoluteFill } from "remotion";
import { Person } from "../nx/Voxel2";
import { BLUE, BookmarkIcon, BrandBar, Check, Cross, FitText, FONT, DISPLAY_FONT, Glyph, GlyphKind, HANDLE, HeartIcon, INK, NovaMark, Pill, SAFE, SAFE_W, SendIcon, Sparkle, Tile, Title, SHADOW_3D_LIGHT, YELLOW, W } from "./kit";

/** Bold / dark / blue / red family — headline-driven layouts. */

const BLUEBG = "linear-gradient(165deg,#2272FF 0%,#0049E0 48%,#0A2A94 100%)";
const DOTS = "radial-gradient(rgba(255,255,255,.11) 2px, transparent 2.5px)";

const Backdrop: React.FC<{ bg: string; children: React.ReactNode; dots?: boolean }> = ({ bg, children, dots = true }) => (
  <AbsoluteFill style={{ background: bg, fontFamily: FONT, color: "#fff" }}>
    {dots && <AbsoluteFill style={{ backgroundImage: DOTS, backgroundSize: "38px 38px", opacity: 0.8 }} />}
    {children}
  </AbsoluteFill>
);

const Fill: React.FC<{ top?: number; bottom?: number; gap?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top = 190, bottom = SAFE.bottom, gap = 24, children, style }) => (
  <div style={{ position: "absolute", top, bottom, left: SAFE.x, right: SAFE.x, display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>
);

const ctr = (i: number, t: number) => `${["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶", "۰۷", "۰۸"][i - 1]}/${["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶", "۰۷", "۰۸"][t - 1]}`;

/* ---------- B1: خبر فوری با چیپ سه‌بعدی (قرمز + پنل شیشه‌ای) ---------- */
const AiChip: React.FC<{ size?: number }> = ({ size = 300 }) => {
  const pins = Array.from({ length: 6 }, (_, i) => i);
  const pin = (style: React.CSSProperties, k: string) => <div key={k} style={{ position: "absolute", background: "linear-gradient(#E8EDF8,#9AA7C6)", borderRadius: 6, ...style }} />;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {pins.map((i) => pin({ left: 36 + i * ((size - 92) / 5), top: -26, width: 20, height: 34 }, `t${i}`))}
      {pins.map((i) => pin({ left: 36 + i * ((size - 92) / 5), bottom: -26, width: 20, height: 34 }, `b${i}`))}
      {pins.map((i) => pin({ top: 36 + i * ((size - 92) / 5), left: -26, width: 34, height: 20 }, `l${i}`))}
      {pins.map((i) => pin({ top: 36 + i * ((size - 92) / 5), right: -26, width: 34, height: 20 }, `r${i}`))}
      <div style={{ position: "absolute", inset: 0, borderRadius: 60, background: "linear-gradient(150deg,#3C4F8F 0%,#18234A 55%,#0B101B 100%)", boxShadow: "0 16px 0 #05070B, 0 50px 70px rgba(60,0,0,.5), inset 0 0 0 3px rgba(255,255,255,.18)" }} />
      <div style={{ position: "absolute", inset: size * 0.2, borderRadius: 36, background: "linear-gradient(150deg,#2E7BFF,#0043D1)", boxShadow: "inset 0 0 0 4px rgba(255,255,255,.35), 0 8px 0 #002A80", display: "grid", placeItems: "center" }}>
        <span style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: size * 0.34, color: YELLOW, textShadow: "0 6px 0 rgba(0,0,0,.3)", lineHeight: 1 }}>AI</span>
      </div>
    </div>
  );
};

export type BoldNewsProps = { index: number; total: number; tag: string; headline: string[]; highlight: string[]; sub: string[]; cta: string };
export const BoldNews: React.FC<BoldNewsProps> = ({ index, total, tag, headline, highlight, sub, cta }) => (
  <Backdrop bg="radial-gradient(ellipse 90% 60% at 70% 18%, #FF7A62 0%, #E5423A 50%, #A81B16 100%)">
    <svg width="1080" height="1350" style={{ position: "absolute", inset: 0, opacity: 0.22 }} fill="none" stroke="#fff" strokeWidth="2">
      {[300, 420, 540, 660, 780].map((r) => (<circle key={r} cx="1000" cy="260" r={r} />))}
    </svg>
    <BrandBar right={ctr(index, total)} />
    <div style={{ position: "absolute", top: 190, left: SAFE.x, width: SAFE_W, height: 520, borderRadius: 64, background: "linear-gradient(160deg, rgba(255,255,255,.24), rgba(255,255,255,.08))", border: "2px solid rgba(255,255,255,.45)", display: "grid", placeItems: "center", boxShadow: "0 30px 60px rgba(90,0,0,.25)" }}>
      <AiChip />
      <div style={{ position: "absolute", top: 28, right: 30 }}><Pill bg={YELLOW} color={INK} size={28}>{tag}</Pill></div>
      <Sparkle size={56} style={{ position: "absolute", left: 60, top: 70 }} />
      <Sparkle size={34} color="#fff" style={{ position: "absolute", left: 130, bottom: 90 }} />
    </div>
    <Fill top={750} gap={22}>
      <Title lines={headline} highlight={highlight} variant="outline" max={104} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <FitText lines={sub} width={820} max={34} color="#FFE9E6" align="center" style={{ alignSelf: "center" }} />
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "center" }}><Pill bg="#fff" color="#A81B16" size={30}>{cta}</Pill></div>
    </Fill>
  </Backdrop>
);

/* ---------- B2: هیرو تایپوگرافی مشکی با مسکات نوا ---------- */
export type BlackHeroProps = { tag: string; headline: string[]; highlight: string[]; sub: string[]; cta: string };
export const BlackHero: React.FC<BlackHeroProps> = ({ tag, headline, highlight, sub, cta }) => (
  <Backdrop bg="radial-gradient(ellipse 70% 45% at 25% 88%, #0A3FB8 0%, #070B18 55%, #020306 100%)" dots={false}>
    <BrandBar right="NOVAKWEB LAB" />
    <Fill top={190} gap={20}>
      <div style={{ display: "flex", justifyContent: "flex-end" }}><Pill bg="transparent" color={YELLOW} size={28} border={`2.5px solid ${YELLOW}`}>{tag}</Pill></div>
      <Title lines={headline} highlight={highlight} variant="outline" max={118} color="#fff" align="start" shadow={SHADOW_3D_LIGHT} lineHeight={1.34} />
    </Fill>
    <Person u={15} kind="man" pose="wave" plate="#FFD43B" edge="#003BB3" style={{ position: "absolute", left: 20, top: 770 }} />
    <div style={{ position: "absolute", right: SAFE.x, top: 800, width: 470, display: "flex", flexDirection: "column", gap: 28, alignItems: "flex-end" }}>
      <FitText lines={sub} width={470} max={38} color="#C9D4F5" align="start" lineHeight={1.75} />
      <Pill bg={BLUE} color={YELLOW} size={32} style={{ boxShadow: "0 7px 0 #002A80" }}>{cta}</Pill>
    </div>
  </Backdrop>
);

/* ---------- B3: بنتو کارت‌ها روی آبی ---------- */
export type BlueBentoProps = { index: number; total: number; headline: string[]; highlight: string[]; cards: { name: string; desc: string; kind: GlyphKind; c1: string; c2: string; tag: string }[]; cta: string };
export const BlueBento: React.FC<BlueBentoProps> = ({ index, total, headline, highlight, cards, cta }) => (
  <Backdrop bg={BLUEBG}>
    <BrandBar right={ctr(index, total)} />
    <Fill top={186} gap={22}>
      <Title lines={headline} highlight={highlight} max={96} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 22, marginTop: 8 }}>
        {cards.map((c, i) => (
          <div key={c.name} dir="rtl" style={{ borderRadius: 48, background: i === 3 ? YELLOW : "#fff", color: INK, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 12px 0 rgba(0,20,100,.35)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Tile c1={c.c1} c2={c.c2} size={96} glyph={<Glyph kind={c.kind} size={50} />} />
              <Pill bg={i === 3 ? INK : "#E8F0FF"} color={i === 3 ? YELLOW : BLUE} size={24}>{c.tag}</Pill>
            </div>
            <div style={{ lineHeight: 1.5 }}>
              <div dir="ltr" style={{ fontSize: 44, fontWeight: 800, textAlign: "right" }}>{c.name}</div>
              <div style={{ fontSize: 28, fontWeight: 500, opacity: 0.7 }}>{c.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}><Pill bg="#fff" color={BLUE} size={30}>{cta}</Pill></div>
    </Fill>
  </Backdrop>
);

/* ---------- B4: پلن‌ها و قیمت (بلیت‌های آبی) ---------- */
export type BluePricingProps = { index: number; total: number; headline: string[]; highlight: string[]; plans: { name: string; price: string; unit: string; feats: string[]; hot?: boolean }[] };
export const BluePricing: React.FC<BluePricingProps> = ({ index, total, headline, highlight, plans }) => (
  <Backdrop bg="#0B4FE0">
    <BrandBar right={ctr(index, total)} />
    <Fill top={186} gap={22}>
      <Title lines={headline} highlight={highlight} max={96} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 24, marginTop: 8 }}>
        {plans.map((p) => (
          <div key={p.name} dir="rtl" style={{ flex: 1, position: "relative", borderRadius: 44, background: p.hot ? YELLOW : "#fff", color: INK, display: "flex", alignItems: "center", padding: "0 56px", gap: 30, boxShadow: p.hot ? "0 12px 0 #B38F00" : "0 12px 0 rgba(0,20,100,.35)" }}>
            <div style={{ position: "absolute", right: -24, top: "50%", marginTop: -24, width: 48, height: 48, borderRadius: 48, background: "#0B4FE0" }} />
            <div style={{ position: "absolute", left: -24, top: "50%", marginTop: -24, width: 48, height: 48, borderRadius: 48, background: "#0B4FE0" }} />
            <div style={{ lineHeight: 1.45, flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 44, fontWeight: 800 }}>{p.name}</span>
                {p.hot && <Pill bg={INK} color={YELLOW} size={22}>پیشنهاد من</Pill>}
              </div>
              {p.feats.map((f) => (<div key={f} style={{ fontSize: 27, fontWeight: 600, opacity: 0.75 }}>✓ {f}</div>))}
            </div>
            <div style={{ borderRight: `3px dashed ${INK}55`, paddingRight: 36, textAlign: "center", lineHeight: 1.1 }}>
              <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 112, color: p.hot ? INK : BLUE, textShadow: "0 5px 0 rgba(0,0,0,.14)" }}>{p.price}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{p.unit}</div>
            </div>
          </div>
        ))}
      </div>
    </Fill>
  </Backdrop>
);

/* ---------- B9: باور غلط / واقعیت ---------- */
export type MythFactProps = { index: number; total: number; headline: string[]; highlight: string[]; myth: string[]; fact: string[] };
export const MythFact: React.FC<MythFactProps> = ({ index, total, headline, highlight, myth, fact }) => (
  <Backdrop bg="linear-gradient(170deg,#0B101B 0%,#111C3D 60%,#0B2A7A 100%)">
    <BrandBar right={ctr(index, total)} />
    <Fill top={190} gap={26}>
      <Title lines={headline} highlight={highlight} variant="outline" max={100} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div dir="rtl" style={{ flex: 1, minHeight: 0, borderRadius: 48, background: "linear-gradient(150deg,#FF6A5E,#D6342B)", padding: "0 44px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, boxShadow: "0 12px 0 #7E1410", marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Cross size={64} bg="#7E1410" /><span style={{ fontSize: 38, fontWeight: 800 }}>باور غلط</span></div>
        {myth.map((l) => (<div key={l} style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.5, textDecoration: "line-through", textDecorationThickness: 4, opacity: 0.92 }}>{l}</div>))}
      </div>
      <div dir="rtl" style={{ flex: 1.1, minHeight: 0, borderRadius: 48, background: "#fff", color: INK, padding: "0 44px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, boxShadow: "0 12px 0 #0035A8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Check size={64} bg="#12A36B" /><span style={{ fontSize: 38, fontWeight: 800, color: "#12A36B" }}>واقعیت</span></div>
        {fact.map((l) => (<div key={l} style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.5 }}>{l}</div>))}
      </div>
    </Fill>
  </Backdrop>
);

/* ---------- B10: سؤال بزرگ سه‌بعدی روی نارنجی ---------- */
export type BigQuestionProps = { headline: string[]; highlight: string[]; chips: string[]; cta: string };
const extrude = (color: string, n: number) => Array.from({ length: n }, (_, i) => `${i * 0.7}px ${i * 1.3}px 0 ${color}`).join(", ");
export const BigQuestion: React.FC<BigQuestionProps> = ({ headline, highlight, chips, cta }) => (
  <Backdrop bg="radial-gradient(ellipse 80% 55% at 50% 30%, #FFB347 0%, #FF8A1F 45%, #F0600A 100%)">
    <BrandBar right="NOVAKWEB.FA" />
    <div dir="ltr" style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 660, lineHeight: 1.05, color: BLUE, textShadow: `${extrude("#00298A", 34)}, 40px 80px 60px rgba(120,40,0,.45)` }}>؟</div>
    <Sparkle size={70} style={{ position: "absolute", left: 120, top: 330 }} />
    <Sparkle size={44} color="#fff" style={{ position: "absolute", right: 130, top: 250 }} />
    <Fill top={760} gap={26}>
      <Title lines={headline} highlight={highlight} variant="outline" max={104} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div dir="rtl" style={{ display: "flex", justifyContent: "center", gap: 18 }}>
        {chips.map((c, i) => (<Pill key={c} bg={i === 2 ? INK : "#fff"} color={i === 2 ? YELLOW : INK} size={32} style={{ boxShadow: "0 6px 0 rgba(120,40,0,.4)" }}>{c}</Pill>))}
      </div>
      <div style={{ marginTop: "auto", textAlign: "center", fontSize: 32, fontWeight: 800 }}>{cta}</div>
    </Fill>
  </Backdrop>
);

/* ---------- B11: ترمینال و دستورهای گام‌به‌گام ---------- */
export type TerminalProps = { index: number; total: number; headline: string[]; highlight: string[]; steps: { note: string; cmd: string }[]; cta: string };
export const TerminalSteps: React.FC<TerminalProps> = ({ index, total, headline, highlight, steps, cta }) => (
  <Backdrop bg="radial-gradient(ellipse 80% 50% at 80% 10%, #123A9C 0%, #070B14 60%, #04060C 100%)">
    <BrandBar right={ctr(index, total)} />
    <Fill top={186} gap={24}>
      <Title lines={headline} highlight={highlight} max={100} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div style={{ flex: 1, minHeight: 0, borderRadius: 36, background: "#0C1222", border: "2px solid #26325C", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 30px 60px rgba(0,0,0,.5)", marginTop: 6 }}>
        <div dir="ltr" style={{ height: 66, flexShrink: 0, display: "flex", alignItems: "center", gap: 12, padding: "0 26px", background: "#151D38", color: "#8FA0D6", fontSize: 24, fontWeight: 600 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (<span key={c} style={{ width: 18, height: 18, borderRadius: 18, background: c }} />))}
          <span style={{ marginLeft: 16 }}>terminal — zsh</span>
        </div>
        <div style={{ flex: 1, padding: "0 34px", display: "flex", flexDirection: "column", justifyContent: "space-around" }}>
          {steps.map((s, i) => (
            <div key={s.cmd} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 31, fontWeight: 700, color: "#B7C4F0" }}>
                <span style={{ width: 46, height: 46, borderRadius: 46, background: BLUE, color: YELLOW, display: "grid", placeItems: "center", fontSize: 26, fontWeight: 800 }}>{["۱", "۲", "۳"][i]}</span>
                {s.note}
              </div>
              <div dir="ltr" style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace", fontSize: 31, fontWeight: 700, color: "#7CF0A5", background: "#070B16", border: "2px solid #1D2850", borderRadius: 18, padding: "16px 24px", whiteSpace: "nowrap" }}>
                <span style={{ color: YELLOW }}>$ </span>{s.cmd}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}><Pill bg={BLUE} color={YELLOW} size={30} style={{ boxShadow: "0 7px 0 #002A80" }}>{cta}</Pill></div>
    </Fill>
  </Backdrop>
);

/* ---------- B13: فهرست ۹ تایی روی آبی ---------- */
export type BlueIndexProps = { headline: string[]; highlight: string[]; items: { name: string; kind: GlyphKind; c1: string; c2: string }[]; cta: string };
export const BlueIndex: React.FC<BlueIndexProps> = ({ headline, highlight, items, cta }) => (
  <Backdrop bg={BLUEBG}>
    <BrandBar right="COVER · 09" />
    <Fill top={186} gap={22}>
      <Title lines={headline} highlight={highlight} max={104} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "repeat(3,1fr)", gap: 18, marginTop: 8 }}>
        {items.map((it, i) => (
          <div key={it.name} dir="rtl" style={{ borderRadius: 36, background: i === 0 ? YELLOW : "#fff", color: INK, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 9px 0 rgba(0,20,100,.35)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Tile c1={it.c1} c2={it.c2} size={78} glyph={<Glyph kind={it.kind} size={42} />} />
              <span style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 64, color: i === 0 ? INK : BLUE, lineHeight: 1 }}>{["۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"][i]}</span>
            </div>
            <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.4 }}>{it.name}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}><Pill bg="#fff" color={BLUE} size={30}>{cta}</Pill></div>
    </Fill>
  </Backdrop>
);

/* ---------- B14: اسلاید پایانی مشکی ---------- */
export type OutroBlackProps = { headline: string[]; highlight: string[]; sub: string[] };
export const OutroBlack: React.FC<OutroBlackProps> = ({ headline, highlight, sub }) => (
  <Backdrop bg="radial-gradient(ellipse 70% 40% at 50% 95%, #0A3FB8 0%, #05070C 60%, #000 100%)" dots={false}>
    <div style={{ position: "absolute", inset: 56, borderRadius: 120, border: "2.5px solid rgba(255,255,255,.22)" }} />
    <Fill top={200} bottom={170} gap={36} style={{ alignItems: "center", justifyContent: "center" }}>
      <NovaMark size={150} />
      <Title lines={headline} highlight={highlight} variant="outline" max={104} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.45} />
      <FitText lines={sub} width={760} max={34} color="#AEBBE6" align="center" />
      <div style={{ display: "flex", gap: 30, marginTop: 10 }}>
        {[<BookmarkIcon key="a" size={50} color="#fff" />, <HeartIcon key="b" size={52} />, <SendIcon key="c" size={52} />].map((ic, i) => (
          <div key={i} style={{ width: 120, height: 120, borderRadius: 120, background: i === 1 ? BLUE : "rgba(255,255,255,.1)", border: "2px solid rgba(255,255,255,.28)", display: "grid", placeItems: "center" }}>{ic}</div>
        ))}
      </div>
    </Fill>
    <div dir="ltr" style={{ position: "absolute", bottom: 100, left: 0, right: 0, textAlign: "center", fontSize: 34, fontWeight: 800, color: "#fff" }}>@{HANDLE}</div>
  </Backdrop>
);

/* ---------- B15: نظرسنجی الف یا ب ---------- */
export type PollProps = { headline: string[]; highlight: string[]; a: string[]; b: string[]; cta: string };
export const PollVS: React.FC<PollProps> = ({ headline, highlight, a, b, cta }) => (
  <Backdrop bg="#0B101B" dots={false}>
    {[0, 1].map((k) => (
      <div key={k} style={{ position: "absolute", left: 0, right: 0, [k ? "bottom" : "top"]: 0, height: 40, background: `repeating-linear-gradient(45deg, ${YELLOW} 0 36px, #0B101B 36px 72px)` }} />
    ))}
    <Fill top={90} bottom={90} gap={24} style={{ justifyContent: "center" }}>
      <Title lines={headline} highlight={highlight} max={108} color="#fff" shadow={SHADOW_3D_LIGHT} lineHeight={1.4} />
      <div dir="rtl" style={{ flex: 1, minHeight: 0, borderRadius: 52, background: "linear-gradient(150deg,#2E7BFF,#0043D1)", display: "flex", alignItems: "center", gap: 30, padding: "0 44px", boxShadow: "0 12px 0 #002A80", marginTop: 8 }}>
        <span style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 150, color: YELLOW, textShadow: "0 6px 0 rgba(0,0,0,.3)" }}>الف</span>
        <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.55 }}>{a.map((l) => (<div key={l}>{l}</div>))}</div>
      </div>
      <div style={{ alignSelf: "center", width: 120, height: 120, borderRadius: 120, background: "#E5423A", border: "6px solid #fff", display: "grid", placeItems: "center", fontSize: 46, fontWeight: 800, marginTop: -62, marginBottom: -62, zIndex: 2, boxShadow: "0 8px 0 #7E1410" }} dir="ltr">VS</div>
      <div dir="rtl" style={{ flex: 1, minHeight: 0, borderRadius: 52, background: YELLOW, color: INK, display: "flex", alignItems: "center", gap: 30, padding: "0 44px", boxShadow: "0 12px 0 #B38F00" }}>
        <span style={{ fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 150, color: INK, textShadow: "0 6px 0 rgba(0,0,0,.18)" }}>ب</span>
        <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.55 }}>{b.map((l) => (<div key={l}>{l}</div>))}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}><Pill bg="#fff" color={INK} size={32}>{cta}</Pill></div>
    </Fill>
  </Backdrop>
);

/* ---------- B16: تیرلیست ---------- */
export type TierProps = { index: number; total: number; headline: string[]; highlight: string[]; tiers: { label: string; color: string; ink?: string; items: string[] }[] };
export const TierList: React.FC<TierProps> = ({ index, total, headline, highlight, tiers }) => (
  <Backdrop bg="linear-gradient(170deg,#FFF3DC 0%,#FFE3B0 100%)" dots={false}>
    <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "center", color: INK, fontSize: 28, fontWeight: 700 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}><NovaMark size={52} />{HANDLE}</div>
      <div>{ctr(index, total)}</div>
    </div>
    <Fill top={186} gap={22}>
      <Title lines={headline} highlight={highlight} max={96} color={INK} lineHeight={1.4} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
        {tiers.map((t) => (
          <div key={t.label} dir="rtl" style={{ flex: 1, display: "flex", borderRadius: 34, overflow: "hidden", border: `3px solid ${INK}`, background: "#fff", color: INK, boxShadow: "0 8px 0 rgba(11,16,27,.2)" }}>
            <div style={{ width: 170, background: t.color, color: t.ink ?? "#fff", display: "grid", placeItems: "center", fontFamily: DISPLAY_FONT, fontWeight: 700, fontSize: 130, textShadow: "0 5px 0 rgba(0,0,0,.2)", borderLeft: `3px solid ${INK}` }}>{t.label}</div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, padding: "0 24px", flexWrap: "wrap", alignContent: "center" }}>
              {t.items.map((it) => (<span dir="ltr" key={it} style={{ fontSize: 30, fontWeight: 800, border: `2.5px solid ${INK}`, borderRadius: 18, padding: "6px 22px", background: "#F4F7FF" }}>{it}</span>))}
            </div>
          </div>
        ))}
      </div>
    </Fill>
  </Backdrop>
);

export { W };
