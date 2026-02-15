/** @type {import('next').NextConfig} */
const nextConfig = {
  // Turbopackの日本語パス問題を回避するため、webpackを使用
  bundlePagesRouterDependencies: true,
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
