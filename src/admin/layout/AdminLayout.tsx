import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, CreditCard, Users, Shield, Settings, LogOut, Tag, Folder, SlidersHorizontal, Bell, Menu, User } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { useAuth } from '@/shared/hooks/useAuth';

interface MenuItem {
  name: string;
  path: string;
  icon: any;
}

interface SectionItem {
  name: string;
  icon: any;
  items: MenuItem[];
}

const menuSections: SectionItem[] = [
  {
    name: 'Tableau de bord',
    icon: LayoutDashboard,
    items: [{ name: 'Dashboard', path: '/admin', icon: LayoutDashboard }],
  },
  {
    name: 'Catalogue',
    icon: Package,
    items: [
      { name: 'Produits', path: '/admin/catalog', icon: Package },
      { name: 'Marques', path: '/admin/brands', icon: Tag },
      { name: 'Catégories', path: '/admin/categories', icon: Folder },
      { name: 'Attributs', path: '/admin/attributes', icon: SlidersHorizontal },
      { name: 'Valeurs attributs', path: '/admin/attribute-values', icon: Folder },
      { name: 'Stocks', path: '/admin/stocks', icon: Shield },
    ],
  },
  {
    name: 'Commandes & Paiements',
    icon: ShoppingCart,
    items: [
      { name: 'Commandes', path: '/admin/orders', icon: ShoppingCart },
      { name: 'Paiements', path: '/admin/payments', icon: CreditCard },
    ],
  },
  {
    name: 'Clients & Support',
    icon: Users,
    items: [{ name: 'Clients', path: '/admin/customers', icon: Users }],
  },
  {
    name: 'Paramètres',
    icon: Settings,
    items: [{ name: 'Paramètres', path: '/admin/settings', icon: Settings }],
  },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-surface-default border-r border-border-default z-30 flex flex-col">
        <div className="p-4 border-b border-border-default">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-on-primary">
                <span className="font-bold text-xl">B</span>
              </div>
              <div>
                <span className="font-bold text-lg text-on-surface tracking-tight">BOMBAA</span>
                <div className="text-xs text-text-secondary uppercase tracking-wider">Administration</div>
              </div>
            </div>
            <button className="p-2 rounded-md text-text-secondary hover:bg-surface-subtle hover:text-primary transition-colors md:hidden" aria-label="Menu">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {menuSections.map((section) => (
            <div key={section.name} className="mb-2">
              <div className="flex items-center gap-2 px-3 py-1.5 text-xs text-text-secondary font-semibold uppercase tracking-wider select-none">
                {section.icon && <section.icon className="w-4 h-4" />}
                {section.name}
              </div>
              {section.items.map((item) => (
                <Link key={item.name} to={item.path} className={cn(
                  'flex items-center gap-3 px-6 py-2 rounded-l-lg text-sm transition-colors',
                  location.pathname === item.path ? 'bg-surface-muted text-primary font-medium' : 'text-text-secondary hover:bg-surface-muted hover:text-primary'
                )}>
                  <item.icon className="w-3 h-3" />
                  {item.name}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-border-default">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-text-secondary hover:bg-surface-muted hover:text-state-error transition-colors">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-surface">
        {/* TopBar */}
        <header className="bg-surface-default border-b border-border-default sticky top-0 z-30 flex items-center justify-between px-6 py-2.5 z-30">
          <div className="flex items-center gap-4 flex-1 max-w-[1320px] mx-auto">
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-md text-text-secondary hover:bg-surface-subtle hover:text-primary transition-colors md:hidden" aria-label="Menu">
                <Menu className="w-5 h-5" />
              </button>
              <Link to="/" className="text-headline-md font-headline-md tracking-widest uppercase font-bold text-primary focus:outline-none">
                BOMBAA
              </Link>
            </div>
            <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
              {menuSections[0].items.map((item) => (
                <Link key={item.name} to={item.path} className={cn(
                  'px-3 py-2 rounded-md text-sm text-text-secondary hover:text-text-primary transition-colors',
                  location.pathname === item.path ? 'bg-surface-muted text-primary font-medium' : ''
                )}>
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block w-64">
              <input type="text" placeholder="Rechercher…" className="w-full pl-9 pr-4 py-1.5 bg-surface-subtle border border-border-default rounded-lg text-sm text-text-primary focus:border-primary focus:outline-none transition-colors" />
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-text-disabled"><span className="material-symbols-outlined">search</span></span>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-md text-text-secondary hover:bg-surface-subtle hover:text-primary transition-colors" aria-label="Notifications">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-surface-default"></span>
              </button>
              <div className="flex items-center gap-2 pl-2 border-l border-border-default">
                <div className="flex flex-col text-right">
                  <span className="text-sm font-medium text-on-surface">Admin</span>
                  <span className="text-xs text-text-secondary">Admin</span>
                </div>
                <button className="flex items-center gap-2 px-2 py-1 rounded-lg text-text-secondary hover:bg-surface-subtle hover:text-primary transition-colors">
                  <User className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-surface p-6">
          {/* Children will be rendered here */}
        </main>
      </div>
    </div>
  );
}