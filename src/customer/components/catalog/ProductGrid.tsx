import { useState } from 'react';
import { Product } from '@/shared/types/catalog.types';
import { cn } from '@/shared/lib/utils';
import ProductCard from '@/customer/components/product/ProductCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const [viewMode, setViewMode] = useState<'grid-3' | 'grid-4'>('grid-4');

  return (
    <section className="max-w-[1320px] mx-auto px-6 py-10">
      {/* Section Header & Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-border-default pb-6">
        <div>
          <span className="text-label-sm font-label-sm tracking-wider uppercase text-text-secondary">
            Catalogue Rigoureux
          </span>
          <h1 className="text-headline-lg font-headline-lg text-text-primary mt-1">
            Sélection en Vedette
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {/* View Toggle */}
          <div className="hidden sm:flex items-center border border-border-default rounded-lg p-0.5 bg-surface-subtle">
            <button
              className={cn(
                'px-1.5 rounded-lg',
                viewMode === 'grid-3'
                  ? 'bg-surface-default text-primary shadow-sm'
                  : 'text-text-secondary hover:text-primary'
              )}
              onClick={() => setViewMode('grid-3')}
              title="Grille 3 colonnes"
            >
              <span className="material-symbols-outlined text-[20px]">grid_view</span>
            </button>
            <button
              className={cn(
                'px-1.5 rounded-lg',
                viewMode === 'grid-4'
                  ? 'bg-surface-default text-primary shadow-sm'
                  : 'text-text-secondary hover:text-primary'
              )}
              onClick={() => setViewMode('grid-4')}
              title="Grille 4 colonnes"
            >
              <span className="material-symbols-outlined text-[20px]">view_column</span>
            </button>
          </div>
          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <label className="text-label-sm font-label-sm text-text-secondary whitespace-nowrap">
              Trier par :
            </label>
            <select
              className="appearance-none bg-surface-default border border-border-default rounded-lg text-body-md font-body-md text-text-primary pl-3 pr-8 py-1.5 focus:border-border-strong focus:outline-none transition-colors cursor-pointer"
              defaultValue="nouveautes"
            >
              <option value="nouveautes">Nouveautés</option>
              <option value="prix-croissant">Prix croissant</option>
              <option value="prix-decroissant">Prix décroissant</option>
              <option value="plus-demandees">Pièces les plus demandées</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-[18px]">
              expand_more
            </span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className={`grid gap-6 transition-all duration-200 ${viewMode === 'grid-3' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {products.length === 0 && (
          <div className="col-span-full text-center py-20 text-text-disabled">
            <span className="material-symbols-outlined text-[48px] mb-4">search_off</span>
            <p className="text-headline-xs font-headline-xs text-text-primary">Aucun produit trouvé</p>
            <p className="text-body-md font-body-md text-text-secondary">Aucun produit ne correspond à vos filtres.</p>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <a href="#" className="inline-flex items-center gap-3 px-8 py-3.5 bg-surface-default border border-border-strong hover:border-primary text-text-primary rounded-lg text-button font-button transition-colors">
          <span>Voir tout le catalogue ({products.length} produits)</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
    </section>
  );
}