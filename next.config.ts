import type { NextConfig } from "next";

// NEXT_PUBLIC_DEMO_MODE=1 builds the archived demo: a static export with sample
// data (src/demo). Only .tsx files count as routes there, which leaves out the
// API route handlers and middleware (.ts) that need Supabase and B2.
const demo = process.env.NEXT_PUBLIC_DEMO_MODE === '1';

const nextConfig: NextConfig = {
  ...(demo && { output: 'export', trailingSlash: true, pageExtensions: ['tsx'] }),
  images: {
    unoptimized: demo, // static export has no image optimizer
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.backblazeb2.com', // Allow any backblaze subdomain
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '*.backblazeb2.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // For API routes in App Router, we handle body parsing in the route itself
  // Size limits for API routes in App Router are managed per-route
};

export default nextConfig;
