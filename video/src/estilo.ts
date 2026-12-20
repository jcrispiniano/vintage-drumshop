import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import cenasJson from "./cenas.json";
import locucao from "./locucao.json";

// Mesmas fontes e cores do site (app/globals.css). As fontes ficam na pasta public/fonts
// (licença OFL) para o vídeo renderizar sem depender da internet.
export const display = "Oswald";
export const texto = "Inter";
loadFont({ family: display, url: staticFile("fonts/Oswald.ttf"), weight: "200 700" });
loadFont({ family: texto, url: staticFile("fonts/Inter.ttf"), weight: "100 900" });

export const cor = {
  espresso: "#140B06",
  ink: "#2B1D14",
  inkSoft: "#5E4A3C",
  paper: "#FBF7F0",
  cream: "#F3E7D3",
  line: "#E6D9C6",
  mogno: "#8B4513",
  accent: "#B5470F",
  brass: "#B8862B",
  gold: "#E9B872",
  onDark: "#F0E3D0",
  natal: "#761616",
  whatsapp: "#25D366",
};

export type Versao = "classico" | "natal";
export type NomeCena = keyof typeof cenasJson.cenas;

export const FPS = cenasJson.fps;
export const FRAMES_POR_TEMPO = Math.round((FPS * 60) / cenasJson.bpm);

/** Duração de cada fala em frames (src/locucao.json, gerado por scripts/locucao.py). */
export const framesDaFala = (nome: string) =>
  Math.ceil(((locucao as Record<string, number>)[nome] ?? 0) * FPS);

/** No fecho, "Porque clássico é eterno" entra depois de "Vintage." e de uma pausa dramática. */
export const frameDoSlogan = () =>
  cenasJson.cenas.fecho.voz + framesDaFala("fecho") + cenasJson.cenas.fecho.pausa;

export const cenasDa = (versao: Versao) =>
  cenasJson.versoes[versao].map((nome) => {
    const c = cenasJson.cenas[nome as NomeCena];
    return { nome: nome as NomeCena, frames: c.tempos * FRAMES_POR_TEMPO, voz: c.voz };
  });

export const duracaoDa = (versao: Versao) =>
  cenasDa(versao).reduce((soma, c) => soma + c.frames, 0);
