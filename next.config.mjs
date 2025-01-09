/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nuxalle.com",
        port: "",
        pathname: "/wp-content/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
