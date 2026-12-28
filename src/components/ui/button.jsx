import * as React from 'react';

const VARIANT_CLASSES = {
  default:
    'bg-[#4F46E5] text-white shadow-[0_8px_20px_rgba(79,70,229,0.25)] hover:bg-[#4338CA] hover:shadow-[0_10px_24px_rgba(79,70,229,0.34)]',
  outline:
    'border border-slate-200 bg-white text-[#0A1322] hover:border-slate-300 hover:bg-slate-50',
  secondary:
    'bg-slate-100 text-[#0A1322] hover:bg-slate-200/80',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-[#0A1322]',
};

const SIZE_CLASSES = {
  default: 'h-10 px-5 py-2 text-sm',
  sm: 'h-9 px-3.5 text-xs',
  lg: 'h-12 px-6 text-[14.5px]',
};

export const Button = React.forwardRef(function Button(
  {
    className = '',
    variant = 'default',
    size = 'default',
    asChild = false,
    children,
    ...props
  },
  ref
) {
  const variantCls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const sizeCls = SIZE_CLASSES[size] || SIZE_CLASSES.default;
  const baseCls =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      ref,
      className: `${baseCls} ${variantCls} ${sizeCls} ${className} ${
        children.props.className || ''
      }`,
    });
  }

  return (
    <button
      ref={ref}
      className={`${baseCls} ${variantCls} ${sizeCls} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
