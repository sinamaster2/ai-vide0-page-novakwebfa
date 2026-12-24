import React from "react";
import { AbsoluteFill } from "remotion";
import { ChatProps, ChatScreen, FONT, PhoneFrame, SAFE, SAFE_W, Title, W } from "./shared";

/** STYLE 5 — Two clean mockups on a modern stand: tool vs tool, or before / after. */

const SKY = "linear-gradient(180deg, #8ECCFF 0%, #BFE2FF 22%, #EAF5FF 42%, #F3F5F7 60%, #E7EAEE 100%)";

const Stage: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: SKY }} />
    {/* soft pale "rock" dunes */}
    <svg width="1080" height="1350" viewBox="0 0 1080 1350" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="dune1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D5DAE0" />
        </linearGradient>
        <linearGradient id="dune2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F6F8" />
          <stop offset="1" stopColor="#C4CAD2" />
        </linearGradient>
      </defs>
      <path d="M0 1010 C 220 930, 420 990, 600 940 S 940 900, 1080 960 L1080 1350 L0 1350 Z" fill="url(#dune2)" />
      <path d="M0 1120 C 260 1040, 480 1110, 700 1070 S 980 1060, 1080 1090 L1080 1350 L0 1350 Z" fill="url(#dune1)" />
    </svg>
  </>
);

const TopPills: React.FC<{ left: string; mid: string; right: string }> = ({ left, mid, right }) => {
  const pill: React.CSSProperties = {
    height: 68,
    borderRadius: 18,
    background: "linear-gradient(180deg,#fff,#EAF4FF)",
    boxShadow: "0 8px 20px rgba(60,120,200,.22), inset 0 0 0 2px rgba(255,255,255,.9)",
    display: "grid",
    placeItems: "center",
    fontSize: 28,
    fontWeight: 700,
    color: "#0B101B",
  };
  return (
    <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", gap: 10 }}>
      <div style={{ ...pill, padding: "0 30px" }}>{left}</div>
      <div style={{ ...pill, flex: 1 }}>{mid}</div>
      <div style={{ ...pill, padding: "0 30px" }}>{right}</div>
    </div>
  );
};

type Side = { label: string; chat: Omit<ChatProps, "w" | "h"> };

const Duo: React.FC<{ a: Side; b: Side; verdict: [string, string]; phoneTop: number; badge: string }> = ({ a, b, verdict, phoneTop, badge }) => {
  const pw = 400;
  const ph = 640;
  const Phone: React.FC<{ side: Side; left: number; top: number; accent: string; note: string }> = ({ side, left, top, accent, note }) => (
    <>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          left: left + (pw - 340) / 2,
          top: top - 78,
          width: 340,
          height: 58,
          borderRadius: 18,
          background: accent,
          color: "#fff",
          display: "grid",
          placeItems: "center",
          fontSize: 30,
          fontWeight: 800,
          boxShadow: "0 8px 18px rgba(0,60,160,.28)",
        }}
      >
        {side.label}
      </div>
      <PhoneFrame w={pw} h={ph} style={{ position: "absolute", left, top }} bezel="linear-gradient(150deg,#E9EDF3 0%,#9AA3B0 50%,#E3E8EF 100%)">
        <ChatScreen w={pw * 0.944} h={ph - 24} scale={1.1} {...side.chat} accent={accent} />
      </PhoneFrame>
      {/* stand */}
      <div style={{ position: "absolute", left: left - 14, top: top + ph - 20, width: pw + 28, height: 70, borderRadius: 26, background: "linear-gradient(180deg,#FFFFFF,#DDE3EA)", boxShadow: "0 24px 30px rgba(40,60,90,.28), inset 0 -6px 0 #C9D0D9", display: "grid", placeItems: "end center", paddingBottom: 10, boxSizing: "border-box" }}>
        <span dir="rtl" style={{ fontSize: 27, fontWeight: 800, color: "#1B2A45" }}>{note}</span>
      </div>
      <div style={{ position: "absolute", left: left + 30, top: top + ph + 24, width: pw - 60, height: 26, borderRadius: 14, background: "rgba(70,80,100,.22)", filter: "blur(10px)" }} />
    </>
  );
  const gap = 36;
  const left1 = (W - (pw * 2 + gap)) / 2;
  return (
    <>
      <Phone side={a} left={left1} top={phoneTop + 60} accent="#0057FF" note={verdict[0]} />
      <Phone side={b} left={left1 + pw + gap} top={phoneTop} accent="#0B101B" note={verdict[1]} />
      <div style={{ position: "absolute", left: W / 2 - 52, top: phoneTop + 300, width: 104, height: 104, borderRadius: "50%", background: "#FFD400", color: "#0B101B", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 800, border: "6px solid #fff", boxShadow: "0 14px 28px rgba(0,40,120,.3)", zIndex: 5 }} dir="ltr">
        {badge}
      </div>
    </>
  );
};

export type Style5Props = {
  pills: [string, string, string];
  headline: string[];
  highlight: string[];
  a: Side;
  b: Side;
  badge: string;
  verdict: [string, string];
};

const Style5: React.FC<Style5Props & { titleMax: number; phoneTop: number }> = ({ pills, headline, highlight, a, b, badge, verdict, titleMax, phoneTop }) => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <Stage />
    <TopPills left={pills[0]} mid={pills[1]} right={pills[2]} />
    <div style={{ position: "absolute", top: 176, left: SAFE.x, width: SAFE_W }}>
      <Title lines={headline} highlight={highlight} max={titleMax} lineHeight={1.3} />
    </div>
    <Duo a={a} b={b} verdict={verdict} phoneTop={phoneTop} badge={badge} />
  </AbsoluteFill>
);

export const Style5Cover: React.FC<Style5Props> = (p) => <Style5 {...p} titleMax={90} phoneTop={505} />;
export const Style5Slide: React.FC<Style5Props> = (p) => <Style5 {...p} titleMax={86} phoneTop={505} />;
