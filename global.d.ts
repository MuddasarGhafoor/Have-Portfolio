// Lets TypeScript accept plain CSS imports such as `import './page.css'`.
// TypeScript 6 checks side-effect imports, and Next.js 14 only declares *.module.css.
declare module '*.css';
