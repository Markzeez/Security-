import { cn } from '../../lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

const LoadingSpinner = ({ size = 'md', className, text }: LoadingSpinnerProps) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <div
        className={cn(
          sizes[size],
          'rounded-full border-2 border-[var(--primary-fixed)] border-t-[var(--primary)] animate-spin'
        )}
      />
      {text && (
        <p className="text-sm text-[var(--on-surface-variant)] font-medium" style={{ fontFamily: 'Manrope, sans-serif' }}>
          {text}
        </p>
      )}
    </div>
  );
};

export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[var(--surface)]">
    <LoadingSpinner size="lg" text="Loading SecureSanctuary..." />
  </div>
);

export default LoadingSpinner;
