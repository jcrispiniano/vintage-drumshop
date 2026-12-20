#!/usr/bin/env bash
# Renderiza as duas versões do vídeo e deixa o áudio no volume padrão das redes (-16 LUFS).
# Uso (dentro da pasta video/): bash scripts/renderizar.sh
# Se o Chrome do Remotion não baixar, aponte um Chrome/Chromium: CHROME=/caminho/do/chrome bash scripts/renderizar.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
BROWSER=()
if [ -n "${CHROME:-}" ]; then BROWSER=(--browser-executable="$CHROME"); fi
for v in Classico Natal; do
  npx remotion render "Vintage-$v" "out/bruto-$v.mp4" --crf=18 "${BROWSER[@]}"
  medida=$(ffmpeg -hide_banner -nostats -i "out/bruto-$v.mp4" -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
  ajuste=$(echo "$medida" | python3 -c "import json,sys; d=json.load(sys.stdin); print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
  ffmpeg -y -hide_banner -loglevel error -i "out/bruto-$v.mp4" -c:v copy \
    -af "loudnorm=I=-16:TP=-1.5:LRA=11:$ajuste:linear=true,aresample=48000" \
    -c:a aac -b:a 192k -movflags +faststart "out/Vintage-Drum-Shop-$v.mp4"
  rm "out/bruto-$v.mp4"
  echo "pronto: out/Vintage-Drum-Shop-$v.mp4"
done
