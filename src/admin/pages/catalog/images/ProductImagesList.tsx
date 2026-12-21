import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogService } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Plus, Trash2, Edit, ArrowLeft, AlertCircle, Image } from 'lucide-react';

interface ProductImage {
  id: number;
  product: number;
  image_url: string;
  alt_text: string | null;
  is_primary: boolean;
  created_at: string;
}

interface ImageFormData {
  image_url: string;
  alt_text: string;
  is_primary: boolean;
}

export default function ProductImagesList() {
  const { id } = useParams();
  const productId = id ? parseInt(id, 10) : 0;
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<ImageFormData>({
    image_url: '',
    alt_text: '',
    is_primary: false,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const { data: productData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const res = await catalogService.getProduct(productId);
      return res.data as any;
    },
    enabled: !!productId,
  });

  const images: ProductImage[] = productData?.images || [];

  const createImage = async (data: { image_url: string; alt_text: string; is_primary: boolean }) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/product-images/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product: productId,
        ...data,
      }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.image_url || 'Erreur lors de la création');
    }
    return res.json();
  };

  const updateImage = async (id: number, data: Partial<ProductImage>) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/product-images/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || err.image_url || 'Erreur lors de la modification');
    }
    return res.json();
  };

  const deleteImage = async (id: number) => {
    const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
    const res = await fetch(`${API_URL}/product-images/${id}/`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      throw new Error('Erreur lors de la suppression');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedFile) {
        // Upload du fichier via FormData
        const uploadData = new FormData();
        uploadData.append('product', String(productId));
        uploadData.append('image', selectedFile);
        if (formData.alt_text) uploadData.append('alt_text', formData.alt_text);
        if (formData.is_primary) uploadData.append('is_primary', 'true');

        const API_URL = (import.meta as any).env.VITE_API_URL || '/api';
        const res = await fetch(`${API_URL}/product-images/`, {
          method: 'POST',
          body: uploadData,
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.detail || err.image || 'Erreur lors de la création');
        }
      } else {
        await createImage(formData);
      }
      await refetch();
      setIsCreating(false);
      setFormData({ image_url: '', alt_text: '', is_primary: false });
      setSelectedFile(null);
      setFilePreview(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la création');
    }
  };

  const handleUpdate = async (id: number, data: Partial<ProductImage>) => {
    try {
      await updateImage(id, data);
      await refetch();
      setEditingId(null);
    } catch (err: any) {
      window.alert(err.message || 'Erreur lors de la modification');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette image ?')) return;
    setDeletingId(id);
    try {
      await deleteImage(id);
      await refetch();
      setDeletingId(null);
    } catch {
      setDeletingId(null);
      window.alert('Erreur lors de la suppression');
    }
  };

  if (isLoading && !productData) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement…</span>
        </div>
      </div>
    );
  }

  if (isError || !productData) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <AlertCircle className="w-8 h-8 text-state-error mx-auto mb-4" />
          <h2 className="text-headline-md font-bold text-on-surface mb-2">Erreur</h2>
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les images'}</p>
          <Button variant="primary" onClick={() => refetch()}>Réessayer</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Images du produit #{productId}
          </h1>
          <p className="text-text-secondary">Gérez les images de ce produit.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/admin/catalog/${productId}`)}>
            <ArrowLeft className="w-3 h-3 mr-1" /> Retour au produit
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-3 h-3 mr-1" /> Ajouter une image
          </Button>
        </div>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>Nouvelle image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  URL de l'image
                </label>
                <Input
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://exemple.com/image.jpg"
                />
                <p className="text-xs text-text-disabled">
                  Ou utilisez le champ « Parcourir » ci-dessous pour uploader un fichier depuis votre ordinateur.
                </p>
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Parcourir un fichier
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-surface-subtle file:text-primary hover:file:bg-surface-muted"
                />
                {filePreview && (
                  <div className="mt-2 flex items-center gap-2">
                    <img
                      src={filePreview}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded border border-border-default"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setFilePreview(null);
                      }}
                      className="text-xs text-state-error hover:text-state-error/80"
                    >
                      Retirer
                    </button>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-on-surface">
                  Texte alternatif
                </label>
                <Input
                  value={formData.alt_text}
                  onChange={(e) => setFormData({ ...formData, alt_text: e.target.value })}
                  placeholder="Description de l'image"
                />
              </div>
              <div className="space-y-2 flex items-end">
                <label className="text-label-sm font-label-sm text-on-surface">
                  Image principale
                </label>
                <input
                  type="checkbox"
                  checked={formData.is_primary}
                  onChange={(e) => setFormData({ ...formData, is_primary: e.target.checked })}
                  className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setIsCreating(false)}>
                  Annuler
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  {selectedFile ? 'Uploader l\'image' : 'Ajouter l\'image'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des images</CardTitle>
        </CardHeader>
        <CardContent>
          {images.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <Image className="w-12 h-12 opacity-50 mx-auto mb-2" />
              <p>Aucune image pour ce produit.</p>
              <Button variant="primary" onClick={() => setIsCreating(true)} className="mt-4">
                Ajouter une première image
              </Button>
            </div>
          )}
          {images.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-24">Aperçu</TableHead>
                    <TableHead className="w-40">URL</TableHead>
                    <TableHead className="w-32">Alt text</TableHead>
                    <TableHead className="w-20 text-center">Primaire</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {images.map((img) => (
                    <TableRow key={img.id}>
                      <TableCell className="w-24">
                        <div className="flex items-center gap-2">
                          <img
                            src={img.image_url}
                            alt={img.alt_text || 'Produit'}
                            className="w-12 h-12 object-cover rounded border border-border-default"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40x40/cccccc/666666?text=IMG';
                            }}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-xs font-mono text-text-disabled truncate max-w-[200px]">
                        {img.image_url}
                      </TableCell>
                      <TableCell className="text-xs text-text-secondary">
                        {editingId === img.id ? (
                          <Input
                            value={
                              formData.alt_text === img.alt_text
                                ? formData.alt_text
                                : img.alt_text || ''
                            }
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                alt_text: e.target.value,
                              }))
                            }
                            className="w-32 text-xs"
                          />
                        ) : (
                          img.alt_text || '—'
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={img.is_primary ? 'success' : 'secondary'}
                        >
                          {img.is_primary ? 'Principale' : 'Secondaire'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {editingId === img.id ? (
                            <div className="flex gap-1">
                              <Input
                                value={img.alt_text || ''}
                                onChange={(e) =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    alt_text: e.target.value,
                                  }))
                                }
                                className="w-32 text-xs"
                              />
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() =>
                                  handleUpdate(img.id, { alt_text: formData.alt_text })
                                }
                                disabled={!formData.alt_text.trim()}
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
                                  setEditingId(img.id);
                                  setFormData({ ...formData, alt_text: img.alt_text || '' });
                                }}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                              </Button>
                              <Button
                                variant={img.is_primary ? 'outline' : 'primary'}
                                size="sm"
                                onClick={() =>
                                  handleUpdate(img.id, { is_primary: !img.is_primary })
                                }
                                disabled={img.is_primary}
                              >
                                {img.is_primary ? 'Déjà principale' : 'Définir principale'}
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(img.id)}
                                disabled={deletingId === img.id}
                              >
                                {deletingId === img.id ? (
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