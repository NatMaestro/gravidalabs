/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      { source: '/sap', destination: '/services', permanent: true },
      { source: '/products', destination: '/work', permanent: true },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
