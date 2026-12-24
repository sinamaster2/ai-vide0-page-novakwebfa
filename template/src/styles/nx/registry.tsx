import React from "react";
import { Still } from "remotion";
import { H, W } from "../shared";
import meta from "../../../nx.json";
import * as A from "./A";
import * as B from "./B";
import * as C from "./C";
import * as D from "./D";
import * as E from "./E";

/** Registry of the 40 NX layouts (n01…n40). Source of truth for ids/names = template/nx.json */
const all: Record<string, React.FC<any>> = { ...A, ...B, ...C, ...D, ...E } as any;

export const NX_IDS = (meta as { id: string; component: string }[]).filter((m) => all[m.component]).map((m) => m.id);

export const NxStills: React.FC = () => (
  <>
    {(meta as { id: string; component: string }[])
      .filter((m) => all[m.component])
      .map((m) => (
        <Still key={m.id} id={m.id} component={all[m.component]} width={W} height={H} defaultProps={{}} />
      ))}
  </>
);
