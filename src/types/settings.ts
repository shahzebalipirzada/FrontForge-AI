import { z } from 'zod';

export const themeSchema = z.enum(['light', 'dark', 'system']);
export type ThemeMode = z.infer<typeof themeSchema>;

export const aiModelSchema = z.enum(['claude', 'gemini', 'openai']);
export type AIModel = z.infer<typeof aiModelSchema>;

export const languageSchema = z.enum(['typescript', 'javascript']);
export type ProgrammingLanguage = z.infer<typeof languageSchema>;

export const settingsSchema = z.object({
  theme: themeSchema,
  aiModel: aiModelSchema,
  autoSave: z.boolean(),
  language: languageSchema,
  temperature: z
    .number()
    .min(0, { message: 'Temperature cannot be less than 0.0' })
    .max(1, { message: 'Temperature cannot exceed 1.0' }),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const DEFAULT_SETTINGS: SettingsFormValues = {
  theme: 'system',
  aiModel: 'claude',
  autoSave: true,
  language: 'typescript',
  temperature: 0.7,
};
