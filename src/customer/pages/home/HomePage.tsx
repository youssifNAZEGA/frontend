export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="py-8">
        <h1 className="text-3xl font-bold text-on-surface text-center">Bienvenue sur BOMBAA</h1>
        <p className="text-text-secondary text-center mt-2 max-w-2xl mx-auto">Découvrez nos produits et passez commande en toute simplicité.</p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {[1,2,3,4].map((i) => (
          <div key={i} className="bg-surface-default border border-border-default rounded-lg p-4 text-center">
            <div className="w-full h-32 bg-surface-muted rounded mb-3 mx-auto" />
            <p className="text-sm font-medium text-on-surface">Produit {i}</p>
            <p className="text-sm text-text-secondary">0 XOF</p>
          </div>
        ))}
      </div>
    </div>
  );
}
