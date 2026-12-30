import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

export default [
  { ignores: ['**/dist/**', '**/.wrangler/**', '**/.vercel/**', '**/coverage/**'] },
  {
    files: ['**/*.{js,jsx,mjs}'],
    plugins: { '@stylistic': stylistic, unicorn },
    languageOptions: { globals: globals.node },
    rules: {
      ...js.configs.recommended.rules,
      'unicorn/filename-case': ['error', { case: 'kebabCase' }],
      camelcase: ['error', { properties: 'never', ignoreDestructuring: true }],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
    },
  },
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { strict: ['error', 'global'] },
  },
  {
    files: ['src/form/client.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
    rules: {
      strict: ['error', 'function'],
      // The theme embeds this function as source rather than importing it.
      'no-unused-vars': ['error', { varsIgnorePattern: '^initBlogrollClient$' }],
    },
  },
];
