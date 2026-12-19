import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/shared/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = 'primary', size = 'md', ...props }, ref) => {
  const base = 'inline-flex items-center justify-center rounded-md font-button text-button transition-colors disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary/80',
    secondary: 'bg-secondary text-on-secondary hover:bg-secondary/80',
    outline: 'border border-border-default text-on-surface hover:bg-surface-subtle',
    ghost: 'bg-transparent hover:bg-surface-muted',
    destructive: 'bg-state-error text-on-error hover:bg-state-error/80',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
});

Button.displayName = 'Button';
export { Button };
