# CLAUDE.md

## Development Commands

- `npm run dev`: Start local development server
- `npm run build`: Type-check and build production bundle
- `npm run test`: Run unit tests via Vitest
- `npm run test:watch`: Run Vitest in watch mode for development

## Project Rules

- All forms must use React Hook Form and Zod.
- Every interactive element must have an accessible label.
- New components require unit tests before merging.
- Never duplicate UI components.
- All AI responses should be validated before rendering.
- Prefer reusable components over page-specific implementations.
