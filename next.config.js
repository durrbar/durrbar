const webpack = require('webpack');

module.exports = {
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
    // loader: 'custom',
    // loaderFile: 'src/utils/supabase-image-loader.ts',
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.durrbar.com',
      },
    ],
  },
  rewrites: () => {
    return [
      {
        source: '/backend/:path*',
        destination: 'http://api.durrbar.local/:path*',
      },
    ];
  },
  webpack(config, { isServer, nextRuntime }) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    // Avoid AWS SDK Node.js require issue
    if (isServer && nextRuntime === 'nodejs')
      config.plugins.push(new webpack.IgnorePlugin({ resourceRegExp: /^aws-crt$/ }));
    return config;
  },
};
