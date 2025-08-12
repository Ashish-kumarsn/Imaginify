/** @type {import('next').NextConfig} */
const nextConfig = {
  // ESLint configuration - disable during builds
  eslint: {
    ignoreDuringBuilds: true,
  },
  // TypeScript configuration - keep checking enabled
  typescript: {
    ignoreBuildErrors: false,
  },
  // Cloudinary image configuration
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**', // ✅ allow all paths under cloudinary
      },
    ],
  },
};

export default nextConfig;