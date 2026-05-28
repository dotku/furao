import type { Metadata } from "next";
import Link from "next/link";
import { t, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  return {
    title: {
      absolute: t(
        locale,
        "Furao Group | Yiyang Dongfang Wellness",
        "富饶集团 | 溢养东方健康养生",
      ),
    },
    description: t(
      locale,
      "Hong Kong wellness brand featuring the Yiyang Dongfang product line, tiered membership packages, and Global Tour rewards.",
      "源自香港的健康养生品牌，拥有「溢养东方」产品系列、会员套餐升级体系与「全球之旅」奖励计划",
    ),
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", zh: "/zh" },
    },
  };
}

interface Pillar {
  title: string;
  desc: string;
  href: string;
  cta: string;
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  const pillars: Pillar[] = [
    {
      title: t(locale, "Yiyang Dongfang Line", "溢养东方"),
      desc: t(
        locale,
        "Signature wellness instruments paired with curated packages and member gifts.",
        "标志性养生仪器搭配精选套餐与会员赠品，构建完整养生流程",
      ),
      href: `/${locale}/products`,
      cta: t(locale, "Explore the line", "了解产品"),
    },
    {
      title: t(locale, "Tiered Membership", "会员套餐"),
      desc: t(
        locale,
        "Multi-tier packages with referrer-based registration, wallet settlement, and order workflow.",
        "多级套餐结构，配合推荐人注册、钱包结算与完整订单流程",
      ),
      href: `/${locale}/membership`,
      cta: t(locale, "View packages", "查看套餐"),
    },
    {
      title: t(locale, "Global Tour Rewards", "全球之旅"),
      desc: t(
        locale,
        "Performance-based travel rewards unlock once members reach qualified milestones.",
        "根据会员业绩达成情况解锁的全球旅行奖励计划",
      ),
      href: `/${locale}/global-tour`,
      cta: t(locale, "See the program", "查看计划"),
    },
  ];

  const highlights = [
    {
      label: t(locale, "Hong Kong Origin", "源自香港"),
      desc: t(
        locale,
        "Headquartered in Hong Kong with a regional wellness focus.",
        "立足香港，专注大中华区健康养生领域",
      ),
    },
    {
      label: t(locale, "Member-First Model", "会员为本"),
      desc: t(
        locale,
        "Referrer-anchored growth and tiered rewards align with member success.",
        "推荐人体系驱动增长，分级奖励与会员成长保持一致",
      ),
    },
    {
      label: t(locale, "Trusted Settlement", "可信结算"),
      desc: t(
        locale,
        "Wallet balance, withdrawal records, and WorldFirst (万里汇) payment channel.",
        "钱包余额、提现记录与万里汇支付通道，多重结算保障",
      ),
    },
    {
      label: t(locale, "Distributed via DK Wholesale", "通过 DK Wholesale 分销"),
      desc: t(
        locale,
        "Featured on DK Wholesale's US/international B2B network.",
        "在 DK Wholesale 美国及国际 B2B 网络中作为合作品牌展示",
      ),
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-rose-50 border-b border-amber-100">
        <div className="section-container py-12 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs md:text-sm font-medium tracking-widest text-amber-700 uppercase">
                {t(locale, "Hong Kong · Wellness", "源自香港 · 健康养生")}
              </p>
              <h1 className="mt-3 text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                {t(locale, "Furao Group", "富饶集团")}
              </h1>
              <p className="mt-3 text-xl md:text-2xl font-semibold text-amber-700">
                {t(locale, "Yiyang Dongfang Wellness", "溢养东方")}
              </p>
              <p className="mt-5 text-base md:text-lg text-gray-700 max-w-xl leading-relaxed">
                {t(
                  locale,
                  "A wellness ecosystem of signature instruments, curated packages, and a tiered membership program — distributed in North America through DK Wholesale.",
                  "以养生仪器、配套套餐与会员体系构建的健康养生生态，通过 DK Wholesale 在北美进行展示与分销",
                )}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/products`}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition"
                >
                  {t(locale, "Explore Yiyang Dongfang", "了解溢养东方")}
                </Link>
                <Link
                  href={`/${locale}/membership`}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-amber-700 text-amber-800 text-sm font-medium hover:bg-amber-50 transition"
                >
                  {t(locale, "View Membership", "查看会员套餐")}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl border border-amber-200 bg-white/70 backdrop-blur p-5"
                >
                  <p className="text-sm font-semibold text-amber-800">{h.label}</p>
                  <p className="mt-2 text-xs md:text-sm text-gray-600 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section-container py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            {t(locale, "Three Pillars of the Program", "品牌三大核心")}
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600">
            {t(
              locale,
              "Products, members, and rewards — built to work together.",
              "产品、会员与奖励，三者协同构建完整体系",
            )}
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-amber-100 bg-amber-50/40 p-6 flex flex-col"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-gray-700 leading-relaxed flex-1">
                {pillar.desc}
              </p>
              <Link
                href={pillar.href}
                className="mt-5 text-sm font-medium text-amber-700 hover:text-amber-800"
              >
                {pillar.cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-amber-700 to-rose-700 p-8 md:p-12 text-white">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold">
                {t(
                  locale,
                  "Become a Furao Group member or partner",
                  "成为富饶集团会员或合作伙伴",
                )}
              </h2>
              <p className="mt-3 text-sm md:text-base text-amber-50 leading-relaxed">
                {t(
                  locale,
                  "Register under a referrer to access tiered packages, or contact DK Wholesale to explore B2B distribution.",
                  "在推荐人下完成注册即可解锁分级套餐，或联系 DK Wholesale 探讨 B2B 分销合作",
                )}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white text-amber-800 text-sm font-semibold hover:bg-amber-50 transition"
              >
                {t(locale, "Contact us", "联系我们")}
              </Link>
              <a
                href="https://www.furaohk.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition"
              >
                {t(locale, "Furao Official Portal", "富饶官方平台")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
