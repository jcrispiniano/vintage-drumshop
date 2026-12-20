import React from "react";
import { Composition, Folder } from "remotion";
import { duracaoDa, FPS } from "./estilo";
import { VintagePromo } from "./VintagePromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Vintage">
      {/* Vertical 9:16 para Reels, Stories e TikTok */}
      <Composition
        id="Vintage-Classico"
        component={VintagePromo}
        durationInFrames={duracaoDa("classico")}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ versao: "classico" as const }}
      />
      <Composition
        id="Vintage-Natal"
        component={VintagePromo}
        durationInFrames={duracaoDa("natal")}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ versao: "natal" as const }}
      />
    </Folder>
  );
};
