import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import vitest from 'eslint-plugin-vitest';
import fs from 'fs';
import globals from 'globals';

// Read and parse .prettierrc
const prettierConfig = JSON.parse(fs.readFileSync('./.prettierrc', 'utf8'));

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
    },
    rules: {
      'prettier/prettier': ['error', prettierConfig],
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'simple-import-sort/imports': [
        'warn',
        {
          groups: [
            // 1. Node.js built-ins (optional)
            ['^node:'],

            // 2. External packages
            ['^react', '^@?\\w'],

            // 3. Workspace aliases (@shared, @app, etc.)
            ['^@'],

            // 4. Relative imports
            ['^\\.'],

            // 5. Side effect imports (e.g., CSS)
            ['^\\u0000'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },
  {
    files: ['**/*.{test,spec}.{js,jsx}'],
    plugins: { vitest },
    languageOptions: {
      // globals: vitest.environments.globals,
      globals: vitest.environments.env.globals,
    },
    rules: vitest.configs.recommended.rules,
  },
]);
