import React from "react";
import { Composition } from "remotion";
import reels from "../reels.json";
import stories from "../stories.json";
import { Reel, ReelProps } from "./reel/Reel";

type Cut = [number, number, number?];
type ReelItem = Omit<ReelProps, "source" | "colour"> & { cuts: Cut[] };
type Story = { id: string; source: string[]; accent: string };

/** Trial Reels composition for novakweb.fa — 1080x1920, 30fps, 810 frames (27s). */
export const Root: React.FC = () => (
  <>
    {(reels as unknown as ReelItem[]).map(({ cuts, ...reel }) => {
      const story = (stories as Story[]).find((s) => s.id === reel.id)!;
      return (
        <Composition
          key={reel.id}
          id={`reel-${reel.id}`}
          component={Reel}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={cuts.reduce<number>((sum, [a, b, hold = 0]) => sum + b - a + hold, 0)}
          defaultProps={{ ...reel, source: story.source, colour: story.accent } as ReelProps}
        />
      );
    })}
  </>
);
