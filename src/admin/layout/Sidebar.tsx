import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, CreditCard, Users, Shield, Settings, LogOut } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface SidebarProps {
  className?: string;
}

const menu = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Catalogue', path: '/admin/catalog', icon: Package },
  { name: 'Commandes', path: '/admin/orders', icon: ShoppingCart },
  { name: 'Paiements', path: '/admin/payments', icon: CreditCard },
  { name: 'Clients', path: '/admin/customers', icon: Users },
  { name: 'Stocks', path: '/admin/stocks', icon: Shield },
  { name: 'Paramètres', path: '/admin/settings', icon: Settings },
];

export default function Sidebar({ className }: SidebarProps) {
  return (
    <aside className={cn('bg-surface-default border-r border-border-default flex flex-col', className)}>
      <div className="p-4 border-b border-border-default">
        <span className="font-bold text-primary text-lg">BOMBAA</span>
        <span className="text-xs text-text-secondary block mt-1">Admin</span>
      </div>
      <nav className="flex-1 px-2 space-y-1">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              'text-text-secondary hover:bg-surface-muted hover:text-primary'
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-border-default">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-text-secondary hover:bg-surface-muted rounded-md">
          <LogOut className="w-4 h-4" /> Déconnexion
        </button>
      </div>
    </aside>
  );
}
