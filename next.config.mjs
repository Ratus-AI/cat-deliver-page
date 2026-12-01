/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // better-sqlite3 是原生模块，必须交给 Node 直接 require，不能被打包
  serverExternalPackages: ["better-sqlite3"],
};
export default nextConfig;
