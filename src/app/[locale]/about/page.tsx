import type { Metadata } from "next";
import { t, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  return {
    title: t(locale, "About Furao Group", "关于富饶集团"),
    description: t(
      locale,
      "Brand identity, operational model, and partnership with DK Wholesale.",
      "品牌定位、经营模式以及与 DK Wholesale 的合作关系",
    ),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;

  const blocks = [
    {
      title: t(locale, "Brand Identity", "品牌定位"),
      body: t(
        locale,
        "Furao Group (富饶集团) operates a wellness ecosystem centered on the Yiyang Dongfang (溢养东方) product line, sold through a structured membership and referral program.",
        "富饶集团围绕「溢养东方」产品系列构建养生生态，通过会员体系与推荐人机制进行经营",
      ),
    },
    {
      title: t(locale, "Operational Model", "经营模式"),
      body: t(
        locale,
        "Members register under a referrer, select tiered packages, and progress through upgrade paths. Settlement runs through wallet balance and the WorldFirst (万里汇) payment channel.",
        "会员在推荐人下注册，选购分级套餐并按升级路径进阶。结算通过钱包余额与万里汇支付通道完成",
      ),
    },
    {
      title: t(locale, "Member Lifecycle", "会员生命周期"),
      body: t(
        locale,
        "From registration and email verification, through tier selection, order placement, logistics, and pickup — every step is captured in the member portal.",
        "从注册与邮箱验证，到套餐选择、下单、物流追踪与提货，每一步都在会员后台完整呈现",
      ),
    },
    {
      title: t(locale, "Why DK Wholesale", "DK Wholesale 合作"),
      body: t(
        locale,
        "DK Wholesale features Furao Group as a partner brand to introduce wellness offerings to our US and international B2B network — bridging the brand to North American distribution.",
        "DK Wholesale 将富饶集团列为合作品牌，向美国及国际 B2B 客户介绍其养生产品体系，搭建品牌与北美分销之间的桥梁",
      ),
    },
  ];

  return (
    <div className="bg-gray-50 py-10 md:py-14">
      <div className="section-container space-y-6">
        <header className="rounded-2xl bg-white border border-gray-200 p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t(locale, "About Furao Group", "关于富饶集团")}
          </h1>
          <p className="mt-3 text-base text-gray-600 max-w-3xl">
            {t(
              locale,
              "A wellness brand built on signature instruments, curated packages, and a member-driven program — now featured on DK Wholesale.",
              "以养生仪器、配套套餐与会员体系为核心的健康养生品牌，现已入驻 DK Wholesale",
            )}
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {blocks.map((b) => (
            <article
              key={b.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900">{b.title}</h2>
              <p className="mt-3 text-sm text-gray-700 leading-relaxed">{b.body}</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
