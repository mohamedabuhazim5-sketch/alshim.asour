/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "replicate.delivery" },
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "res.cloudinary.com" }
    ]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "12mb"
    }
  }
};

module.exports = nextConfig;
