"""Gera a locução do vídeo com o Kokoro (modelo aberto, Apache 2.0, roda local e é grátis).

Uso: python scripts/locucao.py <pasta-do-modelo>
A pasta precisa ter kokoro-v1.0.onnx e voices-v1.0.bin
(https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0).
Grava os WAVs em public/audio/ e as durações em src/locucao.json.

Alguns nomes vão escritos do jeito que se fala (o leitor de texto lê em português):
"Víntedj" = Vintage, "uátsap" = WhatsApp.
"""
import json, os, sys
import soundfile as sf
from kokoro_onnx import Kokoro

VOZ = "pm_alex"
VELOCIDADE = 0.95
FALAS = {
    "hook": "Tem som que não sai de moda.",
    "baterias": "Baterias.",
    "pratos": "Pratos.",
    "caixas": "Caixas.",
    "baquetas": "Baquetas.",
    "curadoria": "Tudo escolhido por quem toca.",
    "pedido": "Monte seu pedido no site e feche direto com a loja pelo uátsap.",
    "natal": "No Natal, até dez vezes sem juros.",
    "fecho": "Víntedj. Porque clássico é eterno.",
}

aqui = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
modelo = sys.argv[1]
k = Kokoro(os.path.join(modelo, "kokoro-v1.0.onnx"), os.path.join(modelo, "voices-v1.0.bin"))
duracoes = {}
for nome, texto in FALAS.items():
    audio, sr = k.create(texto, voice=VOZ, speed=VELOCIDADE, lang="pt-br")
    destino = os.path.join(aqui, "public", "audio", f"voz-{nome}.wav")
    sf.write(destino, audio, sr)
    duracoes[nome] = round(len(audio) / sr, 3)
    print(f"{nome:10s} {duracoes[nome]:.2f}s  {texto}")
with open(os.path.join(aqui, "src", "locucao.json"), "w") as f:
    json.dump(duracoes, f, indent=2)
