import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    staleTimes: {
      dynamic: 60,
      static: 300,
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upsgoqluovwzijtgmlhp.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },

    ],
  },
  async redirects() {
    return [
      {
        source: '/courses/basic-beginner',
        destination: '/courses/bcc',
        permanent: true,
      },
      {
        source: '/courses/certificate',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/diploma',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/university',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/university/:path*',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/bca',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/dfso',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/dsps',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/courses/pgdrd',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/blog/vision-it-computer-institute-the-pioneer-of-it-education-in-pratappur',
        destination: '/blog/vision-it-computer-institute-pratappur-courses-fees-admission',
        permanent: true,
      },
      {
        source: '/blog/jagrani-devi-university-jdu-affiliation-expanding-higher-education-in-pratappur',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/diwali-2026-dates-puja-muhurat-significance-hindi',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/govardhan-puja-2026-date-shubh-muhurat-katha-hindi',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(courses|gallery|instagram|blogs)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
