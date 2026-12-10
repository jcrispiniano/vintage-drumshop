'use client';
import { useState } from 'react';

import { useProductsStore } from '@/lib/productsStore';
import { brandCounts, brandLabel, brandOf, isGenericBrand } from '@/lib/brands';
import type { Product } from '@/lib/products';
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';
import CatalogGrid from '@/components/CatalogGrid';
import BrandFilter from '@/components/BrandFilter';

// Série das caixas Pinguim (vem do nome); as outras marcas não têm série no card
function pinguimSerie(p: Product): string | undefined {
  if (p.brand !== 'pinguim') return undefined;
  const n = p.name.toLowerCase();
  if (n.includes('ice')) return 'Série Ice';
  if (n.includes('imperador')) return 'Série Imperador';
  if (n.includes('pollar')) return 'Série Pollar';
  if (n.includes('glacial')) return 'Série Glacial';
  return 'Série Real';
}

/** "Pearl, HardBeat e Pinguim" */
function joinBrands(ids: string[]) {
  const names = ids.filter(id => !isGenericBrand(id)).map(brandLabel);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}` : names[0] ?? '';
}

export default function CaixasPage() {
  const products = useProductsStore(state => state.products);
  const [marca, setMarca] = useState('todas');

  const allCaixas = products.filter(p => p.category === 'caixas');
  const brands = brandCounts(allCaixas);
  const categoryProducts = marca === 'todas' ? allCaixas : allCaixas.filter(p => brandOf(p) === marca);
  const brandNames = joinBrands(brands.map(b => b.id));

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <CategoryNav currentCategory="caixas" />

      {/* Hero */}
      <section className="category-hero category-hero--photo" style={{ '--hero-img': "url('/fotos/banner-caixas.jpg')" } as React.CSSProperties}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="category-hero__title text-balance">Caixas - A escolha ideal para o seu som está aqui</h1>
          {brandNames && <p className="category-hero__lead">{brandNames}, escolhidas por quem toca</p>}
        </div>
      </section>

      <BrandFilter brands={brands} total={allCaixas.length} active={marca} onChange={setMarca} />

      {/* Produtos */}
      <CatalogGrid
        products={categoryProducts}
        categoryName="Caixas"
        totalInCategory={allCaixas.length}
        onClearFilters={() => setMarca('todas')}
        typeLabel={pinguimSerie}
      />
    </div>
  );
}
