import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cor, display } from "./estilo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Progresso de mola que começa em `inicio` (frames dentro da cena). */
export const useEntrada = (inicio: number, damping = 18, mass = 0.7) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - inicio, fps, config: { damping, mass, stiffness: 140 } });
};

/** Linha de texto que sobe de dentro de uma máscara, como letreiro de cinema. */
export const Linha: React.FC<{
  inicio: number;
  tamanho: number;
  cor?: string;
  children: React.ReactNode;
  estilo?: React.CSSProperties;
}> = ({ inicio, tamanho, cor: c = cor.onDark, children, estilo }) => {
  const p = useEntrada(inicio, 20, 0.6);
  return (
    <div style={{ overflow: "hidden", paddingBottom: tamanho * 0.06 }}>
      <div
        style={{
          fontFamily: display,
          fontWeight: 700,
          fontSize: tamanho,
          lineHeight: 1.02,
          letterSpacing: "-0.005em",
          textTransform: "uppercase",
          color: c,
          transform: `translateY(${(1 - p) * 150}%)`, // 150% esconde também os acentos (Ã, É) antes de entrar
          ...estilo,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Fio dourado que se desenha da esquerda para a direita. */
export const Fio: React.FC<{ inicio: number; largura: number; cor?: string; altura?: number }> = ({
  inicio,
  largura,
  cor: c = cor.gold,
  altura = 6,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inicio, inicio + 12], [0, 1], clamp);
  return <div style={{ width: largura * p, height: altura, background: c, borderRadius: altura }} />;
};

/** Grão de filme: muda a cada frame para dar a textura de película. */
export const Grao: React.FC<{ opacidade?: number }> = ({ opacidade = 0.09 }) => {
  const frame = useCurrentFrame();
  const seed = frame % 12;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: opacidade }}>
      <svg width="100%" height="100%">
        <filter id={`grao-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grao-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Vinheta escura nas bordas, como lente antiga. */
export const Vinheta: React.FC<{ forca?: number; corBorda?: string }> = ({ forca = 0.75, corBorda = "0,0,0" }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse 85% 70% at 50% 50%, rgba(${corBorda},0) 55%, rgba(${corBorda},${forca}) 100%)`,
    }}
  />
);

/** Clarão curto no corte, na batida. */
export const Flash: React.FC<{ duracao?: number; cor?: string; forca?: number }> = ({
  duracao = 5,
  cor: c = "#fff",
  forca = 0.35,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, duracao], [forca, 0], clamp);
  return <AbsoluteFill style={{ background: c, opacity: o, pointerEvents: "none" }} />;
};

/** Selo pequeno com letras espaçadas (ex.: "Vintage Drum Shop"). */
export const Selo: React.FC<{ inicio: number; children: React.ReactNode; cor?: string }> = ({
  inicio,
  children,
  cor: c = cor.gold,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [inicio, inicio + 10], [0, 1], clamp);
  return (
    <div
      style={{
        opacity: o,
        display: "flex",
        alignItems: "center",
        gap: 22,
        color: c,
        fontFamily: display,
        fontWeight: 500,
        fontSize: 34,
        letterSpacing: "0.32em",
        textTransform: "uppercase",
      }}
    >
      <span style={{ width: 56, height: 2, background: c }} />
      {children}
      <span style={{ width: 56, height: 2, background: c }} />
    </div>
  );
};

export { clamp };
