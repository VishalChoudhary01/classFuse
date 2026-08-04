/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  serverExternalPackages: [
    "prettier",
    "prettier-plugin-tailwindcss",
  ],
};

export default nextConfig;