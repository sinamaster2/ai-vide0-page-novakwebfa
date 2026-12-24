import React from "react";
import { Composition } from "remotion";
import reels from "../reels.json";
import stories from "../stories.json";
import { NewsCard } from "./NewsCard";
import { Reel, ReelProps } from "./reel/Reel";
import { Caption } from "./reel/typing";
import { StyleStills } from "./styles/Compositions";
import { ExtraStills } from "./styles/extra/registry";
import { NxStills } from "./styles/nx/registry";

type Story = {
  id: string;
  label: string;
  headline: string[];
  source: string[];
  accent: string;
  titleUntil?: number;
  captions?: Caption[];
  displayFont?: string;
  highlight?: string[];
};

export const Root: React.FC = () => (
  <>
    <StyleStills />
    <ExtraStills />
    <NxStills />
    {(stories as Story[]).map(({ id, label, headline, source, accent, titleUntil, captions, displayFont, highlight }) => (
      <Composition
        key={id}
        id={id}
        component={NewsCard}
        width={1080}
        height={1350}
        fps={30}
        durationInFrames={900}
        defaultProps={{ id, label, headline, source, accent, titleUntil, captions, displayFont, highlight }}
      />
    ))}
    {reels.map(({ cuts, ...reel }) => {
      const { source, accent } = stories.find((s) => s.id === reel.id)!;
      return (
        <Composition
          key={reel.id}
          id={`reel-${reel.id}`}
          component={Reel}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={cuts.reduce((sum, [a, b, hold = 0]) => sum + b - a + hold, 0)}
          defaultProps={{ ...reel, source, colour: accent } as ReelProps}
        />
      );
    })}
  </>
);
