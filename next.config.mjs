/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/portfolio',
        destination: 'https://new.aayushtyagi.live/',
        permanent: false,
      },
      {
        source: '/portfolio/:path*',
        destination: 'https://new.aayushtyagi.live/',
        permanent: false,
      },
    ];
  },
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    return config;
  },
};

export default nextConfig;
