import React, { useState } from 'react';
import { SettingsHeader } from './components/settings/SettingsHeader';
import { SettingsForm } from './components/settings/SettingsForm';
import { DEFAULT_SETTINGS, type SettingsFormValues } from './types/settings';

export const App: React.FC = () => {
  const [currentSettings, setCurrentSettings] = useState<SettingsFormValues>(DEFAULT_SETTINGS);

  const handleSave = (savedValues: SettingsFormValues) => {
    setCurrentSettings(savedValues);
    console.log('Settings updated:', savedValues);
  };

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300">
      {/* Navigation Top Bar */}
      <nav
        aria-label="Main Navigation"
        className="border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-950/80 dark:bg-slate-950/80 light:bg-white/80 backdrop-blur-md sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-indigo-500/20">
              F
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent dark:from-white dark:to-slate-400 light:from-slate-900 light:to-slate-700">
              FrontForge AI
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 font-mono text-slate-400">
              Model: <strong className="text-indigo-400 uppercase">{currentSettings.aiModel}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 font-mono text-slate-400">
              Temp: <strong className="text-indigo-400">{currentSettings.temperature}</strong>
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SettingsHeader />
        <SettingsForm initialValues={currentSettings} onSave={handleSave} />
      </main>
    </div>
  );
};

export default App;
