import React, { useState } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import {
  User,
  Bot,
  Palette,
  Code,
  Layers,
  Bell,
  ShieldCheck,
  Search,
  RotateCcw,
  Save,
  Menu,
  X,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import type { SettingsCategory } from '../../types/settings';
import { AccountSettings } from './AccountSettings';
import { AISettings } from './AISettings';
import { AppearanceSettings } from './AppearanceSettings';
import { EditorSettings } from './EditorSettings';
import { WorkspaceSettings } from './WorkspaceSettings';
import { NotificationSettings } from './NotificationSettings';
import { SecuritySettings } from './SecuritySettings';
import { ToastContainer } from '../ui/ToastContainer';

interface NavItem {
  id: SettingsCategory;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  keywords: string[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'ai',
    label: 'AI & Models',
    icon: <Bot className="w-4 h-4" />,
    badge: 'Core',
    keywords: ['api', 'key', 'claude', 'gpt', 'gemini', 'temperature', 'tokens', 'system', 'prompt', 'model'],
  },
  {
    id: 'appearance',
    label: 'Appearance',
    icon: <Palette className="w-4 h-4" />,
    keywords: ['theme', 'dark', 'light', 'accent', 'color', 'font', 'density', 'animation'],
  },
  {
    id: 'editor',
    label: 'Code Editor',
    icon: <Code className="w-4 h-4" />,
    keywords: ['font', 'size', 'tab', 'indent', 'minimap', 'line', 'numbers', 'vim', 'format', 'wrap'],
  },
  {
    id: 'workspace',
    label: 'Workspace & Export',
    icon: <Layers className="w-4 h-4" />,
    keywords: ['react', 'vue', 'svelte', 'tailwind', 'css', 'autosave', 'export', 'framework'],
  },
  {
    id: 'account',
    label: 'Account & Profile',
    icon: <User className="w-4 h-4" />,
    keywords: ['profile', 'email', 'name', 'avatar', 'plan', 'tokens', 'billing', 'subscription'],
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: <Bell className="w-4 h-4" />,
    keywords: ['alert', 'email', 'sound', 'webhook', 'chime', 'url'],
  },
  {
    id: 'security',
    label: 'Security & Backup',
    icon: <ShieldCheck className="w-4 h-4" />,
    keywords: ['security', '2fa', 'export', 'import', 'json', 'reset', 'clear', 'cache', 'danger'],
  },
];

export const SettingsLayout: React.FC = () => {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    hasUnsavedChanges,
    saveChanges,
    discardChanges,
    draftSettings,
  } = useSettingsStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter category by search
  const filteredNavItems = NAV_ITEMS.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.includes(q))
    );
  });

  const currentTheme = draftSettings.appearance.themeMode;
  const currentAccent = draftSettings.appearance.accentColor;

  return (
    <div className={`min-h-screen theme-${currentAccent} ${currentTheme === 'light' ? 'light bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center text-white font-black shadow-lg shadow-accent-glow">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-100 flex items-center gap-1.5">
                FrontForge <span className="text-accent font-normal text-xs px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30">AI Workspace</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Global Settings Search Bar */}
        <div className="hidden sm:flex items-center max-w-md w-full mx-4 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              const query = e.target.value;
              setSearchQuery(query);
              if (query.trim()) {
                const match = NAV_ITEMS.find((item) =>
                  item.keywords.some((k) => k.includes(query.toLowerCase())) ||
                  item.label.toLowerCase().includes(query.toLowerCase())
                );
                if (match) setActiveCategory(match.id);
              }
            }}
            placeholder="Search settings (e.g. API keys, theme, tab size)..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={saveChanges}
            disabled={!hasUnsavedChanges}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md ${
              hasUnsavedChanges
                ? 'bg-accent text-white hover:opacity-90 shadow-accent-glow cursor-pointer'
                : 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
            }`}
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>
      </header>

      {/* Main Settings Body */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Nav */}
        <aside
          className={`lg:w-64 shrink-0 ${
            mobileMenuOpen ? 'block' : 'hidden lg:block'
          } space-y-1.5`}
        >
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-3">
            Settings Categories
          </div>

          {filteredNavItems.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveCategory(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-accent/15 text-accent border border-accent/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-accent' : 'text-slate-500'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-accent/20 text-accent">
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-accent" />}
                </div>
              </button>
            );
          })}

          {filteredNavItems.length === 0 && (
            <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
              No matching settings found for "{searchQuery}"
            </div>
          )}
        </aside>

        {/* Settings Content Area */}
        <main className="flex-1 min-w-0 pb-20">
          {activeCategory === 'ai' && <AISettings />}
          {activeCategory === 'appearance' && <AppearanceSettings />}
          {activeCategory === 'editor' && <EditorSettings />}
          {activeCategory === 'workspace' && <WorkspaceSettings />}
          {activeCategory === 'account' && <AccountSettings />}
          {activeCategory === 'notifications' && <NotificationSettings />}
          {activeCategory === 'security' && <SecuritySettings />}
        </main>
      </div>

      {/* Floating Unsaved Changes Footer Bar */}
      {hasUnsavedChanges && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-xl w-full px-4 animate-in slide-in-from-bottom-8 duration-300">
          <div className="bg-slate-900/95 border border-indigo-500/40 backdrop-blur-xl p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4 ring-1 ring-indigo-500/30">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <div>
                <h4 className="text-xs font-semibold text-slate-100">Unsaved Changes</h4>
                <p className="text-[11px] text-slate-400">You have unsaved setting updates.</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={discardChanges}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Discard
              </button>
              <button
                onClick={saveChanges}
                className="px-4 py-1.5 bg-accent hover:opacity-90 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-accent-glow flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      <ToastContainer />
    </div>
  );
};
