import React from "react";
import { shade } from "./kit";

type Pt = [number, number];
type Pose = { head: Pt; chest: Pt; hips: Pt; armL: Pt[]; armR: Pt[]; legL: Pt[]; legR: Pt[] };

export const CLAY_POSES: Record<string, Pose> = {
  pull: { head: [200, 100], chest: [200, 205], hips: [200, 320], armL: [[190, 205], [120, 235], [48, 232]], armR: [[210, 205], [280, 235], [352, 232]], legL: [[185, 320], [130, 410], [92, 488]], legR: [[215, 320], [270, 410], [310, 488]] },
  push: { head: [158, 112], chest: [178, 208], hips: [128, 330], armL: [[182, 205], [252, 218], [318, 232]], armR: [[196, 212], [262, 230], [326, 248]], legL: [[122, 330], [86, 420], [58, 492]], legR: [[136, 330], [190, 420], [236, 492]] },
  cheer: { head: [200, 112], chest: [200, 207], hips: [200, 325], armL: [[184, 205], [128, 152], [104, 74]], armR: [[216, 205], [272, 152], [296, 74]], legL: [[185, 325], [170, 420], [162, 492]], legR: [[215, 325], [230, 420], [238, 492]] },
  think: { head: [205, 108], chest: [200, 205], hips: [200, 325], armL: [[184, 208], [150, 280], [190, 190]], armR: [[216, 208], [262, 280], [300, 330]], legL: [[185, 325], [170, 420], [160, 492]], legR: [[215, 325], [230, 420], [244, 492]] },
};

const d = (p: Pt[]) => "M" + p.map((q) => q.join(" ")).join(" L");

/** Soft 3D "clay" figure (SVG gradients + highlight strokes). viewBox 400x520. */
export const Clay: React.FC<{ pose?: keyof typeof CLAY_POSES; color: string; width?: number; uid?: string; style?: React.CSSProperties }> = ({ pose = "cheer", color, width = 400, uid = "c", style }) => {
  const p = CLAY_POSES[pose];
  const dark = shade(color, 0.7);
  const light = shade(color, 1.42);
  const limb = (pts: Pt[], w: number, k: string) => (
    <g key={k} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d(pts)} stroke={dark} strokeWidth={w + 6} transform="translate(5 7)" opacity={0.55} />
      <path d={d(pts)} stroke={color} strokeWidth={w} />
      <path d={d(pts)} stroke={light} strokeWidth={w * 0.3} transform={`translate(${-w * 0.2} ${-w * 0.22})`} opacity={0.5} />
    </g>
  );
  const ball = (c: Pt, r: number, k: string) => <circle key={k} cx={c[0]} cy={c[1]} r={r} fill={`url(#${uid}g)`} />;
  const endL = p.armL[p.armL.length - 1], endR = p.armR[p.armR.length - 1];
  const fL = p.legL[p.legL.length - 1], fR = p.legR[p.legR.length - 1];
  return (
    <svg width={width} height={(width * 520) / 400} viewBox="0 0 400 520" style={{ overflow: "visible", ...style }}>
      <defs>
        <radialGradient id={`${uid}g`} cx="0.33" cy="0.28" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <ellipse cx={(fL[0] + fR[0]) / 2} cy={506} rx={170} ry={16} fill="rgba(0,20,90,.18)" />
      {limb(p.legL, 52, "ll")}
      {limb(p.legR, 52, "lr")}
      <ellipse cx={fL[0] - 10} cy={fL[1] + 6} rx={46} ry={20} fill={`url(#${uid}g)`} />
      <ellipse cx={fR[0] + 10} cy={fR[1] + 6} rx={46} ry={20} fill={`url(#${uid}g)`} />
      {limb(p.armL, 40, "al")}
      {limb([p.chest, p.hips], 124, "torso")}
      {limb(p.armR, 40, "ar")}
      {ball(endL, 28, "hl")}
      {ball(endR, 28, "hr")}
      {ball(p.head, 62, "head")}
    </svg>
  );
};

/** chain link ring (silver) */
export const Link: React.FC<{ w?: number; h?: number; rot?: number; color?: string }> = ({ w = 150, h = 84, rot = 0, color = "#B9C2D3" }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, border: `${h * 0.2}px solid ${color}`, boxSizing: "border-box", boxShadow: `inset 0 -6px 0 ${shade(color, 0.7)}, inset 0 6px 6px rgba(255,255,255,.8), 0 14px 18px rgba(0,20,90,.25)`, transform: `rotate(${rot}deg)`, background: "transparent" }} />
);
