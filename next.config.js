/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Plano grátis do Vercel: 5 mil transformações por mês. Cada combinação foto + largura + formato
    // conta uma vez a cada vez que o cache dela vence, então:
    // - só WebP (cada formato a mais conta de novo);
    // - poucas larguras (cada uma é uma transformação a mais por foto);
    // - cache de 31 dias (com 1 dia, as fotos locais eram convertidas de novo todo dia).
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    // Fotos do Blob têm URL única por upload; as de /public só mudam com deploy (troque o nome do
    // arquivo ao substituir uma foto, senão a versão antiga pode aparecer por até 31 dias)
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
}

module.exports = nextConfig
