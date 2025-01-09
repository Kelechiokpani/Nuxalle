/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blog.nuxalle.com",
        port: "",
        pathname: "/wp-content/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
