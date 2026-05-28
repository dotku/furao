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
    title: t(locale, "Yiyang Dongfang Line", "溢养东方产品线"),
    description: t(
      locale,
      "Wellness instruments, curated packages, and member-only gifts under the Yiyang Dongfang line.",
      "「溢养东方」产品线下的养生仪器、搭配套餐与会员专属赠品",
    ),
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  const items = [
    {
      title: t(locale, "Wellness Instruments", "养生仪器"),
      tag: t(locale, "Core device", "核心仪器"),
      desc: t(
        locale,
        "Signature devices paired with the Yiyang Dongfang program. Must be used together with matched packages for the full regimen.",
        "「溢养东方」核心仪器系列，需配套套餐共同使用，方能体验完整养生流程",
      ),
    },
    {
      title: t(locale, "Curated Packages", "搭配套餐"),
      tag: t(locale, "Bundle", "组合套餐"),
      desc: t(
        locale,
        "Multi-tier product bundles built around the wellness routine, with package gifts to support customer onboarding.",
        "围绕养生节奏构建的多层级产品组合，含套餐赠品，帮助新会员快速上手",
      ),
    },
    {
      title: t(locale, "Member Gifts", "会员赠品"),
      tag: t(locale, "Benefit", "会员权益"),
      desc: t(
        locale,
        "Eligible orders unlock product gifts and instrument gifts as part of the membership benefit structure.",
        "符合条件的订单可解锁产品赠品与仪器赠品，作为会员权益的一部分",
      ),
    },
  ];

  return (
    <div className="bg-gray-50 py-10 md:py-14">
      <div className="section-container space-y-6">
        <header className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 md:p-10">
          <p className="text-xs md:text-sm font-medium tracking-widest text-amber-700 uppercase">
            {t(locale, "Flagship line", "旗舰系列")}
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            {t(locale, "Yiyang Dongfang Line", "溢养东方产品线")}
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-700 max-w-3xl leading-relaxed">
            {t(
              locale,
              "Yiyang Dongfang (溢养东方) brings together wellness instruments, curated packages, and member-only gifts. Instruments and packages are designed to work together — refer to Furao Group's package documentation for compatibility.",
              "「溢养东方」整合养生仪器、搭配套餐与会员专属赠品。仪器与套餐需配套使用，具体兼容性请参阅富饶集团的套餐说明",
            )}
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col"
            >
              <span className="self-start text-xs rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1">
                {item.tag}
              </span>
              <h2 className="mt-4 text-lg font-semibold text-gray-900">
                {item.title}
              </h2>
              <p className="mt-3 text-sm text-gray-700 leading-relaxed flex-1">
                {item.desc}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold text-gray-900">
            {t(locale, "Refund & Exchange Policy", "退换政策")}
          </h2>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            {t(
              locale,
              "Products without quality defects are not eligible for return or exchange once sold. Quality-defect cases should be raised with Furao Group customer service. Refer to the official refund policy for full details.",
              "产品无质量问题一经售出不退不换。如有质量问题，请联系富饶集团客服处理。完整说明请参阅官方退款政策",
            )}
          </p>
          <Link
            href={`/${locale}/contact`}
            className="mt-5 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 transition"
          >
            {t(locale, "Contact customer service", "联系客服")}
          </Link>
        </section>
      </div>
    </div>
  );
}
