export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-on-surface">Tableau de bord</h1>
        <p className="text-text-secondary">Vue d'ensemble de votre boutique BOMBAA</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-default p-6 rounded-lg shadow-sm border border-border-default">
          <p className="text-sm font-medium text-text-secondary">Commandes aujourd'hui</p>
          <p className="text-2xl font-bold text-on-surface mt-1">—</p>
        </div>
        <div className="bg-surface-default p-6 rounded-lg shadow-sm border border-border-default">
          <p className="text-sm font-medium text-text-secondary">Chiffre d'affaires</p>
          <p className="text-2xl font-bold text-on-surface mt-1">0 XOF</p>
        </div>
        <div className="bg-surface-default p-6 rounded-lg shadow-sm border border-border-default">
          <p className="text-sm font-medium text-text-secondary">Produits actifs</p>
          <p className="text-2xl font-bold text-on-surface mt-1">—</p>
        </div>
        <div className="bg-surface-default p-6 rounded-lg shadow-sm border border-border-default">
          <p className="text-sm font-medium text-text-secondary">Stocks bas</p>
          <p className="text-2xl font-bold text-on-surface mt-1">—</p>
        </div>
      </div>
    </div>
  );
}
