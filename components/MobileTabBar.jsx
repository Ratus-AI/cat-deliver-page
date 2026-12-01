"use client";

// 底部 Tab Bar：四个视图现在藏在汉堡里，手机上多一次点击。
// 只在 ≤760px 显示；内容区用 safe-area + 高度占位，避免遮住页脚。

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Paw, NotebookPen, Clipboard, Book, Shield } from "./icons";

const TABS = [
  { href: "/", label: "首页", Icon: Paw },
  { href: "/check", label: "自查", Icon: Clipboard },
  { href: "/notebook", label: "手账", Icon: NotebookPen },
  { href: "/library", label: "资料", Icon: Book },
  { href: "/stats", label: "统计", Icon: Shield },
];

export default function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav className="mobile-tabbar" aria-label="移动端主导航">
      {TABS.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`tabbar-item${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={21} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}