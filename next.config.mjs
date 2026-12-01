/** @type {import('next').NextConfig} */
const nextConfig = {
  // 部署在共享 ALB 的 /channel/xxx 下时由构建参数注入；本地默认根路径。
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  reactStrictMode: true,
  poweredByHeader: false,
  // better-sqlite3 是原生模块，必须交给 Node 直接 require，不能被打包
  serverExternalPackages: ["better-sqlite3"],
};
export default nextConfig;
