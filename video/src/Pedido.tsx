import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Flash, Linha, clamp, useEntrada } from "./componentes";
import { cor, display, texto } from "./estilo";

const ITENS = [
  { foto: "img/prod-bateria.jpg", nome: "Pearl Decade Maple" },
  { foto: "img/prod-prato.jpg", nome: 'Chimbal Istanbul Agop 14"' },
  { foto: "img/prod-baqueta.jpg", nome: "Baqueta Wincent 5A" },
];

const TROCA = 86; // frame em que a tela do site dá lugar à conversa no WhatsApp
const TOQUE = 76; // dedo aperta o botão

/* 4. Como comprar: monta o pedido no site e fecha pelo WhatsApp */
export const Pedido: React.FC<{ voz: number }> = ({ voz }) => {
  const frame = useCurrentFrame();
  const celular = useEntrada(0, 16, 0.8);
  const sai1 = interpolate(frame, [voz + 50, voz + 58], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 55% at 50% 62%, #3A2416 0%, ${cor.espresso} 70%)` }}>
      {/* Títulos que trocam junto com a fala */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
        <div style={{ position: "relative", width: 960, height: 280, textAlign: "center" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - sai1, transform: `translateY(${-sai1 * 40}px)` }}>
            <Linha inicio={voz} tamanho={112}>Monte seu pedido</Linha>
            <Linha inicio={voz + 12} tamanho={112} cor={cor.gold}>no site</Linha>
          </div>
          <div style={{ position: "absolute", inset: 0 }}>
            <Linha inicio={voz + 58} tamanho={112}>e feche direto</Linha>
            <Linha inicio={voz + 72} tamanho={112} cor={cor.whatsapp}>pelo WhatsApp</Linha>
          </div>
        </div>
      </AbsoluteFill>
      {/* Celular */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 520 }}>
        <div
          style={{
            width: 640,
            height: 1240,
            borderRadius: 86,
            background: "#0D0D0D",
            padding: 22,
            boxShadow: "0 50px 120px rgba(0,0,0,0.7), inset 0 0 0 3px #2A2A2A",
            transform: `translateY(${(1 - celular) * 500}px) rotate(${(1 - celular) * 6}deg)`,
          }}
        >
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 66, overflow: "hidden", background: cor.paper }}>
            <TelaSite />
            <TelaWhatsApp />
            {/* Câmera frontal */}
            <div style={{ position: "absolute", top: 20, left: "50%", width: 150, height: 40, marginLeft: -75, borderRadius: 30, background: "#0D0D0D" }} />
          </div>
        </div>
      </AbsoluteFill>
      <Dedo />
      <Flash duracao={5} forca={0.2} />
    </AbsoluteFill>
  );
};

