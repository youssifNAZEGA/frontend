import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/shared/components/ui/card';
import { catalogService, Brand, Category, Country } from '@/admin/services/catalog';
import { cn } from '@/shared/lib/utils';

// Schéma de validation Zod — calqué sur les contraintes backend Django
const productSchema = z.object({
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

type ProductFormData = z.infer<typeof productSchema>;

interface ProductCreateDrawerProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProductCreateDrawer({
  onClose,
  onSuccess,
}: ProductCreateDrawerProps) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [loadingRefs, setLoadingRefs] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Chargement des données de référence (marques, catégories, pays)
  useEffect(() => {
    const loadRefs = async () => {
      try {
        const [bRes, cRes, coRes] = await Promise.all([
          catalogService.getBrands(),
          catalogService.getCategories(),
          catalogService.getCountries(),
        ]);
        setBrands(bRes.data);
        setCategories(cRes.data);
        setCountries(coRes.data);
      } catch {
        setServerError(
          'Impossible de charger les marques, catégories et pays.'
        );
      } finally {
        setLoadingRefs(false);
      }
    };
    loadRefs();
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      base_price: '',
      weight_grams: '',
      brand_id: '',
      category_ids: [],
      country_ids: [],
      is_active: true,
    },
  });

  const slugFromName = watch('name');
  useEffect(() => {
    if (slugFromName) {
      const slug = slugFromName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setValue('slug', slug);
    }
  }, [slugFromName, setValue]);

  const onSubmit = async (data: ProductFormData) => {
    setSubmitting(true);
    setServerError(null);

    try {
      const payload: any = {
        name: data.name.trim(),
        slug: data.slug?.trim() || '',
        description: data.description?.trim() || null,
        base_price: parseFloat(data.base_price),
        weight_grams: data.weight_grams
          ? parseInt(data.weight_grams, 10)
          : 0,
        brand_id: data.brand_id ? parseInt(data.brand_id, 10) : null,
        categories: data.category_ids || [],
        available_countries: data.country_ids || [],
        is_active: data.is_active,
      };

      await catalogService.createProduct(payload);
      onSuccess();
    } catch (err: any) {
      if (err.response?.data) {
        const dataErr = err.response.data;
        if (typeof dataErr === 'object') {
          // Erreurs de champ Django REST Framework
          const messages: string[] = [];
          for (const [field, msgs] of Object.entries(dataErr)) {
            const fieldMsgs = Array.isArray(msgs) ? msgs : [msgs];
            fieldMsgs.forEach((m: string) =>
              messages.push(`${field}: ${m}`)
            );
          }
          setServerError(messages.join(' • '));
        } else {
          setServerError(String(dataErr));
        }
      } else {
        setServerError(
          'Erreur lors de la création du produit. Vérifiez votre connexion.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingRefs) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-surface-default p-8 rounded-lg shadow-lg border border-border-default text-center min-w-[400px]">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h3 className="text-headline-sm font-bold text-on-surface mb-2">
            Chargement des options…
          </h3>
          <p className="text-text-secondary text-sm">Veuillez patienter.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      {/* Backdrop cliquable pour fermer */}
      <button
        onClick={onClose}
        className="absolute inset-0 z-0"
        aria-label="Fermer"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* En-tête du drawer */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-default bg-surface-default rounded-t-lg">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary">add_circle</span>
            <h2 className="text-headline-sm font-bold text-on-surface">
              Nouveau Produit
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <span className="material-symbols-outlined text-[18px]">close</span>
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto max-h-[calc(90vh-160px)] p-6 space-y-6">
          {/* Erreur serveur */}
          {serverError && (
            <Card className="border-border-strong bg-error-container/10">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-state-error mt-0.5">error</span>
                  <p className="text-sm text-state-error">{serverError}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Section 1 : Informations de base */}
          <Card>
            <CardHeader className="flex items-center gap-2 px-0 py-0">
              <span className="material-symbols-outlined text-[18px] text-text-secondary">info</span>
              <CardTitle className="text-sm text-text-secondary uppercase tracking-wider font-semibold">
                Informations du produit
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-0 pb-6">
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
                    <p className="text-[10px] text-state-error">{errors.name.message}</p>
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
                    <p className="text-[10px] text-state-error">{errors.slug.message}</p>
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
                    <p className="text-[10px] text-state-error">{errors.base_price.message}</p>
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
                    <p className="text-[10px] text-state-error">{errors.weight_grams.message}</p>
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
            <CardHeader className="flex items-center gap-2 px-0 py-0">
              <span className="material-symbols-outlined text-[18px] text-text-secondary">branding_watermark</span>
              <CardTitle className="text-sm text-text-secondary uppercase tracking-wider font-semibold">
                Marque
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-0 pb-6">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Marque (optionnelle)
                </label>
                <select
                  {...register('brand_id')}
                  className="w-full bg-surface border border-default rounded-lg pl-3 pr-8 py-2 font-medium text-text-primary focus:border-primary focus:ring-0 cursor-pointer appearance-none"
                >
                  <option value="">Aucune marque</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-2.5 top-10 -translate-y-1/2 text-[16px] text-text-secondary pointer-events-none">
                  expand_more
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Section 3 : Catégories */}
          <Card>
            <CardHeader className="flex items-center gap-2 px-0 py-0">
              <span className="material-symbols-outlined text-[18px] text-text-secondary">category</span>
              <CardTitle className="text-sm text-text-secondary uppercase tracking-wider font-semibold">
                Catégories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-0 pb-6">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Sélectionner les catégories
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const isSelected = watch('category_ids')?.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          const current = watch('category_ids') || [];
                          if (isSelected) {
                            setValue('category_ids', current.filter((id) => id !== cat.id));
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
            <CardHeader className="flex items-center gap-2 px-0 py-0">
              <span className="material-symbols-outlined text-[18px] text-text-secondary">public</span>
              <CardTitle className="text-sm text-text-secondary uppercase tracking-wider font-semibold">
                Pays de disponibilité
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-0 pb-6">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Sélectionner les pays (optionnel)
                </label>
                <p className="text-[10px] text-text-disabled">
                  Laisser vide pour rendre le produit disponible dans tous les pays.
                </p>
                <div className="flex flex-wrap gap-2">
                  {countries.map((country) => {
                    const isSelected = watch('country_ids')?.includes(country.id);
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => {
                          const current = watch('country_ids') || [];
                          if (isSelected) {
                            setValue('country_ids', current.filter((id) => id !== country.id));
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
            <Button variant="outline" size="sm" onClick={onClose}>
              Annuler
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={submitting}
            >
              {submitting ? 'Création en cours…' : 'Enregistrer le produit'}
            </Button>
          </CardFooter>
        </form>
      </div>
    </div>
  );
}
