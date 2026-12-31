"""Trilha de bateria sintetizada (original, sem direitos de terceiros) + mixagem com a locução.

Uso: python scripts/trilha.py
Lê src/cenas.json e os WAVs de public/audio/voz-*.wav (gerados por scripts/locucao.py)
e grava public/audio/mix-<versao>.wav, já com a locução por cima e a trilha abaixada
(ducking) enquanto alguém fala. Precisa de numpy, scipy e soundfile.
"""
import json, os
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly

SR = 48000
AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(AQUI, "src", "cenas.json")))
BEAT = 60 / CFG["bpm"]
FPS = CFG["fps"]
FRAMES_POR_TEMPO = round(FPS * BEAT)


def filtro(x, tipo, f, ordem=2):
    return sosfilt(butter(ordem, f, tipo, fs=SR, output="sos"), x)


def tempo(n):
    return np.arange(n) / SR


def metal(t, freqs, fase=0.0):
    return sum(np.sign(np.sin(2 * np.pi * f * t + fase * i)) for i, f in enumerate(freqs)) / len(freqs)


class Bateria:
    def __init__(self, seed):
        self.rng = np.random.default_rng(seed)

    def ruido(self, n):
        return self.rng.standard_normal(n)

    def bumbo(self):
        n = int(0.7 * SR); t = tempo(n)
        f = 47 + 100 * np.exp(-t / 0.032)
        corpo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.3)
        batida = filtro(self.ruido(n), "highpass", 1800) * np.exp(-t / 0.004) * 0.3
        return np.tanh(1.8 * (corpo + batida)) * 0.95

    def caixa(self):
        n = int(0.6 * SR); t = tempo(n)
        tom = (0.6 * np.sin(2 * np.pi * 190 * t) + 0.3 * np.sin(2 * np.pi * 335 * t)) * np.exp(-t / 0.07)
        esteira = filtro(self.ruido(n), "bandpass", [1500, 9000]) * np.exp(-t / 0.17)
        return np.tanh(1.4 * (0.6 * tom + 0.85 * esteira)) * 0.75

    def tom(self, f0):
        n = int(0.8 * SR); t = tempo(n)
        f = f0 * (1 + 0.45 * np.exp(-t / 0.05))
        corpo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.32)
        pele = filtro(self.ruido(n), "bandpass", [300, 3000]) * np.exp(-t / 0.03) * 0.25
        return np.tanh(1.5 * (corpo + pele)) * 0.8

    def chimbal(self, aberto=False):
        n = int((0.6 if aberto else 0.15) * SR); t = tempo(n)
        m = metal(t, [205.3 * 1.7, 304.4 * 1.7, 369.6 * 1.7, 522.7 * 1.7, 540 * 1.7, 800 * 1.7])
        x = filtro(0.6 * m + 0.5 * self.ruido(n), "bandpass", [6500, 15000])
        return x * np.exp(-t / (0.16 if aberto else 0.03)) * 0.4

    def prato(self, dur=3.2):
        n = int(dur * SR); t = tempo(n)
        m = metal(t, [331, 467, 593, 709, 853, 1031, 1187, 1409], fase=0.7)
        x = filtro(0.5 * m + 0.7 * self.ruido(n), "highpass", 3200)
        brilho = 1 + 0.08 * np.sin(2 * np.pi * 5.5 * t)
        env = (1 - np.exp(-t / 0.003)) * np.exp(-t / 1.25) * brilho
        return x * env * 0.55

    def guizo(self):
        n = int(0.25 * SR); t = tempo(n); x = np.zeros(n)
        for k in range(4):
            ini = int((k * 0.012 + self.rng.uniform(0, 0.004)) * SR)
            f = self.rng.uniform(2600, 7000, 5)
            s = sum(np.sin(2 * np.pi * fi * t[: n - ini]) for fi in f) / 5
            x[ini:] += s * np.exp(-t[: n - ini] / 0.05) * (0.8 ** k)
        return filtro(x, "highpass", 2000) * 0.25


LOCUCAO = json.load(open(os.path.join(AQUI, "src", "locucao.json")))


def frame_slogan():
    """Frame (dentro da cena de fecho) em que entra "Porque clássico é eterno"."""
    c = CFG["cenas"]["fecho"]
    return c["voz"] + int(np.ceil(LOCUCAO["fecho"] * FPS)) + c["pausa"]


