/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Vehicle photos hosted as uploaded files rather than in /public/inventory/.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "customer-assets-4nw71qhi.emergentagent.net",
        pathname: "/job_emergency-garage/artifacts/**",
      },
    ],
  },
};

export default nextConfig;
