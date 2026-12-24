import React, { useMemo } from "react";

/**
 * Tiny isometric voxel renderer (pure SVG, no WebGL) + the "Nova" mascot of novakweb.fa.
 * Painter's algorithm: cells are sorted by x+y+z, only visible faces (top / +y / +x) are drawn.
 */

type Cell = { x: number; y: number; z: number; c: string; top?: string; fx?: string; fy?: string };
type Opts = Partial<Pick<Cell, "top" | "fx" | "fy">>;
type OptsFn = Opts | ((x: number, y: number, z: number) => Opts | undefined);

const hex = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const shade = (h: string, k: number) => {
  const [r, g, b] = hex(h).map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `rgb(${r},${g},${b})`;
};

export const buildNova = () => {
  const cells = new Map<string, Cell>();
  const key = (x: number, y: number, z: number) => `${x},${y},${z}`;
  const put = (x: number, y: number, z: number, c: string, o?: Opts) => cells.set(key(x, y, z), { x, y, z, c, ...o });
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string, o?: OptsFn) => {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) put(x, y, z, c, typeof o === "function" ? o(x, y, z) : o);
  };

  const NAVY = "#14264F";
  const NAVY_D = "#0A1330";
  const WHITE = "#F4F7FF";
  const BLUE = "#0057FF";
  const YEL = "#FFD400";
  const CYAN = "#52F4FF";

  /* ---- stand (rounded plate) ---- */
  const inPlate = (x: number, y: number) => x >= 0 && x <= 12 && y >= 0 && y <= 12 && Math.abs(x - 6) + Math.abs(y - 6) <= 10;
  for (let x = 0; x <= 12; x++)
    for (let y = 0; y <= 12; y++) {
      if (!inPlate(x, y)) continue;
      const edge = !inPlate(x + 1, y) || !inPlate(x - 1, y) || !inPlate(x, y + 1) || !inPlate(x, y - 1);
      put(x, y, 0, NAVY);
      put(x, y, 1, WHITE, { top: edge ? BLUE : (x + y) % 4 === 0 ? "#D6E0F8" : "#E9EEFB" });
    }

  /* ---- shoes + legs ---- */
  for (const x0 of [4, 7]) {
    box(x0, x0 + 1, 5, 8, 2, 2, NAVY_D);
    box(x0, x0 + 1, 5, 6, 3, 3, NAVY_D);
    box(x0, x0 + 1, 5, 6, 4, 6, WHITE, (_x, _y, z) => (z === 5 ? { fy: BLUE, fx: BLUE } : undefined));
  }
  /* ---- belt + torso ---- */
  box(4, 8, 5, 7, 7, 7, NAVY);
  box(3, 9, 4, 7, 8, 13, BLUE, (x, y, z) => {
    const o: Opts = {};
    if (z === 8) return { fx: WHITE, fy: WHITE };
    if (y === 7 && x >= 5 && x <= 7 && z >= 10 && z <= 12) {
      o.fy = x === 6 && z === 11 ? YEL : WHITE; // chest badge with a nova core
      if ((x === 6 && z === 10) || (x === 6 && z === 12) || (x === 5 && z === 11) || (x === 7 && z === 11)) o.fy = "#FFE766";
    }
    return o;
  });
  box(5, 7, 5, 6, 14, 14, NAVY); // neck

  /* ---- arms ---- */
  for (const x0 of [1, 10]) {
    box(x0, x0 + 1, 5, 6, 12, 13, BLUE);
    box(x0, x0 + 1, 5, 6, 9, 11, WHITE);
    box(x0, x0 + 1, 5, 6, 8, 8, YEL);
  }

  /* ---- head ---- */
  for (let x = 2; x <= 10; x++)
    for (let y = 3; y <= 8; y++)
      for (let z = 15; z <= 22; z++) {
        const cornerX = x === 2 || x === 10;
        const cornerY = y === 3 || y === 8;
        if (cornerX && cornerY && (z === 15 || z === 22)) continue; // rounded corners
        const o: Opts = {};
        let c = z >= 21 ? BLUE : WHITE;
        if (z === 22) o.top = BLUE;
        // face screen on the +y plane
        if (y === 8 && x >= 3 && x <= 9 && z >= 16 && z <= 21) {
          o.fy = NAVY_D;
          const eye = z >= 19 && z <= 20 && ((x >= 4 && x <= 5) || (x >= 7 && x <= 8));
          const smile = (z === 17 && x >= 5 && x <= 7) || (z === 18 && (x === 4 || x === 8));
          if (eye || smile) o.fy = CYAN;
        }
        put(x, y, z, c, o);
      }
  /* ear pods */
  for (const x of [1, 11]) box(x, x, 4, 7, 17, 20, BLUE, { fx: x === 11 ? YEL : undefined });
  /* antenna */
  box(6, 6, 5, 5, 23, 24, NAVY);
  box(5, 7, 4, 6, 25, 26, YEL, { top: "#FFF0A0" });

  /* ---- chip buddy ---- */
  box(9, 11, 9, 11, 2, 2, NAVY_D, (x, y) => ({ top: x === 10 && y === 10 ? YEL : "#26396F" }));
  for (const [x, y] of [[9, 10], [10, 9], [11, 10], [10, 11]] as const) put(x, y, 2, YEL, { top: "#E8B900" });
  put(10, 10, 2, YEL, { top: "#FFF0A0" });

  /* ---- floating sparks ---- */
  const spark = (cx: number, cy: number, cz: number, col: string) => {
    for (const [dx, dy, dz] of [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]] as const)
      put(cx + dx, cy + dy, cz + dz, col, { top: shade(col, 1.12) });
  };
  spark(12, 2, 15, YEL);
  spark(0, 8, 24, CYAN);

  return [...cells.values()];
};

