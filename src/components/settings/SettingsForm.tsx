import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  settingsSchema,
  DEFAULT_SETTINGS,
  type SettingsFormValues,
  type ThemeMode,
  type AIModel,
  type ProgrammingLanguage,
} from '../../types/settings';
import { SettingsSection } from '../ui/SettingsSection';
import { RadioCardGroup, type RadioOption } from '../ui/RadioCardGroup';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { SelectInput, type SelectOption } from '../ui/SelectInput';
import { SliderInput } from '../ui/SliderInput';
import { Toast, type ToastMessage } from '../ui/Toast';

const themeOptions: RadioOption<ThemeMode>[] = [
  {
    value: 'light',
    label: 'Light',
    description: 'Clean, high contrast daylight theme for bright environments',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Sleek dark theme optimized for low-light focus',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
  {
    value: 'system',
    label: 'System',
    description: 'Automatically synchronizes with your device preference',
    badge: 'Auto',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const modelOptions: RadioOption<AIModel>[] = [
  {
    value: 'claude',
    label: 'Claude',
    description: 'Anthropic Claude 3.7 Sonnet / Opus – Exceptional reasoning & clean React code',
    badge: 'Recommended',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    value: 'gemini',
    label: 'Gemini',
    description: 'Google Gemini 2.5 Flash / Pro – Fast multimodal performance & structured JSON',
    badge: 'Ultra Fast',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    value: 'openai',
    label: 'OpenAI',
    description: 'OpenAI GPT-4o – Versatile general-purpose coding and refactoring capabilities',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    ),
  },
];

const languageOptions: SelectOption[] = [
  { value: 'typescript', label: 'TypeScript', badge: 'Strict Typing' },
  { value: 'javascript', label: 'JavaScript', badge: 'Standard ESNext' },
];

interface SettingsFormProps {
  initialValues?: Partial<SettingsFormValues>;
  onSave?: (data: SettingsFormValues) => void;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  initialValues,
  onSave,
}) => {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isValid },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { ...DEFAULT_SETTINGS, ...initialValues },
    mode: 'onChange',
  });

  const selectedTheme = watch('theme');
  const autoSaveEnabled = watch('autoSave');
  const formValues = watch();

  // Apply Theme effect directly to document HTML element
  const applyTheme = useCallback((theme: ThemeMode) => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemDark =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.add(systemDark ? 'dark' : 'light');
    } else {
      root.classList.add(theme);
    }
  }, []);

  useEffect(() => {
    applyTheme(selectedTheme);
  }, [selectedTheme, applyTheme]);

  // Handle System theme preference listener
  useEffect(() => {
    if (selectedTheme !== 'system') return;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => applyTheme('system');
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [selectedTheme, applyTheme]);

  // Auto-Save effect when enabled and form is dirty & valid
  const lastSavedRef = useRef<string>(JSON.stringify(formValues));
  useEffect(() => {
    if (!autoSaveEnabled || !isDirty || !isValid) return;

    const timer = setTimeout(() => {
      const currentValString = JSON.stringify(formValues);
      if (currentValString !== lastSavedRef.current) {
        lastSavedRef.current = currentValString;
        onSave?.(formValues);
        setToast({
          id: Date.now().toString(),
          type: 'success',
          title: 'Auto-saved',
          description: 'Your settings have been automatically saved.',
        });
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [autoSaveEnabled, formValues, isDirty, isValid, onSave]);

  const onSubmit = (data: SettingsFormValues) => {
    lastSavedRef.current = JSON.stringify(data);
    onSave?.(data);
    reset(data); // reset dirty state to saved data
    setToast({
      id: Date.now().toString(),
      type: 'success',
      title: 'Settings Saved',
      description: 'Your preferences have been successfully updated.',
    });
  };

  const handleReset = () => {
    reset(DEFAULT_SETTINGS);
    applyTheme(DEFAULT_SETTINGS.theme);
    setToast({
      id: Date.now().toString(),
      type: 'info',
      title: 'Reset to Defaults',
      description: 'Settings have been reset to factory default values.',
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Application Settings Form"
      className="space-y-8 max-w-4xl mx-auto"
    >
      {/* 1. Theme Selector Section */}
      <SettingsSection
        id="theme-section"
        title="Appearance & Theme"
        description="Customize the visual look and feeling of the FrontForge AI interface."
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        }
      >
        <Controller
          name="theme"
          control={control}
          render={({ field }) => (
            <RadioCardGroup
              id="theme-selector"
              label="Interface Theme Mode"
              description="Choose between Light, Dark, or automatic System preference."
              name={field.name}
              options={themeOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.theme?.message}
            />
          )}
        />
      </SettingsSection>

      {/* 2. Preferred AI Model Section */}
      <SettingsSection
        id="model-section"
        title="AI Intelligence Provider"
        description="Select your preferred Large Language Model for code generation and refactoring."
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        }
      >
        <Controller
          name="aiModel"
          control={control}
          render={({ field }) => (
            <RadioCardGroup
              id="ai-model-selector"
              label="Preferred AI Model"
              description="Select which LLM powers component suggestions and code edits."
              name={field.name}
              options={modelOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.aiModel?.message}
            />
          )}
        />
      </SettingsSection>

      {/* 3. Code & Generation Parameters Section */}
      <SettingsSection
        id="generation-section"
        title="Generator & Model Parameters"
        description="Adjust code syntax parameters, output temperature, and language preferences."
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Language Selector */}
          <Controller
            name="language"
            control={control}
            render={({ field }) => (
              <SelectInput
                id="language-select"
                label="Target Code Language"
                description="Default programming language for generated React code snippets."
                options={languageOptions}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value as ProgrammingLanguage)}
                error={errors.language?.message}
              />
            )}
          />

          {/* Temperature Slider */}
          <Controller
            name="temperature"
            control={control}
            render={({ field }) => (
              <SliderInput
                id="temperature-slider"
                label="Creativity Temperature"
                description="Controls sampling randomness (0 = deterministic, 1 = creative)."
                min={0}
                max={1}
                step={0.01}
                value={field.value}
                onChange={field.onChange}
                error={errors.temperature?.message}
              />
            )}
          />
        </div>
      </SettingsSection>

      {/* 4. Behavior & Auto Save Section */}
      <SettingsSection
        id="behavior-section"
        title="Automation & Persistence"
        description="Manage workspace saving rules and local storage sync."
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
        }
      >
        <Controller
          name="autoSave"
          control={control}
          render={({ field }) => (
            <ToggleSwitch
              id="auto-save-toggle"
              label="Enable Auto Save"
              description="Automatically commit settings changes as you tweak options without needing to click Save."
              checked={field.value}
              onChange={field.onChange}
              error={errors.autoSave?.message}
            />
          )}
        />
      </SettingsSection>

      {/* Form Action Controls */}
      <div className="sticky bottom-6 z-40 p-4 rounded-2xl glass-card border border-slate-700/80 shadow-2xl flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
          {isDirty ? (
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" /> Unsaved changes
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Settings up to date
            </span>
          )}
          {autoSaveEnabled && (
            <span className="ml-2 px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Auto-save active
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl border border-slate-700 dark:border-slate-700 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-800/80 dark:hover:bg-slate-800/80 light:hover:bg-slate-100 font-medium text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Reset Defaults
          </button>

          <button
            type="submit"
            disabled={!isDirty || !isValid}
            className={`px-6 py-2.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 flex items-center gap-2 ${
              isDirty && isValid
                ? 'bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 shadow-indigo-500/25 cursor-pointer active:scale-95'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50 shadow-none'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Save Changes
          </button>
        </div>
      </div>

      {/* Toast Notification display */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </form>
  );
};
