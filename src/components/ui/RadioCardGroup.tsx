import React, { useRef } from 'react';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
}

interface RadioCardGroupProps<T extends string> {
  id: string;
  label: string;
  description?: string;
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  name: string;
  error?: string;
}

export function RadioCardGroup<T extends string>({
  id,
  label,
  description,
  options,
  value,
  onChange,
  name,
  error,
}: RadioCardGroupProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (index + 1) % options.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = options.length - 1;
    }

    if (nextIndex !== index) {
      onChange(options[nextIndex].value);
      const radioElements = groupRef.current?.querySelectorAll<HTMLDivElement>('[role="radio"]');
      radioElements?.[nextIndex]?.focus();
    }
  };

  return (
    <fieldset className="border-0 p-0 m-0 space-y-3">
      <legend id={`${id}-label`} className="text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800">
        {label}
      </legend>
      {description && (
        <p id={`${id}-hint`} className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 -mt-1">
          {description}
        </p>
      )}

      <div
        ref={groupRef}
        role="radiogroup"
        data-radio-group={name}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-hint` : undefined}
        aria-invalid={Boolean(error)}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        {options.map((option, index) => {
          const isSelected = option.value === value;
          const optionId = `${id}-option-${option.value}`;

          return (
            <div
              key={option.value}
              id={optionId}
              role="radio"
              aria-label={option.label}
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(option.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative flex flex-col p-4 rounded-xl cursor-pointer border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                isSelected
                  ? 'bg-indigo-500/10 border-indigo-500 text-slate-100 ring-1 ring-indigo-500/50 shadow-md shadow-indigo-500/10'
                  : 'bg-slate-900/40 dark:bg-slate-900/40 light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:border-slate-700 dark:hover:border-slate-700 light:hover:border-slate-300 hover:bg-slate-800/40'
              }`}
            >
              {/* Radio Card Container */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {option.icon && (
                    <span
                      aria-hidden="true"
                      className={isSelected ? 'text-indigo-400' : 'text-slate-400'}
                    >
                      {option.icon}
                    </span>
                  )}
                  <span className="font-medium text-sm text-slate-100 dark:text-slate-100 light:text-slate-900">
                    {option.label}
                  </span>
                </div>
                {option.badge && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {option.badge}
                  </span>
                )}
              </div>
              {option.description && (
                <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-auto leading-relaxed">
                  {option.description}
                </p>
              )}

              {isSelected && (
                <div
                  aria-hidden="true"
                  className="absolute top-3 right-3 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"
                />
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-xs text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
          <span aria-hidden="true">⚠️</span> {error}
        </p>
      )}
    </fieldset>
  );
}
