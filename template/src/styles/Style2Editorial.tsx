import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ArrowCircle,
  BookmarkIcon,
  ChatScreen,
  FitText,
  FONT,
  HANDLE,
  pad2,
  SAFE,
  SAFE_W,
  Title,
  W,
} from "./shared";

/** STYLE 2 — Editorial minimal: cream paper, fine grid, thin frame, screenshot/prompt box, 01/06 counter + Save. */

const PAPER = "#FCF1EA";
const INK2 = "#3F3631";
const AMBER = "#E7A23B";
const GRID = "rgba(214,160,120,0.22)";

const Paper: React.FC<{ children: React.ReactNode; index: number; total: number }> = ({ children, index, total }) => {
  const cols = Array.from({ length: 8 }, (_, i) => i);
  const rows = Array.from({ length: 11 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: FONT, color: INK2 }}>
      {cols.map((i) => (
        <div key={`c${i}`} style={{ position: "absolute", top: 0, bottom: 0, left: i * 135 + 0, width: 2, background: GRID }} />
      ))}
      {rows.map((i) => (
        <div key={`r${i}`} style={{ position: "absolute", left: 0, right: 0, top: i * 135 + 20, height: 2, background: GRID }} />
      ))}
      {/* thin outline frame */}
      <div style={{ position: "absolute", inset: 36, border: "2px solid rgba(63,54,49,.28)", borderRadius: 30 }} />

      {/* top bar */}
      <div dir="ltr" style={{ position: "absolute", top: SAFE.top, left: SAFE.x, right: SAFE.x, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontSize: 28, lineHeight: 1.4, fontWeight: 400 }}>
          <div>instagram</div>
          <div style={{ fontWeight: 800 }}>@{HANDLE}</div>
          <div>2026</div>
        </div>
        <ArrowCircle size={70} color={INK2} />
      </div>

      {children}

      {/* footer: slide counter + save */}
      <div dir="ltr" style={{ position: "absolute", left: SAFE.x, right: SAFE.x, bottom: SAFE.bottom, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ border: `2.5px solid ${INK2}`, borderRadius: 999, padding: "6px 30px", fontSize: 30, fontWeight: 700, background: PAPER }}>
          {pad2(index)}/{pad2(total)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 42, fontWeight: 800 }}>
          <BookmarkIcon size={38} color={INK2} />
          save
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Amber rounded frame holding a "screenshot". */
const ShotBox: React.FC<{ top: number; height: number; children: React.ReactNode }> = ({ top, height, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 112,
      width: W - 224,
      height,
      border: `4px solid ${AMBER}`,
      borderRadius: 46,
      boxSizing: "border-box",
      padding: 18,
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: 28, overflow: "hidden", border: `2.5px solid ${INK2}`, background: "#fff", boxSizing: "border-box", position: "relative" }}>
      {children}
    </div>
  </div>
);

export type Style2CoverProps = {
  index: number;
  total: number;
  headline: string[];
  highlight: string[];
  body: string[];
  board: { name: string; value: number; label: string }[];
};

export const Style2Cover: React.FC<Style2CoverProps> = ({ index, total, headline, highlight, body, board }) => (
  <Paper index={index} total={total}>
    <div style={{ position: "absolute", top: 214, left: SAFE.x, width: SAFE_W }}>
      <Title lines={headline} highlight={highlight} max={100} color={INK2} lineHeight={1.34} />
      <div style={{ width: SAFE_W - 60, height: 3, background: AMBER, margin: "18px auto 0" }} />
    </div>
    <FitText lines={body} width={800} max={38} color={INK2} align="center" style={{ position: "absolute", top: 548, left: 0, right: 0, alignItems: "center" }} lineHeight={1.75} />
    <ShotBox top={760} height={410}>
      {/* leaderboard screenshot */}
      <div dir="rtl" style={{ padding: "26px 34px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, fontWeight: 700, color: "#6B7690" }}>
          <span>جدول امتیاز تست‌ها</span>
          <span dir="ltr">novakweb.fa / lab</span>
        </div>
        {board.map((b, i) => (
          <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span dir="ltr" style={{ width: 150, fontSize: 28, fontWeight: 800, color: INK2, textAlign: "right" }}>{b.name}</span>
            <div style={{ flex: 1, height: 32, borderRadius: 16, background: "#EEF1F8", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: `${b.value}%`, borderRadius: 16, background: i === 0 ? "#0057FF" : "#9DB8F5" }} />
            </div>
            <span dir="ltr" style={{ width: 70, fontSize: 28, fontWeight: 800, color: i === 0 ? "#0057FF" : "#6B7690" }}>{b.label}</span>
          </div>
        ))}
      </div>
    </ShotBox>
  </Paper>
);

export type Style2SlideProps = {
  index: number;
  total: number;
  headline: string[];
  highlight: string[];
  body: string[];
  model: string;
  question: string[];
  answer: string[];
  score: string;
};

export const Style2Slide: React.FC<Style2SlideProps> = ({ index, total, headline, highlight, body, model, question, answer, score }) => (
  <Paper index={index} total={total}>
    <div style={{ position: "absolute", top: 236, left: SAFE.x, width: SAFE_W }}>
      <Title lines={headline} highlight={highlight} max={92} color={INK2} lineHeight={1.34} />
      <div style={{ width: SAFE_W - 60, height: 3, background: AMBER, margin: "14px auto 0" }} />
    </div>
    <FitText lines={body} width={800} max={36} color={INK2} align="center" style={{ position: "absolute", top: 470, left: 0, right: 0, alignItems: "center" }} lineHeight={1.75} />
    <ShotBox top={650} height={520}>
      <ChatScreen flat scale={1.2} w={W - 224 - 36 - 5} h={520 - 36 - 5} model={model} question={question} answer={answer} score={score} scoreLabel="نمره" accent="#0057FF" tint="#F6F1EC" />
    </ShotBox>
  </Paper>
);
