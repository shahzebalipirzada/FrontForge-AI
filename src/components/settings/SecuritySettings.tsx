import React, { useRef, useState } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { ShieldCheck, Download, Upload, Trash2, AlertTriangle, KeyRound } from 'lucide-react';
import { ResetModal } from '../ui/ResetModal';

export const SecuritySettings: React.FC = () => {
  const { settings, resetToDefaults, importSettings, addToast } = useSettingsStore();
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `frontforge-settings-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      title: 'Settings Exported',
      message: 'JSON configuration file downloaded successfully.',
      type: 'success',
    });
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        importSettings(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleClearCache = () => {
    localStorage.removeItem('frontforge-workspace-cache');
    addToast({
      title: 'Cache Cleared',
      message: 'Temporary workspace render cache has been purged.',
      type: 'info',
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          Security & Configuration Management
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage 2FA authentication, backup/restore setting profiles, and workspace reset options.
        </p>
      </div>

      {/* 2FA Card */}
      <div className="glass-card rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
            <KeyRound className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100">Two-Factor Authentication (2FA)</h4>
            <p className="text-xs text-slate-400 mt-0.5">Authenticator App (TOTP) is currently active</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          Enabled
        </span>
      </div>

      {/* Export / Import Settings JSON */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          Backup & Restore Configuration
        </h3>
        <p className="text-xs text-slate-400">
          Export your complete settings, API credentials, and editor preferences to a JSON file to transfer between workstations or restore anytime.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <button
            onClick={handleExport}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/20 flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Export Config JSON
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileImport}
            accept=".json"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors border border-slate-700 flex items-center gap-2"
          >
            <Upload className="w-4 h-4" /> Import Config JSON
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-2xl p-6 bg-rose-950/20 border border-rose-900/40 space-y-6">
        <div className="flex items-center gap-3 text-rose-400">
          <AlertTriangle className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-wider">Danger Zone</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Clear Workspace Cache</h4>
              <p className="text-xs text-slate-400">Purge temporary preview render trees and compiled AST artifacts</p>
            </div>
            <button
              onClick={handleClearCache}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 transition-colors"
            >
              Clear Cache
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-rose-900/30">
            <div>
              <h4 className="text-sm font-semibold text-rose-300">Reset All Factory Settings</h4>
              <p className="text-xs text-slate-400">Restore all preferences, theme choices, and API configurations to defaults</p>
            </div>
            <button
              onClick={() => setIsResetModalOpen(true)}
              className="px-3.5 py-1.5 bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-rose-600/20 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset Settings
            </button>
          </div>
        </div>
      </div>

      <ResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={resetToDefaults}
      />
    </div>
  );
};
