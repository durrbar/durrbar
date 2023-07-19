const webpack = require("webpack");

const withPWA = require('next-pwa')({
  dest: 'public'
})

module.exports = withPWA({
  trailingSlash: true,
  modularizeImports: {
    '@mui/material': {
      transform: '@mui/material/{{member}}',
    },
    '@mui/lab': {
      transform: '@mui/lab/{{member}}',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.durrbar.com',
      },
    ],
  },
  webpack(config, { isServer, nextRuntime }) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    // Avoid AWS SDK Node.js require issue
    if (isServer && nextRuntime === "nodejs")
    config.plugins.push(
      new webpack.IgnorePlugin({ resourceRegExp: /^aws-crt$/ })
    );
    return config;
  },
});
