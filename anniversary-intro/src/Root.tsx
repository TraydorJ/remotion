import React from "react";
import {Composition} from "remotion";
import {AnniversaryIntro} from "./anniversary-intro";

export const Root: React.FC = () => (
  <Composition
    id="Intro"
    component={AnniversaryIntro}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
  />
);
