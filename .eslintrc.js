module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    '@vue/typescript/recommended',
    'plugin:prettier/recommended',
  ],
  plugins: ['vue', 'prettier'], // Добавьте плагин Prettier
  parserOptions: {
    ecmaVersion: 2020,
  },

  rules: {
    'prettier/prettier': 'error', // Включите проверку правил Prettier через ESLint
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
  },
};
