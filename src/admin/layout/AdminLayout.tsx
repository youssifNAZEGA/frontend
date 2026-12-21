import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useAuthStore } from '@/shared/store/authStore';

export default function AdminLayout() {
  const { accessToken } = useAuthStore();
  const navigate = useNavigate();

  // Redirection vers login si non authentifié
  if (!accessToken) {
    navigate('/login', { replace: true });
    return null;
  }

  return (
    <div className="flex h-screen bg-surface">
      <Sidebar className="w-64" />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 bg-surface">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
