import { useState } from 'react';
import { cn } from '@/shared/lib/utils';

export default function CatalogFilters({ onReset }: { onReset?: () => void }) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 250000 });
  const [selectedStock, setSelectedStock] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const handleReset = () => {
    setSelectedCategories([]);
    setPriceRange({ min: 0, max: 250000 });
    setSelectedStock([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    onReset?.();
  };

  const categories = [
    { id: 'all', name: 'Tout voir', count: 48 },
    { id: 'pret-a-porter', name: 'Prêt-à-Porter', count: 18 },
    { id: 'maroquinerie', name: 'Maroquinerie', count: 12 },
    { id: 'chaussures', name: 'Chaussures', count: 10 },
    { id: 'accessoires', name: 'Accessoires & Bijoux', count: 8 },
  ];

  const stockOptions = [
    { id: 'en-stock', name: 'En stock', count: 48 },
    { id: 'series-limitees', name: 'Séries Limitées / Capsules', count: 12 },
    { id: 'precommande', name: 'Précommande', count: 4 },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'Unique'];

  const colors = [
    { id: 'noir-pur', name: 'Noir Pur', color: '#000000' },
    { id: 'anthracite', name: 'Anthracite', color: '#313030' },
    { id: 'craie', name: 'Craie / Blanc Minéral', color: '#f4f0ef' },
    { id: 'cuir-brut', name: 'Cuir Brut', color: '#8c6d58' },
  ];

  const toggleItem = (id: string, setSelected: React.Dispatch<React.SetStateAction<string[]>>) => {
    setSelected((prev: string[]) => {
      if (prev.includes(id)) {
        return prev.filter((pid: string) => pid !== id);
      }
      return [...prev, id];
    });
  };

  return (
    <aside className="lg:col-span-3 space-y-8 bg-surface-default border border-border-default rounded-lg p-6 lg:sticky lg:top-28">
      <div className="flex items-center justify-between pb-4 border-b border-border-default">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-primary">tune</span>
          <span className="text-headline-xs font-headline-xs uppercase tracking-wider text-primary font-semibold">
            Filtres
          </span>
        </div>
        <button
          className="text-label-sm font-label-sm text-text-secondary hover:text-primary transition-colors underline decoration-border-strong underline-offset-4"
          type="button"
          onClick={handleReset}
        >
          Réinitialiser
        </button>
      </div>

      {/* 1. Categories */}
      <div className="space-y-3 pb-6 border-b border-border-default">
        <h2 className="text-label-sm font-label-sm uppercase tracking-wider text-text-primary font-semibold">
          Catégories
        </h2>
        <div className="space-y-2.5">
          {categories.map((category) => {
            const isSelected = selectedCategories.includes(category.id);
            return (
              <label
                key={category.id}
                className="flex items-center justify-between text-body-md font-body-md text-text-primary hover:text-primary cursor-pointer group"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleItem(category.id, setSelectedCategories)}
                    className="rounded border-border-strong text-primary focus:ring-0 w-4 h-4 cursor-pointer"
                  />
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {category.name}
                  </span>
                </span>
                <span className="text-label-sm font-label-sm text-text-disabled">
                  {category.count}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Price Range in FCFA */}
      <div className="space-y-4 pb-6 border-b border-border-default">
        <div className="flex items-center justify-between">
          <h2 className="text-label-sm font-label-sm uppercase tracking-wider text-text-primary font-semibold">
            Gamme de Prix (FCFA)
          </h2>
          <span className="text-label-sm font-label-sm text-secondary" id="price-display">
            ≤ {priceRange.max.toLocaleString('fr-FR')} FCFA
          </span>
        </div>
        <input
          className="w-full h-1 bg-surface-muted rounded appearance-none cursor-pointer accent-primary"
          max="250000"
          min="0"
          onInput={(e) => {
            const val = parseInt((e.target as HTMLInputElement).value);
            setPriceRange((prev: { min: number; max: number }) => ({ ...prev, max: val }));
          }}
          step="5000"
          type="range"
          value={priceRange.max}
        />
        <div className="grid grid-cols-2 gap-3 text-body-md font-body-md">
          <div>
            <span className="text-label-sm font-label-sm text-text-secondary block mb-1">Min</span>
            <input
              className="w-full text-center bg-surface-subtle border border-border-default rounded-lg py-1.5 text-text-primary"
              readOnly
              type="text"
              value={`0 FCFA`}
            />
          </div>
          <div>
            <span className="text-label-sm font-label-sm text-text-secondary block mb-1">Max</span>
            <input
              className="w-full text-center bg-surface-subtle border border-border-default rounded-lg py-1.5 text-text-primary"
              readOnly
              type="text"
              value={`${priceRange.max.toLocaleString('fr-FR')} FCFA`}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            className="px-2.5 py-1 text-label-sm font-label-sm rounded-lg bg-surface-subtle hover:bg-surface-container border border-border-default text-text-secondary hover:text-text-primary transition-colors"
          >
            &lt; 50 000
          </button>
          <button
            className="px-2.5 py-1 text-label-sm font-label-sm rounded-lg bg-surface-subtle hover:bg-surface-container border border-border-default text-text-secondary hover:text-text-primary transition-colors"
          >
            50k - 100k
          </button>
          <button
            className="px-2.5 py-1 text-label-sm font-label-sm rounded-lg bg-surface-subtle hover:bg-surface-container border border-border-default text-text-secondary hover:text-text-primary transition-colors"
          >
            &gt; 100 000
          </button>
        </div>
      </div>

      {/* 3. Availability */}
      <div className="space-y-3 pb-6 border-b border-border-default">
        <h2 className="text-label-sm font-label-sm uppercase tracking-wider text-text-primary font-semibold">
          Disponibilité
        </h2>
        <div className="space-y-2">
          {stockOptions.map((stock) => {
            const isSelected = selectedStock.includes(stock.id);
            return (
              <label
                key={stock.id}
                className="flex items-center gap-2.5 text-body-md font-body-md text-text-primary hover:text-primary cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleItem(stock.id, setSelectedStock)}
                  className="rounded border-border-strong text-primary focus:ring-0 w-4 h-4 cursor-pointer"
                />
                <span>{stock.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. Size Filter */}
      <div className="space-y-3 pb-6 border-b border-border-default">
        <div className="flex items-center justify-between">
          <h2 className="text-label-sm font-label-sm uppercase tracking-wider text-text-primary font-semibold">
            Taille
          </h2>
          <a href="#" className="text-label-sm font-label-sm text-text-secondary hover:text-primary transition-colors">
            Guide
          </a>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                className={cn(
                  'h-9 rounded-lg text-body-md font-body-md transition-colors',
                  isSelected
                    ? 'bg-primary border-primary text-on-primary font-medium'
                    : 'border border-border-default text-text-secondary hover:border-primary'
                )}
                onClick={() => toggleItem(size, setSelectedSizes)}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Shades & Finishes */}
      <div className="space-y-3 pb-6 border-b border-border-default">
        <div className="flex items-center justify-between">
          <h2 className="text-label-sm font-label-sm uppercase tracking-wider text-text-primary font-semibold">
            Teinte & Finition
          </h2>
          <a href="#" className="text-label-sm font-label-sm text-text-secondary hover:text-primary transition-colors">
            Guide
          </a>
        </div>
        <div className="space-y-2">
          {colors.map((color) => {
            const isSelected = selectedColors.includes(color.id);
            return (
              <label
                key={color.id}
                className="flex items-center gap-3 text-body-md font-body-md text-text-primary hover:text-primary cursor-pointer group"
                onClick={() => toggleItem(color.id, setSelectedColors)}
              >
                <span
                  className={cn(
                    'w-4 h-4 rounded-full border border-border-strong inline-block',
                    isSelected && 'ring-2 ring-primary'
                  )}
                />
                <span>{color.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Filter Action Buttons */}
      <div className="pt-2 space-y-2">
        <button className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded-lg text-button font-button transition-all duration-150 uppercase tracking-wider">
          Appliquer les filtres
        </button>
        <button
          className="w-full py-2.5 bg-surface-subtle hover:bg-surface-container border border-border-default text-text-primary rounded-lg text-button font-button transition-all duration-150"
          onClick={handleReset}
        >
          Réinitialiser tout
        </button>
      </div>
    </aside>
  );
}