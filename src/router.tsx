import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminLayout from './admin/layout/AdminLayout';
import CustomerLayout from './customer/layout/CustomerLayout';
import AuthLayout from './customer/layout/AuthLayout';
import DashboardPage from './admin/pages/dashboard/DashboardPage';
import LoginPage from './customer/pages/auth/LoginPage';
import HomePage from './customer/pages/home/HomePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <CustomerLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <AuthLayout><LoginPage /></AuthLayout> },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
