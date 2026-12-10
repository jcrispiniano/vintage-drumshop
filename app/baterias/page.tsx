'use client';
import { useState } from 'react';
import { useProductsStore } from '@/lib/productsStore';
import { brandCounts, brandOf } from '@/lib/brands';
import BrandFilter from '@/components/BrandFilter';
import CatalogGrid from '@/components/CatalogGrid';
import Header from '@/components/Header';
import CategoryNav from '@/components/CategoryNav';

export default function BateriasPage() {
  const products = useProductsStore(state => state.products);
  const [activeBrand, setActiveBrand] = useState('todas');

  const allProducts = products.filter(p => p.category === 'baterias');
  const brands = brandCounts(allProducts);
  const filtered = activeBrand === 'todas'
    ? allProducts
    : allProducts.filter(p => brandOf(p) === activeBrand);

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <CategoryNav currentCategory="baterias" />

      <section className="category-hero category-hero--photo" style={{ '--hero-img': "url('/fotos/banner-baterias.jpg')" } as React.CSSProperties}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="category-hero__title">Baterias acústicas</h1>
          <p className="category-hero__lead">Kits montados e testados por quem toca. Pergunte pelo WhatsApp e a gente ajuda a escolher.</p>
        </div>
      </section>

      <BrandFilter brands={brands} total={allProducts.length} active={activeBrand} onChange={setActiveBrand} />

      <CatalogGrid
        products={filtered}
        categoryName="Baterias"
        totalInCategory={allProducts.length}
        onClearFilters={() => setActiveBrand('todas')}
      />
    </div>
  );
}
