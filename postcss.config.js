/** @type {import('postcss').ProcessOptions} */
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},   // Tailwind’s new PostCSS entry point
    autoprefixer: {},             // keep autoprefixer as before
  },
};
