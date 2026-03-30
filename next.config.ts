import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/your-cloud-name/image/upload/**'
      },
    ],
  }, //This configuration allows Next.js to optimize images from the specified remote source (Cloudinary in this case) by defining a remote pattern that matches the protocol and hostname of the image URLs.

  experimental: {
    turbopackFileSystemCacheForDev: true
  }
};

export default nextConfig;
