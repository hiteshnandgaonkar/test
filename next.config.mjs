/** @type {import('next').NextConfig} */
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];

const nextConfig = {
  output: 'export',                 // build static files into /out
  basePath: repo ? `/${repo}` : '', // handles username.github.io/repo-name
  images: { unoptimized: true },
};

export default nextConfig;
