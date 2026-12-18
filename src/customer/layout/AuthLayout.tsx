import { Outlet } from 'react-router-dom';

export default function AuthLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="max-w-md w-full bg-surface-default p-8 rounded-lg shadow-sm border border-border-default">
        <h1 className="text-center text-2xl font-bold text-on-surface mb-6">BOMBAA</h1>
        {children || <Outlet />}
      </div>
    </div>
  );
}
