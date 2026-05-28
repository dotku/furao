"use client";

import Link from "next/link";
import { useState } from "react";
import { t, type Locale } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavItem {
  href: string;
  en: string;
  zh: string;
}

export default function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);

  const nav: NavItem[] = [
    { href: "", en: "Home", zh: "首页" },
    { href: "/about", en: "About", zh: "关于我们" },
    { href: "/products", en: "Yiyang Dongfang", zh: "溢养东方" },
    { href: "/membership", en: "Membership", zh: "会员套餐" },
    { href: "/global-tour", en: "Global Tour", zh: "全球之旅" },
    { href: "/contact", en: "Contact", zh: "联系我们" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-amber-100">
      <div className="section-container flex h-16 items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-bold text-gray-900"
        >
          <span className="inline-block h-7 w-7 rounded-full bg-gradient-to-br from-amber-500 to-rose-500" />
          <span className="text-base md:text-lg">
            {t(locale, "Furao Group", "富饶集团")}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="text-gray-700 hover:text-amber-700 transition"
            >
              {t(locale, item.en, item.zh)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`/${locale}/contact`}
            className="rounded-lg bg-amber-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-800 transition"
          >
            {t(locale, "Join", "立即注册")}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-amber-50"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-amber-100 bg-white">
          <nav className="section-container py-3 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className="rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-amber-50"
                onClick={() => setOpen(false)}
              >
                {t(locale, item.en, item.zh)}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between px-3 pt-3 border-t border-amber-100">
              <LanguageSwitcher locale={locale} />
              <Link
                href={`/${locale}/contact`}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-amber-700 px-3 py-1.5 text-sm font-medium text-white"
              >
                {t(locale, "Join", "立即注册")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
