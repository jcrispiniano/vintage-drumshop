import { BadgePercent, CreditCard, Truck } from 'lucide-react';
import { campaign, hasPixDiscount, paymentTerms, pixOffLabel } from '@/lib/products';

/** Faixa de benefícios da home: parcelamento e desconto no Pix (quando há) em destaque, como na referência. */
export default function PaymentPerks() {
  const pix = { icon: BadgePercent, big: pixOffLabel, small: 'pagando no Pix' };
  const cartao = { icon: CreditCard, big: `${paymentTerms.maxInstallments}x sem juros`, small: 'no cartão de crédito' };
  // Na campanha o parcelamento é a condição especial e vem primeiro; sem desconto no Pix, só ele
  const perks = [
    ...(!hasPixDiscount ? [cartao] : campaign ? [cartao, pix] : [pix, cartao]),
    { icon: Truck, big: 'Todo o Brasil', small: 'frete calculado pelo CEP' },
  ];

  return (
    <section aria-label="Condições de pagamento" className={campaign ? 'neve border-b-[3px] border-gold bg-campaign' : 'border-b border-line bg-cream'}>
      {campaign && (
        <p className="container mx-auto px-4 pt-5 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold md:pt-7 md:text-base">
          {campaign.name} · condições especiais até {campaign.until}
        </p>
      )}
      <ul className={`container mx-auto grid ${perks.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} divide-x px-2 py-5 md:px-4 md:py-7 ${campaign ? 'divide-white/15' : 'divide-line'}`}>
        {perks.map(({ icon: Icon, big, small }) => (
          <li key={big} className="flex flex-col items-center gap-1 px-2 text-center md:flex-row md:justify-center md:gap-4 md:text-left">
            <Icon className={`h-7 w-7 flex-shrink-0 md:h-10 md:w-10 ${campaign ? 'text-gold' : 'text-primary'}`} strokeWidth={1.75} aria-hidden />
            <p className="leading-tight">
              <strong className={`block font-display text-lg font-semibold uppercase md:text-3xl ${campaign ? 'text-gold' : 'text-primary'}`}>{big}</strong>
              <span className={`text-xs md:text-base ${campaign ? 'text-on-dark-soft' : 'text-ink-soft'}`}>{small}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
