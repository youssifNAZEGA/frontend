import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/input';
import { CardFooter } from '@/shared/components/ui/card';
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string | undefined>>({});

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
    if (serverErrors[key] !== undefined) {
      setServerErrors({ ...serverErrors, [key]: undefined });
    }
  };

  const API_URL = (import.meta as any).env.VITE_API_URL || '/api';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setServerErrors({});

    try {
      const response = await fetch(`${API_URL}/accounts/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 400 && typeof data === 'object') {
          const fieldErrors: Record<string, string> = {};
          for (const [field, messages] of Object.entries(data)) {
            const msgArray = Array.isArray(messages) ? messages : [messages];
            fieldErrors[field] = msgArray.join(' • ');
          }
          setServerErrors(fieldErrors);
        } else {
          setError(data.detail || data.message || 'Erreur lors de l inscription.');
        }
        return;
      }

      navigate('/login?registered=true');
    } catch {
      setError('Erreur de connexion. Verifiez que le serveur est demarre.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="max-w-md w-full bg-surface-default p-8 rounded-lg shadow-sm border border-border-default">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary mx-auto mb-4">
            <User className="w-6 h-6" />
          </div>
          <h1 className="text-headline-md font-bold text-on-surface">Creer un compte</h1>
          <p className="text-text-secondary mt-2">
            Rejoignez la plateforme BOMBAA
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-md bg-error-container/10 border border-error-container text-state-error text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Prenom <span className="text-state-error">*</span>
              </label>
              <Input
                value={formData.first_name}
                onChange={(e) => handleChange('first_name', e.target.value)}
                placeholder="Moustapha"
                required
                className={cn('w-full', serverErrors.first_name && 'border-border-strong')}
              />
              {serverErrors.first_name && (
                <p className="text-[10px] text-state-error">{serverErrors.first_name}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="block text-label-sm font-label-sm text-on-surface">
                Nom <span className="text-state-error">*</span>
              </label>
              <Input
                value={formData.last_name}
                onChange={(e) => handleChange('last_name', e.target.value)}
                placeholder="Dieng"
                required
                className={cn('w-full', serverErrors.last_name && 'border-border-strong')}
              />
              {serverErrors.last_name && (
                <p className="text-[10px] text-state-error">{serverErrors.last_name}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-label-sm font-label-sm text-on-surface">
              E-mail <span className="text-state-error">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-text-disabled" />
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="exemple@domaine.com"
                required
                className={cn('pl-10', serverErrors.email && 'border-border-strong')}
              />
              {serverErrors.email && (
                <p className="text-[10px] text-state-error">{serverErrors.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-label-sm font-label-sm text-on-surface">
              Telephone
            </label>
            <Input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+229 XX XX XX XX"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-label-sm font-label-sm text-on-surface">
              Mot de passe <span className="text-state-error">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-text-disabled" />
              <Input
                type="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="••••••••"
                required
                className={cn('pl-10', serverErrors.password && 'border-border-strong')}
              />
              {serverErrors.password && (
                <p className="text-[10px] text-state-error">{serverErrors.password}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-label-sm font-label-sm text-on-surface">
              Confirmer le mot de passe <span className="text-state-error">*</span>
            </label>
            <Input
              type="password"
              value={formData.password_confirmation}
              onChange={(e) => handleChange('password_confirmation', e.target.value)}
              placeholder="••••••••"
              required
              className={cn('w-full', serverErrors.password_confirmation && 'border-border-strong')}
            />
            {serverErrors.password_confirmation && (
              <p className="text-[10px] text-state-error">{serverErrors.password_confirmation}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Creation en cours...' : (
              <span className="flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> Creer mon compte
              </span>
            )}
          </Button>
        </form>

        <CardFooter>
          <p className="text-sm text-text-secondary text-center">
            Deja un compte ?{' '}
            <a href="/login" className="text-primary hover:underline font-medium">
              Se connecter
            </a>
          </p>
        </CardFooter>
      </div>
    </div>
  );
}
