import React from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Code, Sliders, CheckSquare, Eye } from 'lucide-react';

export const EditorSettings: React.FC = () => {
  const { draftSettings, updateEditor } = useSettingsStore();
  const { editor } = draftSettings;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Code className="w-5 h-5 text-indigo-400" />
          Monaco Code Editor Preferences
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure code formatting rules, font sizing, line numbers, and live code preview behavior.
        </p>
      </div>

      {/* Font Size & Tab Size */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" /> Formatting & Sizing
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-300">Font Size ({editor.fontSize}px)</label>
              <span className="text-xs font-mono font-bold text-indigo-400">{editor.fontSize}px</span>
            </div>
            <input
              type="range"
              min="12"
              max="24"
              step="1"
              value={editor.fontSize}
              onChange={(e) => updateEditor({ fontSize: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Indent Tab Size
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => updateEditor({ tabSize: 2 })}
                className={`flex-1 py-2 px-4 rounded-xl border text-xs font-semibold font-mono transition-all ${
                  editor.tabSize === 2
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                2 Spaces
              </button>
              <button
                type="button"
                onClick={() => updateEditor({ tabSize: 4 })}
                className={`flex-1 py-2 px-4 rounded-xl border text-xs font-semibold font-mono transition-all ${
                  editor.tabSize === 4
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                4 Spaces
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Line Numbers Mode
            </label>
            <select
              value={editor.lineNumbers}
              onChange={(e) => updateEditor({ lineNumbers: e.target.value as any })}
              className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none"
            >
              <option value="on">On (Standard)</option>
              <option value="relative">Relative (Vim Style)</option>
              <option value="off">Off (Hidden)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Keybinding Emulation Mode
            </label>
            <select
              value={editor.keybinding}
              onChange={(e) => updateEditor({ keybinding: e.target.value as any })}
              className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none"
            >
              <option value="standard">Standard VS Code</option>
              <option value="vim">Vim Mode</option>
              <option value="emacs">Emacs Mode</option>
            </select>
          </div>
        </div>
      </div>

      {/* Editor Toggles */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-indigo-400" /> Options & Auto-actions
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Format Code On Save</h4>
              <p className="text-xs text-slate-400">Automatically format TSX code using Prettier upon file save</p>
            </div>
            <button
              onClick={() => updateEditor({ formatOnSave: !editor.formatOnSave })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                editor.formatOnSave ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  editor.formatOnSave ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Enable Minimap</h4>
              <p className="text-xs text-slate-400">Display mini code outline preview on right sidebar of editor</p>
            </div>
            <button
              onClick={() => updateEditor({ minimap: !editor.minimap })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                editor.minimap ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  editor.minimap ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Word Wrap</h4>
              <p className="text-xs text-slate-400">Wrap long lines to fit viewport width without horizontal scrolling</p>
            </div>
            <button
              onClick={() => updateEditor({ wordWrap: !editor.wordWrap })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                editor.wordWrap ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  editor.wordWrap ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Live Editor Preview */}
      <div className="glass-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Eye className="w-4 h-4 text-indigo-400" /> Live Editor Preview
          </h3>
          <span className="text-[11px] text-slate-500 font-mono">React Component snippet</span>
        </div>

        <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-slate-300 overflow-x-auto shadow-inner">
          <div className="flex gap-4">
            {editor.lineNumbers !== 'off' && (
              <div className="text-slate-600 select-none text-right border-r border-slate-800/80 pr-3 space-y-1">
                <div>1</div>
                <div>2</div>
                <div>3</div>
                <div>4</div>
                <div>5</div>
              </div>
            )}
            <div style={{ fontSize: `${editor.fontSize}px` }} className="space-y-1 leading-normal">
              <div>
                <span className="text-purple-400">export const</span>{' '}
                <span className="text-blue-400">FrontForgeButton</span> = () {'=>'} {'{'}
              </div>
              <div style={{ paddingLeft: `${editor.tabSize * 8}px` }}>
                <span className="text-purple-400">return</span> (
              </div>
              <div style={{ paddingLeft: `${editor.tabSize * 16}px` }}>
                <span className="text-emerald-400">{'<button className="px-4 py-2 bg-indigo-600 text-white rounded-xl">'}</span>
              </div>
              <div style={{ paddingLeft: `${editor.tabSize * 24}px` }}>
                Generate Component ✨
              </div>
              <div style={{ paddingLeft: `${editor.tabSize * 16}px` }}>
                <span className="text-emerald-400">{'</button>'}</span>
              </div>
              <div style={{ paddingLeft: `${editor.tabSize * 8}px` }}>);</div>
              <div>{'}'};</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
