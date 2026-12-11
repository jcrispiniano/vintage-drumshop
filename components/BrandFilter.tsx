'use client';

import Image from 'next/image';
import { brandLabel, brandLogo, isGenericBrand } from '@/lib/brands';

interface BrandFilterProps {
  brands: { id: string; count: number }[];
  total: number;
  active: string;
  onChange: (brand: string) => void;
}

const chip = (on: boolean) =>
  `flex h-11 flex-shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold tabular-nums transition ${
    on ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-line hover:ring-ink/40'
  }`;

/** Filtro por marca das páginas de categoria, preso abaixo do menu. Marca com logo aparece pela logo. */
export default function BrandFilter({ brands, total, active, onChange }: BrandFilterProps) {
  if (brands.length < 2) return null;

  return (
    <div className="sticky top-[108px] z-40 border-b border-line bg-white md:top-[124px]">
      <div className="container mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-2.5 scrollbar-hide" role="group" aria-label="Filtrar por marca">
          <button type="button" onClick={() => onChange('todas')} aria-pressed={active === 'todas'} className={chip(active === 'todas')}>
            Todas ({total})
          </button>
          {brands.map(({ id, count }) => {
            const logo = brandLogo(id);
            const label = isGenericBrand(id) ? 'Outras' : brandLabel(id);
            const on = active === id;
            return (
              <button key={id} type="button" onClick={() => onChange(id)} aria-pressed={on} className={chip(on)}>
                {logo ? (
                  <Image
                    src={logo.src}
                    alt={label}
                    width={logo.width}
                    height={logo.height}
                    unoptimized
                    className={`h-7 w-auto ${on ? 'invert' : ''}`}
                  />
                ) : label}
                <span className={on ? 'text-white/80' : 'text-ink-soft'}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
