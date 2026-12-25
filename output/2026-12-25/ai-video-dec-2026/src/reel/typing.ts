import { random } from "remotion";

export type Caption = {
  from: number; // frame the caption starts on
  lines: string[];
  at?: (number | null)[]; // optional: frame a line waits for, to land on a cut in the footage
};

const CHARS_PER_SECOND = 25;
const START_DELAY = 5;
const ERASE = 7; // frames the backspace takes

// One "key press": a letter with its marks. A half-space (ZWNJ) is invisible, so it rides along.
const keys = (line: string) => line.match(/[\s\S][\u064B-\u0655\u0670\u200C]*/gu) ?? [];

/** For every key of every line: the frame it is pressed on. */
const schedule = ({ from, lines, at }: Caption, fps: number) => {
  let t = from + START_DELAY;
  return lines.map((line, l) => {
    t = Math.max(t, at?.[l] ?? 0);
    return keys(line).map((key, k) => {
      const pressed = t;
      const hand = 0.6 + 0.8 * random(`${from}-${l}-${k}`); // nobody types on a metronome
      t += (fps / CHARS_PER_SECOND) * hand + (key.startsWith(" ") ? 0.5 : 0) + (/^[،؛.!؟]/.test(key) ? 4 : 0);
      return { key, pressed };
    });
  });
};

/** What is on screen at `frame`: the typed part of each line, and since when the hands rest. */
export const typedAt = (captions: Caption[], end: number, frame: number, fps: number) => {
  const index = Math.max(0, captions.findLastIndex((c) => c.from <= frame));
  const caption = captions[index];
  const next = captions[index + 1]?.from ?? null;
  const lines = schedule(caption, fps);
  const all = lines.flat();
  const lastKey = all[all.length - 1].pressed;

  let count = all.filter((k) => k.pressed <= frame).length;
  if (next !== null && frame > next - ERASE) {
    count = Math.min(count, Math.round((all.length * (next - 1 - frame)) / ERASE));
  }

  let left = Math.max(0, count);
  const typed = lines.map((line) => {
    const part = line.slice(0, left);
    left -= part.length;
    return part.map((k) => k.key).join("");
  });
  const latest = all.filter((k) => k.pressed <= frame).at(-1)?.pressed ?? caption.from;
  return { full: caption.lines, typed, rest: frame - latest, holds: (next ?? end) - lastKey };
};
