import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/shared/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function ProductCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    base_price: '',
    brand_id: '',
    is_active: true,
  });

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.alert('Création de produit à connecter à l\'API Django.');
    navigate('/admin/catalog');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Nouveau produit</h1>
          <p className="text-text-secondary">Ajoutez un produit à votre catalogue.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/admin/catalog')}>
          <span className="flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Retour à la liste
          </span>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations du produit</CardTitle>
        </CardHeader>
        <form id="product-form" onSubmit={handleSubmit} className="space-y-4">
          <CardContent className="space-y-4 p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-on-surface">Nom du produit *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Ex: Manteau tailleur laine vierge"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-on-surface">Slug *</label>
                <Input
                  value={formData.slug}
                  onChange={(e) => handleChange('slug', e.target.value)}
                  placeholder="Ex: manteau-tailleur-laine-vierge"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-on-surface">Description</label>
              <Input
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Décrivez le produit..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-on-surface">Prix de base (XOF) *</label>
                <Input
                  type="number"
                  value={formData.base_price}
                  onChange={(e) => handleChange('base_price', e.target.value)}
                  placeholder="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-on-surface">Marque</label>
                <Input
                  value={formData.brand_id}
                  onChange={(e) => handleChange('brand_id', e.target.value)}
                  placeholder="ID de la marque"
                />
              </div>
              <div className="space-y-2 flex items-end">
                <label className="text-sm font-medium text-on-surface">Actif</label>
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 border-border-default rounded text-primary focus:ring-primary"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end p-0 pt-4">
            <Button type="submit" variant="primary" className="w-auto">
              Enregistrer le produit
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
