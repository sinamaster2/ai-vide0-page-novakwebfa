import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_BLUE } from "../ui/MacFrame";
import { Caption, typedAt } from "./typing";

const LATIN = /[A-Za-z0-9]+(?:[ .\-/@_]+[A-Za-z0-9]+)*/g;

/** Renders Latin runs isolated LTR inside RTL Persian text. */
export const Mixed: React.FC<{ full: string; typed: string }> = ({ full, typed }) => {
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const m of full.matchAll(LATIN)) {
    out.push(typed.slice(at, m.index), <bdi key={m.index} dir="ltr">{typed.slice(m.index, m.index + m[0].length)}</bdi>);
    at = m.index + m[0].length;
  }
  return <>{out}{typed.slice(at)}</>;
};

const DEFAULT_STYLE: React.CSSProperties = {
  position: "absolute",
  fontSize: 44,
  fontWeight: 700,
  lineHeight: "68px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 10,
};

/**
 * Timed guide subtitles with a typing effect.
 * Renders nothing before the first caption's `from` (so a 3 s title is never overlapped).
 * `style` positions/sizes the container; the pill look is fixed by the template.
 */
export const Typed: React.FC<{ captions: Caption[]; style?: React.CSSProperties }> = ({ captions, style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  if (frame < captions[0].from) return null;
  const { full, typed, rest } = typedAt(captions, durationInFrames, frame, fps);
  const active = Math.max(0, typed.findLastIndex((line) => line !== ""));
  const caretOn = rest < 12 || (rest - 12) % 32 >= 14;
  return (
    <div style={{ ...DEFAULT_STYLE, ...style }}>
      {typed.map((line, i) =>
        i > active ? null : (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              height: 68,
              padding: "0 22px",
              borderRadius: 14,
              backgroundColor: BRAND_BLUE,
              color: "#FFFFFF",
              boxShadow: "0 10px 28px rgba(0, 87, 255, 0.22)",
              whiteSpace: "pre",
            }}
          >
            <span>
              {i === active && line.trim().length > 0 ? (() => {
                const lastSpace = line.lastIndexOf(" ");
                const prefix = lastSpace >= 0 ? line.slice(0, lastSpace + 1) : "";
                const word = lastSpace >= 0 ? line.slice(lastSpace + 1) : line;
                return (
                  <>
                    <Mixed full={full[i].slice(0, prefix.length)} typed={prefix} />
                    {word && (
                      <span
                        style={{
                          backgroundColor: "#FFD400",
                          color: "#0B101B",
                          padding: "0 8px",
                          borderRadius: 8,
                        }}
                      >
                        <Mixed full={full[i].slice(prefix.length, prefix.length + word.length)} typed={word} />
                      </span>
                    )}
                  </>
                );
              })() : (
                <Mixed full={full[i]} typed={line} />
              )}
            </span>
            {i === active && (
              <span style={{ width: 5, height: 40, borderRadius: 2, marginInlineStart: 8, backgroundColor: "#FFFFFF", opacity: caretOn ? 1 : 0 }} />
            )}
          </div>
        ),
      )}
    </div>
  );
};
