
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    // This is required for the Next.js dev server to work in this environment
    allowedDevOrigins: ["https://*.cluster-6vyo4gb53jczovun3dxslzjahs.cloudworkstations.dev"],
  },
};

export default nextConfig;
