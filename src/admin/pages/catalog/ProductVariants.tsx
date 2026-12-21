import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { catalogService, AttributeValue, ProductVariant } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft } from 'lucide-react';

interface VariantFormData {
  sku: string;
  price: string;
  is_active: boolean;
  attributes: Array<{ attribute_id: number; attribute_value_id: number }>;
}

export default function ProductVariants() {
  const { id } = useParams();
  const productId = id ? parseInt(id, 10) : 0;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: variants, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['variants', productId],
    queryFn: async () => {
      const res = await catalogService.getVariants(productId);
      return res.data;
    },
    enabled: !!productId,
  });

  const { data: attributesResponse } = useQuery({
    queryKey: ['attributes'],
    queryFn: () => catalogService.getAttributes(),
  });

  const attributes = (attributesResponse?.data || []) as any[];

  const [attributeValues, setAttributeValues] = useState<Map<number, AttributeValue[]>>(new Map());
  const [selectedAttributeId, setSelectedAttributeId] = useState<number | null>(null);

  useEffect(() => {
    if (selectedAttributeId !== null) {
      catalogService.getAttributeValues(selectedAttributeId).then((res) => {
        setAttributeValues((prev) => new Map(prev).set(selectedAttributeId, res.data));
      });
    }
  }, [selectedAttributeId]);

  const createVariantMutation = useMutation({
    mutationFn: (data: VariantFormData) =>
      catalogService.createVariant({
        product: productId,
        sku: data.sku,
        price: data.price,
        is_active: data.is_active,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['variants', productId] });
      refetch();
    },
  });

  const updateVariantMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<ProductVariant> }) =>
      catalogService.updateVariant(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['variants', productId] });
      refetch();
    },
  });

  const deleteVariantMutation = useMutation({
    mutationFn: (id: number) => catalogService.deleteVariant(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['variants', productId] });
      refetch();
    },
  });

  const [formData, setFormData] = useState<VariantFormData>({
    sku: '',
    price: '',
    is_active: true,
    attributes: [],
  });

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<{ sku: string; price: string; is_active: boolean }>({
    sku: '',
    price: '',
    is_active: true,
  });

  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleAddAttribute = (attribute_id: number, attribute_value_id: number) => {
    setFormData((prev) => {
      if (prev.attributes.some((a) => a.attribute_id === attribute_id)) {
        return prev;
      }
      return {
        ...prev,
        attributes: [...prev.attributes, { attribute_id, attribute_value_id }],
      };
    });
  };

  const handleRemoveAttribute = (attribute_id: number) => {
    setFormData((prev) => ({
      ...prev,
      attributes: prev.attributes.filter((a) => a.attribute_id !== attribute_id),
    }));
  };

  const getAttributeName = (attrId: number) => {
    return attributes?.find((a) => a.id === attrId)?.name || '';
  };

  const getAttributeValueName = (valueId: number) => {
    const values = Array.from(attributeValues.values()).flat();
    return values.find((v) => v.id === valueId)?.value || '';
  };

  if (isLoading && !variants) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement des variantes…</span>
        </div>
      </div>
    );
  }

  if (isError || !variants) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <div className="w-8 h-8 text-state-error mx-auto mb-4">
            <div className="w-8 h-8" />
          </div>
          <h2 className="text-headline-md font-bold text-on-surface mb-2">
            Erreur de chargement
          </h2>
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les variantes'}</p>
          <Button variant="primary" onClick={() => navigate(`/admin/catalog/${productId}`)}>
            Retour au produit
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Variantes du produit #{productId}
          </h1>
          <p className="text-text-secondary">
            Gérez les SKU, prix et attributs de chaque variante.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${productId}`)}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au produit
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Nouvelle variante
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Variantes</CardTitle>
        </CardHeader>
        <CardContent>
          {variants.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <p>Aucune variante définie pour ce produit.</p>
              <Button variant="primary" onClick={() => setIsCreating(true)} className="mt-4">
                Ajouter une première variante
              </Button>
            </div>
          )}
          {variants.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-20">SKU</TableHead>
                    <TableHead className="w-40">Attributs</TableHead>
                    <TableHead className="w-24 text-right">Prix</TableHead>
                    <TableHead className="w-20 text-center">Statut</TableHead>
                    <TableHead className="w-40 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {variants.map((variant) => (
                    <TableRow key={variant.id}>
                      <TableCell className="font-mono text-xs text-on-surface">
                        {variant.sku}
                      </TableCell>
                      <TableCell className="text-xs text-text-secondary">
                        {variant.attributes && variant.attributes.length > 0 ? (
                          variant.attributes
                            .map((a) => `${a.attribute}: ${a.value}`)
                            .join(', ')
                        ) : (
                          <span className="italic">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-medium text-on-surface">
                        {variant.price} XOF
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={variant.is_active ? 'success' : 'secondary'}
                        >
                          {variant.is_active ? 'Actif' : 'Inactif'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setEditingId(variant.id);
                              setEditData({
                                sku: variant.sku,
                                price: variant.price,
                                is_active: variant.is_active,
                              });
                            }}
                          >
                            <Edit className="w-3 h-3 mr-1" /> Modifier
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeletingId(variant.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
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

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle variante</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  SKU <span className="text-state-error">*</span>
                </label>
                <Input
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  placeholder="Ex: BMB-TL-2025-001"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Prix (XOF) <span className="text-state-error">*</span>
                </label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Attributs
              </label>
              <div className="flex flex-wrap gap-2">
                {attributes.map((attr) => (
                  <div key={attr.id} className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-text-secondary">
                      {attr.name}
                    </label>
                    <select
                      className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
                      onChange={(e) => {
                        const valueId = parseInt(e.target.value, 10);
                        if (!isNaN(valueId)) {
                          handleAddAttribute(attr.id, valueId);
                        }
                      }}
                    >
                      <option value="">Sélectionner une valeur</option>
                      {(attributeValues.get(attr.id) || []).map((val) => (
                        <option key={val.id} value={val.id}>
                          {val.value}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
                {selectedAttributeId !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedAttributeId(null)}
                    className="text-xs text-primary underline"
                  >
                    Réinitialiser l'attribut
                  </button>
                )}
                {attributes.length > 0 && (
                  <div className="flex items-end gap-2">
                    <label className="text-xs font-medium text-text-secondary">
                      Ajouter un attribut
                    </label>
                    <select
                      className="w-auto bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
                      onChange={(e) => {
                        const attrId = parseInt(e.target.value, 10);
                        if (!isNaN(attrId)) {
                          setSelectedAttributeId(attrId);
                        }
                      }}
                    >
                      <option value="">Sélectionner un attribut</option>
                      {attributes
                        .filter(
                          (a) =>
                            !formData.attributes.some((fa) => fa.attribute_id === a.id)
                        )
                        .map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name}
                          </option>
                        ))}
                    </select>
                  </div>
                )}
              </div>
              {formData.attributes.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.attributes.map((attr) => {
                    const attrName = getAttributeName(attr.attribute_id);
                    const valName = getAttributeValueName(attr.attribute_value_id);
                    return (
                      <span
                        key={`${attr.attribute_id}-${attr.attribute_value_id}`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-surface-muted text-xs text-text-secondary border border-border-default"
                      >
                        {attrName}: {valName}
                        <button
                          type="button"
                          onClick={() => handleRemoveAttribute(attr.attribute_id)}
                          className="ml-1 text-text-disabled hover:text-state-error"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="space-y-2 flex items-end">
              <label className="text-label-sm font-label-sm text-on-surface">
                Actif
              </label>
              <input
                type="checkbox"
                checked={formData.is_active}
                onChange={(e) =>
                  setFormData({ ...formData, is_active: e.target.checked })
                }
                className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsCreating(false)}>
                Annuler
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  createVariantMutation.mutate(formData);
                  setFormData({
                    sku: '',
                    price: '',
                    is_active: true,
                    attributes: [],
                  });
                  setIsCreating(false);
                }}
                disabled={createVariantMutation.isPending || !formData.sku || !formData.price}
              >
                {createVariantMutation.isPending ? 'Création…' : 'Créer la variante'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {editingId !== null && (
        <Card>
          <CardHeader>
            <CardTitle>Modifier la variante</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  SKU <span className="text-state-error">*</span>
                </label>
                <Input
                  value={editData.sku}
                  onChange={(e) => setEditData({ ...editData, sku: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Prix (XOF) <span className="text-state-error">*</span>
                </label>
                <Input
                  type="number"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2 flex items-end">
              <label className="text-label-sm font-label-sm text-on-surface">
                Actif
              </label>
              <input
                type="checkbox"
                checked={editData.is_active}
                onChange={(e) =>
                  setEditData({ ...editData, is_active: e.target.checked })
                }
                className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                Annuler
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => {
                  updateVariantMutation.mutate({
                    id: editingId!,
                    data: {
                      sku: editData.sku,
                      price: editData.price,
                      is_active: editData.is_active,
                    },
                  });
                  setEditingId(null);
                }}
                disabled={updateVariantMutation.isPending || !editData.sku || !editData.price}
              >
                {updateVariantMutation.isPending ? 'Enregistrement…' : 'Enregistrer'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {deletingId !== null && deleteVariantMutation.isPending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-default p-6 rounded-lg shadow-lg border border-border-default">
            <h3 className="text-headline-sm font-bold text-on-surface mb-2">
              Suppression en cours…
            </h3>
            <p className="text-text-secondary">Veuillez patienter.</p>
          </div>
        </div>
      )}
    </div>
  );
}
