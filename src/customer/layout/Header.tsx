import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { ShoppingBag, Heart, User, Search } from 'lucide-react';
import { Input } from '@/shared/components/ui/input';
import { cn } from '@/shared/lib/utils';

export default function Header() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const navItems = [
    { name: 'Nouveautés', href: '#nouveautes' },
    { name: 'Femme', href: '#femme' },
    { name: 'Homme', href: '#homme' },
    { name: 'Accessoires', href: '#accessoires' },
    { name: 'Éditions Limitées', href: '#editions-limitees' },
  ];

  return (
    <header className="bg-surface-default border-b border-border-default sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <aside className="bg-primary text-on-primary text-center py-2 px-4 border-b border-border-default">
        <p className="font-label-sm text-label-sm tracking-wider uppercase font-semibold">
          Livraison offerte en point relais dès 50 000 FCFA d'achats | Expédition sous 24H
        </p>
      </aside>

      <div className="bg-surface-default">
        <div className="max-w-[1320px] mx-auto px-6 h-20 flex items-center justify-between gap-8">
          {/* Left: Logo & Core Navigation */}
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="text-headline-md font-headline-md tracking-widest uppercase font-bold text-primary focus:outline-none"
            >
              BOMBAA
            </Link>
<nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'pb-1 font-semibold text-body-md font-body-md transition-colors',
                    location.pathname === item.href
                      ? 'border-b-2 border-primary text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Search Bar & Actions */}
          <div className="flex items-center gap-5 flex-1 max-w-xl justify-end">
            {/* Search Field */}
            <div className="relative w-full max-w-xs hidden sm:block">
              <label htmlFor="site-search" className="sr-only">
                Rechercher un produit
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                <Search className="text-[18px]" />
              </div>
              <Input
                id="site-search"
                type="search"
                placeholder="Rechercher un produit, une référence..."
                className="w-full pl-9 pr-4 py-2 bg-surface-subtle border border-border-default rounded-lg text-body-md font-body-md text-text-primary placeholder:text-text-disabled focus:border-primary focus:ring-0 focus:outline-none transition-colors"
              />
            </div>

            {/* Trailing Actions Cluster */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Wishlist Action */}
              <a
                aria-label="Favoris"
                href="#wishlist"
                className="relative p-2 rounded-lg text-text-primary hover:bg-surface-subtle transition-colors flex items-center justify-center"
              >
                <Heart className="text-[22px]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
              </a>

              {/* Account Action */}
              <a
                aria-label="Mon compte"
                href={isAuthenticated ? '/account' : '/login'}
                className="p-2 rounded-lg text-text-primary hover:bg-surface-subtle transition-colors flex items-center justify-center"
              >
                <User className="text-[22px]" />
              </a>

              {/* Cart Action */}
              <button
                aria-label="Panier d'achats"
                type="button"
                className="flex items-center gap-2 px-3 py-2 bg-surface-subtle hover:bg-surface-muted rounded-lg border border-border-default text-text-primary transition-colors"
              >
                <ShoppingBag className="text-[20px]" />
                <span className="text-button font-button tracking-tight">Cart (0)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
