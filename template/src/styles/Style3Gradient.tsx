import React from "react";
import { AbsoluteFill } from "remotion";
import { ChatScreen, FitText, FONT, HANDLE, NovaMark, PhoneFrame, pad2, SAFE, SAFE_W, SHADOW_3D_LIGHT, Title, W, YELLOW } from "./shared";

/** STYLE 3 — Bold deep-blue gradient + phone mockup + white rounded step cards. */

const BG = "linear-gradient(165deg, #3C78FF 0%, #1048E0 38%, #0A2FB3 72%, #061D7A 100%)";
const CYAN = "#37F2FF";

const Backdrop: React.FC<{ circle?: { left: number; top: number; size: number } }> = ({ circle }) => (
  <>
    <AbsoluteFill style={{ background: BG }} />
    {circle && (
      <div style={{ position: "absolute", left: circle.left, top: circle.top, width: circle.size, height: circle.size, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #2F7BFF, #1B56F0 70%)", opacity: 0.85 }} />
    )}
    {/* faint diagonal sheen */}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 35%)" }} />
  </>
);

const TopBar: React.FC<{ right: string }> = ({ right }) => (
  <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <NovaMark size={62} bg="#fff" fg="#0A2FB3" star="#0057FF" />
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>
        <div>novakweb.fa</div>
        <div style={{ fontSize: 22, fontWeight: 400, opacity: 0.85 }}>@{HANDLE}</div>
      </div>
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, opacity: 0.95 }}>{right}</div>
  </div>
);

const Pill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    dir="rtl"
    style={{
      position: "absolute",
      background: "#fff",
      color: "#0A2FB3",
      borderRadius: 28,
      padding: "14px 28px",
      fontSize: 32,
      fontWeight: 800,
      boxShadow: "0 14px 30px rgba(3,15,90,.35)",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

export type Style3CoverProps = {
  index: number;
  total: number;
  headline: string[];
  highlight: string[];
  chips: string[];
  model: string;
  question: string[];
  answer: string[];
  score: string;
};

export const Style3Cover: React.FC<Style3CoverProps> = ({ index, total, headline, highlight, chips, model, question, answer, score }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <Backdrop circle={{ left: 150, top: 520, size: 840 }} />
    <TopBar right={`${pad2(index)}/${pad2(total)}`} />
    <div style={{ position: "absolute", top: 196, left: SAFE.x, width: SAFE_W }}>
      <Title lines={headline} highlight={highlight} variant="outline" color="#fff" max={104} shadow={SHADOW_3D_LIGHT} lineHeight={1.38} align="start" />
    </div>

    <PhoneFrame w={520} h={900} style={{ position: "absolute", left: (W - 520) / 2, top: 600, transform: "rotate(-5deg)" }}>
      <ChatScreen w={520 * 0.944} h={900 - 30} scoreInline model={model} question={question} answer={answer} score={score} scoreLabel="امتیاز" />
    </PhoneFrame>

    <Pill style={{ right: SAFE.x - 12, top: 640, transform: "rotate(4deg)" }}>{chips[0]}</Pill>
    <Pill style={{ left: SAFE.x - 12, top: 820, transform: "rotate(-4deg)", background: YELLOW, color: "#0B101B" }}>{chips[1]}</Pill>
    <Pill style={{ right: SAFE.x - 12, top: 1010, transform: "rotate(3deg)", background: CYAN, color: "#05206B" }}>{chips[2]}</Pill>
  </AbsoluteFill>
);

export type Style3SlideProps = {
  index: number;
  total: number;
  title: string[];
  highlight: string[];
  steps: string[][];
  model: string;
  question: string[];
  answer: string[];
  score: string;
};

export const Style3Slide: React.FC<Style3SlideProps> = ({ index, total, title, highlight, steps, model, question, answer, score }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <Backdrop circle={{ left: -260, top: 700, size: 780 }} />
    <TopBar right={`${pad2(index)}/${pad2(total)}`} />
    <div style={{ position: "absolute", top: 190, left: SAFE.x, width: SAFE_W }}>
      <Title lines={title} highlight={highlight} variant="outline" color="#fff" max={104} shadow={SHADOW_3D_LIGHT} lineHeight={1.38} align="start" />
    </div>

    <PhoneFrame w={440} h={780} style={{ position: "absolute", left: 44, top: 400, transform: "rotate(-4deg)" }}>
      <ChatScreen w={440 * 0.944} h={780 - 26} model={model} question={question} answer={answer} score={score} scoreLabel="امتیاز" />
    </PhoneFrame>

    <div style={{ position: "absolute", right: SAFE.x - 20, width: 500, top: 410, display: "flex", flexDirection: "column", gap: 26 }}>
      {steps.map((lines, i) => (
        <div
          key={i}
          dir="rtl"
          style={{
            position: "relative",
            height: 250,
            borderRadius: 40,
            background: i === 1 ? "linear-gradient(135deg,#2E7BFF,#1655F0)" : "#fff",
            border: i === 1 ? "3px solid rgba(255,255,255,.55)" : "none",
            boxShadow: "0 18px 34px rgba(3,15,90,.35)",
            padding: "26px 34px 26px 28px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <div style={{ width: 52, height: 52, borderRadius: 18, background: i === 1 ? YELLOW : "#0057FF", color: i === 1 ? "#0B101B" : "#fff", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800 }}>
            {i + 1}
          </div>
          <FitText lines={lines} width={430} max={32} color={i === 1 ? "#fff" : "#0B101B"} weight={700} lineHeight={1.6} />
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
