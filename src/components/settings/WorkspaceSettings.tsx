import React from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Layers, Download, Clock } from 'lucide-react';

const FRAMEWORKS = [
  { id: 'react-tsx', name: 'React (TypeScript TSX)', tag: 'Recommended', desc: 'Modern typed React components' },
  { id: 'react-jsx', name: 'React (JavaScript JSX)', tag: 'Standard', desc: 'Plain JavaScript React elements' },
  { id: 'vue-sfc', name: 'Vue 3 (Single File Component)', tag: 'Vue 3', desc: '<template> and <script setup>' },
  { id: 'svelte', name: 'Svelte 4 / 5 Component', tag: 'Svelte', desc: 'Svelte reactive declarations' },
];

const CSS_LIBS = [
  { id: 'tailwind', name: 'Tailwind CSS v4', desc: 'Utility-first styling classes' },
  { id: 'css-modules', name: 'CSS Modules', desc: 'Scoped local component stylesheets' },
  { id: 'vanilla', name: 'Vanilla CSS Variables', desc: 'Standard CSS custom properties' },
];

export const WorkspaceSettings: React.FC = () => {
  const { draftSettings, updateWorkspace } = useSettingsStore();
  const { workspace } = draftSettings;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          Workspace & Export Defaults
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure default code generation targets, framework templates, and auto-save options.
        </p>
      </div>

      {/* Target Framework */}
      <div className="space-y-4">
        <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
          Default Generated Target Framework
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FRAMEWORKS.map((fw) => {
            const isSelected = workspace.defaultFramework === fw.id;
            return (
              <div
                key={fw.id}
                onClick={() => updateWorkspace({ defaultFramework: fw.id as any })}
                className={`p-4 rounded-2xl cursor-pointer border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'glass-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-slate-100">{fw.name}</h4>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {fw.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{fw.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS System */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          Default Styling System
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CSS_LIBS.map((css) => {
            const isSelected = workspace.defaultCssFramework === css.id;
            return (
              <div
                key={css.id}
                onClick={() => updateWorkspace({ defaultCssFramework: css.id as any })}
                className={`p-4 rounded-2xl cursor-pointer border transition-all text-left ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <h4 className="text-sm font-bold text-slate-100 mb-1">{css.name}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{css.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Auto Save & Timers */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" /> Auto-Save & Storage
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-slate-200">Automatic File Save</h4>
            <p className="text-xs text-slate-400">Save workspace edits continuously to browser local storage</p>
          </div>
          <button
            onClick={() => updateWorkspace({ autoSave: !workspace.autoSave })}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              workspace.autoSave ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                workspace.autoSave ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {workspace.autoSave && (
          <div className="pt-4 border-t border-slate-800">
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Auto-Save Delay
            </label>
            <select
              value={workspace.autoSaveDelay}
              onChange={(e) => updateWorkspace({ autoSaveDelay: parseInt(e.target.value, 10) })}
              className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none"
            >
              <option value={1000}>1 Second (Immediate)</option>
              <option value={3000}>3 Seconds (Standard)</option>
              <option value={5000}>5 Seconds (Relaxed)</option>
            </select>
          </div>
        )}
      </div>

      {/* Export Format */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Download className="w-4 h-4 text-indigo-400" /> Export Code Output Format
        </h3>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => updateWorkspace({ exportFormat: 'typescript' })}
            className={`flex-1 py-3 px-4 rounded-xl border text-xs font-semibold transition-all ${
              workspace.exportFormat === 'typescript'
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
            }`}
          >
            TypeScript (.tsx / .ts)
          </button>
          <button
            type="button"
            onClick={() => updateWorkspace({ exportFormat: 'javascript' })}
            className={`flex-1 py-3 px-4 rounded-xl border text-xs font-semibold transition-all ${
              workspace.exportFormat === 'javascript'
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
            }`}
          >
            JavaScript (.jsx / .js)
          </button>
        </div>
      </div>
    </div>
  );
};
