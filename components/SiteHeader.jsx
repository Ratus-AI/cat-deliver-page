"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Paw, Plus, Menu, X } from "./icons";

const NAV = [
  { href: "/", label: "首页" },
  { href: "/check", label: "出行自查" },
  { href: "/notebook", label: "我的手账" },
  { href: "/library", label: "资料小书架" },
  { href: "/stats", label: "使用统计" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header shell">
      <Link href="/" className="brand" aria-label="毛孩子出发倒计时首页">
        <span className="brand-icon">
          <Paw size={25} />
        </span>
        <span>
          <strong>毛孩子出发倒计时</strong>
          <small>A LITTLE TRAVEL NOTEBOOK</small>
        </span>
      </Link>

      <nav className="nav" data-open={open ? "1" : "0"} aria-label="主导航">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`nav-link${pathname === n.href ? " active" : ""}`}
          >
            {n.label}
          </Link>
        ))}
        <a
          className="nav-link"
          href="https://www.12306.cn/index/"
          target="_blank"
          rel="noopener noreferrer"
        >
          12306 官方查询
        </a>
      </nav>

      <Link href="/notebook" className="header-note sketch-btn small">
        <Plus size={16} />
        新建行程
      </Link>

      <button
        className="menu-button"
        aria-label={open ? "收起导航" : "展开导航"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}