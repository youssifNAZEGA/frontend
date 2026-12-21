import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService, Attribute } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft, AlertCircle } from 'lucide-react';

export default function AttributesList() {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', is_active: true });

  const { data: attributesData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['attributes'],
    queryFn: async () => {
      const res = await catalogService.getAttributes();
      return res.data;
    },
  });

  const attributes: Attribute[] = attributesData || [];

  const createAttribute = async (data: Partial<Attribute>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attributes/`, {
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

  const updateAttribute = async (id: number, data: Partial<Attribute>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attributes/${id}/`, {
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

  const deleteAttribute = async (id: number) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attributes/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error('Erreur lors de la suppression');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAttribute(formData);
      await refetch();
      setIsCreating(false);
      setFormData({ name: '', is_active: true });
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la création');
    }
  };

  const handleUpdate = async (id: number, data: Partial<Attribute>) => {
    try {
      await updateAttribute(id, data);
      await refetch();
      setEditingId(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la modification');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cet attribut ?')) return;
    setDeletingId(id);
    try {
      await deleteAttribute(id);
      await refetch();
      setDeletingId(null);
    } catch {
      setDeletingId(null);
      window.alert('Erreur lors de la suppression');
    }
  };

  if (isLoading && !attributesData) {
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
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les attributs'}</p>
          <Button variant="primary" onClick={() => refetch()}>Réessayer</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Attributs</h1>
          <p className="text-text-secondary">Gérez les attributs de vos produits (Couleur, Taille, Matière…).</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au catalogue
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter un attribut
          </Button>
        </div>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvel attribut</CardTitle>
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
                  placeholder="Ex: Couleur"
                  required
                />
              </div>
              <div className="space-y-2 flex items-end">
                <label className="text-label-sm font-label-sm text-on-surface">
                  Actif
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
                  Créer l'attribut
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des attributs</CardTitle>
        </CardHeader>
        <CardContent>
          {attributes.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <p>Aucun attribut pour le moment.</p>
            </div>
          )}
          {attributes.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-24">Nom</TableHead>
                    <TableHead className="w-20 text-center">Statut</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attributes.map((attr) => (
                    <TableRow key={attr.id}>
                      <TableCell className="font-medium text-on-surface">
                        {attr.name}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={attr.is_active ? 'success' : 'secondary'}>
                          {attr.is_active ? 'Actif' : 'Inactif'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {editingId === attr.id ? (
                            <div className="flex gap-1">
                              <Input
                                value={formData.name === attr.name ? formData.name : attr.name}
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
                                onClick={() => handleUpdate(attr.id, { name: formData.name })}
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
                                  setEditingId(attr.id);
                                  setFormData({ ...formData, name: attr.name });
                                }}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(attr.id)}
                                disabled={deletingId === attr.id}
                              >
                                {deletingId === attr.id ? (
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