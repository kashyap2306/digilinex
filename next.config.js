/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['placehold.co', 'cdn.pixabay.com'],
  },
  // Disable React strict mode for better compatibility
  reactStrictMode: false,
  // Configure static file serving
  trailingSlash: false,
  // Handle Firebase compatibility
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    return config;
  },
}

module.exports = nextConfig