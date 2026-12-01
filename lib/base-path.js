// 部署在子路径（如 /channel/maohaizi）时，Next 只会自动给 next/link、useRouter
// 加 basePath 前缀。fetch、window.location、普通 <img src> 不会——必须手动加。
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** 给站内绝对路径加 basePath；已经是完整 URL 或相对路径的原样返回 */
export function withBasePath(path) {
  if (typeof path !== "string" || !path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
