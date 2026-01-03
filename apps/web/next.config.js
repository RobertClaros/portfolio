/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone", // <--- ¡ESTA LÍNEA ES CRÍTICA!
  reactStrictMode: true,
};

export default nextConfig;
