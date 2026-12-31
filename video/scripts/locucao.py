"""Gera a locução do vídeo com a voz neural Antonio (Microsoft Edge), em português do Brasil.

Uso (dentro da pasta video/):
  python scripts/locucao.py                 # gera todas as falas
  python scripts/locucao.py --so slogan     # gera só algumas

Gratuito e sem chave: usa o pacote edge-tts (pip install edge-tts numpy) e o ffmpeg.
Grava os WAVs em public/audio/voz-*.wav (sem os silêncios das pontas) e as durações em
src/locucao.json. Depois rode scripts/trilha.py para mixar com a bateria.
"""
import argparse, asyncio, json, os, subprocess, tempfile, wave

import numpy as np

# Atrás de um proxy com certificado próprio, o edge-tts precisa usar o mesmo pacote de certificados
if os.environ.get("SSL_CERT_FILE"):
    import certifi
    certifi.where = lambda: os.environ["SSL_CERT_FILE"]
import edge_tts  # noqa: E402

VOZ = "pt-BR-AntonioNeural"
SR = 24000
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (texto, velocidade, tom). Um pouco mais devagar e mais grave que o padrão: tom de campanha.
FALAS = {
    "hook": ("Tem som que não sai de moda.", "-6%", "-6Hz"),
    "baterias": ("Baterias.", "-4%", "-6Hz"),
    "pratos": ("Pratos.", "-4%", "-6Hz"),
    "caixas": ("Caixas.", "-4%", "-6Hz"),
    "baquetas": ("Baquetas.", "-4%", "-6Hz"),
    "curadoria": ("Tudo escolhido por quem toca.", "-6%", "-6Hz"),
    "pedido": ("Monte seu pedido no site e feche direto com a loja pelo WhatsApp.", "-2%", "-6Hz"),
    "natal": ("No Natal, até dez vezes sem juros.", "-4%", "-5Hz"),
}
# O slogan é dito de uma vez só, para manter a entonação suspensa da vírgula depois de "Vintage".
# Depois é cortado no silêncio da vírgula: "fecho" = "Vintage," e "slogan" = o resto.
# A pausa dramática entre os dois é medida no vídeo (cenas.json, fecho.pausa).
SLOGAN = ("Vintage, porque clássico é eterno.", "-10%", "-8Hz")


def aparar(pcm, limiar=0.012, folga=0.04):
    """Tira o silêncio do começo e do fim, deixando uma folga curta."""
    env = envelope(pcm)
    ativos = np.where(env > limiar)[0]
    if len(ativos) == 0:
        return pcm
    return pcm[max(0, ativos[0] - int(folga * SR)): min(len(pcm), ativos[-1] + int(folga * SR))]


def envelope(pcm):
    janela = int(0.01 * SR)
    return np.convolve(np.abs(pcm), np.ones(janela) / janela, mode="same")


async def sintetizar(texto, velocidade, tom):
    with tempfile.NamedTemporaryFile(suffix=".mp3") as mp3:
        await edge_tts.Communicate(texto, VOZ, rate=velocidade, pitch=tom).save(mp3.name)
        bruto = subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-i", mp3.name, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
            check=True, capture_output=True,
        ).stdout
    return aparar(np.frombuffer(bruto, dtype=np.int16).astype(np.float32) / 32768)


def cortar_na_virgula(pcm, limiar=0.012):
    """Acha o primeiro silêncio de pelo menos 80 ms (a vírgula) e devolve as duas metades."""
    quieto = envelope(pcm) < limiar
    minimo = int(0.08 * SR)
    i, n = int(0.2 * SR), len(pcm)
    while i < n:
        if quieto[i]:
            j = i
            while j < n and quieto[j]:
                j += 1
            if j - i >= minimo:
                return aparar(pcm[:i + minimo // 2]), aparar(pcm[j - minimo // 2:])
            i = j
        i += 1
    raise SystemExit("Não achei a pausa da vírgula no slogan")


def gravar(nome, pcm):
    with wave.open(os.path.join(AQUI, "public", "audio", f"voz-{nome}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(pcm, -1, 1) * 32767).astype(np.int16).tobytes())
    return round(len(pcm) / SR, 3)


async def gerar(so=None):
    arq = os.path.join(AQUI, "src", "locucao.json")
    duracoes = json.load(open(arq)) if os.path.exists(arq) else {}
    for nome, (texto, velocidade, tom) in FALAS.items():
        if so and nome not in so:
            continue
        duracoes[nome] = gravar(nome, await sintetizar(texto, velocidade, tom))
        print(f"{nome:10s} {duracoes[nome]:.2f}s  {texto}")
    if not so or {"fecho", "slogan"} & set(so):
        vintage, resto = cortar_na_virgula(await sintetizar(*SLOGAN))
        duracoes["fecho"] = gravar("fecho", vintage)
        duracoes["slogan"] = gravar("slogan", resto)
        print(f"fecho      {duracoes['fecho']:.2f}s  Vintage,")
        print(f"slogan     {duracoes['slogan']:.2f}s  porque clássico é eterno.")
    with open(arq, "w") as f:
        json.dump(duracoes, f, indent=2)
        f.write("\n")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--so", nargs="*", help="gera só estas falas (ex.: --so slogan)")
    asyncio.run(gerar(p.parse_args().so))
