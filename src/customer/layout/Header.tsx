import { Link } from 'react-router-dom';
import { ShoppingCart, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-surface-default border-b border-border-default px-4 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <span className="font-bold text-primary text-lg">BOMBAA</span>
      </Link>
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-disabled" />
          <input type="text" placeholder="Rechercher des produits..." className="pl-10 pr-4 py-1.5 border border-border-default rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
        </div>
        <Link to="/cart" className="relative p-2 text-text-secondary hover:text-primary">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-state-error rounded-full" />
        </Link>
        <button className="px-3 py-1.5 text-sm font-medium text-on-primary bg-primary rounded-md hover:bg-primary/80">Connexion</button>
      </div>
    </header>
  );
}
