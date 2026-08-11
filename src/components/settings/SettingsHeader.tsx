import React from 'react';

export const SettingsHeader: React.FC = () => {
  return (
    <header className="mb-10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-4 flex-wrap pb-6 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Workspace Settings
            </span>
            <span className="text-xs text-slate-400 font-mono">v1.0.0</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            FrontForge AI Settings
          </h1>
          <p className="text-base text-slate-400 dark:text-slate-400 light:text-slate-600 mt-2 max-w-2xl">
            Configure default intelligence models, editor formatting parameters, automation triggers, and theme interface preferences.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-3 rounded-2xl glass-card flex items-center gap-3 border border-slate-800 dark:border-slate-800 light:border-slate-200">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700">
              System Online
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
