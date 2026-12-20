# Vídeo promocional da Vintage (Remotion)

Vídeo vertical 1080×1920 (Reels, Stories e TikTok) em motion graphics, com locução e trilha de bateria.
Não faz parte do site: o Vercel ignora esta pasta (`.vercelignore`).

| Versão | Composição | Duração | Arquivo final |
| --- | --- | --- | --- |
| Clássica (vale o ano todo) | `Vintage-Classico` | 22,7 s | `out/Vintage-Drum-Shop-Classico.mp4` |
| Natal (até 10x sem juros, até 24/12) | `Vintage-Natal` | 26,7 s | `out/Vintage-Drum-Shop-Natal.mp4` |

## Roteiro

1. **Gancho:** prato Istanbul girando. "Tem som que não sai de moda."
2. **Categorias, uma por batida:** Baterias (Pearl), Pratos (Istanbul Agop), Caixas (Pearl, Pinguim, Hard Beat), Baquetas (Wincent, Dynabeat). As marcas foram conferidas no catálogo ativo.
3. **Curadoria:** "Tudo escolhido por quem toca."
4. **Como comprar:** pedido montado no site e fechado pelo WhatsApp.
5. **Natal** (só na versão de Natal): "No Natal, até dez vezes sem juros."
6. **Fecho:** logo e "Vintage, porque clássico é eterno", com o site e o @ do Instagram.

As cenas e o tempo de cada uma ficam em `src/cenas.json`, em tempos musicais (90 BPM = 20 frames por tempo). Assim os cortes caem na batida.

## Como gerar de novo

```bash
cd video
npm install

# 1. Locução (voz neural Antonio, pt-BR, do Microsoft Edge; grátis e sem chave). Precisa do ffmpeg.
pip install edge-tts numpy
python scripts/locucao.py

# 2. Trilha de bateria + mixagem com a locução
pip install numpy scipy soundfile
python scripts/trilha.py

# 3. Renderizar as duas versões (com o áudio em -16 LUFS, o volume padrão das redes)
bash scripts/renderizar.sh
```

Para ver e mexer no navegador: `npm run dev` (abre o Remotion Studio).

Os passos 1 e 2 só são necessários se o texto ou o tempo das cenas mudar: os áudios prontos já estão em `public/audio/`.

## Direitos de uso

- **Remotion:** grátis para empresas com até 3 pessoas. Acima disso, é preciso a licença da empresa (remotion.dev/license).
- **Voz:** Antonio (pt-BR-AntonioNeural), gerada pelo serviço de leitura em voz alta do Microsoft Edge via edge-tts. É grátis, mas não tem licença comercial formal da Microsoft. Para uma campanha paga grande, vale regravar com um locutor ou um serviço de voz licenciado.
- **Trilha:** sintetizada do zero em `scripts/trilha.py`, original, sem samples de terceiros.
- **Fontes:** Oswald e Inter (SIL Open Font License, em `public/fonts/`), as mesmas do site.
- **Fotos e logo:** do próprio site da Vintage.
