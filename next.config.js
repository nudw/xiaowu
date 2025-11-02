// Next.js configuration with Contentlayer integration
const { withContentlayer } = require('next-contentlayer');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    mdxRs: true
  }
};

module.exports = withContentlayer(nextConfig);
