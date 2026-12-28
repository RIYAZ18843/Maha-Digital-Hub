import * as React from 'react';

export function Separator({
  className = '',
  orientation = 'horizontal',
  ...props
}) {
  const dirCls =
    orientation === 'vertical' ? 'h-full w-[1px]' : 'h-[1px] w-full';
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`shrink-0 bg-slate-200/80 ${dirCls} ${className}`}
      {...props}
    />
  );
}
