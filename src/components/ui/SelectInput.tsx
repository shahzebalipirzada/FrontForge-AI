import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
  badge?: string;
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  description?: string;
  options: SelectOption[];
  error?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  id,
  label,
  description,
  options,
  error,
  className = '',
  ...props
}) => {
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          id={labelId}
          htmlFor={id}
          className="text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800"
        >
          {label}
        </label>
      </div>

      {description && (
        <p id={hintId} className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
          {description}
        </p>
      )}

      <div className="relative">
        <select
          id={id}
          aria-labelledby={labelId}
          aria-describedby={
            [description ? hintId : null, error ? errorId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-invalid={Boolean(error)}
          className={`w-full appearance-none rounded-xl px-4 py-2.5 bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
            error
              ? 'border-rose-500/80 text-rose-200 focus-visible:ring-rose-500'
              : 'border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-slate-900 text-slate-100 dark:bg-slate-900 dark:text-slate-100 light:bg-white light:text-slate-900"
            >
              {opt.label} {opt.badge ? `(${opt.badge})` : ''}
            </option>
          ))}
        </select>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-rose-400 font-medium flex items-center gap-1">
          <span aria-hidden="true">⚠️</span> {error}
        </p>
      )}
    </div>
  );
};
