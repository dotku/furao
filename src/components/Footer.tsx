import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-amber-100 bg-amber-50/40 mt-12">
      <div className="section-container py-10 grid gap-8 md:grid-cols-4 text-sm">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-semibold text-gray-900">
            <span className="inline-block h-6 w-6 rounded-full bg-gradient-to-br from-amber-500 to-rose-500" />
            {t(locale, "Furao Group", "富饶集团")}
          </div>
          <p className="mt-3 text-gray-600 max-w-md leading-relaxed">
            {t(
              locale,
              "Wellness brand featuring the Yiyang Dongfang (溢养东方) product line, presented through DK Wholesale's distribution network.",
              "以「溢养东方」产品系列为核心的健康养生品牌，由 DK Wholesale 分销网络呈现",
            )}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">
            {t(locale, "Sitemap", "站点地图")}
          </h4>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href={`/${locale}/about`} className="hover:text-amber-700">
                {t(locale, "About", "关于我们")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/products`} className="hover:text-amber-700">
                {t(locale, "Yiyang Dongfang", "溢养东方")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/membership`} className="hover:text-amber-700">
                {t(locale, "Membership", "会员套餐")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/global-tour`} className="hover:text-amber-700">
                {t(locale, "Global Tour", "全球之旅")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">
            {t(locale, "Contact", "联系方式")}
          </h4>
          <ul className="space-y-2 text-gray-600">
            <li>{t(locale, "Operated with DK Wholesale", "由 DK Wholesale 运营")}</li>
            <li>600 California St, San Francisco, CA 94108</li>
            <li>
              <a href="mailto:dkwholesale2020@gmail.com" className="hover:text-amber-700">
                dkwholesale2020@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.furaohk.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-700"
              >
                {t(locale, "Furao HK Official", "富饶香港官网")}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-amber-100">
        <div className="section-container py-4 text-xs text-gray-500 flex flex-wrap items-center justify-between gap-2">
          <span>
            © {year} {t(locale, "Furao Group · All rights reserved", "富饶集团 · 版权所有")}
          </span>
          <span>
            {t(
              locale,
              "Furao Group will never request transfers due to so-called payment exceptions. Beware of phone fraud.",
              "富饶集团不会以「付款异常」要求转账，谨防电话诈骗",
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}
