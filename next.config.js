/** @type {import('next').NextConfig} */
// next.config.js
// const { i18n } = require('./next-18n.json');
// module.exports = {
//   i18n,
// };
const dotenv = require('dotenv');
dotenv.config();
const nextConfig = {
  reactStrictMode: false,
  i18n:  {
    locales: ['en', 'es', 'pt', 'de', 'it', 'nl', 'tr', 'fr', 'ar', 'zh'],
    defaultLocale: 'en',
  },
};


module.exports = nextConfig;
