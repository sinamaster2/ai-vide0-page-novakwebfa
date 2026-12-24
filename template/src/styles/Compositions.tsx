import React from "react";
import { Still } from "remotion";
import { H, W } from "./shared";
import { Style1Cover, Style1Slide } from "./Style1Voxel";
import { Style2Cover, Style2Slide } from "./Style2Editorial";
import { Style3Cover, Style3Slide } from "./Style3Gradient";
import { Style4Cover, Style4Slide } from "./Style4Bold";
import { Style5Cover, Style5Slide } from "./Style5Duo";
import { Style6Cover, Style6Slide } from "./Style6Prompt";
import * as S from "./samples";

/**
 * Still compositions for the six post-slide styles (1080x1350).
 * ids: style1-cover, style1-slide ... style6-cover, style6-slide
 * render: npx remotion still src/index.ts style1-cover out.png
 */
export const StyleStills: React.FC = () => (
  <>
    <Still id="style1-cover" component={Style1Cover} width={W} height={H} defaultProps={S.style1Cover} />
    <Still id="style1-slide" component={Style1Slide} width={W} height={H} defaultProps={S.style1Slide} />
    <Still id="style2-cover" component={Style2Cover} width={W} height={H} defaultProps={S.style2Cover} />
    <Still id="style2-slide" component={Style2Slide} width={W} height={H} defaultProps={S.style2Slide} />
    <Still id="style3-cover" component={Style3Cover} width={W} height={H} defaultProps={S.style3Cover} />
    <Still id="style3-slide" component={Style3Slide} width={W} height={H} defaultProps={S.style3Slide} />
    <Still id="style4-cover" component={Style4Cover} width={W} height={H} defaultProps={S.style4Cover} />
    <Still id="style4-slide" component={Style4Slide} width={W} height={H} defaultProps={S.style4Slide} />
    <Still id="style5-cover" component={Style5Cover} width={W} height={H} defaultProps={S.style5Cover} />
    <Still id="style5-slide" component={Style5Slide} width={W} height={H} defaultProps={S.style5Slide} />
    <Still id="style6-cover" component={Style6Cover} width={W} height={H} defaultProps={S.style6Cover} />
    <Still id="style6-slide" component={Style6Slide} width={W} height={H} defaultProps={S.style6Slide} />
  </>
);
