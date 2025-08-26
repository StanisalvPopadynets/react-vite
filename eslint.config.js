import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettierPlugin from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import vitest from 'eslint-plugin-vitest';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: globals.browser,
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      'prettier/prettier': ['error'],
      'no-unused-vars': 'off', // disable base rule
      '@typescript-eslint/no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]' },
      ],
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
  eslintConfigPrettier,
]);
