import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Fio, Flash, Linha, Selo, Vinheta, clamp, useEntrada } from "./componentes";
import { cor, display, frameDoSlogan, framesDaFala, texto, type Versao } from "./estilo";

/* 1. Gancho: prato Istanbul girando devagar e a frase entrando junto com a voz */
export const Hook: React.FC<{ voz: number }> = ({ voz }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // escala mínima de 1,1 para a rotação não mostrar os cantos
  const escala = interpolate(frame, [0, durationInFrames], [1.2, 1.1]);
  const giro = interpolate(frame, [0, durationInFrames], [0, -3]);
  const brilho = interpolate(frame, [0, 8], [1, 0.82], clamp);
  return (
    <AbsoluteFill style={{ background: cor.espresso }}>
      <AbsoluteFill style={{ transform: `scale(${escala}) rotate(${giro}deg)` }}>
        <Img
          src={staticFile("img/hook-prato.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "35% 58%", filter: `brightness(${brilho}) saturate(1.1)` }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,11,6,0.65) 0%, rgba(20,11,6,0) 30%, rgba(20,11,6,0) 45%, rgba(20,11,6,0.92) 78%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
        <Selo inicio={-10}>Vintage Drum Shop</Selo>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 90px 330px" }}>
        <Linha inicio={voz} tamanho={168}>Tem som</Linha>
        <Linha inicio={voz + 14} tamanho={168}>que não sai</Linha>
        <Linha inicio={voz + 30} tamanho={168} cor={cor.gold}>de moda.</Linha>
        <div style={{ marginTop: 34 }}>
          <Fio inicio={voz + 44} largura={260} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 2. Categorias: foto como cópia impressa, palavra grande e as marcas que a loja tem */
export const Categoria: React.FC<{
  voz: number;
  foto: string;
  palavra: string;
  marcas: string;
  indice: number;
  posicaoFoto?: string;
}> = ({ voz, foto, palavra, marcas, indice, posicaoFoto = "50% 50%" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = useEntrada(0, 14, 0.5);
  const lado = indice % 2 === 0 ? -1 : 1;
  const giro = lado * (2.2 + (1 - p) * 7);
  const escala = 1.18 - 0.18 * p + interpolate(frame, [0, durationInFrames], [0, 0.03]);
  const palavraP = useEntrada(voz, 12, 0.45);
  return (
    <AbsoluteFill style={{ background: cor.espresso }}>
      <AbsoluteFill>
        <Img src={staticFile(`img/${foto}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.38) saturate(1.2)", transform: "scale(1.2)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 210 }}>
        <div
          style={{
            width: 860,
            height: 1060,
            padding: 22,
            paddingBottom: 26,
            background: cor.cream,
            boxShadow: "0 40px 90px rgba(0,0,0,0.6)",
            transform: `rotate(${giro}deg) scale(${escala}) translateX(${lado * (1 - p) * 120}px)`,
            opacity: Math.min(1, p * 1.6),
          }}
        >
          <Img src={staticFile(`img/${foto}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: posicaoFoto, filter: "contrast(1.05) saturate(1.05)" }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250 }}>
        <div
          style={{
            fontFamily: display,
            fontWeight: 700,
            fontSize: 190,
            lineHeight: 1,
            textTransform: "uppercase",
            color: cor.onDark,
            transform: `scale(${1.45 - 0.45 * palavraP})`,
            opacity: palavraP,
            textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          {palavra}
        </div>
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 18, opacity: interpolate(frame, [voz + 6, voz + 14], [0, 1], clamp) }}>
          <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 40, letterSpacing: "0.2em", color: cor.gold, textTransform: "uppercase" }}>{marcas}</span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "flex-end", padding: "96px 90px 0 0" }}>
        <span style={{ fontFamily: display, fontWeight: 500, fontSize: 36, letterSpacing: "0.2em", color: cor.gold }}>
          0{indice + 1}<span style={{ color: "rgba(240,227,208,0.5)" }}> / 04</span>
        </span>
      </AbsoluteFill>
      <Flash duracao={4} forca={0.28} />
    </AbsoluteFill>
  );
};

/* 3. Curadoria: foto do Daniel com as baquetas, câmera passeando devagar */
export const Curadoria: React.FC<{ voz: number }> = ({ voz }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const x = interpolate(frame, [0, durationInFrames], [-880, -700]);
  const escala = interpolate(frame, [0, durationInFrames], [1.06, 1.0]);
  return (
    <AbsoluteFill style={{ background: cor.espresso, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, height: 1920, width: 2880, transform: `translateX(${x}px) scale(${escala})`, transformOrigin: "50% 40%" }}>
        <Img src={staticFile("img/curadoria.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.05) contrast(1.04)" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,11,6,0) 38%, rgba(20,11,6,0.9) 72%, rgba(20,11,6,1) 100%)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 90px 300px" }}>
        <Linha inicio={voz} tamanho={150}>Tudo escolhido</Linha>
        <Linha inicio={voz + 18} tamanho={150} cor={cor.gold}>por quem toca.</Linha>
        <div style={{ marginTop: 30 }}>
          <Fio inicio={voz + 30} largura={260} />
        </div>
      </AbsoluteFill>
      <Flash duracao={5} forca={0.2} />
    </AbsoluteFill>
  );
};