def coloca(pista, nome, tempo_cena, frame):
    a, sr = sf.read(os.path.join(AQUI, "public", "audio", f"voz-{nome}.wav"), dtype="float64")
    if a.ndim > 1: a = a.mean(axis=1)
    if sr != SR: a = resample_poly(a, SR // 1000, sr // 1000)
    i = int((tempo_cena * BEAT + frame / FPS) * SR)
    fim = min(len(pista), i + len(a))
    pista[i:fim] += a[: fim - i]


def montar(versao):
    cenas = CFG["versoes"][versao]
    tempos_total = sum(CFG["cenas"][c]["tempos"] for c in cenas)
    total = int(round(tempos_total * FRAMES_POR_TEMPO / FPS * SR))
    musica = np.zeros(total)
    voz = np.zeros(total)
    bat = Bateria(seed=7)
    rng = np.random.default_rng(11)

    def toca(som, b, vel=1.0):
        # pequenas variações de tempo e força para soar tocado
        i = int((b * BEAT + rng.normal(0, 0.004)) * SR)
        i = max(i, 0)
        v = vel * rng.uniform(0.92, 1.05)
        fim = min(total, i + len(som))
        musica[i:fim] += som[: fim - i] * v

    def levada(b0, n, chimbal=0.7):
        for i in range(n):
            b = b0 + i; pos = i % 4
            toca(bat.chimbal(), b, chimbal); toca(bat.chimbal(), b + 0.5, chimbal * 0.6)
            if pos in (0, 2): toca(bat.bumbo(), b, 1.0)
            if pos == 1: toca(bat.bumbo(), b + 0.5, 0.7)
            if pos in (1, 3): toca(bat.caixa(), b, 0.95)
            if pos == 3: toca(bat.caixa(), b + 0.75, 0.18)

    def virada(b_fim):
        # quatro semicolcheias nos tons, terminando no tempo b_fim
        for k, f in enumerate([220, 180, 140, 105]):
            toca(bat.tom(f), b_fim - 1 + k * 0.25, 0.55 + 0.1 * k)

    b = 0.0
    for idx, nome in enumerate(cenas):
        n = CFG["cenas"][nome]["tempos"]
        prox = cenas[idx + 1] if idx + 1 < len(cenas) else None
        if nome == "hook":
            # prato ao contrário crescendo até a entrada das categorias
            sw = bat.prato(n * BEAT)[::-1] * np.linspace(0, 1, int(n * BEAT * SR)) ** 2 * 0.8
            i = int(b * SR); musica[i : i + len(sw)] += sw
            for k in range(n):
                toca(bat.chimbal(), b + k, 0.35); toca(bat.chimbal(), b + k + 0.5, 0.2)
            toca(bat.bumbo(), b, 0.6); toca(bat.bumbo(), b + 2, 0.5)
            virada(b + n)
        elif nome in ("baterias", "pratos", "caixas", "baquetas"):
            levada(b, n)
            if nome == "baterias": toca(bat.prato(), b, 0.9)
            else: toca(bat.chimbal(aberto=True), b, 0.6)
        elif nome in ("curadoria", "pedido", "natal"):
            levada(b, n - 1 if prox == "fecho" else n, chimbal=0.55)
            if nome == "natal":
                for k in range(n * 2): toca(bat.guizo(), b + k * 0.5, 0.9 if k % 2 == 0 else 0.6)
            if prox == "fecho": virada(b + n)
        elif nome == "fecho":
            toca(bat.prato(4.0), b, 1.0); toca(bat.bumbo(), b, 1.1); toca(bat.caixa(), b, 0.5)
        # locução
        coloca(voz, nome, b, CFG["cenas"][nome]["voz"])
        if nome == "fecho":
            # "Vintage." ... pausa dramática ... "Porque clássico é eterno."
            f2 = frame_slogan()
            coloca(voz, "slogan", b, f2)
            toca(bat.tom(70), b + f2 / FRAMES_POR_TEMPO, 0.55)
        b += n

    # sala: reverb curto e quente
    t = tempo(int(1.1 * SR))
    ir = filtro(np.random.default_rng(3).standard_normal(len(t)), "lowpass", 5000) * np.exp(-t / 0.3)
    ir /= np.sqrt(np.sum(ir ** 2))
    musica = musica + 0.18 * fftconvolve(musica, ir)[:total]
    # cor de fita: satura de leve e tira o brilho excessivo
    musica = filtro(np.tanh(musica * 0.9), "lowpass", 11000)

    # ducking: abaixa a trilha onde há voz (envelope suave)
    nivel = np.abs(voz)
    janela = int(0.12 * SR)
    nivel = np.convolve(nivel, np.ones(janela) / janela, mode="same")
    tem_voz = np.clip(nivel / 0.02, 0, 1)
    suave = int(0.15 * SR)
    tem_voz = np.convolve(tem_voz, np.ones(suave) / suave, mode="same")
    ganho_musica = 0.55 - 0.3 * tem_voz

    voz_tratada = filtro(voz, "highpass", 90) * 1.0
    mix = musica * ganho_musica + voz_tratada
    # fade final
    f = int(1.5 * SR); mix[-f:] *= np.linspace(1, 0, f)
    mix /= max(1e-9, np.max(np.abs(mix))) / 0.89
    destino = os.path.join(AQUI, "public", "audio", f"mix-{versao}.wav")
    sf.write(destino, np.stack([mix, mix], axis=1).astype(np.float32), SR, subtype="PCM_16")
    print(f"{versao}: {tempos_total} tempos = {tempos_total * FRAMES_POR_TEMPO} frames ({tempos_total * BEAT:.2f}s) -> {destino}")


for v in CFG["versoes"]:
    montar(v)
