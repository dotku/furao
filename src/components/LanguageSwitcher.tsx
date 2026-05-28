"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const labels: Record<Locale, string> = {
  en: "EN",
  zh: "中文",
};

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);
  const rest = segments.slice(1).join("/");

  return (
    <div className="flex items-center gap-1 text-xs">
      {locales.map((l, idx) => {
        const href = rest ? `/${l}/${rest}` : `/${l}`;
        const active = l === locale;
        return (
          <span key={l} className="flex items-center gap-1">
            <Link
              href={href}
              className={
                active
                  ? "font-semibold text-amber-700"
                  : "text-gray-500 hover:text-amber-700 transition"
              }
            >
              {labels[l]}
            </Link>
            {idx < locales.length - 1 && (
              <span className="text-gray-300">/</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
