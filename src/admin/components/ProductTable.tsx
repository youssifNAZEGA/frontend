import { Product } from '@/shared/types/catalog.types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { getImageUrl } from '@/shared/lib/utils';
import { Button } from '@/shared/components/ui/Button';
import { Edit, Trash2, Eye } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  onEdit: (id: number) => void;
  onView: (id: number) => void;
  onDelete: (id: number) => void;
}

const statusVariants: Record<string, 'default' | 'secondary' | 'success' | 'warning'> = {
  active: 'success',
  inactive: 'secondary',
  archived: 'warning',
};

export default function ProductTable({
  products,
  onEdit,
  onView,
  onDelete,
}: ProductTableProps) {
  return (
    <div className="bg-surface-default border border-border-default rounded-lg shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">Image</TableHead>
            <TableHead>Produit</TableHead>
            <TableHead className="w-48">Référence</TableHead>
            <TableHead className="w-48">Catégorie</TableHead>
            <TableHead className="w-40">Marque</TableHead>
            <TableHead className="w-32 text-right">Prix</TableHead>
            <TableHead className="w-32 text-center">Stock</TableHead>
            <TableHead className="w-40 text-center">Statut</TableHead>
            <TableHead className="w-48 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="w-20">
                {product.images?.[0]?.image ? (
                    <img
                      src={getImageUrl(product.images[0].image)}
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded-md border border-border-default"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40x40/cccccc/666666?text=IMG';
                      }}
                    />
                ) : (
                  <div className="w-10 h-10 bg-surface-muted rounded-md flex items-center justify-center">
                    <span className="text-text-disabled text-xs">—</span>
                  </div>
                )}
              </TableCell>
              <TableCell className="font-medium text-on-surface">{product.name}</TableCell>
              <TableCell>
                {product.variants?.[0]?.sku || (
                  <span className="text-text-disabled">—</span>
                )}
              </TableCell>
              <TableCell>
                {product.categories?.[0]?.name || (
                  <span className="text-text-disabled">—</span>
                )}
              </TableCell>
              <TableCell>
                {product.brand?.name || (
                  <span className="text-text-disabled">—</span>
                )}
              </TableCell>
              <TableCell className="text-right font-medium">
                {product.base_price} XOF
              </TableCell>
              <TableCell className="text-center">
                <Badge variant={statusVariants[product.is_active ? 'active' : 'inactive']}>
                  {product.is_active ? 'Actif' : 'Inactif'}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <Badge variant="default">
                  {product.variants?.[0]?.stock?.quantity ?? 0}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm" onClick={() => onView(product.id)}>
                  <Eye className="w-3 h-3 mr-1" /> Voir
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onEdit(product.id)}>
                  <Edit className="w-3 h-3 mr-1" /> Modifier
                </Button>
                <Button variant="destructive" size="sm" onClick={() => onDelete(product.id)}>
                  <Trash2 className="w-3 h-3 mr-1" /> Suppr.
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {products.length === 0 && (
            <TableRow>
              <TableCell colSpan={9} className="text-center py-8 text-text-secondary">
                Aucun produit trouvé.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
