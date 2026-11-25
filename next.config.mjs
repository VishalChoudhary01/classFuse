/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  serverExternalPackages: [
    "prettier",
    "prettier-plugin-tailwindcss",
    "tailwind-merge",
  ],

  outputFileTracingIncludes: {
    "/api/format-component": [
      "./src/app/globals.css",
    ],
  },
};

export default nextConfig;