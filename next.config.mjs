/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [{ source: '/sap', destination: '/services', permanent: false }]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
