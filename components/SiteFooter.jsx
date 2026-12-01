"use client";

import Link from "next/link";
import { Paw, Note } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <span>
        <Paw size={18} /> 每个脚印，都值得好好准备。
      </span>
      <div>
        <Link href="/library" className="text-link">
          信息来源与核验状态
        </Link>
        <Link href="/stats" className="text-link">
          使用统计
        </Link>
        <span>Made with care · Ratus</span>
      </div>
    </footer>
  );
}