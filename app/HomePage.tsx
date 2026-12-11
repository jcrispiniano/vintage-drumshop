'use client';

import SmartImage from '@/components/SmartImage';
import { type Campaign, campaign, categories, contactInfo, hasPixDiscount, paymentTerms, pixOffLabel } from '@/lib/products';
import { useProductsStore } from '@/lib/productsStore';
import { TIMBRES } from '@/lib/productText';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import CategoryNav from '@/components/CategoryNav';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import PaymentPerks from '@/components/PaymentPerks';
import { ArrowRight, ChevronLeft, ChevronRight, Gift, MessageCircle, Pause, Play } from 'lucide-react';

// Fotos do ensaio da Vintage (public/fotos)
const heroSlides = [
  { image: '/fotos/hero-baquetas-couro.jpg', alt: 'Baquetas Wincent sobre o sofá de couro, com um prato ao fundo', position: '50% 60%' },
  { image: '/fotos/hero-pearl-reference.jpg', alt: 'Bateria Pearl Reference azul sparkle com o emblema dourado em destaque', position: '40% 50%' },
  { image: '/fotos/hero-istanbul-ion-splash.jpg', alt: 'Prato Istanbul Agop Xist ION com furos e o logo da marca', position: '70% 50%' },
  { image: '/fotos/hero-caixa-martelada.jpg', alt: 'Caixa de bateria com casco martelado cromado', position: '50% 50%' },
  { image: '/fotos/hero-zildjian-k.jpg', alt: 'Prato Zildjian K com acabamento escuro e o logo K', position: '50% 50%' },
  { image: '/fotos/hero-daniel-baquetas.jpg', alt: 'Daniel recolhendo baquetas espalhadas ao lado de um prato Istanbul Agop', position: '50% 50%' },
];

const SLIDE_MS = 6000;

// Foto de cada atalho de categoria (independe de haver produto com foto cadastrado)
const CATEGORY_PHOTOS: Record<string, { image: string; position?: string }> = {
  pratos: { image: '/fotos/cat-pratos-istanbul.jpg', position: '50% 50%' },
  baquetas: { image: '/fotos/cat-baquetas.jpg' },
  caixas: { image: '/fotos/cat-caixas-sofa.jpg', position: '50% 70%' },
  peles: { image: '/fotos/cat-peles.jpg', position: '50% 45%' },
  baterias: { image: '/fotos/cat-baterias-pearl.jpg', position: '50% 50%' },
  acessorios: { image: '/fotos/cat-acessorios.jpg' },
};
const CATEGORY_ORDER = ['pratos', 'baquetas', 'caixas', 'peles', 'baterias', 'acessorios'];

/**
 * Arte da campanha (Black November, Natal) como capa da home, de ponta a ponta; só aparece quando
 * `campaign.banner` estiver preenchido. Sem arte, a home fica com o carrossel nas cores da campanha.
 * Desktop: arte + faixa da capa cabem na primeira dobra; corta no máximo a base da arte (o logo fica sempre inteiro).
 * Celular: quadro 4:3 alinhado à direita, onde está o título da arte.
 */
