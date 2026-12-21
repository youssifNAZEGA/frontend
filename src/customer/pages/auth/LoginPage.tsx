import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/shared/hooks/useAuth';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { CardFooter } from '@/shared/components/ui/card';
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin');
    } catch {
      // L'erreur est déjà gérée par le hook useAuth
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="max-w-md w-full bg-surface-default p-8 rounded-lg shadow-sm border border-border-default">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary mx-auto mb-4">
            <span className="font-bold text-xl">B</span>
          </div>
          <h1 className="text-headline-md font-bold text-on-surface">Connexion</h1>
          <p className="text-text-secondary mt-2">
            Connectez-vous a votre compte BOMBAA Administration
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-md bg-error-container/10 border border-error-container text-state-error text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-label-sm font-label-sm text-on-surface">
              Adresse e-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-text-disabled" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@domaine.com"
                className="pl-10"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Mot de passe
              </label>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-text-disabled" />
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-10"
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Connexion en cours...' : (
              <span className="flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> Se connecter
              </span>
            )}
          </Button>
        </form>

        <CardFooter>
          <p className="text-sm text-text-secondary text-center">
            Pas de compte ?{' '}
            <a href="/register" className="text-primary hover:underline font-medium">
              Creer un compte
            </a>
          </p>
        </CardFooter>
      </div>
    </div>
  );
}
