import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Card = forwardRef(function Card(
  { className = '', children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl border border-slate-200/90 bg-white text-[#0A1322] shadow-xs',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

export const CardHeader = forwardRef(function CardHeader(
  { className = '', children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 p-5', className)}
      {...props}
    >
      {children}
    </div>
  );
});

export const CardTitle = forwardRef(function CardTitle(
  { className = '', children, ...props },
  ref
) {
  return (
    <h3
      ref={ref}
      className={cn(
        'text-lg font-semibold leading-none tracking-tight text-[#0A1322]',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
});

export const CardDescription = forwardRef(function CardDescription(
  { className = '', children, ...props },
  ref
) {
  return (
    <p ref={ref} className={cn('text-sm text-slate-500', className)} {...props}>
      {children}
    </p>
  );
});

export const CardContent = forwardRef(function CardContent(
  { className = '', children, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn('p-5 pt-0', className)} {...props}>
      {children}
    </div>
  );
});

export const CardFooter = forwardRef(function CardFooter(
  { className = '', children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('flex items-center p-5 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
});
