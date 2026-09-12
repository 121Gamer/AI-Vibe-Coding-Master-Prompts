module.exports = {
  root: true,
  extends: [
    'expo',
    'plugin:import/recommended',
    'plugin:import/typescript'
  ],
  plugins: ['import'],
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
      },
    },
  },
  overrides: [
    {
      // Enforce the "Anti-Drift" rule mechanically on all UI Components
      files: ['src/components/**/*.ts', 'src/components/**/*.tsx'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['**/use-cases/**', '**/services/**'],
                message: '❌ ANTI-DRIFT VIOLATION: UI Components must remain "dumb". Do not import business use-cases or infrastructure services directly into components. Pass logic through event handlers or inject dependencies.'
              }
            ]
          }
        ]
      }
    },
    {
      // Ensure routing pages inside /src/app are only used for layouts & navigation
      files: ['src/app/**/*.ts', 'src/app/**/*.tsx'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['**/services/**'],
                message: '❌ ARCHITECTURE VIOLATION: App Router files must not interact with infrastructure services. Go through src/use-cases.'
              }
            ]
          }
        ]
      }
    }
  ]
};