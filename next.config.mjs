/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output as standalone for optimal Vercel deployment
  // Images from same domain, no external image optimization needed
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
