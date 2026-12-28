import * as React from 'react';

const VARIANT_CLASSES = {
  default:
    'border-transparent bg-[#4F46E5] text-white shadow-xs hover:bg-[#4338CA]',
  secondary:
    'border-slate-200/90 bg-slate-50 text-slate-700 hover:bg-slate-100',
  outline:
    'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
};

export function Badge({
  className = '',
  variant = 'default',
  children,
  ...props
}) {
  const variantCls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${variantCls} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