function CampaignBanner({ campaign, hasOffers }: { campaign: Campaign & { banner: NonNullable<Campaign['banner']> }; hasOffers: boolean }) {
  // "Ver ofertas" leva às ofertas de verdade; sem nenhuma, leva às categorias
  const offersHref = hasOffers ? '#ofertas' : '#categorias';
  return (
    <section aria-label={campaign.name} className="border-b-[3px] border-gold bg-campaign">
      {/* Celular: quadro 4:3 alinhado à direita, onde estão o título e a promoção da arte.
          Desktop: a arte inteira (16:9) cabendo na primeira dobra, centralizada sobre o fundo escuro das bordas dela */}
      <a href={offersHref} className="block bg-[#0E0806]">
        <span className="relative mx-auto block aspect-[4/3] w-full overflow-hidden md:aspect-video md:h-[min(56.25vw,calc(100svh-10.5rem))] md:w-auto md:max-w-full">
          <SmartImage
            src={campaign.banner.src}
            alt={campaign.banner.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[100%_50%] md:object-center"
          />
          {/* As laterais da arte se fundem no fundo quando a tela é mais larga que ela */}
          <span className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-[#0E0806] to-transparent md:block" aria-hidden />
          <span className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-[#0E0806] to-transparent md:block" aria-hidden />
        </span>
      </a>
      {/* Faixa da capa: a frase da loja, as condições e as ações. Durante a campanha ela substitui o banner principal */}
      <div className="neve border-t-[3px] border-gold">
      <div className="container mx-auto flex flex-col gap-5 px-4 py-6 md:flex-row md:items-center md:justify-between md:py-7">
        <div className="grid gap-2 text-center md:text-left">
          <h1 className="font-display text-[1.75rem] font-semibold uppercase leading-[1.1] text-white md:text-4xl">
            Vintage, <span className="text-gold">porque clássico</span> é eterno
          </h1>
          <p className="text-sm text-on-dark-soft md:text-base">
            Até <strong className="font-semibold text-gold">{paymentTerms.maxInstallments}x sem juros</strong> no cartão
            {hasPixDiscount && <> ou <strong className="font-semibold text-white">{pixOffLabel} no Pix</strong></>}, até {campaign.until}.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 md:flex-nowrap md:justify-end">
          <a
            href={offersHref}
            className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-secondary"
          >
            {hasOffers ? 'Ver ofertas' : 'Ver produtos'} <ArrowRight size={18} aria-hidden />
          </a>
          <a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-md px-6 text-sm font-bold uppercase tracking-wide text-white ring-1 ring-white/60 transition hover:bg-white/10"
          >
            <MessageCircle size={18} aria-hidden /> Fale com a loja
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}

function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Pausa pedida pelo visitante (botão); a de hover/foco é só temporária
  const [stopped, setStopped] = useState(false);

  const go = useCallback((delta: number) => {
    setCurrent(prev => (prev + delta + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused || stopped || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => go(1), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, stopped, go]);

  return (
    <section
      className="grid bg-ink md:min-h-[min(78vh,720px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Foto: em cima no celular, à direita no desktop */}
      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3] md:order-2 md:aspect-auto">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== current}
          >
            <SmartImage
              src={slide.image}
              alt={slide.alt}
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
              style={{ objectPosition: slide.position }}
            />
          </div>
        ))}

        {/* No celular o texto fica abaixo da foto: as condições aparecem já sobre a imagem */}
        <p className="absolute right-4 top-4 rounded-lg bg-gold px-3 py-2 text-right leading-none text-ink shadow-lg md:hidden" aria-hidden>
          {hasPixDiscount ? (
            <>
              <strong className="block font-display text-2xl font-semibold uppercase">{pixOffLabel} <span className="text-sm">no Pix</span></strong>
              <span className="mt-1 block text-sm font-bold">ou {paymentTerms.maxInstallments}x sem juros</span>
            </>
          ) : (
            <>
              <strong className="block font-display text-2xl font-semibold uppercase">{paymentTerms.maxInstallments}x sem juros</strong>
              <span className="mt-1 block text-sm font-bold">no cartão</span>
            </>
          )}
        </p>

        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-ink/75 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            aria-label="Foto anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="min-w-10 text-center text-xs font-semibold tabular-nums text-white/90">
            {current + 1} / {heroSlides.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            aria-label="Próxima foto"
          >
            <ChevronRight size={20} />
          </button>
          <button
            type="button"
            onClick={() => setStopped(v => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/20"
            aria-label={stopped ? 'Retomar troca automática das fotos' : 'Pausar troca automática das fotos'}
            aria-pressed={stopped}
          >
            {stopped ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
      </div>

      <div className={`flex flex-col justify-center border-b-[3px] border-brass px-5 py-10 text-white md:order-1 md:border-b-0 md:border-r-[3px] md:px-10 xl:px-14 ${campaign ? 'neve' : ''}`}>
        {campaign && (
          <p className="mb-4 inline-flex items-center gap-2 self-start rounded-full bg-campaign px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold ring-1 ring-gold/60 md:text-sm">
            {campaign.theme === 'natal' && <Gift size={15} aria-hidden />} {campaign.name} · até {campaign.until}
          </p>
        )}
        <h1 className="text-[2.5rem] font-semibold uppercase leading-[1.12] lg:text-5xl 2xl:text-6xl">
          <span className="block">Vintage,</span>
          <span className="block text-gold">porque clássico</span>
          <span className="block">é eterno</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-on-dark lg:text-lg">
          Baterias, pratos e acessórios escolhidos por quem toca. Monte seu pedido aqui e feche direto com a loja pelo WhatsApp.
        </p>
        {/* Condições em destaque logo na primeira dobra */}
        <ul className="mt-6 hidden flex-wrap gap-2 md:flex" aria-label="Condições de pagamento">
          {hasPixDiscount && (
            <li className="flex items-baseline gap-1.5 rounded-md bg-gold px-3.5 py-2 text-ink">
              <strong className="font-display text-2xl font-semibold uppercase leading-none">{pixOffLabel}</strong>
              <span className="text-sm font-semibold">no Pix</span>
            </li>
          )}
          <li className="flex items-baseline gap-1.5 rounded-md px-3.5 py-2 ring-1 ring-gold">
            <strong className="font-display text-2xl font-semibold uppercase leading-none text-gold">{paymentTerms.maxInstallments}x sem juros</strong>
            <span className="text-sm font-semibold text-on-dark">no cartão</span>
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#categorias"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-secondary"
          >
            Ver produtos <ArrowRight size={18} aria-hidden />
          </a>
          <a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-md px-6 text-sm font-bold uppercase tracking-wide text-white ring-1 ring-white/60 transition hover:bg-white/10"
          >
            <MessageCircle size={18} aria-hidden /> Fale com a loja
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-6 text-3xl font-semibold uppercase text-ink md:mb-8 md:text-5xl">
      {children}
    </h2>
  );
}

/** Painel grande de foto com título sobreposto (padrão "LENDAS DO ROCK" da referência). */
function PhotoPanel({ href, image, alt, title, text, label, cta, position }: {
  href: string; image: string; alt: string; title: string; text: string; label: string; cta: string; position?: string;
}) {
  return (
    <Link href={href} className="group relative block aspect-[5/4] overflow-hidden bg-ink md:aspect-[3/4] lg:aspect-[4/5]">
      <SmartImage
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 768px) 34vw, 100vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
        style={{ objectPosition: position }}
      />
      <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(28,17,10,0.94)_0%,rgba(28,17,10,0.78)_32%,rgba(28,17,10,0.2)_62%,transparent_80%)]" aria-hidden />
      <span className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
        <span className="block font-display text-3xl font-semibold uppercase leading-none md:text-4xl xl:text-5xl">{title}</span>
        <span className="mt-3 block max-w-sm text-sm text-on-dark md:text-base">{text}</span>
        {/* A relação da loja com a marca fica aqui: dispensa o bloco "Revendedor autorizado" no fim da página */}
        <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-soft">{label}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gold">
          {cta} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
}

export default function Home() {
  const products = useProductsStore(state => state.products);
  const loaded = useProductsStore(state => state.loaded);

  const offers = products.filter(p => p.oldPrice && p.oldPrice > p.price && !p.soldOut).slice(0, 8);
  const featured = (products.some(p => p.featured) ? products.filter(p => p.featured) : products)
    .filter(p => !offers.includes(p))
    .slice(0, 8);

  const categoryTiles = CATEGORY_ORDER
    .map(id => categories.find(c => c.id === id))
    .filter((c): c is (typeof categories)[number] => Boolean(c))
    .map(cat => ({ ...cat, ...CATEGORY_PHOTOS[cat.id] }));

  return (
    <div className="min-h-screen bg-paper">

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <Header />
      <CategoryNav />

      <main id="main-content">
        {/* Na campanha a capa faz o papel do banner principal e já traz as condições */}
        {campaign?.banner ? <CampaignBanner campaign={{ ...campaign, banner: campaign.banner }} hasOffers={offers.length > 0} /> : (
          <>
            <Hero />
            <PaymentPerks />
          </>
        )}

        {/* Escolha pelo som logo no começo: é como o baterista decide um prato */}
        <section className="grid bg-ink text-white md:grid-cols-2" aria-labelledby="timbre-titulo">
          {/* No celular a lista vem primeiro e a foto fica baixa: o som não pode empurrar o resto da home */}
          <div className="relative order-2 aspect-[16/9] md:order-none md:aspect-auto md:min-h-[480px]">
            <SmartImage
              src="/fotos/ouca-pratos.jpg"
              alt="Prato Istanbul Agop Xist em primeiro plano"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: '50% 70%' }}
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-12 md:px-12 lg:px-20">
            <h2 id="timbre-titulo" className="text-3xl font-semibold uppercase leading-none md:text-5xl">
              Escolha pelo <span className="text-gold">som</span>
            </h2>
            <p className="mt-5 max-w-md text-on-dark-soft">
              Cada prato tem um timbre. Comece pelo som que você procura e, se ficar entre dois, pergunte pra gente pelo WhatsApp.
            </p>
            <ul className="mt-8 max-w-md divide-y divide-white/15 border-y border-white/15">
              {TIMBRES.map(t => (
                <li key={t.id}>
                  <Link
                    href={`/pratos?timbre=${t.id}`}
                    className="group flex min-h-12 items-center gap-4 py-3 transition hover:text-gold"
                  >
                    <span className="w-24 flex-shrink-0 font-display text-lg font-semibold uppercase tracking-wide">{t.label}</span>
                    <span className="flex-1 text-sm text-on-dark-soft">{t.hint}</span>
                    <ArrowRight size={18} className="flex-shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`${contactInfo.whatsapp}?text=${encodeURIComponent('Olá! Estou em dúvida sobre o som de um prato.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold hover:underline"
            >
              <MessageCircle size={18} aria-hidden /> Tirar dúvida sobre um prato
            </a>
          </div>
        </section>

        {/* Compre por categoria: fotos grandes do ensaio */}
        <section id="categorias" className="scroll-mt-32 py-12 md:py-20" aria-labelledby="categorias-titulo">
          <div className="container mx-auto px-4">
            <SectionTitle id="categorias-titulo">Compre por categoria</SectionTitle>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {categoryTiles.map(cat => (
                <li key={cat.id}>
                  <Link href={`/${cat.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-ink">
                    <SmartImage
                      src={cat.image}
                      alt=""
                      fill
                      sizes="(min-width: 1536px) 480px, (min-width: 768px) 30vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      style={{ objectPosition: cat.position }}
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(28,17,10,0.85)_0%,rgba(28,17,10,0.1)_45%,transparent_65%)]" aria-hidden />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 md:p-6">
                      <span className="grid gap-1.5">
                        <span className="font-display text-xl font-semibold uppercase leading-none text-white md:text-4xl">
                          {cat.name}
                        </span>
                        {loaded && !products.some(p => p.category === cat.id) && (
                          <span className="text-xs font-semibold uppercase tracking-wide text-gold md:text-sm">Sob encomenda</span>
                        )}
                      </span>
                      <ArrowRight className="mb-0.5 h-5 w-5 flex-shrink-0 text-gold transition-transform group-hover:translate-x-1 md:h-7 md:w-7" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {offers.length > 0 && (
          <section id="ofertas" className="scroll-mt-32 bg-white py-12 md:py-20" aria-labelledby="ofertas-titulo">
            <div className="container mx-auto px-4">
              <SectionTitle id="ofertas-titulo">Ofertas da casa</SectionTitle>
              <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
                {offers.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* As três marcas da casa, cada uma apresentada uma vez (com a relação da loja com ela) */}
        <section aria-label="Marcas da casa" className="grid md:grid-cols-3">
          <PhotoPanel
            href="/pratos"
            image="/fotos/ed-istanbul.jpg"
            alt="Prato Istanbul Agop cobrindo metade do rosto do Daniel"
            title="Istanbul Agop"
            text="Pratos turcos martelados à mão, um a um. Cada peça tem voz própria."
            label="Distribuidor oficial"
            cta="Ver pratos"
            position="40% 50%"
          />
          <PhotoPanel
            href="/wincent"
            image="/fotos/ed-wincent-couro.jpg"
            alt="Baquetas Wincent sobre o sofá de couro, com pratos ao fundo"
            title="Wincent"
            text="Baquetas suecas com madeira selecionada e equilíbrio para todos os estilos."
            label="Revenda autorizada"
            cta="Ver baquetas"
            position="50% 70%"
          />
          <PhotoPanel
            href="/caixas"
            image="/fotos/hero-caixa-martelada.jpg"
            alt="Caixa Pinguim Real com casco martelado e a etiqueta assinada da Torelli"
            title="Pinguim"
            text="Caixas brasileiras da Torelli em alumínio, latão e cobre martelado."
            label="Revenda autorizada"
            cta="Ver caixas"
            position="70% 60%"
          />
        </section>

        {featured.length > 0 && (
          <section id="destaques" className="scroll-mt-32 py-12 md:py-20" aria-labelledby="destaques-titulo">
            <div className="container mx-auto px-4">
              <SectionTitle id="destaques-titulo">Escolhas da casa</SectionTitle>
              <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
                {featured.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
