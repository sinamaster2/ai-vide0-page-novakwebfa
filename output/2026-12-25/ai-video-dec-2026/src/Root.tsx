import React from "react";
import { Composition } from "remotion";
import reels from "../reels.json";
import stories from "../stories.json";
import { NewsCard } from "./NewsCard";
import { Reel, ReelProps, Shot } from "./reel/Reel";
import { Caption } from "./reel/typing";

type Story = {
  id: string;
  url: string;
  label: string;
  headline: string[];
  source: string[];
  accent: string;
  titleUntil?: number;
  captions?: Caption[];
  displayFont?: string;
  highlight?: string[];
};

type ReelData = Omit<ReelProps, "shots"> & {
  cuts: [number, number, number?][];
  shots: Shot[];
};

export const Root: React.FC = () => (
  <>
    {(stories as Story[]).map(({ id, url, label, headline, source, accent, titleUntil, captions, displayFont, highlight }) => (
      <Composition
        key={id}
        id={id}
        component={NewsCard}
        width={1080}
        height={1350}
        fps={30}
        durationInFrames={900}
        defaultProps={{ id, url, label, headline, source, accent, titleUntil, captions, displayFont, highlight }}
      />
    ))}
    {(reels as ReelData[]).map(({ cuts, ...reel }) => (
      <Composition
        key={reel.id}
        id={`reel-${reel.id}`}
        component={Reel}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={cuts.reduce((sum, [a, b, hold = 0]) => sum + b - a + hold, 0)}
        defaultProps={reel}
      />
    ))}
  </>
);
