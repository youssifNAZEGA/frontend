import { Product } from '@/shared/types/catalog.types';
import { getImageUrl } from '@/shared/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const primaryImage =
    product.images?.find((img) => img.is_primary) ?? product.images?.[0];

  return (
    <article className="group bg-surface-default border border-border-default rounded-lg overflow-hidden flex flex-col justify-between">
      <div>
        {/* Image Box with Badge & Wishlist */}
        <div className="relative w-full aspect-[3/4] bg-surface-subtle overflow-hidden">
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt={product.name}
            src={getImageUrl(primaryImage?.image || '')}
          />
          {product.is_active && primaryImage?.is_primary && (
            <span className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full">
              Nouveau
            </span>
          )}
          <button
            aria-label="Ajouter aux favoris"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface-default/90 backdrop-blur border border-border-default flex items-center justify-center text-primary hover:text-error transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">favorite</span>
          </button>
        </div>
        <div className="p-5 pb-0">
          <span className="text-label-sm font-label-sm uppercase tracking-wider text-text-secondary block mb-1">
            {product.categories?.[0]?.name || 'Catalogue'}
          </span>
          <h3 className="text-headline-xs font-headline-xs text-text-primary font-semibold mb-2 group-hover:text-primary">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-body-lg font-body-lg font-bold text-primary">
              {product.base_price} FCFA
            </span>
            <span className="text-label-sm font-label-sm text-text-disabled">
              TVA incluse
            </span>
          </div>
        </div>
        <div className="p-5 pt-3 border-t border-border-default mt-4 bg-surface-subtle/50">
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] font-medium text-text-secondary">
              {product.variants?.[0]?.stock?.quantity ?? 0} disponible
            </div>
            <button
              className="px-3.5 py-2 bg-primary hover:bg-primary-container text-on-primary rounded-lg text-button font-button flex items-center gap-1.5 text-xs transition-colors"
              disabled={!product.variants?.[0]?.stock?.quantity}
            >
              <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
              <span>Ajouter</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}