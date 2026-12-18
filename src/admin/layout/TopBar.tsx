import { Bell, Menu, UserCircle } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="bg-surface-default border-b border-border-default px-6 flex items-center justify-between h-16">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md text-text-secondary hover:bg-surface-muted">
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-on-surface">Tableau de bord</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-md text-text-secondary hover:bg-surface-muted">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-border-default">
          <span className="text-sm font-medium text-on-surface hidden sm:inline">Admin</span>
          <UserCircle className="w-8 h-8 rounded-full bg-surface-muted" />
        </div>
      </div>
    </header>
  );
}
