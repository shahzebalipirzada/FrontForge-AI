import React from 'react';

interface SettingsSectionProps {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  id,
  title,
  description,
  icon,
  children,
  className = '',
}) => {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`glass-card rounded-2xl p-6 sm:p-8 transition-all shadow-lg shadow-black/5 ${className}`}
    >
      <header className="flex items-start gap-4 mb-6">
        {icon && (
          <div
            className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 dark:text-indigo-400 light:text-indigo-600 ring-1 ring-indigo-500/20 shrink-0"
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
        <div>
          <h2
            id={`${id}-heading`}
            className="text-xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight"
          >
            {title}
          </h2>
          {description && (
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">
              {description}
            </p>
          )}
        </div>
      </header>
      <div className="space-y-6">{children}</div>
    </section>
  );
};
