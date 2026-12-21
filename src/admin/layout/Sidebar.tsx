import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, CreditCard, Users, Shield, Settings, LogOut, Tag, Folder, SlidersHorizontal, Layout } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { useAuth } from '@/shared/hooks/useAuth';

interface SidebarProps {
  className?: string;
}

const menu = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Catalogue', path: '/admin/catalog', icon: Package },
  { name: 'Marques', path: '/admin/brands', icon: Tag },
  { name: 'Catégories', path: '/admin/categories', icon: Folder },
  { name: 'Attributs', path: '/admin/attributes', icon: SlidersHorizontal },
  { name: 'Valeurs attributs', path: '/admin/attribute-values', icon: Layout },
  { name: 'Commandes', path: '/admin/orders', icon: ShoppingCart },
  { name: 'Paiements', path: '/admin/payments', icon: CreditCard },
  { name: 'Clients', path: '/admin/customers', icon: Users },
  { name: 'Stocks', path: '/admin/stocks', icon: Shield },
  { name: 'Paramètres', path: '/admin/settings', icon: Settings },
];

export default function Sidebar({ className }: SidebarProps) {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className={cn('bg-surface-default border-r border-border-default flex flex-col', className)}>
      <div className="p-4 border-b border-border-default">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-on-primary">
              <span className="font-bold text-xl">B</span>
            </div>
            <div>
              <div className="font-headline-sm text-headline-sm font-bold tracking-tight text-primary leading-tight">BOMBAA</div>
              <div className="font-label-sm text-label-sm text-text-secondary uppercase tracking-widest text-[10px]">Administration</div>
            </div>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary font-medium transition-colors',
              'hover:bg-surface-muted hover:text-primary'
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-border-default">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-text-secondary hover:bg-surface-muted hover:text-state-error transition-colors"
        >
          <LogOut className="w-4 h-4" /> Deconnexion
        </button>
      </div>
    </aside>
  );
}
