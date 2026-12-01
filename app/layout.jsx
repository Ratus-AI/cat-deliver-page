import "./globals.css";
import "./mobile-patch.css";
import "./site.css";
import { BASE_PATH } from "@/lib/base-path.js";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileTabBar from "@/components/MobileTabBar";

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
    <html lang="zh-CN">
      <head>
        {/* 字体在 CSS 里用绝对 URL，Next 的 basePath 不会重写，只能在这里拼前缀 */}
        <style
          dangerouslySetInnerHTML={{
            __html: `@font-face{font-family:Pet Wenkai;src:url(${BASE_PATH}/fonts/wenkai-ui.woff)format("woff");font-display:swap;font-weight:400 700}@font-face{font-family:Pet Caveat;src:url(${BASE_PATH}/fonts/caveat.woff)format("woff");font-display:swap;font-weight:400 700}`,
          }}
        />
      </head>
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