/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  serverExternalPackages: [
    "prettier",
    "prettier-plugin-tailwindcss",
    "tailwind-merge",
  ],

};

export default nextConfig;