/**
 * Architecture boundaries (docs/architecture-review.md). Each part of the app is an element; the rules below say which
 * element may import which. A rule the code already keeps is an error, so it cannot regress; a rule the code still breaks
 * is a warning until the migration step that fixes it turns it into an error.
 */
const CLIENT_LIBS = ['util', 'data', 'store', 'content', 'constants']
const CLIENT = [...CLIENT_LIBS, 'page', 'component', 'ui', 'hook', 'app']
const UI_LAYERS = ['page', 'component', 'ui', 'hook', 'app']

const boundary = (severity, rules) => ({ 'boundaries/element-types': [severity, { default: 'allow', rules }] })

/** @type {import("eslint").ESLint.ConfigData} */
// eslint-disable-next-line no-undef
module.exports = {
  root: true,
  env: {
    es2021: true,
  },
  extends: ['prettier'],
  ignorePatterns: ['build'],
  settings: {
    'import/resolver': { typescript: { project: './tsconfig.json' } },
    'boundaries/root-path': __dirname,
    // Tests may reach across layers to set up their fixtures
    'boundaries/ignore': ['**/*.test.ts', '**/*.test.tsx', 'src/test/**', 'tests/**'],
    'boundaries/elements': [
      { type: 'server', mode: 'full', pattern: 'server/**' },
      { type: 'core', mode: 'full', pattern: 'src/core/**' },
      { type: 'app', mode: 'full', pattern: 'src/index.tsx' },
      { type: 'ui', mode: 'full', pattern: 'src/components/ui/**' },
      { type: 'component', mode: 'full', pattern: 'src/components/**' },
      { type: 'page', mode: 'full', pattern: 'src/pages/*/**', capture: ['page'] },
      { type: 'hook', mode: 'full', pattern: 'src/hooks/**' },
      { type: 'store', mode: 'full', pattern: 'src/store/**' },
      { type: 'data', mode: 'full', pattern: 'src/data/**' },
      { type: 'util', mode: 'full', pattern: 'src/utils/**' },
      { type: 'content', mode: 'full', pattern: 'src/{resources,grammar,lessons}/**' },
      { type: 'constants', mode: 'full', pattern: 'src/constants/**' },
    ],
  },
  overrides: [
    {
      files: ['scripts/*.cjs', '.eslintrc.cjs'],
      env: { node: true },
      extends: ['eslint:recommended'],
      parser: 'espree',
      parserOptions: { sourceType: 'script' },
    },
    {
      files: ['vite.config.ts'],
      env: { node: true },
      extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      plugins: ['@typescript-eslint'],
    },
    {
      files: ['server/**/*.ts', 'scripts/**/*.ts'],
      env: { node: true },
      extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      plugins: ['@typescript-eslint'],
    },
    {
      files: ['src/**/*.ts', 'src/**/*.tsx', 'test/**/*.ts', 'test/**/*.tsx'],
      env: { browser: true },
      extends: [
        'eslint:recommended',
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
        'plugin:react/jsx-runtime',
        'plugin:@typescript-eslint/recommended',
      ],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      plugins: ['react', '@typescript-eslint'],
      settings: {
        react: {
          version: 'detect',
        },
      },
    },
    {
      files: ['server/**/*.ts', 'src/**/*.ts', 'src/**/*.tsx'],
      plugins: ['boundaries'],
    },
    {
      // The server shares only src/core with the app
      files: ['server/**/*.ts'],
      rules: boundary('error', [{ from: ['server'], disallow: CLIENT }]),
    },
    {
      // src/core is plain TypeScript both sides run: it imports nothing of the app or the server
      files: ['src/core/**'],
      rules: boundary('error', [{ from: ['core'], disallow: [...CLIENT, 'server'] }]),
    },
    {
      // The design system knows nothing of the app
      files: ['src/components/ui/**'],
      rules: boundary('error', [{ from: ['ui'], disallow: ['page', 'component', 'hook', 'store', 'data', 'server', 'app'] }]),
    },
    {
      files: ['src/components/**', 'src/hooks/**'],
      excludedFiles: ['src/components/ui/**'],
      rules: boundary('error', [{ from: ['component', 'hook'], disallow: ['page', 'server', 'app'] }]),
    },
    {
      // Logic, data and state sit under the screens. Still broken in utils/db, utils/mixpanel, utils/verbs and
      // data/DataGate: a warning until step 2 of the migration
      files: ['src/utils/**', 'src/data/**'],
      rules: boundary('warn', [{ from: ['util', 'data'], disallow: [...UI_LAYERS, 'server'] }]),
    },
    {
      files: ['src/{store,resources,grammar,lessons,constants}/**'],
      rules: boundary('error', [{ from: CLIENT_LIBS, disallow: [...UI_LAYERS, 'server'] }]),
    },
    {
      // A page does not reach into another page; share through components or utils instead.
      // Still broken by Dictation, Grammar and ErrorBook: a warning until step 3 of the migration
      files: ['src/pages/**'],
      rules: boundary('warn', [{ from: ['page'], disallow: [['page', { page: '!{{ from.page }}' }], 'app', 'server'] }]),
    },
  ],
  rules: {
    'sort-imports': ['error', { ignoreDeclarationSort: true }],
    '@typescript-eslint/consistent-type-imports': 1,
    'react/prop-types': 'off',
  },
}