const TelaSite: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [TROCA, TROCA + 10], [0, -100], clamp);
  const qtd = ITENS.filter((_, i) => frame >= 16 + i * 13).length;
  const botao = useEntrada(54, 14, 0.6);
  const apertado = interpolate(frame, [TOQUE, TOQUE + 3, TOQUE + 7], [1, 0.93, 1], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${x}%)` }}>
      <div style={{ height: 170, background: cor.ink, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 40px 26px" }}>
        <span style={{ fontFamily: display, fontWeight: 700, fontSize: 48, color: cor.gold, letterSpacing: "0.04em" }}>VINTAGE</span>
        <span style={{ position: "relative", fontFamily: texto, fontWeight: 700, fontSize: 30, color: cor.onDark }}>
          Carrinho
          <span style={{ position: "absolute", top: -20, right: -34, width: 40, height: 40, borderRadius: 20, background: cor.accent, color: "#fff", fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>{qtd}</span>
        </span>
      </div>
      <div style={{ padding: "34px 34px 0" }}>
        <div style={{ fontFamily: display, fontWeight: 600, fontSize: 58, textTransform: "uppercase", color: cor.ink, marginBottom: 26 }}>Seu pedido</div>
        {ITENS.map((item, i) => (
          <Item key={item.nome} inicio={16 + i * 13} {...item} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 34, right: 34, bottom: 70, transform: `scale(${botao * apertado})`, opacity: botao }}>
        <div style={{ height: 112, borderRadius: 24, background: cor.whatsapp, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, boxShadow: "0 12px 30px rgba(37,211,102,0.35)" }}>
          <Img src={staticFile("img/whatsapp.png")} style={{ width: 54, height: 54, filter: "brightness(0) invert(1)" }} />
          <span style={{ fontFamily: texto, fontWeight: 800, fontSize: 34, color: "#fff" }}>Fechar pelo WhatsApp</span>
        </div>
      </div>
    </div>
  );
};

const Item: React.FC<{ inicio: number; foto: string; nome: string }> = ({ inicio, foto, nome }) => {
  const p = useEntrada(inicio, 15, 0.55);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: 18,
        marginBottom: 22,
        borderRadius: 22,
        background: "#fff",
        boxShadow: "0 6px 18px rgba(43,29,20,0.1)",
        border: `2px solid ${cor.line}`,
        transform: `translateX(${(1 - p) * 110}%)`,
        opacity: p,
      }}
    >
      <Img src={staticFile(foto)} style={{ width: 176, height: 176, objectFit: "contain", borderRadius: 14, background: "#fff" }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: texto, fontWeight: 700, fontSize: 36, lineHeight: 1.2, color: cor.ink }}>{nome}</div>
        <div style={{ marginTop: 12, display: "inline-block", padding: "6px 16px", borderRadius: 999, background: cor.cream, color: cor.mogno, fontFamily: texto, fontWeight: 700, fontSize: 28 }}>
          ✓ adicionado
        </div>
      </div>
    </div>
  );
};

const MENSAGEM = [
  { t: "Olá! Quero fechar este pedido:", negrito: false },
  { t: "1x", negrito: true, resto: " Pearl Decade Maple" },
  { t: "1x", negrito: true, resto: ' Chimbal Istanbul Agop 14"' },
  { t: "1x", negrito: true, resto: " Baqueta Wincent 5A" },
];

const TelaWhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [TROCA, TROCA + 10], [100, 0], clamp);
  const bolha = useEntrada(TROCA + 8, 15, 0.5);
  // revela a mensagem linha a linha, como quem acabou de colar o pedido
  const linhas = MENSAGEM.filter((_, i) => frame >= TROCA + 10 + i * 6).length;
  const lido = frame >= TROCA + 38;
  const resposta = useEntrada(TROCA + 46, 15, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${x}%)`, background: "#ECE5DD" }}>
      <div style={{ height: 170, background: "#075E54", display: "flex", alignItems: "flex-end", gap: 22, padding: "0 30px 24px" }}>
        <div style={{ width: 84, height: 84, borderRadius: 42, background: cor.paper, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 80 }} />
        </div>
        <div>
          <div style={{ fontFamily: texto, fontWeight: 700, fontSize: 34, color: "#fff" }}>Vintage Drum Shop</div>
          <div style={{ fontFamily: texto, fontWeight: 500, fontSize: 24, color: "rgba(255,255,255,0.8)" }}>online</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "50px 28px 0" }}>
        <div
          style={{
            maxWidth: 540,
            background: "#DCF8C6",
            borderRadius: "24px 6px 24px 24px",
            padding: "22px 26px 14px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
            transform: `scale(${bolha})`,
            transformOrigin: "100% 0%",
            fontFamily: texto,
            fontSize: 36,
            lineHeight: 1.4,
            color: "#1F2C34",
          }}
        >
          {MENSAGEM.slice(0, Math.max(1, linhas)).map((l, i) => (
            <div key={i} style={{ marginBottom: i === 0 ? 8 : 0 }}>
              {l.negrito ? <strong>{l.t}</strong> : l.t}
              {l.resto}
            </div>
          ))}
          <div style={{ textAlign: "right", marginTop: 6, fontSize: 26, color: "#667781" }}>
            14:32 <span style={{ color: lido ? "#34B7F1" : "#667781", fontWeight: 800 }}>✓✓</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-start", padding: "26px 28px 0" }}>
        <div
          style={{
            maxWidth: 520,
            background: "#fff",
            borderRadius: "6px 24px 24px 24px",
            padding: "22px 26px 14px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
            transform: `scale(${resposta})`,
            transformOrigin: "0% 0%",
            fontFamily: texto,
            fontSize: 36,
            lineHeight: 1.4,
            color: "#1F2C34",
          }}
        >
          Recebido! Já te passamos o frete.
          <div style={{ textAlign: "right", marginTop: 6, fontSize: 26, color: "#667781" }}>14:33</div>
        </div>
      </div>
    </div>
  );
};

/* Dedo que aperta o botão */
const Dedo: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [TOQUE - 14, TOQUE - 6, TOQUE + 8, TOQUE + 14], [0, 1, 1, 0], clamp);
  const y = interpolate(frame, [TOQUE - 14, TOQUE], [1860, 1612], clamp);
  const onda = interpolate(frame, [TOQUE, TOQUE + 12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 640 - 50, top: y - 50, width: 100, height: 100, opacity: o }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 50, background: "rgba(255,255,255,0.55)", border: "4px solid rgba(255,255,255,0.9)" }} />
      <div style={{ position: "absolute", inset: -60 * onda, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.8)", opacity: 1 - onda }} />
    </div>
  );
};
