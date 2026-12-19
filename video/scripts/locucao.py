"""Gera a locução do vídeo com a voz do Google Gemini (TTS), em português do Brasil.

Uso (dentro da pasta video/):
  python scripts/locucao.py vozes                 # lista as vozes em pt-BR
  python scripts/locucao.py gerar --voz <Nome>    # gera todas as falas

A chave do Google AI Studio (gratuita) vai no cabeçalho x-goog-api-key. Na sessão em nuvem do
Claude ela fica salva no ambiente e é colocada pelo proxy; fora dela, defina GEMINI_API_KEY.
Grava os WAVs em public/audio/voz-*.wav (sem os silêncios das pontas) e as durações em
src/locucao.json. Depois rode scripts/trilha.py para mixar com a bateria.
"""
import argparse, base64, io, json, os, ssl, sys, urllib.request, wave

import numpy as np

API = "https://generativelanguage.googleapis.com/v1beta"
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Direção de voz: locutor brasileiro de campanha. Cada fala tem a sua intenção.
BASE = (
    "Locutor brasileiro de comercial de TV, sotaque paulista neutro, português do Brasil. "
    "Voz grave, quente e confiante, tom de campanha publicitária de marca premium. "
)
FALAS = {
    "hook": ("Tem som que não sai de moda.", BASE + "Começo intrigante, sem pressa, com um leve sorriso na voz."),
    "baterias": ("Baterias.", BASE + "Uma palavra só, firme e marcada, como um golpe de bateria."),
    "pratos": ("Pratos.", BASE + "Uma palavra só, firme e marcada, como um golpe de bateria."),
    "caixas": ("Caixas.", BASE + "Uma palavra só, firme e marcada, como um golpe de bateria."),
    "baquetas": ("Baquetas.", BASE + "Uma palavra só, firme e marcada, como um golpe de bateria."),
    "curadoria": ("Tudo escolhido por quem toca.", BASE + "Orgulho e proximidade, como quem fala de algo que ama."),
    "pedido": (
        "Monte seu pedido no site e feche direto com a loja pelo WhatsApp.",
        BASE + "Claro e convidativo, ritmo fluido de chamada para ação.",
    ),
    "natal": ("No Natal, até dez vezes sem juros.", BASE + "Animado e caloroso, destaque em 'dez vezes sem juros'."),
    # O slogan é gerado em duas partes para ter uma pausa dramática medida entre elas (ver cenas.json)
    "fecho": ("Vintage.", BASE + "Assinatura de marca: dita devagar, com peso e solenidade."),
    "slogan": ("Porque clássico é eterno.", BASE + "Frase final de campanha, dramática e marcante, devagar, terminando firme."),
}


def chamar(metodo, caminho, corpo=None):
    chave = os.environ.get("GEMINI_API_KEY", "substituida-pelo-proxy")
    req = urllib.request.Request(
        API + caminho,
        method=metodo,
        data=json.dumps(corpo).encode() if corpo else None,
        headers={"x-goog-api-key": chave, "Content-Type": "application/json"},
    )
    ctx = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE"))
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=120) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"Erro {e.code} da API: {e.read().decode()[:600]}")


def aparar(pcm, sr, limiar=0.012, folga=0.04):
    """Tira o silêncio do começo e do fim, deixando uma folga curta."""
    env = np.convolve(np.abs(pcm), np.ones(int(0.01 * sr)) / int(0.01 * sr), mode="same")
    ativos = np.where(env > limiar)[0]
    if len(ativos) == 0:
        return pcm
    ini = max(0, ativos[0] - int(folga * sr))
    fim = min(len(pcm), ativos[-1] + int(folga * sr))
    return pcm[ini:fim]


def gerar(voz, modelo, so=None):
    duracoes_arq = os.path.join(AQUI, "src", "locucao.json")
    duracoes = json.load(open(duracoes_arq)) if os.path.exists(duracoes_arq) else {}
    for nome, (texto, estilo) in FALAS.items():
        if so and nome not in so:
            continue
        resp = chamar("POST", f"/models/{modelo}:generateContent", {
            "contents": [{"role": "user", "parts": [{"text": texto, "speech_metadata": {"style": estilo}}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"voice": voz}}},
        })
        dados = base64.b64decode(resp["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
        if dados[:4] == b"RIFF":
            with wave.open(io.BytesIO(dados)) as w:
                sr = w.getframerate(); pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
        else:  # PCM cru de 16 bits a 24 kHz
            sr = 24000; pcm = np.frombuffer(dados, dtype=np.int16)
        pcm = aparar(pcm.astype(np.float32) / 32768, sr)
        destino = os.path.join(AQUI, "public", "audio", f"voz-{nome}.wav")
        with wave.open(destino, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
            w.writeframes((np.clip(pcm, -1, 1) * 32767).astype(np.int16).tobytes())
        duracoes[nome] = round(len(pcm) / sr, 3)
        print(f"{nome:10s} {duracoes[nome]:.2f}s  {texto}")
    with open(duracoes_arq, "w") as f:
        json.dump(duracoes, f, indent=2)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("vozes")
    g = sub.add_parser("gerar")
    g.add_argument("--voz", required=True)
    g.add_argument("--modelo", default="gemini-3.8-flash-tts")
    g.add_argument("--so", nargs="*", help="gera só estas falas (ex.: --so fecho slogan)")
    a = p.parse_args()
    if a.cmd == "vozes":
        print(json.dumps(chamar("GET", "/voices?language_code=pt-BR&page_size=100"), indent=1, ensure_ascii=False))
    else:
        gerar(a.voz, a.modelo, a.so)
