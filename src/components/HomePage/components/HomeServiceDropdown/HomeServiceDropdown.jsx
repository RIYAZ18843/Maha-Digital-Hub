import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { HOME_SERVICE_GROUPS } from '../../data';

export default function HomeServiceDropdown({ value, onChange, dark = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={
          dark
            ? 'flex w-full items-center justify-between rounded-xl border border-white/25 bg-white/15 px-3 py-2.5 text-left text-sm text-white transition focus:border-white focus:outline-none'
            : `flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition focus:outline-none ${
                open
                  ? 'border-[#4F46E5] bg-white ring-2 ring-indigo-500/15'
                  : 'border-slate-200 bg-white hover:border-indigo-200'
              }`
        }
      >
        <span
          className={`truncate ${
            dark ? 'text-white' : 'font-medium text-[#0A1322]'
          }`}
        >
          {value || 'Select Service'}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          } ${
            dark ? 'text-white/80' : open ? 'text-[#4F46E5]' : 'text-slate-400'
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-68 overflow-y-auto rounded-2xl border border-indigo-100 bg-white p-2 text-left shadow-[0_18px_45px_-10px_rgba(15,23,42,0.18)]">
          {HOME_SERVICE_GROUPS.map((grp) => (
            <div key={grp.group} className="mb-2 last:mb-0">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                {grp.group}
              </div>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const isSelected = value === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        onChange(item);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition ${
                        isSelected
                          ? 'bg-indigo-50 font-semibold text-[#4F46E5]'
                          : 'text-[#1E293B] hover:bg-slate-50 hover:text-[#4F46E5]'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
