import React from "react";
import { useCurrentFrame } from "remotion";

export const BRAND_BLUE = "#0057FF";
export const PAPER = "#F7F9FC";
export const INK = "#0B101B";
export const MUTED = "#4B5568";
export const BORDER = "#DCE3EF";

/** Clean architectural dashed dot-grid + subtle kinetic radial dial inspired by the reference motion styles. */
export const GridBackdrop: React.FC<{ dialTop?: number; dialLeft?: number; dialSize?: number }> = ({
  dialTop = -140,
  dialLeft = -140,
  dialSize = 520,
}) => {
  const frame = useCurrentFrame();
  const spin = frame * 0.18;
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PAPER,
        }}
      />

      {/* Dashed grid + intersection dots (reference image 1) */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          maskImage: "radial-gradient(ellipse 88% 76% at 50% 48%, #000 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 88% 76% at 50% 48%, #000 45%, transparent 100%)",
        }}
      >
        <defs>
          <pattern id="editorial-grid" width="96" height="96" patternUnits="userSpaceOnUse">
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            <circle cx="0" cy="0" r="3.5" fill="#94A3B8" opacity="0.55" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#editorial-grid)" />
      </svg>

      {/* Subtle kinetic radial dial accent (reference image 2) */}
      <svg
        width={dialSize}
        height={dialSize}
        viewBox="0 0 200 200"
        style={{
          position: "absolute",
          top: dialTop,
          left: dialLeft,
          opacity: 0.08,
          transform: `rotate(${spin}deg)`,
          pointerEvents: "none",
        }}
      >
        <circle cx="100" cy="100" r="88" fill="none" stroke={BRAND_BLUE} strokeWidth="1.2" strokeDasharray="3 5" />
        <circle cx="100" cy="100" r="62" fill="none" stroke={BRAND_BLUE} strokeWidth="1" />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="100"
            y1={deg % 30 === 0 ? "18" : "22"}
            x2="100"
            y2="28"
            stroke={BRAND_BLUE}
            strokeWidth={deg % 30 === 0 ? "2.2" : "1.1"}
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
        {[0, 90, 180, 270].map((deg) => (
          <circle
            key={`dot-${deg}`}
            cx="100"
            cy="42"
            r="3"
            fill={BRAND_BLUE}
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </svg>
    </>
  );
};

type MacWindowProps = {
  url: string;
  titlebarHeight?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** Rounded macOS Safari-style browser container for video playback. */
export const MacWindow: React.FC<MacWindowProps> = ({
  url,
  titlebarHeight = 52,
  borderRadius = 24,
  style,
  children,
}) => (
  <div
    style={{
      borderRadius,
      backgroundColor: "#FFFFFF",
      border: `1.5px solid ${BORDER}`,
      boxShadow: "0 28px 64px rgba(11, 16, 27, 0.12), 0 6px 20px rgba(0, 87, 255, 0.06)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {/* macOS Titlebar */}
    <div
      dir="ltr"
      style={{
        height: titlebarHeight,
        flexShrink: 0,
        backgroundColor: "#F9FAFD",
        borderBottom: `1px solid #E6ECF5`,
        padding: "0 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Traffic Lights */}
      <div style={{ display: "flex", alignItems: "center", gap: 9, width: 84 }}>
        <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#FF5F57" }} />
        <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#FEBC2E" }} />
        <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#28C840" }} />
      </div>

      {/* Address Pill */}
      <div
        style={{
          height: 30,
          padding: "0 18px",
          borderRadius: 9,
          backgroundColor: "#EDF1F8",
          color: MUTED,
          fontSize: 17,
          fontWeight: 500,
          display: "flex",
          alignItems: "center",
          gap: 7,
          letterSpacing: "0.01em",
        }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={BRAND_BLUE} strokeWidth="2.4">
          <rect x="4" y="11" width="16" height="10" rx="2.5" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <span>{url}</span>
      </div>

      {/* Right spacer / status dot */}
      <div style={{ width: 84, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
        <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: BRAND_BLUE, opacity: 0.85 }} />
      </div>
    </div>

    {/* Video Viewport */}
    <div style={{ position: "relative", flex: 1, overflow: "hidden", backgroundColor: "#0D1017" }}>{children}</div>
  </div>
);
