import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppSettings, SettingsCategory, ToastNotification } from '../types/settings';

const DEFAULT_SETTINGS: AppSettings = {
  profile: {
    name: 'Alex Rivera',
    email: 'alex.rivera@frontforge.ai',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    role: 'Lead Frontend Engineer',
    plan: 'Developer Pro',
    monthlyTokensUsed: 642000,
    monthlyTokensLimit: 1000000,
  },
  ai: {
    defaultModel: 'claude-3-5-sonnet',
    anthropicKey: 'sk-ant-api03-xxxxxxxxxxxxxxxxxxxx-AA',
    openaiKey: 'sk-proj-xxxxxxxxxxxxxxxxxxxx-BB',
    googleKey: 'AIzaSyxxxxxxxxxxxxxxxxxxxx-CC',
    temperature: 0.7,
    maxTokens: 4096,
    streamResponses: true,
    systemPrompt: 'You are FrontForge AI, an expert React & TypeScript architect. Generate clean, accessible, modern UI components using Best Practices.',
  },
  appearance: {
    themeMode: 'dark',
    accentColor: 'indigo',
    fontFamily: 'inter',
    density: 'comfortable',
    animationsEnabled: true,
  },
  editor: {
    fontSize: 14,
    tabSize: 2,
    wordWrap: true,
    formatOnSave: true,
    minimap: true,
    lineNumbers: 'on',
    keybinding: 'standard',
  },
  workspace: {
    defaultFramework: 'react-tsx',
    defaultCssFramework: 'tailwind',
    autoSave: true,
    autoSaveDelay: 3000,
    exportFormat: 'typescript',
  },
  notifications: {
    emailAlerts: true,
    generationCompleteSound: false,
    webhookUrl: 'https://api.frontforge.ai/webhooks/deploy',
    monthlyUsageReports: true,
  },
};

interface SettingsStoreState {
  settings: AppSettings;
  draftSettings: AppSettings;
  hasUnsavedChanges: boolean;
  activeCategory: SettingsCategory;
  searchQuery: string;
  toasts: ToastNotification[];

  // Navigation & Search
  setActiveCategory: (category: SettingsCategory) => void;
  setSearchQuery: (query: string) => void;

  // Updaters (mutates draftSettings)
  updateProfile: (fields: Partial<AppSettings['profile']>) => void;
  updateAI: (fields: Partial<AppSettings['ai']>) => void;
  updateAppearance: (fields: Partial<AppSettings['appearance']>) => void;
  updateEditor: (fields: Partial<AppSettings['editor']>) => void;
  updateWorkspace: (fields: Partial<AppSettings['workspace']>) => void;
  updateNotifications: (fields: Partial<AppSettings['notifications']>) => void;

  // Save / Discard / Reset
  saveChanges: () => void;
  discardChanges: () => void;
  resetToDefaults: () => void;
  importSettings: (jsonString: string) => boolean;

  // Toasts
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useSettingsStore = create<SettingsStoreState>()(
  persist(
    (set, get) => ({
      settings: DEFAULT_SETTINGS,
      draftSettings: DEFAULT_SETTINGS,
      hasUnsavedChanges: false,
      activeCategory: 'ai',
      searchQuery: '',
      toasts: [],

      setActiveCategory: (category) => set({ activeCategory: category }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      updateProfile: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          profile: { ...get().draftSettings.profile, ...fields },
        };
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      updateAI: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          ai: { ...get().draftSettings.ai, ...fields },
        };
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      updateAppearance: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          appearance: { ...get().draftSettings.appearance, ...fields },
        };
        // Live preview theme & accent immediately
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      updateEditor: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          editor: { ...get().draftSettings.editor, ...fields },
        };
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      updateWorkspace: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          workspace: { ...get().draftSettings.workspace, ...fields },
        };
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      updateNotifications: (fields) => {
        const nextDraft = {
          ...get().draftSettings,
          notifications: { ...get().draftSettings.notifications, ...fields },
        };
        set({ draftSettings: nextDraft, hasUnsavedChanges: true });
      },

      saveChanges: () => {
        const currentDraft = get().draftSettings;
        set({
          settings: currentDraft,
          hasUnsavedChanges: false,
        });
        get().addToast({
          title: 'Settings Saved',
          message: 'Your workspace configuration has been updated.',
          type: 'success',
        });
      },

      discardChanges: () => {
        const saved = get().settings;
        set({
          draftSettings: saved,
          hasUnsavedChanges: false,
        });
        get().addToast({
          title: 'Changes Discarded',
          message: 'Reverted all unsaved modifications.',
          type: 'info',
        });
      },

      resetToDefaults: () => {
        set({
          settings: DEFAULT_SETTINGS,
          draftSettings: DEFAULT_SETTINGS,
          hasUnsavedChanges: false,
        });
        get().addToast({
          title: 'Reset Completed',
          message: 'Restored factory default settings.',
          type: 'warning',
        });
      },

      importSettings: (jsonString: string) => {
        try {
          const parsed = JSON.parse(jsonString);
          if (parsed && parsed.ai && parsed.appearance && parsed.editor) {
            set({
              settings: parsed,
              draftSettings: parsed,
              hasUnsavedChanges: false,
            });
            get().addToast({
              title: 'Import Successful',
              message: 'Custom settings configuration imported.',
              type: 'success',
            });
            return true;
          }
          throw new Error('Invalid schema format');
        } catch {
          get().addToast({
            title: 'Import Failed',
            message: 'Invalid JSON file or incompatible settings structure.',
            type: 'error',
          });
          return false;
        }
      },

      addToast: (toast) => {
        const id = Math.random().toString(36).substring(2, 9);
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }));
        setTimeout(() => {
          get().removeToast(id);
        }, 4000);
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'frontforge-settings-storage',
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);
