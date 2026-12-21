import { useState } from 'react';
import { useProducts, useDeleteProduct } from '@/admin/hooks/useProducts';
import { Product } from '@/shared/types/catalog.types';
import { Button } from '@/shared/components/ui/Button';
import { Plus } from 'lucide-react';
import ProductTable from '@/admin/components/ProductTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import ProductCreateDrawer from './ProductCreateDrawer';

export default function ProductList() {
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);

  const { data, isLoading, isError, refetch } = useProducts({
    search: search || undefined,
    page_size: 20,
  });

  const deleteMutation = useDeleteProduct();

  const handleDelete = (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      setDeleteId(id);
      deleteMutation.mutate(id, {
        onSuccess: () => {
          setDeleteId(null);
          refetch();
        },
        onError: () => {
          setDeleteId(null);
          window.alert('Erreur lors de la suppression du produit.');
        },
      });
    }
  };

  const products: Product[] = data?.data?.results || [];

  // État de chargement initial
  if (isLoading && !data) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement des produits…</span>
        </div>
      </div>
    );
  }

  // État d'erreur avec retry utilisateur
  if (isError) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-headline-md text-state-error mb-2">Erreur de chargement</h2>
          <p className="text-text-secondary mb-6">
            Impossible de récupérer la liste des produits. Vérifiez que le serveur backend est démarré.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="primary" onClick={() => refetch()}>
              Réessayer
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '/'}>
              Retour à l'accueil
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header page style Stitch */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md font-bold text-on-surface">Gestion du Catalogue &amp; Produits</h1>
          <p className="text-text-secondary mt-0.5">
            Gérez vos références, stocks, variantes et prix en XOF.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" onClick={() => setIsCreateDrawerOpen(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter un produit
          </Button>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Rechercher un produit…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border border-border-default bg-surface-default rounded-md text-sm text-on-surface placeholder:text-text-disabled focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          />
        </div>
      </div>

      {/* Tableau produits */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des produits</CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 && !isLoading && (
            <div className="text-center py-8 text-text-secondary">
              Aucun produit trouvé.
            </div>
          )}
          {products.length > 0 && (
            <ProductTable
              products={products}
              onEdit={(id) => {
                window.location.href = `/admin/catalog/${id}/edit`;
              }}
              onView={(id) => {
                window.location.href = `/admin/catalog/${id}`;
              }}
              onDelete={handleDelete}
            />
          )}
        </CardContent>
      </Card>

      {deleteId !== null && deleteMutation.isPending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-default p-6 rounded-lg shadow-lg border border-border-default">
            <h3 className="text-headline-sm font-bold text-on-surface mb-2">Suppression en cours…</h3>
            <p className="text-text-secondary">Veuillez patienter.</p>
          </div>
        </div>
      )}

      {/* Drawer de création produit */}
      {isCreateDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <ProductCreateDrawer
              onClose={() => setIsCreateDrawerOpen(false)}
              onSuccess={() => {
                setIsCreateDrawerOpen(false);
                refetch();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
