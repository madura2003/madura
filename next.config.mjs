/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/madura',
  env: {
    NEXT_PUBLIC_BASE_PATH: '/madura',
  },
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
