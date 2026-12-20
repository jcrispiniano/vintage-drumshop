import React from "react";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Categoria, Curadoria, Fecho, Hook, Natal } from "./Cenas";
import { Grao, Vinheta } from "./componentes";
import { cenasDa, cor, type NomeCena, type Versao } from "./estilo";
import { Pedido } from "./Pedido";

export type PromoProps = { readonly versao: Versao };

// Fotos e marcas conferidas no catálogo (produtos ativos no site)
const CATEGORIAS = {
  baterias: { foto: "baterias.jpg", palavra: "Baterias", marcas: "Pearl", indice: 0, posicaoFoto: "50% 60%" },
  pratos: { foto: "pratos.jpg", palavra: "Pratos", marcas: "Istanbul Agop", indice: 1, posicaoFoto: "45% 50%" },
  caixas: { foto: "caixas.jpg", palavra: "Caixas", marcas: "Pearl · Pinguim · Hard Beat", indice: 2, posicaoFoto: "50% 62%" },
  baquetas: { foto: "baquetas.jpg", palavra: "Baquetas", marcas: "Wincent · Dynabeat", indice: 3, posicaoFoto: "60% 50%" },
} as const;

const Cena: React.FC<{ nome: NomeCena; voz: number; versao: Versao }> = ({ nome, voz, versao }) => {
  switch (nome) {
    case "hook":
      return <Hook voz={voz} />;
    case "baterias":
    case "pratos":
    case "caixas":
    case "baquetas":
      return <Categoria voz={voz} {...CATEGORIAS[nome]} />;
    case "curadoria":
      return <Curadoria voz={voz} />;
    case "pedido":
      return <Pedido voz={voz} />;
    case "natal":
      return <Natal voz={voz} />;
    case "fecho":
      return <Fecho voz={voz} versao={versao} />;
  }
};

export const VintagePromo: React.FC<PromoProps> = ({ versao }) => {
  return (
    <AbsoluteFill style={{ background: cor.espresso }}>
      <Series>
        {cenasDa(versao).map((c) => (
          <Series.Sequence key={c.nome} name={c.nome} durationInFrames={c.frames}>
            <Cena nome={c.nome} voz={c.voz} versao={versao} />
          </Series.Sequence>
        ))}
      </Series>
      {/* Trilha de bateria + locução já mixadas por scripts/trilha.py */}
      <Audio src={staticFile(`audio/mix-${versao}.wav`)} />
      <Vinheta forca={0.45} />
      <Grao />
    </AbsoluteFill>
  );
};
