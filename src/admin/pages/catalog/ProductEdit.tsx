import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { catalogService, Brand, Category, Country } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/shared/components/ui/card';
import { cn } from '@/shared/lib/utils';
import { Edit, Trash2, ArrowLeft, AlertCircle, Package, Warehouse, Tag } from 'lucide-react';

// Schéma de validation Zod — calqué sur les contraintes backend Django
const productEditSchema = z.object({
  name: z.string().min(1, 'Le nom du produit est obligatoire.').max(255),
  slug: z.string().max(255).optional().or(z.literal('')),
  description: z.string().optional().or(z.literal('')),
  base_price: z
    .string()
    .min(1, 'Le prix est obligatoire.')
    .refine(
      (val) => {
        const n = parseFloat(val);
        return !isNaN(n) && n >= 0;
      },
      { message: 'Le prix ne peut pas être négatif.' }
    ),
  weight_grams: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val || val === '') return true;
        const n = parseInt(val, 10);
        return !isNaN(n) && n >= 0;
      },
      { message: 'Le poids doit être un entier positif.' }
    ),
  brand_id: z.string().optional().or(z.literal('')),
  category_ids: z.array(z.number()).optional(),
  country_ids: z.array(z.number()).optional(),
  is_active: z.boolean().default(true),
});

type ProductEditFormData = z.infer<typeof productEditSchema>;

