export const ROUTES = {
  LOGIN: '/login',
  ADMIN_DASHBOARD: '/admin',
  CUSTOMER_HOME: '/',
} as const;

export const PERMISSIONS = {
  PRODUCTS_VIEW: 'products.view',
  PRODUCTS_CREATE: 'products.create',
  PRODUCTS_UPDATE: 'products.update',
  PRODUCTS_DELETE: 'products.delete',
  ORDERS_VIEW: 'orders.view',
  ORDERS_UPDATE: 'orders.update',
} as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  processing: 'En traitement',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  completed: 'Terminée',
  cancelled: 'Annulée',
};
