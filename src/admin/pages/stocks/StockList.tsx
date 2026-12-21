import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { catalogService, Stock } from '@/admin/services/catalog';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table';
import { Search, AlertCircle, Warehouse, Edit } from 'lucide-react';

export default function StockList() {
  const [search, setSearch] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<{ quantity: number; reserved_quantity: number; minimum_quantity: number }>({
    quantity: 0,
    reserved_quantity: 0,
    minimum_quantity: 0,
  });
  const queryClient = useQueryClient();

  const { data: stocksData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['stocks'],
    queryFn: async () => {
      const res = await catalogService.getStocks();
      return res.data;
    },
  });

  const stocks: Stock[] = stocksData || [];

  const updateStockMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Stock> }) =>
      catalogService.updateStock(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stocks'] });
      refetch();
    },
  });

  const filteredStocks = stocks.filter((stock) => {
    const matchesSearch = String(stock.variant)
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesLowStock = !lowStockOnly || stock.available_quantity <= stock.minimum_quantity;
    return matchesSearch && matchesLowStock;
  });

  const handleUpdateStock = (id: number, quantity: number, reserved_quantity: number, minimum_quantity: number) => {
    setEditData({ quantity, reserved_quantity, minimum_quantity });
    setEditingId(id);
  };

  if (isLoading && !stocksData) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          <span className="text-text-secondary font-medium">Chargement des stocks…</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="bg-surface-default p-8 rounded-lg shadow-sm border border-border-default text-center">
          <AlertCircle className="w-8 h-8 text-state-error mx-auto mb-4" />
          <h2 className="text-headline-md font-bold text-on-surface mb-2">
            Erreur de chargement
          </h2>
          <p className="text-text-secondary">{error?.message || 'Impossible de charger les stocks'}</p>
          <Button variant="primary" onClick={() => refetch()}>
            Réessayer
          </Button>
        </div>
      </div>
    );
  }

  const lowStockCount = stocks.filter(
    (s) => s.available_quantity <= s.minimum_quantity
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">
            Gestion des Stocks
          </h1>
          <p className="text-text-secondary">
            Suivez les niveaux de stock et les mouvements d'inventaire.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant={lowStockCount > 0 ? 'destructive' : 'success'}
          >
            {lowStockCount} alerte(s) stock bas
          </Badge>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" />
          <Input
            type="text"
            placeholder="Rechercher par SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 w-full"
          />
        </div>
        <div className="flex items-end gap-2">
          <label className="text-xs font-medium text-text-secondary flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={lowStockOnly}
              onChange={(e) => setLowStockOnly(e.target.checked)}
              className="w-4 h-4 text-primary"
            />
            Stock bas uniquement
          </label>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Niveaux de stock</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredStocks.length === 0 && (
            <div className="text-center py-8 text-text-disabled">
              <Warehouse className="w-12 h-12 opacity-50 mx-auto mb-2" />
              <p>Aucun stock trouvé.</p>
            </div>
          )}
          {filteredStocks.length > 0 && (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-24">SKU</TableHead>
                    <TableHead className="w-20 text-right">Quantité</TableHead>
                    <TableHead className="w-24 text-center">Réservé</TableHead>
                    <TableHead className="w-24 text-center">Disponible</TableHead>
                    <TableHead className="w-20 text-center">Seuil min</TableHead>
                    <TableHead className="w-20 text-center">État</TableHead>
                    <TableHead className="w-32 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStocks.map((stock) => {
                    const isLowStock = stock.available_quantity <= stock.minimum_quantity;
                    return (
                      <TableRow key={stock.id}>
                        <TableCell className="font-mono text-xs text-on-surface">
                          #{stock.variant}
                        </TableCell>
                        <TableCell className="text-right font-medium text-on-surface">
                          {stock.quantity}
                        </TableCell>
                        <TableCell className="text-center text-xs">
                          {stock.reserved_quantity}
                        </TableCell>
                        <TableCell className="text-center text-xs">
                          {stock.available_quantity}
                        </TableCell>
                        <TableCell className="text-center text-xs">
                          {stock.minimum_quantity}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant={isLowStock ? 'destructive' : 'success'}
                          >
                            {isLowStock ? 'Bas' : 'OK'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center gap-1">
                            {editingId === stock.id ? (
                              <div className="flex gap-1">
                                <Input
                                  type="number"
                                  value={editData.quantity}
                                  onChange={(e) =>
                                    setEditData({ ...editData, quantity: parseInt(e.target.value) || 0 })
                                  }
                                  className="w-16 text-xs"
                                />
                                <Input
                                  type="number"
                                  value={editData.reserved_quantity}
                                  onChange={(e) =>
                                    setEditData({ ...editData, reserved_quantity: parseInt(e.target.value) || 0 })
                                  }
                                  className="w-16 text-xs"
                                />
                                <Input
                                  type="number"
                                  value={editData.minimum_quantity}
                                  onChange={(e) =>
                                    setEditData({ ...editData, minimum_quantity: parseInt(e.target.value) || 0 })
                                  }
                                  className="w-16 text-xs"
                                />
                                <Button
                                  variant="primary"
                                  size="sm"
                                  onClick={() => {
                                    updateStockMutation.mutate({
                                      id: stock.id,
                                      data: {
                                        quantity: editData.quantity,
                                        reserved_quantity: editData.reserved_quantity,
                                        minimum_quantity: editData.minimum_quantity,
                                      },
                                    });
                                    setEditingId(null);
                                  }}
                                  disabled={updateStockMutation.isPending}
                                >
                                  Enregistrer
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
                                  onClick={() => handleUpdateStock(
                                    stock.id,
                                    stock.quantity,
                                    stock.reserved_quantity,
                                    stock.minimum_quantity
                                  )}
                                >
                                  <Edit className="w-3 h-3 mr-1" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
