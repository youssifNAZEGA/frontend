import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService, Attribute, AttributeValue } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft, AlertCircle } from 'lucide-react';

interface AttributeValueFormData {
  attribute: number;
  value: string;
}

export default function AttributeValuesList() {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<AttributeValueFormData>({ attribute: 0, value: '' });
  const [filterAttribute, setFilterAttribute] = useState<number | null>(null);

  const { data: attributesResponse, isLoading } = useQuery({
    queryKey: ['attributes'],
    queryFn: () => catalogService.getAttributes(),
  });

  const attributes: Attribute[] = (attributesResponse as { data: Attribute[] })?.data || [];

  const { data: valuesResponse, isError, error, refetch } = useQuery({
    queryKey: ['attribute-values', filterAttribute],
    queryFn: async () => {
      if (filterAttribute === null) return [];
      const res = await catalogService.getAttributeValues(filterAttribute);
      return res.data;
    },
    enabled: filterAttribute !== null,
  });

  const values: AttributeValue[] = (valuesResponse as unknown as AttributeValue[]) || [];

  const createAttributeValue = async (data: AttributeValueFormData) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attribute-values/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.value || 'Erreur lors de la création');
    }
    return res.json();
  };

  const updateAttributeValue = async (id: number, data: Partial<AttributeValue>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attribute-values/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.value || 'Erreur lors de la modification');
    }
    return res.json();
  };

  const deleteAttributeValue = async (id: number) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/attribute-values/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error('Erreur lors de la suppression');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAttributeValue(formData);
      await refetch();
      setIsCreating(false);
      setFormData({ attribute: 0, value: '' });
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la création');
    }
  };

  const handleUpdate = async (id: number, data: Partial<AttributeValue>) => {
    try {
      await updateAttributeValue(id, data);
      await refetch();
      setEditingId(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la modification');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette valeur d\'attribut ?')) return;
    setDeletingId(id);
    try {
      await deleteAttributeValue(id);
      await refetch();
      setDeletingId(null);
    } catch {
      setDeletingId(null);
      window.alert('Erreur lors de la suppression');
    }
  };

  if (isLoading && !attributesResponse) {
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
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les valeurs d\'attributs'}</p>
          <Button variant="primary" onClick={() => refetch()}>Réessayer</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Valeurs d'attributs</h1>
          <p className="text-text-secondary">Gérez les valeurs de vos attributs (Rouge, Bleu, S, M…).</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au catalogue
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter une valeur
          </Button>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 max-w-md">
          <label className="block text-label-sm font-label-sm text-on-surface mb-1">
            Filtrer par attribut
          </label>
          <select
            value={filterAttribute ?? ''}
            onChange={(e) =>
              setFilterAttribute(parseInt(e.target.value, 10))
            }
            onBlur={(e) => {
              if (e.target.value) {
                setFilterAttribute(parseInt(e.target.value, 10));
              } else {
                setFilterAttribute(null);
              }
            }}
            className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
          >
            <option value="">Tous les attributs</option>
            {attributes.map((attr) => (
              <option key={attr.id} value={attr.id}>
                {attr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle valeur d'attribut</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Attribut <span className="text-state-error">*</span>
                </label>
                <select
                  value={formData.attribute}
                  onChange={(e) =>
                    setFormData({ ...formData, attribute: parseInt(e.target.value, 10) })
                  }
                  className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
                >
                  <option value="">Sélectionner un attribut</option>
                  {attributes.map((attr) => (
                    <option key={attr.id} value={attr.id}>
                      {attr.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Valeur <span className="text-state-error">*</span>
                </label>
                <Input
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  placeholder="Ex: Rouge"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setIsCreating(false)}>
                  Annuler
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Créer la valeur
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des valeurs d'attributs</CardTitle>
        </CardHeader>
        <CardContent>
          {values.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <p>{filterAttribute ? 'Aucune valeur pour cet attribut.' : 'Aucune valeur d\'attribut pour le moment.'}</p>
            </div>
          )}
          {values.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-32">Attribut</TableHead>
                    <TableHead className="w-32">Valeur</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {values.map((val) => (
                    <TableRow key={val.id}>
                      <TableCell className="font-medium text-on-surface">
                        {val.attribute_name || '—'}
                      </TableCell>
                      <TableCell className="text-xs text-on-surface">
                        {editingId === val.id ? (
                          <Input
                            value={formData.value === val.value ? formData.value : val.value}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                value: e.target.value,
                              }))
                            }
                            className="w-32 text-xs"
                          />
                        ) : (
                          val.value
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {editingId === val.id ? (
                            <div className="flex gap-1">
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() =>
                                  handleUpdate(val.id, { value: formData.value })
                                }
                                disabled={!formData.value.trim()}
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
                                  setEditingId(val.id);
                                  setFormData({ ...formData, value: val.value });
                                }}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(val.id)}
                                disabled={deletingId === val.id}
                              >
                                {deletingId === val.id ? (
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