/* 5. Natal: condição especial em destaque, com neve caindo */
export const Natal: React.FC<{ voz: number }> = ({ voz }) => {
  const frame = useCurrentFrame();
  const dez = useEntrada(voz + 30, 11, 0.6);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 45%, ${cor.natal} 0%, #4A0D0D 100%)` }}>
      <Neve />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 10 }}>
        <div
          style={{
            opacity: interpolate(frame, [voz, voz + 8], [0, 1], clamp),
            border: `3px solid ${cor.gold}`,
            borderRadius: 999,
            padding: "14px 40px",
            fontFamily: display,
            fontWeight: 600,
            fontSize: 46,
            letterSpacing: "0.24em",
            color: cor.gold,
            textTransform: "uppercase",
            marginBottom: 40,
          }}
        >
          Natal Vintage
        </div>
        <Linha inicio={voz + 24} tamanho={130} estilo={{ textAlign: "center" }}>Até</Linha>
        <div
          style={{
            fontFamily: display,
            fontWeight: 700,
            fontSize: 420,
            lineHeight: 0.95,
            color: cor.gold,
            transform: `scale(${0.6 + 0.4 * dez})`,
            opacity: dez,
            textShadow: "0 20px 60px rgba(0,0,0,0.35)",
          }}
        >
          10x
        </div>
        <Linha inicio={voz + 46} tamanho={140} estilo={{ textAlign: "center" }}>sem juros</Linha>
        <div style={{ marginTop: 34, fontFamily: texto, fontWeight: 600, fontSize: 46, color: cor.onDark, opacity: interpolate(frame, [voz + 60, voz + 72], [0, 1], clamp) }}>
          no cartão · até 24/12
        </div>
      </AbsoluteFill>
      <Flash duracao={5} forca={0.25} />
    </AbsoluteFill>
  );
};

const Neve: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(70).fill(0).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const vel = 2 + random(`v${i}`) * 4;
        const tam = 4 + random(`t${i}`) * 10;
        const y = ((random(`y${i}`) * 1920 + frame * vel) % 2000) - 40;
        const balanco = Math.sin(frame / 18 + i) * 14;
        return (
          <div key={i} style={{ position: "absolute", left: x + balanco, top: y, width: tam, height: tam, borderRadius: "50%", background: "#fff", opacity: 0.35 + random(`o${i}`) * 0.5 }} />
        );
      })}
    </AbsoluteFill>
  );
};

/* 6. Fecho: logo no papel antigo e a frase da loja */
export const Fecho: React.FC<{ voz: number; versao: Versao }> = ({ voz, versao }) => {
  const frame = useCurrentFrame();
  const logo = useEntrada(0, 13, 0.8);
  const brilho = interpolate(frame, [8, 34], [-60, 160], clamp);
  const natal = versao === "natal";
  // Pausa dramática: "Vintage," entra sozinho; o resto da frase só depois da pausa (cenas.json)
  const slogan = frameDoSlogan();
  const eterno = slogan + Math.round(framesDaFala("slogan") * 0.55);
  const fimSlogan = slogan + framesDaFala("slogan");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 65% at 50% 40%, ${cor.paper} 0%, ${cor.cream} 60%, #D9C4A3 100%)` }}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: natal ? 250 : 290 }}>
        <div style={{ position: "relative", transform: `scale(${0.82 + 0.18 * logo})`, opacity: logo }}>
          <Img src={staticFile(natal ? "img/logo-natal.png" : "img/logo.png")} style={{ width: natal ? 600 : 720, display: "block" }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(105deg, rgba(255,255,255,0) ${brilho - 18}%, rgba(255,246,225,0.55) ${brilho}%, rgba(255,255,255,0) ${brilho + 18}%)`,
              mixBlendMode: "soft-light",
              WebkitMaskImage: `url(${staticFile(natal ? "img/logo-natal.png" : "img/logo.png")})`,
              WebkitMaskSize: "100% 100%",
            }}
          />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
        <Linha inicio={voz} tamanho={112} cor={cor.ink} estilo={{ textAlign: "center" }}>Vintage,</Linha>
        <Linha inicio={slogan} tamanho={112} cor={cor.mogno} estilo={{ textAlign: "center" }}>porque clássico</Linha>
        <Linha inicio={eterno} tamanho={112} cor={cor.ink} estilo={{ textAlign: "center" }}>é eterno</Linha>
        <div style={{ margin: "40px 0 34px", display: "flex", justifyContent: "center" }}>
          <Fio inicio={fimSlogan} largura={220} cor={cor.brass} altura={4} />
        </div>
        <div style={{ textAlign: "center", opacity: interpolate(frame, [fimSlogan + 4, fimSlogan + 16], [0, 1], clamp), transform: `translateY(${interpolate(frame, [fimSlogan + 4, fimSlogan + 16], [16, 0], clamp)}px)` }}>
          <div style={{ fontFamily: texto, fontWeight: 800, fontSize: 52, color: cor.ink }}>vintagedrumshop.com.br</div>
          <div style={{ marginTop: 10, fontFamily: texto, fontWeight: 600, fontSize: 40, color: cor.inkSoft }}>@vintage.drumshop</div>
        </div>
      </AbsoluteFill>
      <Vinheta forca={0.28} corBorda="60,35,15" />
      <Flash duracao={8} cor={cor.paper} forca={0.9} />
    </AbsoluteFill>
  );
};
