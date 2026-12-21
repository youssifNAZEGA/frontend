import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService, Category } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft, AlertCircle, ChevronRight, ChevronDown } from 'lucide-react';

interface CategoryFormData {
  name: string;
  slug: string;
  description: string;
  parent_id: number | null;
  is_active: boolean;
}

export default function CategoriesList() {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    slug: '',
    description: '',
    parent_id: null,
    is_active: true,
  });
  const [expandedParents, setExpandedParents] = useState<Set<number>>(new Set());

  const { data: categoriesData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await catalogService.getCategories();
      return res.data;
    },
  });

  const categories: Category[] = categoriesData || [];

  // Construire une map parent -> enfants
  const buildTree = (cats: Category[], parentId: number | null = null): Category[] => {
    return cats
      .filter((c) => c.parent_id === parentId)
      .map((c) => ({
        ...c,
        children: buildTree(cats, c.id),
      }));
  };

  const tree = buildTree(categories);

  const createCategory = async (data: Partial<Category>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/categories/`, {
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

  const updateCategory = async (id: number, data: Partial<Category>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/categories/${id}/`, {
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

  const deleteCategory = async (id: number) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/categories/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error('Erreur lors de la suppression');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCategory(formData);
      await refetch();
      setIsCreating(false);
      setFormData({ name: '', slug: '', description: '', parent_id: null, is_active: true });
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la création');
    }
  };

  const handleUpdate = async (id: number, data: Partial<Category>) => {
    try {
      await updateCategory(id, data);
      await refetch();
      setEditingId(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la modification');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette catégorie ?')) return;
    setDeletingId(id);
    try {
      await deleteCategory(id);
      await refetch();
      setDeletingId(null);
    } catch {
      setDeletingId(null);
      window.alert('Erreur lors de la suppression');
    }
  };

  const toggleParent = (id: number) => {
    setExpandedParents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isExpanded = (id: number) => expandedParents.has(id);

  const renderCategoryRow = (cat: Category, depth: number = 0) => {
    const hasChildren = cat.children && cat.children.length > 0;
    const isEditing = editingId === cat.id;

    return (
      <>
        <TableRow
          key={`cat-${cat.id}`}
          className={isExpanded(cat.id) ? 'bg-surface-muted/50' : ''}
        >
          <TableCell className="font-medium text-on-surface">
            <div className="flex items-center gap-1" style={{ paddingLeft: depth * 16 }}>
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => toggleParent(cat.id)}
                  className="p-1 text-text-secondary hover:text-primary"
                >
                  {isExpanded(cat.id) ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                </button>
              ) : (
                <div className="w-3 h-3" />
              )}
              {cat.name}
            </div>
          </TableCell>
          <TableCell className="text-xs text-text-secondary">
            {cat.parent_id ? (
              categories.find((c) => c.id === cat.parent_id)?.name || '—'
            ) : (
              <span className="text-text-disabled italic">Racine</span>
            )}
          </TableCell>
          <TableCell className="text-xs font-mono text-text-disabled">
            {cat.slug}
          </TableCell>
          <TableCell className="text-center">
            <Badge variant={cat.is_active ? 'success' : 'secondary'}>
              {cat.is_active ? 'Actif' : 'Inactif'}
            </Badge>
          </TableCell>
          <TableCell className="text-right">
            <div className="flex items-center gap-1">
              {isEditing ? (
                <div className="flex gap-1">
                  <Input
                    value={formData.name === cat.name ? formData.name : cat.name}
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
                    onClick={() => handleUpdate(cat.id, { name: formData.name })}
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
                      setEditingId(cat.id);
                      setFormData({
                        ...formData,
                        name: cat.name,
                        slug: cat.slug,
                        description: cat.description || '',
                        parent_id: cat.parent_id,
                        is_active: cat.is_active,
                      });
                    }}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(cat.id)}
                    disabled={deletingId === cat.id || hasChildren}
                    title={
                      childHasChildren(cat)
                        ? 'Impossible : catégorie a des enfants'
                        : 'Supprimer'
                    }
                  >
                    {deletingId === cat.id ? (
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

        {/* Enfants imbriqués */}
        {isExpanded(cat.id) && cat.children && cat.children.length > 0 && (
          <TableRow className="bg-surface-muted/30">
            <TableCell colSpan={5} className="px-4 py-2">
              <div className="pl-8 space-y-1">
                {cat.children.map((child) => (
                  <TableRow key={`cat-${child.id}`}>
                    <TableCell className="font-medium text-on-surface py-1">
                      <div className="flex items-center gap-1" style={{ paddingLeft: (depth + 1) * 16 }}>
                        {child.children && child.children.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => toggleParent(child.id)}
                            className="p-1 text-text-secondary hover:text-primary"
                          >
                            {isExpanded(child.id) ? (
                              <ChevronDown className="w-3 h-3" />
                            ) : (
                              <ChevronRight className="w-3 h-3" />
                            )}
                          </button>
                        ) : (
                          <div className="w-3 h-3" />
                        )}
                        {child.name}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-text-secondary py-1">
                      {cat.name}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-text-disabled py-1">
                      {child.slug}
                    </TableCell>
                    <TableCell className="text-center py-1">
                      <Badge variant={child.is_active ? 'success' : 'secondary'}>
                        {child.is_active ? 'Actif' : 'Inactif'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right py-1">
                      <div className="flex items-center gap-1">
                        {editingId === child.id ? (
                          <div className="flex gap-1">
                            <Input
                              value={
                                            formData.name === child.name
                                              ? formData.name
                                              : child.name
                                          }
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
                              onClick={() =>
                                handleUpdate(child.id, { name: formData.name })
                              }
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
                                setEditingId(child.id);
                                setFormData({
                                  ...formData,
                                  name: child.name,
                                  slug: child.slug,
                                  description: child.description || '',
                                  parent_id: child.parent_id,
                                  is_active: child.is_active,
                                });
                              }}
                            >
                              <Edit className="w-3 h-3 mr-1" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(child.id)}
                              disabled={
                                deletingId === child.id ||
                                (child.children && child.children.length > 0)
                              }
                            >
                              {deletingId === child.id ? (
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
              </div>
            </TableCell>
          </TableRow>
        )}
      </>
    );
  };

  if (isLoading && !categoriesData) {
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
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les catégories'}</p>
          <Button variant="primary" onClick={() => refetch()}>Réessayer</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Catégories</h1>
          <p className="text-text-secondary">Gérez les catégories de votre catalogue (hiérarchie arborescente).</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au catalogue
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter une catégorie
          </Button>
        </div>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle catégorie</CardTitle>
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
                  placeholder="Ex: Prêt-à-Porter"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Slug
                </label>
                <Input
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="Auto-généré depuis le nom"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Description
                </label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description de la catégorie"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Catégorie parente
                </label>
                <select
                  value={formData.parent_id ?? ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      parent_id: e.target.value ? parseInt(e.target.value, 10) : null,
                    })
                  }
                  className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
                >
                  <option value="">Aucune (catégorie racine)</option>
                  {categories
                    .filter((c) => c.is_active)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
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
                  Créer la catégorie
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des catégories</CardTitle>
        </CardHeader>
        <CardContent>
          {categories.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <p>Aucune catégorie pour le moment.</p>
            </div>
          )}
          {categories.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-32">Nom</TableHead>
                    <TableHead className="w-32">Parent</TableHead>
                    <TableHead className="w-24">Slug</TableHead>
                    <TableHead className="w-20 text-center">Statut</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tree.map((cat) => renderCategoryRow(cat, 0))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function childHasChildren(cat: Category): boolean {
  return !!(cat.children && cat.children.length > 0);
}