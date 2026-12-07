/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: '/buy',
        destination: '/pricing',
        permanent: true,
      },
      // The reporting-app waitlist became Investigation Flow Cases.
      {
        source: '/waitlist',
        destination: '/cases',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
