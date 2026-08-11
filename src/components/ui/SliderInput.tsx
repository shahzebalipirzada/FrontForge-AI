import React from 'react';

interface SliderInputProps {
  id: string;
  label: string;
  description?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  error?: string;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  id,
  label,
  description,
  value,
  onChange,
  min = 0,
  max = 1,
  step = 0.01,
  error,
}) => {
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const getTemperatureBadge = (val: number) => {
    if (val < 0.3) return { text: 'Precise / Focused', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    if (val < 0.7) return { text: 'Balanced / Standard', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' };
    return { text: 'Creative / Exploratory', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
  };

  const badge = getTemperatureBadge(value);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseFloat(e.target.value);
    onChange(isNaN(num) ? min : num);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      onChange(0);
      return;
    }
    const num = parseFloat(val);
    onChange(isNaN(num) ? 0 : num);
  };

  return (
    <div className="space-y-3 p-5 rounded-xl bg-slate-900/40 dark:bg-slate-900/40 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <label
          id={labelId}
          htmlFor={id}
          className="text-sm font-semibold text-slate-100 dark:text-slate-100 light:text-slate-900"
        >
          {label}
        </label>
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${badge.color}`}>
            {badge.text}
          </span>
          <div className="flex items-center gap-1 bg-slate-950 dark:bg-slate-950 light:bg-slate-100 px-2 py-1 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-300">
            <input
              type="number"
              aria-label={`${label} numeric input`}
              value={Number.isNaN(value) ? '' : value}
              onChange={handleNumberChange}
              min={min}
              max={max}
              step={step}
              className="w-14 bg-transparent text-right text-xs font-mono font-bold text-indigo-400 dark:text-indigo-400 light:text-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded"
            />
          </div>
        </div>
      </div>

      {description && (
        <p id={hintId} className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
          {description}
        </p>
      )}

      <div className="space-y-1.5 pt-1">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleSliderChange}
          aria-labelledby={labelId}
          aria-describedby={
            [description ? hintId : null, error ? errorId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={Boolean(error)}
          className="w-full h-2 rounded-lg bg-slate-800 dark:bg-slate-800 light:bg-slate-200 accent-indigo-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        />

        <div className="flex justify-between text-[11px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-600">
          <span>Exact (0.0)</span>
          <span>Balanced (0.5)</span>
          <span>Creative (1.0)</span>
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
