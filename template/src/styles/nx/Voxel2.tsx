import React from "react";
import { BLUE, BLUE_DARK, YELLOW, shade } from "./kit";

/**
 * Clean chunky voxel renderer (front-facing cabinet projection, pure SVG).
 * front face = y minimum side, depth (y) goes up-right. Visible faces: front / top / right.
 */
export type Cell = { x: number; y: number; z: number; c: string };
export type Grid = Map<string, Cell>;

export const makeGrid = () => {
  const m: Grid = new Map();
  const put = (x: number, y: number, z: number, c: string) => void m.set(`${x},${y},${z}`, { x, y, z, c });
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) put(x, y, z, c);
  };
  return { m, put, box };
};

export const VoxelView: React.FC<{ grid: Grid; u?: number; style?: React.CSSProperties; shadow?: boolean }> = ({ grid, u = 24, style, shadow = true }) => {
  const cells = [...grid.values()];
  const dx = 0.5 * u;
  const dy = 0.42 * u;
  const P = (x: number, y: number, z: number): [number, number] => [x * u + y * dx, -z * u - y * dy];
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  for (const c of cells) {
    for (const [a, b, d] of [[c.x, c.y, c.z], [c.x + 1, c.y + 1, c.z + 1], [c.x, c.y + 1, c.z + 1], [c.x + 1, c.y, c.z]]) {
      const [px, py] = P(a, b, d);
      minX = Math.min(minX, px); maxX = Math.max(maxX, px); minY = Math.min(minY, py); maxY = Math.max(maxY, py);
    }
  }
  const pad = 6;
  const wd = maxX - minX + pad * 2;
  const ht = maxY - minY + pad * 2;
  const sorted = cells.sort((a, b) => b.y - a.y || a.z - b.z || a.x - b.x);
  const has = (x: number, y: number, z: number) => grid.has(`${x},${y},${z}`);
  const f = (a: [number, number][]) => a.map(([px, py]) => `${(px - minX + pad).toFixed(1)},${(py - minY + pad).toFixed(1)}`).join(" ");
  return (
    <svg width={wd} height={ht} style={{ overflow: "visible", filter: shadow ? "drop-shadow(0 26px 22px rgba(10,30,100,.22))" : undefined, ...style }}>
      {sorted.map((c, i) => {
        const { x, y, z } = c;
        const out: React.ReactNode[] = [];
        if (!has(x + 1, y, z)) out.push(<polygon key="r" points={f([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)])} fill={shade(c.c, 0.74)} stroke={shade(c.c, 0.74)} />);
        if (!has(x, y, z + 1)) out.push(<polygon key="t" points={f([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)])} fill={shade(c.c, 1.2)} stroke={shade(c.c, 1.2)} />);
        if (!has(x, y - 1, z)) out.push(<polygon key="f" points={f([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)])} fill={c.c} stroke={c.c} />);
        return out.length ? <g key={i} strokeWidth={0.9} strokeLinejoin="round">{out}</g> : null;
      })}
    </svg>
  );
};

export type PersonOpts = {
  kind?: "man" | "woman";
  shirt?: string;
  trim?: string;
  pants?: string;
  hair?: string;
  skin?: string;
  pose?: "down" | "wave" | "point";
  glasses?: boolean;
  beard?: boolean;
  plate?: string | null;
  edge?: string;
  scarf?: string;
};

