import React from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Palette, Moon, Sun, Monitor, Check, Sparkles, Layout } from 'lucide-react';
import type { AccentColor, FontFamily, ThemeMode } from '../../types/settings';

const ACCENT_COLORS: { id: AccentColor; name: string; class: string; hex: string }[] = [
  { id: 'indigo', name: 'Indigo Electric', class: 'bg-indigo-500', hex: '#6366f1' },
  { id: 'violet', name: 'Ultra Violet', class: 'bg-violet-500', hex: '#8b5cf6' },
  { id: 'emerald', name: 'Neon Emerald', class: 'bg-emerald-500', hex: '#10b981' },
  { id: 'rose', name: 'Cyber Rose', class: 'bg-rose-500', hex: '#f43f5e' },
  { id: 'cyan', name: 'Vibrant Cyan', class: 'bg-cyan-500', hex: '#06b6d4' },
  { id: 'amber', name: 'Solar Amber', class: 'bg-amber-500', hex: '#f59e0b' },
];

const THEME_MODES: { id: ThemeMode; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'dark', label: 'Dark Mode', icon: <Moon className="w-5 h-5" />, desc: 'Deep slate workspace for low light' },
  { id: 'light', label: 'Light Mode', icon: <Sun className="w-5 h-5" />, desc: 'Clean high contrast bright UI' },
  { id: 'system', label: 'System Default', icon: <Monitor className="w-5 h-5" />, desc: 'Matches your OS theme setting' },
];

const FONTS: { id: FontFamily; label: string; preview: string }[] = [
  { id: 'inter', label: 'Inter', preview: 'System Sans-Serif' },
  { id: 'roboto', label: 'Roboto', preview: 'Modern Clean Sans' },
  { id: 'fira-code', label: 'Fira Code', preview: 'Developer Monospace' },
  { id: 'jetbrains-mono', label: 'JetBrains Mono', preview: 'IDE Monospace' },
];

export const AppearanceSettings: React.FC = () => {
  const { draftSettings, updateAppearance } = useSettingsStore();
  const { appearance } = draftSettings;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Palette className="w-5 h-5 text-indigo-400" />
          Appearance & Theme Customization
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Customize color accents, dark mode styling, and workspace layout density.
        </p>
      </div>

      {/* Theme Mode Selection */}
      <div className="space-y-4">
        <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
          Workspace Theme Mode
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {THEME_MODES.map((mode) => {
            const isSelected = appearance.themeMode === mode.id;
            return (
              <div
                key={mode.id}
                onClick={() => updateAppearance({ themeMode: mode.id })}
                className={`p-4 rounded-2xl cursor-pointer border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'glass-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-xl ${isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      {mode.icon}
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">{mode.label}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{mode.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accent Colors */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" /> Primary Accent Theme
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Choose your preferred brand accent color applied across buttons, highlights, and active states.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          {ACCENT_COLORS.map((accent) => {
            const isSelected = appearance.accentColor === accent.id;
            return (
              <button
                key={accent.id}
                onClick={() => updateAppearance({ accentColor: accent.id })}
                className={`p-3 rounded-2xl border transition-all flex flex-col items-center gap-2 group ${
                  isSelected
                    ? 'border-slate-200 bg-slate-800/80 ring-2 ring-indigo-500/50 scale-105'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full ${accent.class} flex items-center justify-center text-white shadow-md shadow-black/20 group-hover:scale-110 transition-transform`}
                >
                  {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
                <span className="text-xs font-semibold text-slate-200">{accent.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* UI Density & Fonts */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Layout className="w-4 h-4 text-indigo-400" /> Layout & Typography
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Font Family Preference
            </label>
            <select
              value={appearance.fontFamily}
              onChange={(e) => updateAppearance({ fontFamily: e.target.value as FontFamily })}
              className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none"
            >
              {FONTS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label} ({f.preview})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              UI Density
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => updateAppearance({ density: 'comfortable' })}
                className={`flex-1 py-2.5 px-4 rounded-xl border text-xs font-semibold transition-all ${
                  appearance.density === 'comfortable'
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                Comfortable
              </button>
              <button
                type="button"
                onClick={() => updateAppearance({ density: 'compact' })}
                className={`flex-1 py-2.5 px-4 rounded-xl border text-xs font-semibold transition-all ${
                  appearance.density === 'compact'
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                Compact
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div>
            <h4 className="text-sm font-semibold text-slate-200">Interactive Micro-animations</h4>
            <p className="text-xs text-slate-400">Enable hover effects, transitions, and dynamic visual state shifts</p>
          </div>
          <button
            onClick={() => updateAppearance({ animationsEnabled: !appearance.animationsEnabled })}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              appearance.animationsEnabled ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                appearance.animationsEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
