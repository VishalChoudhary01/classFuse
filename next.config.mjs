/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  serverExternalPackages: [
    "prettier",
    "prettier-plugin-tailwindcss",
  ],

  outputFileTracingIncludes: {
    "/api/format-tailwind": [
      "./src/app/globals.css",
    ],
  },
};

export default nextConfig;