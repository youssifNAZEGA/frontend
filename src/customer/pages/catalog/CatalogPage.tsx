import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { catalogService } from '@/shared/services/catalog';
import { Product } from '@/shared/types/catalog.types';
import CatalogFilters from '@/customer/components/catalog/CatalogFilters';
import ProductCard from '@/customer/components/product/ProductCard';
import { Input } from '@/shared/components/ui/input';
import { Search } from 'lucide-react';

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortValue, setSortValue] = useState('nouveautes');

  const resetSort = () => setSortValue('nouveautes');

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['products', searchQuery],
    queryFn: async () => {
      const res = await catalogService.getProducts({
        search: searchQuery || undefined,
        page_size: 20,
      });
      return res.data;
    },
  });

  const products: Product[] = data?.results || [];

  if (isLoading && !data) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement…</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <span className="material-symbols-outlined text-4xl text-state-error mx-auto mb-4">
            error
          </span>
          <h2 className="text-headline-md font-bold text-on-surface mb-2">Erreur</h2>
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les produits'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-6 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" />
            <Input
              type="search"
              placeholder="Rechercher un produit…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-3 hidden lg:block space-y-6">
            <CatalogFilters onReset={resetSort} />
          </aside>

          {/* Products */}
          <section className="lg:col-span-9 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-border-default pb-6">
              <div className="flex items-center gap-2">
                <span className="text-body-md font-body-md font-medium text-text-primary">
                  {products.length} produits trouvés
                </span>
                <span className="text-text-disabled">•</span>
                <span className="text-body-md font-body-md text-text-secondary">
                  Filtré par disponibilité et nouveautés
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-[11px] font-medium text-text-secondary">
                  <span>Trier par :</span>
                  <select
                    value={sortValue}
                    onChange={(e) => setSortValue(e.target.value)}
                    className="appearance-none bg-surface-default border border-border-default rounded-lg text-body-md font-body-md text-text-primary pl-3 pr-8 py-1.5 focus:border-border-strong focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="nouveautes">Nouveautés</option>
                    <option value="prix-croissant">Prix croissant</option>
                    <option value="prix-decroissant">Prix décroissant</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-secondary text-[18px]">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
              {products.length === 0 && (
                <div className="col-span-full text-center py-20 text-text-disabled">
                  <span className="material-symbols-outlined text-[48px] mb-4">search_off</span>
                  <p className="text-headline-xs font-headline-xs text-text-primary">Aucun produit trouvé</p>
                  <p className="text-body-md font-body-md text-text-secondary">Aucun produit ne correspond à vos critères.</p>
                </div>
              )}
            </div>

            <div className="mt-12 text-center">
              <a href="#" className="inline-flex items-center gap-3 px-8 py-3.5 bg-surface-default border border-border-strong hover:border-primary text-text-primary rounded-lg text-button font-button transition-colors">
                <span>Voir tout le catalogue ({products.length} produits)</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}