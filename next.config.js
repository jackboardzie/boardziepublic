/** @type {import('next').NextConfig} */
// next.config.js
// const { i18n } = require('./next-18n.json');
// module.exports = {
//   i18n,
// };
const dotenv = require("dotenv");
const path = require('path');
dotenv.config();
const nextConfig = {
  reactStrictMode: false,
  i18n: {
    locales: ["en", "es", "pt", "de", "it", "nl", "tr", "fr", "ar", "zh"],
    defaultLocale: "en",
  },
  transpilePackages: ["antd", "@ant-design/icons", "ant-design/icons-svg"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shortful-content-bucket.s3.eu-north-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "boardzie-content-bucket.s3.eu-north-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
      },
    ],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.m?js$/,
      resolve: {
        fullySpecified: false,
      },
    });
    config.resolve.alias["react-hook-form"] = path.resolve(
      __dirname,
      "node_modules/react-hook-form"
    );
    return config;
  },
};

module.exports = nextConfig;
