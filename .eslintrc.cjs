/**
 * Architecture boundaries (docs/architecture.md). Each part of the code is an element; ARCHITECTURE says which element may
 * import which. Arrows point down only: app -> features -> shared (components, hooks, store, data, utils, content) -> core.
 */
const FEATURE = ['feature', 'feature-api', 'feature-lib']
const SHARED = ['component', 'ui', 'hook', 'store', 'data', 'rpc', 'util', 'content', 'constants']
const SCREEN = ['component', 'ui', 'hook']
const otherFeature = (from) => FEATURE.map((type) => [type, { feature: `!{{ ${from}.feature }}` }])

const ARCHITECTURE = [
  // The server shares only src/core with the app
  { from: ['server'], disallow: [...SHARED, ...FEATURE, 'app'] },
  // src/core is plain TypeScript both sides run: it imports nothing but itself
  { from: ['core'], disallow: [...SHARED, ...FEATURE, 'app', 'server'] },
  // Shared code knows no feature; the design system knows nothing of the app
  { from: SHARED, disallow: [...FEATURE, 'app', 'server'] },
  { from: ['ui'], disallow: ['component', 'hook', 'store', 'data', 'rpc'] },
  // Logic, data, state and content sit under the screens
  { from: ['util', 'data', 'rpc', 'store', 'content', 'constants'], disallow: SCREEN },
  // A feature never reaches into another one: what two features need moves down to the shared layers
  { from: FEATURE, disallow: [...otherFeature('from'), 'app', 'server'] },
  // Only a feature's api/ talks to the data server
  { from: ['feature'], disallow: ['rpc'] },
  // A feature's lib/ is plain logic: no screens, state or data server
  { from: ['feature-lib'], disallow: ['feature', 'feature-api', ...SCREEN, 'store', 'data', 'rpc'] },
]

/** Packages that make code depend on React or the browser: never in src/core or a feature's lib/. */
const UI_PACKAGES = [
  'react',
  'react-dom',
  'react-router-dom',
  'jotai',
  'jotai/*',
  'swr',
  'howler',
  'use-sound',
  '@radix-ui/*',
  '@headlessui/*',
]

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
      { type: 'app', mode: 'full', pattern: 'src/{index.tsx,app/**}' },
      { type: 'feature-api', mode: 'full', pattern: 'src/features/*/api/**', capture: ['feature'] },
      { type: 'feature-lib', mode: 'full', pattern: 'src/features/*/lib/**', capture: ['feature'] },
      { type: 'feature', mode: 'full', pattern: 'src/features/*/**', capture: ['feature'] },
      { type: 'ui', mode: 'full', pattern: 'src/components/ui/**' },
      { type: 'component', mode: 'full', pattern: 'src/components/**' },
      { type: 'hook', mode: 'full', pattern: 'src/hooks/**' },
      { type: 'store', mode: 'full', pattern: 'src/store/**' },
      { type: 'rpc', mode: 'full', pattern: 'src/data/rpc.ts' },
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
      rules: {
        'boundaries/element-types': ['error', { default: 'allow', rules: ARCHITECTURE }],
        'boundaries/external': ['error', { default: 'allow', rules: [{ from: ['core', 'feature-lib'], disallow: UI_PACKAGES }] }],
      },
    },
    {
      // The app mounts features through their public index.ts only
      files: ['src/index.tsx', 'src/app/**'],
      rules: {
        'no-restricted-imports': [
          'error',
          { patterns: [{ group: ['@/features/*/*'], message: "Import a feature from its index ('@/features/<name>')." }] },
        ],
      },
    },
  ],
  rules: {
    'sort-imports': ['error', { ignoreDeclarationSort: true }],
    '@typescript-eslint/consistent-type-imports': 1,
    'react/prop-types': 'off',
  },
}
