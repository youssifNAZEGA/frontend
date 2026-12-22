import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService, Brand, Category, Country } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { cn, getImageUrl } from '@/shared/lib/utils';
import { Edit, Trash2, ArrowLeft, Image, Tag, Barcode, Package, Warehouse, CheckCircle, AlertCircle, Clock, LayoutList } from 'lucide-react';

interface ProductVariantRow {
  id: number;
  sku: string;
  price: string;
  is_active: boolean;
  attributes: Array<{
    attribute_id: number;
    attribute: string;
    attribute_value_id: number;
    value: string;
  }>;
  stock: {
    quantity: number;
    reserved_quantity: number;
    available_quantity: number;
    in_stock: boolean;
  } | null;
}

interface ProductDetailData {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  base_price: string;
  weight_grams: number;
  brand: Brand | null;
  brand_id: number | null;
  categories: Category[];
  available_countries: Country[];
  images: {
    id: number;
    image: string;
    alt_text: string | null;
    is_primary: boolean;
  }[];
  variants: ProductVariantRow[];
  is_active: boolean;
  is_archived: boolean;
  in_stock: boolean;
  price_min: string;
  price_max: string;
  has_promotion: boolean;
  discount_percentage: string;
  price_min_after_discount: string;
  price_max_after_discount: string;
  average_rating: string;
  review_count: number;
  created_at: string;
  updated_at: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const productId = id ? parseInt(id, 10) : 0;
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);

  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const res = await catalogService.getProduct(productId);
      return res.data as unknown as ProductDetailData;
    },
    enabled: !!productId,
  });

  const deleteProduct = async () => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    setDeleting(true);
    try {
      await catalogService.deleteProduct(productId);
      navigate('/admin/catalog');
    } catch {
      setDeleting(false);
      window.alert('Erreur lors de la suppression.');
    }
  };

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

  const statusBadge = product.is_active
    ? <Badge variant="success">Actif</Badge>
    : <Badge variant="secondary">Inactif</Badge>;

  const stockStatus = product.in_stock
    ? <Badge variant="success">En stock</Badge>
    : <Badge variant="destructive">Rupture</Badge>;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Produit #{product.id}
          </h1>
          <p className="text-text-secondary">
            Gestion détaillée de la fiche produit
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
            <span className="flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Retour à la liste
            </span>
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${product.id}/edit`)}>
            <Edit className="w-3 h-3 mr-1" /> Modifier
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${product.id}/variants`)}>
            <Package className="w-3 h-3 mr-1" /> Variantes
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${product.id}/images`)}>
            <Image className="w-3 h-3 mr-1" /> Images
          </Button>
          <Button variant="destructive" size="sm" disabled={deleting} onClick={deleteProduct}>
            {deleting ? 'Suppression…' : (
              <span className="flex items-center gap-1">
                <Trash2 className="w-3 h-3" /> Supprimer
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Cartes d'informations principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-label-sm text-text-secondary uppercase tracking-wider">
              Prix de base
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-on-surface">{product.base_price} XOF</div>
            {product.has_promotion && (
              <div className="mt-2 text-xs text-state-success">
                <CheckCircle className="w-3 h-3 mr-1 inline" /> -{product.discount_percentage}%
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-label-sm text-text-secondary uppercase tracking-wider">
              Prix min / max
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Min :</span>
              <span className="font-medium text-on-surface">{product.price_min} XOF</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Max :</span>
              <span className="font-medium text-on-surface">{product.price_max} XOF</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-label-sm text-text-secondary uppercase tracking-wider">
              Stock
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">État :</span>
              {stockStatus}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Note :</span>
              <span className="font-medium text-on-surface">{product.average_rating}/5</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Avis :</span>
              <span className="font-medium text-on-surface">{product.review_count}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-label-sm text-text-secondary uppercase tracking-wider">
              Statut
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {statusBadge}
              <span className="text-xs text-text-secondary">
                {product.is_archived ? 'Archivé' : 'Actif'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informations détaillées */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne gauche : Informations produit */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <LayoutList className="w-4 h-4 text-text-secondary" />
                <CardTitle>Informations produit</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Nom
                  </label>
                  <p className="font-medium text-on-surface">{product.name}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Slug
                  </label>
                  <p className="text-xs font-mono text-text-disabled break-all">
                    {product.slug}
                  </p>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Référence SKU
                  </label>
                  <div className="flex items-center gap-2">
                    <Barcode className="w-4 h-4 text-text-secondary" />
                    <span className="font-mono text-xs text-text-disabled">
                      {product.variants[0]?.sku || '—'}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Poids
                  </label>
                  <p className="text-xs text-text-disabled">
                    {product.weight_grams} g
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-text-secondary uppercase tracking-wider block">
                  Description
                </label>
                <p className="text-sm text-text-secondary whitespace-pre-wrap">
                  {product.description || 'Aucune description'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Marque */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-text-secondary" />
                <CardTitle>Marque</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {product.brand ? (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-surface-muted flex items-center justify-center text-text-disabled">
                    {product.brand.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-on-surface">{product.brand.name}</p>
                    <p className="text-xs text-text-secondary">
                      {product.brand.is_active ? 'Marque active' : 'Marque inactive'}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-text-disabled italic">
                  Aucune marque assignée
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Colonne droite : Catégories, Pays, Variantes, Stock */}
        <div className="space-y-6">
          {/* Catégories */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-text-secondary" />
                <CardTitle>Catégories</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {product.categories.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.categories.map((cat) => (
                    <Badge key={cat.id} variant="default">
                      {cat.name}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-text-disabled italic">Aucune catégorie</p>
              )}
            </CardContent>
          </Card>

          {/* Pays disponibles */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Warehouse className="w-4 h-4 text-text-secondary" />
                <CardTitle>Pays de disponibilité</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {product.available_countries.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.available_countries.map((country) => (
                    <Badge key={country.id} variant="outline">
                      {country.name} ({country.code})
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-text-disabled italic">
                  Disponible dans tous les pays
                </p>
              )}
            </CardContent>
          </Card>

          {/* Promotion */}
          {product.has_promotion && (
            <Card className="border-border-strong bg-error-container/10">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-state-error" />
                  <CardTitle>Promotion active</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Réduction :</span>
                  <span className="font-medium text-state-error">-{product.discount_percentage}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Prix après réduction :</span>
                  <span className="font-medium text-state-error">
                    {product.price_min_after_discount} XOF
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Variantes et stocks */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-text-secondary" />
                  <CardTitle>Variantes & Stocks</CardTitle>
                </div>
                <span className="text-xs font-medium text-text-secondary">
                  {product.variants.length} variante(s)
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">SKU</TableHead>
                      <TableHead className="w-32">Attributs</TableHead>
                      <TableHead className="w-24 text-right">Prix</TableHead>
                      <TableHead className="w-24 text-center">Stock</TableHead>
                      <TableHead className="w-20 text-center">Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {product.variants.map((variant) => (
                      <TableRow key={variant.id}>
                        <TableCell className="font-mono text-xs text-on-surface">
                          {variant.sku}
                        </TableCell>
                        <TableCell className="text-xs text-text-secondary">
                          {variant.attributes.length > 0 ? (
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
                        <TableCell className="text-center text-xs">
                          {variant.stock ? (
                            <>
                              <span className={cn(
                                'font-medium',
                                variant.stock.in_stock
                                  ? 'text-state-success'
                                  : 'text-state-error'
                              )}>
                                {variant.stock.available_quantity}
                              </span>
                              <span className="text-text-disabled ml-1">
                                /{variant.stock.quantity}
                              </span>
                            </>
                          ) : (
                            <span className="text-text-disabled">—</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant={variant.is_active ? 'success' : 'secondary'}
                          >
                            {variant.is_active ? 'Actif' : 'Inactif'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                    {product.variants.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-4 text-text-disabled">
                          Aucune variante définie
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Images du produit */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Image className="w-4 h-4 text-text-secondary" />
            <CardTitle>Images du produit</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {product.images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {product.images.map((img) => (
                <div
                  key={img.id}
                  className={cn(
                    'relative group rounded overflow-hidden border border-border-default',
                    img.is_primary ? 'border-primary' : ''
                  )}
                >
                  <img
                    src={getImageUrl(img.image)}
                    alt={img.alt_text || product.name}
                    className="w-full h-32 object-cover object-center group-hover:opacity-80 transition-opacity"
                  />
                  {img.is_primary && (
                    <div className="absolute top-2 left-2 bg-primary/90 px-2 py-0.5 rounded text-[10px] font-medium text-on-primary">
                      Principale
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-text-disabled">
              <Image className="w-12 h-12 opacity-50" />
              <p className="mt-2 text-sm">Aucune image</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Métadonnées */}
      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-text-secondary" />
            <CardTitle>Métadonnées</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Créé le
            </label>
            <p className="text-sm text-text-disabled font-mono">
              {new Date(product.created_at).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Modifié le
            </label>
            <p className="text-sm text-text-disabled font-mono">
              {new Date(product.updated_at).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              ID produit
            </label>
            <p className="text-sm text-text-disabled font-mono">#{product.id}</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Évaluations
            </label>
            <p className="text-sm text-text-disabled">
              {product.review_count} avis · {product.average_rating}/5
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
