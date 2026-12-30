/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/test',
  assetPrefix: '/test',
  images: { unoptimized: true },
};

export default nextConfig;
