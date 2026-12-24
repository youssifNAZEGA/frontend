import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminLayout from './admin/layout/AdminLayout';
import CustomerLayout from './customer/layout/CustomerLayout';
import AuthLayout from './customer/layout/AuthLayout';
import DashboardPage from './admin/pages/dashboard/DashboardPage';
import ProductList from './admin/pages/catalog/ProductList';
import ProductCreate from './admin/pages/catalog/ProductCreate';
import ProductDetail from './admin/pages/catalog/ProductDetail';
import ProductEdit from './admin/pages/catalog/ProductEdit';
import ProductVariants from './admin/pages/catalog/ProductVariants';
import ProductImagesList from './admin/pages/catalog/images/ProductImagesList';
import StockList from './admin/pages/stocks/StockList';
import BrandsList from './admin/pages/brands/BrandsList';
import CategoriesList from './admin/pages/categories/CategoriesList';
import AttributesList from './admin/pages/attributes/AttributesList';
import AttributeValuesList from './admin/pages/attribute-values/AttributeValuesList';
import LoginPage from './customer/pages/auth/LoginPage';
import RegisterPage from './customer/pages/auth/RegisterPage';
import HomePage from './customer/pages/home/HomePage';
import CatalogPage from './customer/pages/catalog/CatalogPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <CustomerLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'catalogue', element: <CatalogPage /> },
      { path: 'login', element: <AuthLayout><LoginPage /></AuthLayout> },
      { path: 'register', element: <AuthLayout><RegisterPage /></AuthLayout> },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'catalog', element: <ProductList /> },
      { path: 'catalog/create', element: <ProductCreate /> },
      { path: 'catalog/:id/edit', element: <ProductEdit /> },
      { path: 'catalog/:id/variants', element: <ProductVariants /> },
      { path: 'catalog/:id/images', element: <ProductImagesList /> },
      { path: 'catalog/:id', element: <ProductDetail /> },
      { path: 'stocks', element: <StockList /> },
      { path: 'brands', element: <BrandsList /> },
      { path: 'categories', element: <CategoriesList /> },
      { path: 'attributes', element: <AttributesList /> },
      { path: 'attribute-values', element: <AttributeValuesList /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
