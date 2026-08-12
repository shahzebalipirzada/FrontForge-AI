# FrontForge AI Prompting Experiment: Vague vs. Structured Workflows

## Introduction
This experiment compares AI code generation quality for FrontForge AI's Settings Page feature across two iterations: an ambiguous request (`fe04-vague-prompt`) and a detailed, constraint-driven specification (`fe04-structured-prompt`).

## Round One

### Prompt
*"Create a settings page for FrontForge AI with appearance, AI model, and account settings."*

### Result
The AI generated eight monolithic, isolated files (`AISettings.tsx`, `AppearanceSettings.tsx`, etc.) wrapped in a loose `SettingsLayout.tsx` structure.

### Problems
- ❌ **No validation**: Inputs accepted invalid inputs without schema runtime checks.
- ❌ **Poor accessibility**: Form controls lacked `<label>` linkages, ARIA roles, and keyboard navigation.
- ❌ **No tests**: Zero unit or integration tests were created.
- ❌ **Inline styles**: Bypassed global design tokens for hardcoded inline CSS and duplicated markup.
- ❌ **Repeated code**: Sliders, toggles, and select menus were copy-pasted across multiple settings sub-pages.

## Round Two

### Better Prompt
A structured specification requiring a single `SettingsForm` component using React Hook Form, Zod validation schemas, modular UI components, Vitest test suites, and strict WCAG accessibility standards.

### Better Output
- ✅ **Reusable**: Extracted generic UI components (`SliderInput`, `SelectInput`, `RadioCardGroup`, `ToggleSwitch`).
- ✅ **Validation**: Fully validated data via `settingsSchema` with Zod resolvers and toast notifications.
- ✅ **Tests**: Added a comprehensive test suite in `SettingsForm.test.tsx`.
- ✅ **Accessibility**: Included proper ARIA labels, focus states, and keyboard navigation.
- ✅ **Cleaner architecture**: Centralized state management with strong TypeScript interface types.

## Comparison

- **Correctness**: Round 1 accepted invalid inputs silently; Round 2 enforces runtime validation.
- **Accessibility**: Round 1 failed WCAG compliance; Round 2 provides screen reader support and keyboard navigation.
- **Edge Cases**: Round 1 permitted boundary overflows; Round 2 enforces strict Zod boundary limits.
- **Testing**: Round 1 had no test coverage; Round 2 provides unit tests covering render, submit, and error states.
- **Review Time**: Round 1 required hours of manual refactoring; Round 2 enabled fast, single-pass PR approvals.
- **Maintainability**: Round 2 eliminated duplicate code by standardizing reusable design system components.

### AI Mistake
In Round 1, the AI made a real mistake with the **Temperature Slider**: it allowed values outside the allowed range (accepting numbers below 0.0 and above 1.0) and completely omitted `<label>` attributes, breaking keyboard navigation and screen readers.

## Conclusion
Structured prompting drastically reduces review effort. By establishing clear architectural boundaries, validation constraints, and testing criteria up front, AI responses shift from unmaintainable prototypes to production-ready code.