type VoxelProps = { u?: number; style?: React.CSSProperties; shadow?: boolean };

export const NovaVoxel: React.FC<VoxelProps> = ({ u = 20, style, shadow = true }) => {
  const dz = u * 0.9;
  const { polys, vb } = useMemo(() => {
    const cells = buildNova();
    const has = new Set(cells.map((c) => `${c.x},${c.y},${c.z}`));
    const P = (X: number, Y: number, Z: number): [number, number] => [(X - Y) * u, ((X + Y) * u) / 2 - Z * dz];
    const pts = (a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ");
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const grow = (p: [number, number]) => {
      minX = Math.min(minX, p[0]);
      maxX = Math.max(maxX, p[0]);
      minY = Math.min(minY, p[1]);
      maxY = Math.max(maxY, p[1]);
    };
    const sorted = [...cells].sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);
    const out: { points: string; fill: string; k: string }[] = [];
    for (const c of sorted) {
      const { x, y, z } = c;
      if (!has.has(`${x},${y},${z + 1}`)) {
        const a: [number, number][] = [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)];
        a.forEach(grow);
        out.push({ points: pts(a), fill: shade(c.top ?? c.c, 1.12), k: `t${x},${y},${z}` });
      }
      if (!has.has(`${x},${y + 1},${z}`)) {
        const a: [number, number][] = [P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)];
        a.forEach(grow);
        out.push({ points: pts(a), fill: shade(c.fy ?? c.c, 0.86), k: `l${x},${y},${z}` });
      }
      if (!has.has(`${x + 1},${y},${z}`)) {
        const a: [number, number][] = [P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)];
        a.forEach(grow);
        out.push({ points: pts(a), fill: shade(c.fx ?? c.c, 0.64), k: `r${x},${y},${z}` });
      }
    }
    const pad = u * 1.2;
    return {
      polys: out,
      vb: { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 + u * 3 },
    };
  }, [u, dz]);

  // diamond shadow under the plate
  const sh = (X: number, Y: number): [number, number] => [(X - Y) * u, ((X + Y) * u) / 2];
  const shadowPts = [sh(-0.6, -0.6), sh(13.6, -0.6), sh(13.6, 13.6), sh(-0.6, 13.6)].map((p) => `${p[0]},${p[1] + u * 1.5}`).join(" ");

  return (
    <svg
      width={vb.w}
      height={vb.h}
      viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
      style={{ overflow: "visible", display: "block", ...style }}
      shapeRendering="geometricPrecision"
    >
      {shadow && (
        <g style={{ filter: `blur(${u * 0.9}px)` }}>
          <polygon points={shadowPts} fill="rgba(60,40,20,0.38)" />
        </g>
      )}
      {polys.map((p) => (
        <polygon key={p.k} points={p.points} fill={p.fill} stroke="rgba(8,14,40,0.22)" strokeWidth={Math.max(0.5, u * 0.03)} strokeLinejoin="round" />
      ))}
    </svg>
  );
};
