import React from "react";

const HIGHLIGHT_STYLE: React.CSSProperties = {
  backgroundColor: "#0057FF",
  color: "#FFD400",
  WebkitTextFillColor: "#FFD400",
  padding: "2px 14px",
  borderRadius: 12,
  display: "inline-block",
  lineHeight: 1.05,
  boxShadow: "0 4px 0 #003BB3, 0 8px 16px rgba(0, 87, 255, 0.22)",
};

/** Highlights matching keywords in a headline line with a yellow pill. */
export const renderHighlighted = (text: string, keywords?: string[]): React.ReactNode => {
  if (!keywords || keywords.length === 0) return text;
  const escaped = keywords.filter(Boolean).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escaped.length === 0) return text;
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(re).map((part, i) =>
    escaped.some((k) => new RegExp(`^${k}$`).test(part)) ? (
      <span key={i} style={HIGHLIGHT_STYLE}>
        {part}
      </span>
    ) : (
      part
    ),
  );
};