export default function ProductEdit() {
  const { id } = useParams();
  const productId = id ? parseInt(id, 10) : 0;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState(false);

  // Récupération du produit
  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const res = await catalogService.getProduct(productId);
      return res.data as any;
    },
    enabled: !!productId,
  });

  // Mutation de mise à jour
  const updateMutation = useMutation({
    mutationFn: (data: ProductEditFormData) =>
      catalogService.updateProduct(productId, {
        name: data.name.trim(),
        slug: data.slug?.trim() || '',
        description: data.description?.trim() || null,
        base_price: data.base_price,
        weight_grams: data.weight_grams ? parseInt(data.weight_grams, 10) : 0,
        brand_id: data.brand_id ? parseInt(data.brand_id, 10) : null,
        categories: data.category_ids || [],
        available_countries: data.country_ids || [],
        is_active: data.is_active,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      navigate(`/admin/catalog/${productId}`);
    },
    onError: () => {
      window.alert('Erreur lors de la modification du produit.');
    },
  });

  // Chargement des données de référence (marques, catégories, pays)
  const { data: brands, isLoading: loadingBrands } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const res = await catalogService.getBrands();
      return res.data as Brand[];
    },
  });

  const { data: categories, isLoading: loadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await catalogService.getCategories();
      return res.data as Category[];
    },
  });

  const { data: countries, isLoading: loadingCountries } = useQuery({
    queryKey: ['countries'],
    queryFn: async () => {
      const res = await catalogService.getCountries();
      return res.data as Country[];
    },
  });

  const loadingRefs = loadingBrands || loadingCategories || loadingCountries;

  if (isLoading && !product) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement…</span>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <AlertCircle className="w-8 h-8 text-state-error mx-auto mb-4" />
          <h2 className="text-headline-md font-bold text-on-surface mb-2">
            Produit introuvable
          </h2>
          <p className="text-text-secondary">{error?.message || 'Ce produit n’existe pas.'}</p>
          <Button variant="primary" onClick={() => navigate('/admin/catalog')}>
            Retour à la liste
          </Button>
        </div>
      </div>
    );
  }

  if (loadingRefs) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement des options…</span>
        </div>
      </div>
    );
  }

  // Formulaire React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductEditFormData>({
    resolver: zodResolver(productEditSchema),
    defaultValues: {
      name: (product as any).name || '',
      slug: (product as any).slug || '',
      description: (product as any).description || '',
      base_price: ((product as any).base_price ?? '').toString(),
      weight_grams: ((product as any).weight_grams ?? '').toString(),
      brand_id: ((product as any).brand_id ?? '').toString(),
      category_ids: ((product as any).categories as any[] | undefined)?.map((c: any) => c.id) || [],
      country_ids: ((product as any).available_countries as any[] | undefined)?.map((c: any) => c.id) || [],
      is_active: (product as any).is_active ?? true,
    },
  });

  const slugFromName = watch('name');
  // Auto-génération du slug depuis le nom si le slug est vide
  const [slugInitialized, setSlugInitialized] = useState(false);
  useEffect(() => {
    if (slugFromName && !slugInitialized) {
      const slug = slugFromName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setValue('slug', slug);
      setSlugInitialized(true);
    }
  }, [slugFromName, setValue, slugInitialized]);

  const onSubmit = (data: ProductEditFormData) => {
    updateMutation.mutate(data);
  };

  const isSaving = updateMutation.isPending;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Modifier le produit #{product.id}
          </h1>
          <p className="text-text-secondary">
            Modifiez les informations de la fiche produit
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${product.id}`)}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Voir le détail
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            Retour à la liste
          </Button>
          <Button
            variant="destructive"
            size="sm"
            disabled={deleting}
            onClick={() => {
              if (
                window.confirm(
                  'Êtes-vous sûr de vouloir supprimer ce produit ?'
                )
              ) {
                setDeleting(true);
                catalogService
                  .deleteProduct(productId)
                  .then(() => navigate('/admin/catalog'))
                  .catch(() => {
                    setDeleting(false);
                    window.alert('Erreur lors de la suppression.');
                  });
              }
            }}
          >
            {deleting ? 'Suppression…' : (
              <span className="flex items-center gap-1">
                <Trash2 className="w-3 h-3" /> Supprimer
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Erreur serveur globale */}
      {updateMutation.isError && (
        <Card className="border-border-strong bg-error-container/10">
          <CardContent className="p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-state-error mt-0.5" />
              <p className="text-sm text-state-error">
                Erreur lors de la modification. Vérifiez les données saisies.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Section 1 : Informations de base */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Edit className="w-4 h-4 text-text-secondary" />
              <CardTitle>Informations du produit</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Nom du produit <span className="text-state-error">*</span>
                </label>
                <Input
                  {...register('name')}
                  placeholder="Ex: Manteau tailleur laine vierge"
                  className={cn(
                    'w-full',
                    errors.name && 'border-border-strong'
                  )}
                />
                {errors.name && (
                  <p className="text-[10px] text-state-error">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Slug
                </label>
                <Input
                  {...register('slug')}
                  placeholder="Auto-généré depuis le nom"
                  className={cn(
                    'w-full',
                    errors.slug && 'border-border-strong'
                  )}
                />
                {errors.slug && (
                  <p className="text-[10px] text-state-error">
                    {errors.slug.message}
                  </p>
                )}
                <p className="text-[10px] text-text-disabled">
                  Identifiant URL unique. Auto-généré si vide.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Description
              </label>
              <Input
                {...register('description')}
                placeholder="Décrivez le produit…"
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Prix de base (XOF) <span className="text-state-error">*</span>
                </label>
                <Input
                  type="number"
                  {...register('base_price')}
                  placeholder="0"
                  className={cn(
                    'w-full',
                    errors.base_price && 'border-border-strong'
                  )}
                />
                {errors.base_price && (
                  <p className="text-[10px] text-state-error">
                    {errors.base_price.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Poids (grammes)
                </label>
                <Input
                  type="number"
                  {...register('weight_grams')}
                  placeholder="0"
                  className={cn(
                    'w-full',
                    errors.weight_grams && 'border-border-strong'
                  )}
                />
                {errors.weight_grams && (
                  <p className="text-[10px] text-state-error">
                    {errors.weight_grams.message}
                  </p>
                )}
              </div>
              <div className="space-y-2 flex items-end">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Actif
                </label>
                <input
                  {...register('is_active')}
                  type="checkbox"
                  className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 2 : Marque */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-text-secondary" />
              <CardTitle>Marque</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Marque (optionnelle)
              </label>
              <select
                {...register('brand_id')}
                className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
              >
                <option value="">Aucune marque</option>
                {(brands || []).map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Section 3 : Catégories */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-text-secondary" />
              <CardTitle>Catégories</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Sélectionner les catégories
              </label>
              <div className="flex flex-wrap gap-2">
                {(categories || []).map((cat) => {
                  const isSelected = watch('category_ids')?.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        const current = watch('category_ids') || [];
                        if (isSelected) {
                          setValue(
                            'category_ids',
                            current.filter((i: number) => i !== cat.id)
                          );
                        } else {
                          setValue('category_ids', [...current, cat.id]);
                        }
                      }}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                        isSelected
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-muted border border-border-default text-text-secondary hover:bg-surface-container'
                      )}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-text-disabled">
                Sélectionnez une ou plusieurs catégories actives.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 4 : Pays disponibles */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Warehouse className="w-4 h-4 text-text-secondary" />
              <CardTitle>Pays de disponibilité</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Sélectionner les pays (optionnel)
              </label>
              <p className="text-[10px] text-text-disabled">
                Laisser vide pour rendre le produit disponible dans tous les pays.
              </p>
              <div className="flex flex-wrap gap-2">
                {(countries || []).map((country) => {
                  const isSelected = watch('country_ids')?.includes(country.id);
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => {
                        const current = watch('country_ids') || [];
                        if (isSelected) {
                          setValue(
                            'country_ids',
                            current.filter((i: number) => i !== country.id)
                          );
                        } else {
                          setValue('country_ids', [...current, country.id]);
                        }
                      }}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                        isSelected
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-muted border border-border-default text-text-secondary hover:bg-surface-container'
                      )}
                    >
                      {country.name} ({country.code})
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pied de formulaire */}
        <CardFooter className="flex justify-end gap-3 px-0 pt-4">
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${productId}`)}>
            Annuler
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isSaving}
          >
            {isSaving ? 'Enregistrement…' : 'Enregistrer les modifications'}
          </Button>
        </CardFooter>
      </form>

      {/* Suppression en cours */}
      {deleting && (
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
