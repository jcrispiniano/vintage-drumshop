const BRAND_LABELS: Record<string, string> = {
  istanbul: 'Istanbul Agop',
  wincent: 'Wincent',
  dynabeat: 'Dynabeat',
  torelli: 'Torelli',
  pinguim: 'Pinguim',
  dw: 'DW',
  pearl: 'Pearl',
  hardbeat: 'HardBeat',
  rockkey: 'RockKey',
  tunebot: 'Tune-bot',
};

/** Marca genérica do cadastro ("outro") não deve aparecer para o cliente. */
export function isGenericBrand(brand: string) {
  return !brand || brand === 'outro';
}

export function brandLabel(brand: string) {
  return BRAND_LABELS[brand] ?? brand.charAt(0).toUpperCase() + brand.slice(1);
}

/** Logos das marcas (public/marcas), em preto sobre fundo transparente. */
const BRAND_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  pearl: { src: '/marcas/pearl.svg', width: 643, height: 315 },
  hardbeat: { src: '/marcas/hardbeat.png', width: 546, height: 418 },
};

export function brandLogo(brand: string) {
  return BRAND_LOGOS[brand];
}

/** Marcas de uma lista com a quantidade de cada: a maior primeiro, "outras" por último. */
export function brandCounts(products: { brand: string }[]) {
  const counts = new Map<string, number>();
  for (const p of products) {
    const id = isGenericBrand(p.brand) ? 'outro' : p.brand;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return [...counts]
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => Number(isGenericBrand(a.id)) - Number(isGenericBrand(b.id)) || b.count - a.count);
}

/** A marca do produto, com a mesma regra de brandCounts para "outras". */
export function brandOf(product: { brand: string }) {
  return isGenericBrand(product.brand) ? 'outro' : product.brand;
}