/** Chunky Iranian-looking voxel person (brand colours: blue shirt, yellow trim). */
export const buildPerson = (o: PersonOpts = {}): Grid => {
  const { kind = "man", shirt = BLUE, trim = YELLOW, pants = "#14224F", hair = "#1B1713", skin = "#E3AE84", pose = "down", glasses = false, beard = kind === "man", plate = "#FFFFFF", edge = BLUE_DARK, scarf = shirt } = o;
  const { m, put, box } = makeGrid();
  if (plate) {
    box(-4, 14, -4, 9, -3, -2, edge);
    box(-4, 14, -4, 9, -1, -1, plate);
  }
  const shoe = "#F4F6FF";
  for (const x0 of [2, 6]) {
    box(x0, x0 + 2, -1, 3, 0, 0, trim);
    box(x0, x0 + 2, -1, 3, 1, 1, shoe);
    box(x0, x0 + 2, 1, 3, 2, 6, pants);
  }
  // torso
  box(2, 8, 1, 4, 7, 13, shirt);
  box(2, 8, 1, 4, 7, 7, trim);
  box(4, 6, 1, 1, 13, 13, trim);
  put(5, 1, 11, trim); put(4, 1, 10, trim); put(5, 1, 10, trim); put(6, 1, 10, trim); put(5, 1, 9, trim);
  // arms
  box(0, 1, 2, 3, 9, 13, shirt); box(0, 1, 2, 3, 9, 9, trim); box(0, 1, 2, 3, 7, 8, skin);
  if (pose === "down") {
    box(9, 10, 2, 3, 9, 13, shirt); box(9, 10, 2, 3, 9, 9, trim); box(9, 10, 2, 3, 7, 8, skin);
  } else if (pose === "wave") {
    box(9, 10, 2, 3, 12, 13, shirt); box(10, 11, 2, 3, 12, 16, shirt); box(10, 11, 2, 3, 16, 16, trim); box(10, 11, 2, 3, 17, 18, skin);
  } else {
    box(9, 12, 2, 3, 12, 13, shirt); box(12, 12, 2, 3, 12, 13, trim); box(13, 14, 2, 3, 12, 13, skin);
  }
  // head
  box(1, 9, 0, 5, 14, 21, skin);
  if (kind === "man") {
    box(1, 9, 0, 5, 21, 21, hair); box(1, 9, 4, 5, 14, 21, hair); box(1, 1, 0, 5, 19, 21, hair); box(9, 9, 0, 5, 19, 21, hair);
    if (!glasses) { box(3, 3, 0, 0, 17, 18, hair); box(7, 7, 0, 0, 17, 18, hair); } else { put(3, 0, 18, hair); put(7, 0, 18, hair); }
    box(3, 4, 0, 0, 19, 19, hair); box(6, 7, 0, 0, 19, 19, hair);
    put(5, -1, 17, shade(skin, 0.86));
    if (beard) {
      box(2, 8, 0, 0, 14, 15, hair); box(1, 1, 0, 4, 14, 15, hair); box(9, 9, 0, 4, 14, 15, hair); box(3, 7, 0, 0, 16, 16, hair);
      box(4, 6, 0, 0, 15, 15, "#8A3F36");
    } else {
      box(4, 6, 0, 0, 15, 15, "#B5594C");
    }
    if (glasses) {
      const F = "#0B101B";
      for (const x0 of [2, 6]) { box(x0, x0 + 2, -1, -1, 19, 19, F); box(x0, x0 + 2, -1, -1, 17, 17, F); put(x0, -1, 18, F); put(x0 + 2, -1, 18, F); }
      put(5, -1, 18, F);
    }
  } else {
    // hijab: scarf wraps head + shoulders, face window in front
    box(1, 9, 0, 5, 14, 21, scarf);
    box(1, 9, 0, 5, 12, 13, scarf);
    box(3, 7, 0, 0, 15, 20, skin);
    box(2, 8, -1, -1, 20, 21, scarf); box(2, 2, -1, -1, 14, 21, scarf); box(8, 8, -1, -1, 14, 21, scarf); box(2, 8, -1, -1, 14, 14, scarf);
    put(4, 0, 17, hair); put(6, 0, 17, hair); put(4, 0, 18, hair); put(6, 0, 18, hair);
    box(4, 4, 0, 0, 19, 19, hair); box(6, 6, 0, 0, 19, 19, hair);
    box(4, 6, 0, 0, 16, 16, "#C4594C");
    put(5, -1, 17, shade(skin, 0.86));
    box(2, 8, -1, -1, 12, 13, trim);
  }
  return m;
};

export const Person: React.FC<PersonOpts & { u?: number; style?: React.CSSProperties; shadow?: boolean }> = ({ u = 24, style, shadow, ...o }) => (
  <VoxelView grid={buildPerson(o)} u={u} style={style} shadow={shadow} />
);

/* ---------- small voxel props ---------- */
export const buildPodium = (): Grid => {
  const { m, box } = makeGrid();
  box(0, 5, 0, 5, 0, 5, "#DCE6FF"); // 2nd
  box(6, 11, 0, 5, 0, 8, YELLOW); // 1st
  box(12, 17, 0, 5, 0, 3, "#9DB8FF"); // 3rd
  box(-2, 19, -2, 7, -2, -1, BLUE_DARK);
  return m;
};
