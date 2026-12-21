import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService, Brand } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft, AlertCircle } from 'lucide-react';

export default function BrandsList() {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', logo: '', is_active: true });

  const { data: brandsData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const res = await catalogService.getBrands();
      return res.data;
    },
  });

  const brands: Brand[] = brandsData || [];

  const createBrand = async (data: Partial<Brand>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/brands/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.name || 'Erreur lors de la création');
    }
    return res.json();
  };

  const updateBrand = async (id: number, data: Partial<Brand>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/brands/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.name || 'Erreur lors de la modification');
    }
    return res.json();
  };

  const deleteBrand = async (id: number) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/brands/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error('Erreur lors de la suppression');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBrand(formData);
      await refetch();
      setIsCreating(false);
      setFormData({ name: '', description: '', logo: '', is_active: true });
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la création');
    }
  };

  const handleUpdate = async (id: number, data: Partial<Brand>) => {
    try {
      await updateBrand(id, data);
      await refetch();
      setEditingId(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la modification');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette marque ?')) return;
    setDeletingId(id);
    try {
      await deleteBrand(id);
      await refetch();
      setDeletingId(null);
    } catch {
      setDeletingId(null);
      window.alert('Erreur lors de la suppression');
    }
  };

  if (isLoading && !brandsData) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement…</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <AlertCircle className="w-8 h-8 text-state-error mx-auto mb-4" />
          <h2 className="text-headline-md font-bold text-on-surface mb-2">Erreur</h2>
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les marques'}</p>
          <Button variant="primary" onClick={() => refetch()}>Réessayer</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Marques</h1>
          <p className="text-text-secondary">Gérez les marques de votre catalogue.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au catalogue
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter une marque
          </Button>
        </div>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle marque</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Nom <span className="text-state-error">*</span>
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Maison BOMBAA"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Description
                </label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description de la marque"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Logo (URL)
                </label>
                <Input
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  placeholder="https://exemple.com/logo.png"
                />
              </div>
              <div className="space-y-2 flex items-end">
                <label className="text-label-sm font-label-sm text-on-surface">
                  Active
                </label>
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setIsCreating(false)}>
                  Annuler
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Créer la marque
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des marques</CardTitle>
        </CardHeader>
        <CardContent>
          {brands.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <p>Aucune marque pour le moment.</p>
            </div>
          )}
          {brands.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-24">Nom</TableHead>
                    <TableHead className="w-40">Description</TableHead>
                    <TableHead className="w-20 text-center">Statut</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {brands.map((brand) => (
                    <TableRow key={brand.id}>
                      <TableCell className="font-medium text-on-surface">
                        {brand.name}
                      </TableCell>
                      <TableCell className="text-xs text-text-secondary">
                        {brand.description || '—'}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={brand.is_active ? 'success' : 'secondary'}>
                          {brand.is_active ? 'Actif' : 'Inactif'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {editingId === brand.id ? (
                            <div className="flex gap-1">
                              <Input
                                value={formData.name === brand.name ? formData.name : brand.name}
                                onChange={(e) =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                  }))
                                }
                                className="w-32 text-xs"
                              />
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleUpdate(brand.id, { name: formData.name })}
                                disabled={!formData.name.trim()}
                              >
                                OK
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingId(null)}
                              >
                                Annuler
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setEditingId(brand.id);
                                  setFormData({ ...formData, name: brand.name });
                                }}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(brand.id)}
                                disabled={deletingId === brand.id}
                              >
                                {deletingId === brand.id ? (
                                  <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                  </div>
                                ) : (
                                  <Trash2 className="w-3 h-3" />
                                )}
                              </Button>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}