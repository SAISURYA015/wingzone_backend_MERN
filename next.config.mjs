/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  experimental: {
    turbo: false, // force webpack
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

export default nextConfig;
