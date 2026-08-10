export type ThemeMode = 'dark' | 'light' | 'system';
export type AccentColor = 'indigo' | 'violet' | 'emerald' | 'rose' | 'cyan' | 'amber';
export type FontFamily = 'inter' | 'roboto' | 'fira-code' | 'jetbrains-mono';
export type SettingsCategory = 'account' | 'ai' | 'appearance' | 'editor' | 'workspace' | 'notifications' | 'security';

export type AIModel = 'claude-3-5-sonnet' | 'gpt-4o' | 'gemini-1-5-pro' | 'deepseek-v3';

export interface UserProfileSettings {
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
  plan: 'Free Tier' | 'Developer Pro' | 'Enterprise Team';
  monthlyTokensUsed: number;
  monthlyTokensLimit: number;
}

export interface AISettingsState {
  defaultModel: AIModel;
  anthropicKey: string;
  openaiKey: string;
  googleKey: string;
  temperature: number;
  maxTokens: number;
  streamResponses: boolean;
  systemPrompt: string;
}

export interface AppearanceSettingsState {
  themeMode: ThemeMode;
  accentColor: AccentColor;
  fontFamily: FontFamily;
  density: 'comfortable' | 'compact';
  animationsEnabled: boolean;
}

export interface EditorSettingsState {
  fontSize: number;
  tabSize: 2 | 4;
  wordWrap: boolean;
  formatOnSave: boolean;
  minimap: boolean;
  lineNumbers: 'on' | 'off' | 'relative';
  keybinding: 'standard' | 'vim' | 'emacs';
}

export interface WorkspaceSettingsState {
  defaultFramework: 'react-tsx' | 'react-jsx' | 'vue-sfc' | 'svelte';
  defaultCssFramework: 'tailwind' | 'css-modules' | 'vanilla';
  autoSave: boolean;
  autoSaveDelay: number;
  exportFormat: 'typescript' | 'javascript';
}

export interface NotificationSettingsState {
  emailAlerts: boolean;
  generationCompleteSound: boolean;
  webhookUrl: string;
  monthlyUsageReports: boolean;
}

export interface AppSettings {
  profile: UserProfileSettings;
  ai: AISettingsState;
  appearance: AppearanceSettingsState;
  editor: EditorSettingsState;
  workspace: WorkspaceSettingsState;
  notifications: NotificationSettingsState;
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
