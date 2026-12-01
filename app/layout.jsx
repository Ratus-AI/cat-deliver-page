import localFont from "next/font/local";
import "./globals.css";
import "./mobile-patch.css";
import "./site.css";
import { BASE_PATH } from "@/lib/base-path.js";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileTabBar from "@/components/MobileTabBar";

// 字体走 next/font/local：CSS 由 Next 打进构建产物（/_next/static/…，immutable 缓存），
// 不再用 head 里的内联 <style>。内联那版每次客户端路由都会被 React 重写文本，
// 导致 @font-face 重新解析、woff 重新下载（线上还是 no-store），
// 配合 font-display:swap 就会出现切换页面时字体跳变。
const caveat = localFont({
  src: "./fonts/caveat.woff",
  variable: "--font-caveat",
  weight: "400 700",      // 可变字体，wght 轴 400–700
  display: "swap",
  preload: true,
  adjustFontFallback: false,
});

const wenkai = localFont({
  src: "./fonts/wenkai-ui.woff",
  variable: "--font-wenkai",
  weight: "400",          // 静态字体
  display: "swap",
  preload: true,
  adjustFontFallback: false,
});

export const metadata = {
  title: "毛孩子出发倒计时 · 一起去下一站",
  description:
    "一本为猫猫狗狗准备的高铁旅行手账。核对条件、找对办证地，把出发前的事一件件勾好。",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f0e8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" className={`${caveat.variable} ${wenkai.variable}`}>
      <body>
        <div className="paper-world">
          <a className="skip-link" href="#main">
            跳到正文
          </a>
          <SiteHeader />
          <main id="main" className="shell">
            {children}
          </main>
          <SiteFooter />
          <MobileTabBar />
        </div>
      </body>
    </html>
  );
}